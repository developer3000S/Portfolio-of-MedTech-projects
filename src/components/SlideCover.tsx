import { ArrowRight, LayoutGrid } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/projects';
import { PROJECT_GALLERIES, TOTAL_SCREENSHOT_COUNT } from '../data/screenshots';
import { ProjectRecord } from '../types';
import { PortfolioStats } from '../utils/portfolio';
import { SafeImage } from './SafeImage';

interface SlideCoverProps {
  projects: ProjectRecord[];
  stats: PortfolioStats;
  onStart: () => void;
  onOpenOverview: () => void;
  onOpenProject: (projectId: string) => void;
}

export function SlideCover({
  projects,
  stats,
  onStart,
  onOpenOverview,
  onOpenProject,
}: SlideCoverProps) {
  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-8 py-3 md:py-5">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#64748B]">
              Аналитическая презентация · 9 проектов · 14 слайдов · {TOTAL_SCREENSHOT_COUNT} экранов
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.35rem,4vw,3.55rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0F172A]">
              Биомедицинская и ИИ-экосистема: разбор портфеля
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3F4B5F]">
              Полный верифицированный обзор всех 9 платформ по реальным описаниям и живым
              скриншотам интерфейсов:{' '}
              <span className="font-mono text-sm text-[#0F172A]">ANFISA-QC</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">QMS-AS-RUE</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">Anfisa_Medical_assistant</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">DrugChecker</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">MedAssist-AI</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">EvoGen-Analytics</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">Qwanthorus</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">Form-Filling-Tool-</span> и{' '}
              <span className="font-mono text-sm text-[#0F172A]">MedicalFreeData</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              Начать показ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenOverview}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#C4CDD9] bg-white px-5 py-3 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              Все слайды
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden border border-[#DCE2EA] bg-white lg:h-full">
            <SafeImage
              src={HERO_IMAGE_PATH}
              alt="Архитектурная научная визуализация модульной биомедицинской экосистемы"
              className="aspect-[16/10] w-full object-cover lg:h-full"
              fallbackTitle="Экосистема из 9 проектов"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 border-y border-[#DCE2EA] bg-white md:grid-cols-4">
        <div className="border-b border-r border-[#DCE2EA] p-5 md:border-b-0">
          <p className="text-xs text-[#64748B]">Проектов в анализе</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-[#0F172A]">
            {stats.total}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">4 слоя архитектуры</p>
        </div>

        <div className="border-b border-[#DCE2EA] p-5 md:border-b-0 md:border-r">
          <p className="text-xs text-[#64748B]">Подтверждено по фактам</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-[#0F766E]">
            {stats.confirmed + stats.partial}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Подтверждено: {stats.confirmed} · Частично: {stats.partial}
          </p>
        </div>

        <div className="border-r border-[#DCE2EA] p-5">
          <p className="text-xs text-[#64748B]">Скриншоты интерфейсов</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-[#0F172A]">
            {TOTAL_SCREENSHOT_COUNT}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            {stats.hypothesis === 0 ? '9 / 9 систем с галереей' : 'Помечены как гипотеза'}
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs text-[#64748B]">Ключевое ядро (Приоритет 1)</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-[#1D4ED8]">
            {stats.priorityOne}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Основа клинического потока</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2 text-xs text-[#64748B]">
          <span className="font-mono font-medium text-[#0F172A]">
            Живые интерфейсы портфеля (нажмите на проект)
          </span>
          <span className="font-mono tabular-nums">{TOTAL_SCREENSHOT_COUNT} скриншотов</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9">
          {projects.map((project) => {
            const gallery = PROJECT_GALLERIES[project.id];
            const lead = gallery?.screenshots[0];
            if (!lead || !gallery) return null;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="group flex flex-col overflow-hidden border border-[#DCE2EA] bg-white text-left transition-colors hover:border-[#1D4ED8]"
              >
                <div
                  className={`aspect-[16/10] w-full overflow-hidden border-b border-[#DCE2EA] ${
                    gallery.surface === 'dark' ? 'bg-[#0B1220]' : 'bg-[#EEF2F6]'
                  }`}
                >
                  <img
                    src={lead.src}
                    alt={`${project.name} — ${lead.caption}`}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.05] ${
                      gallery.orientation === 'portrait'
                        ? 'object-contain py-0.5'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
                <div className="flex items-baseline justify-between gap-1 px-2 py-1.5">
                  <span className="truncate font-mono text-[10px] font-medium text-[#0F172A] group-hover:text-[#1D4ED8]">
                    {project.shortTitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#64748B]">
        Статус проверки: все 9 проектов (<span className="font-mono text-[#0F766E]">ANFISA-QC</span>,{' '}
        <span className="font-mono text-[#0F766E]">QMS-AS-RUE</span>,{' '}
        <span className="font-mono text-[#0F766E]">Anfisa_Medical_assistant</span>,{' '}
        <span className="font-mono text-[#0F766E]">DrugChecker</span>,{' '}
        <span className="font-mono text-[#0F766E]">MedAssist-AI</span>,{' '}
        <span className="font-mono text-[#0F766E]">EvoGen-Analytics</span>,{' '}
        <span className="font-mono text-[#0F766E]">Qwanthorus</span>,{' '}
        <span className="font-mono text-[#0F766E]">Form-Filling-Tool-</span>,{' '}
        <span className="font-mono text-[#0F766E]">MedicalFreeData</span>) полностью подтверждены
        по переданным описаниям и реальным скриншотам. Закрытые репозитории в аккаунте{' '}
        <a
          href="https://github.com/developer3000S"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[#1D4ED8] underline-offset-2 hover:underline"
        >
          developer3000S
        </a>{' '}
        (HTTP 404) дополнены смежными публичными наработками (
        <span className="font-mono text-[#3F4B5F]">redact_medical</span>,{' '}
        <span className="font-mono text-[#3F4B5F]">openrag-rus</span>,{' '}
        <span className="font-mono text-[#3F4B5F]">Llama2-Medical-Chatbot</span>).
      </p>
    </section>
  );
}
