import { useRef } from 'react';
import { ArrowUpRight, Download, Printer, RotateCcw, Upload } from 'lucide-react';
import { PUBLIC_NEIGHBOR_REPOS, ROADMAP_PHASES } from '../data/projects';
import { ProjectRecord } from '../types';
import { PortfolioStats } from '../utils/portfolio';

interface SlideRoadmapProps {
  projects: ProjectRecord[];
  stats: PortfolioStats;
  importError: string | null;
  onExportJson: () => void;
  onImportJson: (raw: string) => void;
  onResetDefaults: () => void;
  onOpenProject: (projectId: string) => void;
}

export function SlideRoadmap({
  projects,
  stats,
  importError,
  onExportJson,
  onImportJson,
  onResetDefaults,
  onOpenProject,
}: SlideRoadmapProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const byId = new Map(projects.map((p) => [p.id, p]));

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportJson(reader.result);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-8 py-2 md:py-4">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE2EA] pb-5">
        <div>
          <p className="font-mono text-xs text-[#64748B]">План консолидации</p>
          <h2 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] text-[#0F172A]">
            Дорожная карта на 10 недель
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#3F4B5F]">
            Консолидация всех девяти подтверждённых платформ, закрытие рисков 152-ФЗ / Air-Gapped и
            интеграция с публичными модулями{' '}
            <span className="font-mono text-[#0F172A]">developer3000S</span>.
          </p>
        </div>

        <div className="border border-[#DCE2EA] bg-white px-5 py-3 text-right">
          <p className="text-xs text-[#64748B]">Индекс подтверждённости данных</p>
          <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-[#1D4ED8]">
            {stats.readinessPercent}%
          </p>
          <p className="text-[11px] text-[#64748B]">
            Обновлено карточек: {stats.userEdited} / {stats.total}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {ROADMAP_PHASES.map((phase) => (
          <article
            key={phase.id}
            className="flex flex-col justify-between gap-6 border border-[#DCE2EA] bg-white p-6"
          >
            <div>
              <div className="flex items-baseline justify-between font-mono text-xs text-[#64748B]">
                <span>Этап {phase.order}</span>
                <span>{phase.timeframe}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#0F172A]">
                {phase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3F4B5F]">{phase.objective}</p>

              <ul className="mt-5 space-y-2.5 border-t border-[#DCE2EA] pt-4 text-sm leading-relaxed text-[#0F172A]">
                {phase.deliverables.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="font-mono text-[#1D4ED8]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#DCE2EA] pt-4">
              <p className="text-[11px] text-[#64748B]">Проекты в фокусе</p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {phase.projectIds.map((pid) => {
                  const p = byId.get(pid);
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onOpenProject(pid)}
                      className="font-mono text-xs text-[#1D4ED8] underline-offset-4 hover:underline"
                    >
                      {p.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="border border-[#DCE2EA] bg-white p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE2EA] pb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Подтверждённые смежные репозитории аккаунта developer3000S
            </h3>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Найдены при сканировании всех 157 публичных репозиториев профиля — могут быть сразу
              подключены к 9 проектам портфеля.
            </p>
          </div>
          <a
            href="https://github.com/developer3000S"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#1D4ED8] hover:underline"
          >
            github.com/developer3000S
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-[#DCE2EA]">
          {PUBLIC_NEIGHBOR_REPOS.map((repo) => (
            <div
              key={repo.name}
              className="grid grid-cols-1 gap-2 py-3 text-xs md:grid-cols-12 md:items-center md:gap-4"
            >
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono font-medium text-[#1D4ED8] hover:underline md:col-span-3"
              >
                {repo.name}
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
              <span className="font-mono text-[#64748B] md:col-span-3">{repo.stack}</span>
              <span className="text-[#3F4B5F] md:col-span-5">{repo.relevance}</span>
              <span className="font-mono tabular-nums text-[#64748B] md:col-span-1 md:text-right">
                {repo.updated}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="no-print flex flex-col gap-4 border border-[#DCE2EA] bg-white p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A]">Управление данными презентации</h3>
          <p className="mt-1 text-xs text-[#64748B]">
            Экспортируйте внесённые правки в JSON, загрузите сохранённый файл или распечатайте
            материалы в PDF.
          </p>
          {importError && (
            <p role="alert" className="mt-2 text-xs font-medium text-[#B91C1C]">
              {importError}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Экспорт JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#C4CDD9] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Импорт JSON
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#C4CDD9] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Печать / PDF
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#DCE2EA] bg-white px-3.5 py-2 text-xs font-medium text-[#64748B] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Сбросить
          </button>
        </div>
      </div>
    </section>
  );
}
