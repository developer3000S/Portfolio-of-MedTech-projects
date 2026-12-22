export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectGalleryMeta {
  orientation: 'landscape' | 'portrait';
  surface: 'dark' | 'light';
  screenshots: ProjectScreenshot[];
}

function buildShots(
  folder: string,
  items: { file: string; caption?: string }[],
): ProjectScreenshot[] {
  return items.map((item, idx) => ({
    src: `/img/${folder}/${item.file}`,
    caption: item.caption ?? `Экран ${String(idx + 1).padStart(2, '0')} · Интерфейс системы`,
  }));
}

export const PROJECT_GALLERIES: Record<string, ProjectGalleryMeta> = {
  'anfisa-qc': {
    orientation: 'landscape',
    surface: 'light',
    screenshots: buildShots('ANFISA-QC', [
      {
        file: 'ScreenShoot_2026-12-22_09.35.02.png',
        caption: 'Реестр клинических экспертиз, фильтры рисков и КИЛИ / ВК',
      },
      {
        file: 'ScreenShoot_2026-12-22_09.33.05.png',
        caption: 'Экран входа в защищённый контур ЛПУ',
      },
      { file: 'ScreenShoot_2026-12-22_09.35.15.png' },
      { file: 'ScreenShoot_2026-12-22_09.35.34.png' },
      { file: 'ScreenShoot_2026-12-22_09.35.49.png' },
      { file: 'ScreenShoot_2026-12-22_09.36.15.png' },
      { file: 'ScreenShoot_2026-12-22_09.36.33.png' },
    ]),
  },
  'qms-as-rue': {
    orientation: 'landscape',
    surface: 'light',
    screenshots: buildShots('QMS-AS-RUE', [
      {
        file: 'ScreenShoot_2026-12-22_15.46.31.png',
        caption: 'Централизованный реестр НС МО и сводка NCC MERP A–I',
      },
      { file: 'ScreenShoot_2026-12-22_15.46.45.png' },
      { file: 'ScreenShoot_2026-12-22_15.47.22.png' },
      { file: 'ScreenShoot_2026-12-22_15.47.42.png' },
      { file: 'ScreenShoot_2026-12-22_15.47.56.png' },
      { file: 'ScreenShoot_2026-12-22_15.48.27.png' },
      { file: 'ScreenShoot_2026-12-22_15.48.36.png' },
      { file: 'ScreenShoot_2026-12-22_15.48.44.png' },
      { file: 'ScreenShoot_2026-12-22_15.48.51.png' },
      { file: 'ScreenShoot_2026-12-22_15.49.00.png' },
    ]),
  },
  'anfisa-medical-assistant': {
    orientation: 'landscape',
    surface: 'light',
    screenshots: buildShots('Anfisa_Medical_assistant', [
      {
        file: 'ScreenShoot_2026-12-22_11.22.53.png',
        caption: 'Клинический обзор: очередь, фазы курации и сигналы внимания',
      },
      { file: 'ScreenShoot_2026-12-22_11.23.08.png' },
      { file: 'ScreenShoot_2026-12-22_11.23.18.png' },
      { file: 'ScreenShoot_2026-12-22_11.23.29.png' },
      { file: 'ScreenShoot_2026-12-22_11.23.45.png' },
      { file: 'ScreenShoot_2026-12-22_11.23.57.png' },
      { file: 'ScreenShoot_2026-12-22_11.24.07.png' },
      { file: 'ScreenShoot_2026-12-22_11.24.16.png' },
      { file: 'ScreenShoot_2026-12-22_11.24.25.png' },
    ]),
  },
  drugchecker: {
    orientation: 'landscape',
    surface: 'dark',
    screenshots: buildShots('DrugChecker', [
      {
        file: 'ScreenShoot_2026-12-22_11.28.09.png',
        caption: 'Анализатор межлекарственных взаимодействий (RxNorm и ВОЗ ATX)',
      },
      { file: 'ScreenShoot_2026-12-22_11.28.47.png' },
      { file: 'ScreenShoot_2026-12-22_11.29.23.png' },
      { file: 'ScreenShoot_2026-12-22_11.29.48.png' },
      { file: 'ScreenShoot_2026-12-22_11.30.09.png' },
      { file: 'ScreenShoot_2026-12-22_11.31.01.png' },
      { file: 'ScreenShoot_2026-12-22_11.31.14.png' },
      { file: 'ScreenShoot_2026-12-22_11.31.34.png' },
    ]),
  },
  'medassist-ai': {
    orientation: 'portrait',
    surface: 'dark',
    screenshots: buildShots('MedAssist-AI', [
      {
        file: 'ScreenShoot_2026-12-22_11.40.03.png',
        caption: 'Главный экран офлайн-ассистента и локальной ЭМК (Android)',
      },
      { file: 'ScreenShoot_2026-12-22_11.41.11.png' },
      { file: 'ScreenShoot_2026-12-22_11.41.33.png' },
      { file: 'ScreenShoot_2026-12-22_11.41.52.png' },
      { file: 'ScreenShoot_2026-12-22_11.42.10.png' },
    ]),
  },
  'evogen-analytics': {
    orientation: 'landscape',
    surface: 'dark',
    screenshots: buildShots('EvoGen-Analytics', [
      {
        file: 'ScreenShoot_2026-12-22_12.42.08.png',
        caption: 'De Novo генерация ДНК на базе модели Evo 2 (evo2_7b)',
      },
      { file: 'ScreenShoot_2026-12-22_12.42.20.png' },
      { file: 'ScreenShoot_2026-12-22_12.42.30.png' },
      { file: 'ScreenShoot_2026-12-22_12.42.45.png' },
      { file: 'ScreenShoot_2026-12-22_12.42.54.png' },
      { file: 'ScreenShoot_2026-12-22_12.43.04.png' },
      { file: 'ScreenShoot_2026-12-22_12.43.20.png' },
      { file: 'ScreenShoot_2026-12-22_12.43.30.png' },
      { file: 'ScreenShoot_2026-12-22_12.43.41.png' },
      { file: 'ScreenShoot_2026-12-22_12.43.50.png' },
    ]),
  },
  qwanthorus: {
    orientation: 'landscape',
    surface: 'dark',
    screenshots: buildShots('Qwanthorus', [
      {
        file: 'ScreenShoot_2026-12-22_14.49.58.png',
        caption: '3D-студия молекул и ИК-спектр (FTIR) · ацетилацетон C5H8O2',
      },
      {
        file: 'ScreenShoot_2026-12-22_14.50.13.png',
        caption: 'Квантовохимические расчёты и управление кластерами (Ломоносов-2, МГУ-270, СКИФ-Полигон)',
      },
      { file: 'ScreenShoot_2026-12-22_14.50.24.png' },
      { file: 'ScreenShoot_2026-12-22_14.51.59.png' },
      { file: 'ScreenShoot_2026-12-22_14.52.08.png' },
    ]),
  },
  'form-filling-tool': {
    orientation: 'landscape',
    surface: 'dark',
    screenshots: buildShots('Form-Filling-Tool-', [
      {
        file: 'ScreenShoot_2026-12-22_15.23.22.png',
        caption: 'Дашборд «Заполняшка ЦРБ»: статус форм, прокси и Telegram',
      },
      { file: 'ScreenShoot_2026-12-22_15.29.32.png' },
      { file: 'ScreenShoot_2026-12-22_15.29.52.png' },
      { file: 'ScreenShoot_2026-12-22_15.30.02.png' },
      { file: 'ScreenShoot_2026-12-22_15.30.20.png' },
      { file: 'ScreenShoot_2026-12-22_15.30.36.png' },
    ]),
  },
  'medical-free-data': {
    orientation: 'landscape',
    surface: 'light',
    screenshots: buildShots('MedicalFreeData', [
      {
        file: 'ScreenShoot_2026-12-22_16.29.19.png',
        caption: 'Локальное обезличивание документов по 152-ФЗ, 323-ФЗ и врачебной тайне',
      },
      { file: 'ScreenShoot_2026-12-22_16.29.55.png' },
      { file: 'ScreenShoot_2026-12-22_16.30.30.png' },
      { file: 'ScreenShoot_2026-12-22_16.30.40.png' },
      { file: 'ScreenShoot_2026-12-22_16.30.50.png' },
    ]),
  },
};

export const TOTAL_SCREENSHOT_COUNT = Object.values(PROJECT_GALLERIES).reduce(
  (sum, meta) => sum + meta.screenshots.length,
  0,
);
