import { ArrowRight, LayoutGrid } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/projects';
import { PortfolioStats } from '../utils/portfolio';
import { SafeImage } from './SafeImage';

interface SlideCoverProps {
  stats: PortfolioStats;
  onStart: () => void;
  onOpenOverview: () => void;
}

export function SlideCover({ stats, onStart, onOpenOverview }: SlideCoverProps) {
  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-10 py-4 md:py-8">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-6">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#64748B]">
              Аналитическая презентация · 7 проектов · 12 слайдов
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.35rem,4vw,3.65rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0F172A]">
              Биомедицинская и ИИ-экосистема: разбор портфеля
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#3F4B5F]">
              Полный верифицированный обзор всех 7 платформ по реальным README:{' '}
              <span className="font-mono text-sm text-[#0F172A]">ANFISA-QC</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">Anfisa_Medical_assistant</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">DrugChecker</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">MedAssist-AI</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">EvoGen-Analytics</span>,{' '}
              <span className="font-mono text-sm text-[#0F172A]">Qwanthorus</span> и{' '}
              <span className="font-mono text-sm text-[#0F172A]">Form-Filling-Tool-</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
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
              fallbackTitle="Экосистема из 7 проектов"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 border-y border-[#DCE2EA] bg-white md:grid-cols-4">
        <div className="border-b border-r border-[#DCE2EA] p-6 md:border-b-0">
          <p className="text-xs text-[#64748B]">Проектов в анализе</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#0F172A]">
            {stats.total}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">4 слоя архитектуры</p>
        </div>

        <div className="border-b border-[#DCE2EA] p-6 md:border-b-0 md:border-r">
          <p className="text-xs text-[#64748B]">Частично или полностью подтверждено</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#0F766E]">
            {stats.confirmed + stats.partial}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Подтверждено: {stats.confirmed} · Частично: {stats.partial}
          </p>
        </div>

        <div className="border-r border-[#DCE2EA] p-6">
          <p className="text-xs text-[#64748B]">Требуют README / аудита</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#A16207]">
            {stats.hypothesis}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            {stats.hypothesis === 0 ? 'Все 7 README получены' : 'Помечены как гипотеза'}
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs text-[#64748B]">Ключевое ядро (Приоритет 1)</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#1D4ED8]">
            {stats.priorityOne}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Основа клинического потока</p>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#64748B]">
        Статус проверки: все 7 проектов (<span className="font-mono text-[#0F766E]">ANFISA-QC</span>,{' '}
        <span className="font-mono text-[#0F766E]">Anfisa_Medical_assistant</span>,{' '}
        <span className="font-mono text-[#0F766E]">DrugChecker</span>,{' '}
        <span className="font-mono text-[#0F766E]">MedAssist-AI</span>,{' '}
        <span className="font-mono text-[#0F766E]">EvoGen-Analytics</span>,{' '}
        <span className="font-mono text-[#0F766E]">Qwanthorus</span>,{' '}
        <span className="font-mono text-[#0F766E]">Form-Filling-Tool-</span>) полностью подтверждены
        по переданным README. Сами репозитории в аккаунте{' '}
        <a
          href="https://github.com/developer3000S"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[#1D4ED8] underline-offset-2 hover:underline"
        >
          developer3000S
        </a>{' '}
        закрыты (HTTP 404), поэтому анализ опирается на README и публичные смежные наработки (
        <span className="font-mono text-[#3F4B5F]">redact_medical</span>,{' '}
        <span className="font-mono text-[#3F4B5F]">MedicalFreeData</span>,{' '}
        <span className="font-mono text-[#3F4B5F]">openrag-rus</span>).
      </p>
    </section>
  );
}
