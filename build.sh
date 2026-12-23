#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

IMAGE_NAME="${IMAGE_NAME:-medtech-portfolio}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
CONTAINER_NAME="${CONTAINER_NAME:-medtech-portfolio}"
PORT="${PORT:-8080}"
ENV_FILE="${ENV_FILE:-.env}"
CONTAINER_PORT="8080"

BUILD_ONLY=false
NO_CACHE=false
ACTION="deploy"

usage() {
  cat <<EOF
Использование: ./build.sh [опции]

Опции:
  --no-cache     Собрать Docker-образ без использования кэша
  --build-only   Только собрать образ без запуска контейнера
  --stop         Остановить и удалить контейнер
  --logs         Показать логи запущенного контейнера
  -h, --help     Показать эту справку

Переменные окружения (необязательно):
  IMAGE_NAME      Имя образа       (по умолчанию: ${IMAGE_NAME})
  IMAGE_TAG       Тег образа       (по умолчанию: ${IMAGE_TAG})
  CONTAINER_NAME  Имя контейнера   (по умолчанию: ${CONTAINER_NAME})
  PORT            Порт на хосте    (по умолчанию: ${PORT})
  ENV_FILE        Путь к .env      (по умолчанию: ${ENV_FILE})
EOF
}

for arg in "$@"; do
  case "$arg" in
    --no-cache)
      NO_CACHE=true
      ;;
    --build-only)
      BUILD_ONLY=true
      ;;
    --stop)
      ACTION="stop"
      ;;
    --logs)
      ACTION="logs"
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Ошибка: неизвестная опция '$arg'." >&2
      usage >&2
      exit 1
      ;;
  esac
done

if ! command -v docker >/dev/null 2>&1; then
  echo "Ошибка: Docker не найден в PATH. Установите Docker и повторите попытку." >&2
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Ошибка: демон Docker не запущен или недостаточно прав доступа." >&2
  exit 1
fi

case "$ACTION" in
  stop)
    if docker ps -a --format '{{.Names}}' | grep -Fxq "$CONTAINER_NAME"; then
      docker rm -f "$CONTAINER_NAME" >/dev/null
      echo "Контейнер '${CONTAINER_NAME}' остановлен и удалён."
    else
      echo "Контейнер '${CONTAINER_NAME}' не найден."
    fi
    exit 0
    ;;
  logs)
    exec docker logs -f "$CONTAINER_NAME"
    ;;
esac

if ! [[ "$PORT" =~ ^[0-9]+$ ]] || (( PORT < 1 || PORT > 65535 )); then
  echo "Ошибка: некорректный порт '${PORT}'. Укажите число от 1 до 65535." >&2
  exit 1
fi

if [[ ! -f "Dockerfile" ]]; then
  echo "Ошибка: файл Dockerfile не найден в ${SCRIPT_DIR}." >&2
  exit 1
fi

FULL_IMAGE="${IMAGE_NAME}:${IMAGE_TAG}"
BUILD_ARGS=(-t "$FULL_IMAGE")
if [[ "$NO_CACHE" == true ]]; then
  BUILD_ARGS+=(--no-cache)
fi

echo "==> Сборка образа ${FULL_IMAGE}..."
docker build "${BUILD_ARGS[@]}" .

if [[ "$BUILD_ONLY" == true ]]; then
  echo "==> Готово: образ ${FULL_IMAGE} собран (запуск пропущен)."
  exit 0
fi

if docker ps -a --format '{{.Names}}' | grep -Fxq "$CONTAINER_NAME"; then
  echo "==> Остановка и удаление предыдущего контейнера '${CONTAINER_NAME}'..."
  docker rm -f "$CONTAINER_NAME" >/dev/null
fi

RUN_ARGS=(
  -d
  --name "$CONTAINER_NAME"
  --restart unless-stopped
  -p "${PORT}:${CONTAINER_PORT}"
  -e "PORT=${CONTAINER_PORT}"
)

if [[ -f "$ENV_FILE" ]]; then
  echo "==> Подключение переменных окружения из '${ENV_FILE}'..."
  RUN_ARGS+=(--env-file "$ENV_FILE")
  if ! grep -Eq '^[[:space:]]*ADMIN_EMAIL=.+' "$ENV_FILE" || ! grep -Eq '^[[:space:]]*ADMIN_PASSWORD=.+' "$ENV_FILE"; then
    echo "Предупреждение: в '${ENV_FILE}' не заполнены ADMIN_EMAIL или ADMIN_PASSWORD." >&2
  fi
else
  echo "Предупреждение: файл '${ENV_FILE}' не найден. Вход администратора будет недоступен, пока не заданы ADMIN_EMAIL и ADMIN_PASSWORD." >&2
fi

echo "==> Запуск контейнера '${CONTAINER_NAME}' на порту ${PORT}..."
docker run "${RUN_ARGS[@]}" "$FULL_IMAGE" >/dev/null

HEALTH_URL="http://127.0.0.1:${PORT}/healthz"
READY=false
if command -v curl >/dev/null 2>&1; then
  for _ in $(seq 1 15); do
    if curl -fsS "$HEALTH_URL" >/dev/null 2>&1; then
      READY=true
      break
    fi
    sleep 1
  done
elif command -v wget >/dev/null 2>&1; then
  for _ in $(seq 1 15); do
    if wget -qO- "$HEALTH_URL" >/dev/null 2>&1; then
      READY=true
      break
    fi
    sleep 1
  done
else
  READY=true
fi

if [[ "$READY" != true ]]; then
  echo "Предупреждение: сервис не ответил на ${HEALTH_URL} за 15 секунд." >&2
  echo "Последние логи контейнера:" >&2
  docker logs --tail 25 "$CONTAINER_NAME" >&2 || true
  exit 1
fi

if command -v curl >/dev/null 2>&1; then
  LOGIN_STATUS="$(curl -sS -o /dev/null -w '%{http_code}' -X POST -H 'Content-Type: application/json' -d '{}' "http://127.0.0.1:${PORT}/api/auth/login" || echo "000")"
  if [[ "$LOGIN_STATUS" == "404" || "$LOGIN_STATUS" == "405" ]]; then
    echo "Ошибка: /api/auth/login вернул HTTP ${LOGIN_STATUS} (возможно, запущен старый Nginx-образ)." >&2
    echo "Пересоберите образ: ./build.sh --no-cache" >&2
    exit 1
  elif [[ "$LOGIN_STATUS" == "503" ]]; then
    echo "Предупреждение: сервер запущен, но ADMIN_EMAIL / ADMIN_PASSWORD не переданы (HTTP 503). Проверьте файл '${ENV_FILE}'." >&2
  fi
fi

echo "==> Развертывание завершено!"
echo "    Адрес:     http://localhost:${PORT}"
echo "    Контейнер: ${CONTAINER_NAME} (${FULL_IMAGE})"
echo "    Логи:      ./build.sh --logs"
echo "    Остановка: ./build.sh --stop"
