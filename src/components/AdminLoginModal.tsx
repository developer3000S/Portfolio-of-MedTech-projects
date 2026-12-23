import { FormEvent, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Loader2, Lock, X } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (token: string, email: string) => void;
}

export function AdminLoginModal({
  isOpen,
  onClose,
  onLoginSuccess,
}: AdminLoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setPassword('');
    setShowPassword(false);
    const timer = window.setTimeout(() => {
      emailInputRef.current?.focus();
    }, 30);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Введите логин и пароль администратора.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { token?: string; email?: string; error?: string }
        | null;

      if (!response.ok || !payload?.token) {
        if (payload?.error) {
          setError(payload.error);
        } else if (response.status === 405) {
          setError(
            'Сервер не поддерживает API входа (HTTP 405). Похоже, запущен старый Nginx-образ — пересоберите контейнер командой ./build.sh --no-cache.',
          );
        } else if (response.status === 404) {
          setError(
            'Маршрут входа /api/auth/login не найден (HTTP 404). Проверьте, что контейнер собран из актуального Dockerfile (Node.js server.js).',
          );
        } else {
          setError(
            `Не удалось выполнить вход (HTTP ${response.status}). Проверьте логи контейнера: ./build.sh --logs.`,
          );
        }
        return;
      }

      const verifiedEmail = typeof payload.email === 'string' ? payload.email : trimmedEmail;
      setPassword('');
      onLoginSuccess(payload.token, verifiedEmail);
    } catch {
      setError('Ошибка соединения с сервером. Повторите попытку.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border border-[#DCE2EA] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE2EA] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#F0F3F7] text-[#0F172A]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 id="admin-login-title" className="text-base font-semibold text-[#0F172A]">
                Вход администратора
              </h2>
              <p className="text-xs text-[#64748B]">
                Открывает доступ к репозиторию, редактированию и экспорту PPTX
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно входа"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE2EA] text-[#64748B] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5" noValidate>
          {error && (
            <div
              role="alert"
              className="border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email-input"
              className="block text-xs font-medium text-[#0F172A]"
            >
              Логин (email)
            </label>
            <input
              ref={emailInputRef}
              id="admin-email-input"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-md border border-[#C4CDD9] bg-white px-3 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
              required
            />
          </div>

          <div>
            <label
              htmlFor="admin-password-input"
              className="block text-xs font-medium text-[#0F172A]"
            >
              Пароль
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                className="w-full rounded-md border border-[#C4CDD9] bg-white py-2 pl-3 pr-10 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#64748B] transition-colors hover:text-[#0F172A]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#C4CDD9] bg-white px-4 py-2 text-xs font-medium text-[#3F4B5F] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
              {submitting ? 'Проверка...' : 'Войти'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
