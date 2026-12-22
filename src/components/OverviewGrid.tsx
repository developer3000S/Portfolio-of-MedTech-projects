import { useState } from 'react';
import { DOMAIN_LABELS, VERIFICATION_LABELS } from '../data/projects';
import { PROJECT_GALLERIES } from '../data/screenshots';
import { ProjectDomain, ProjectRecord, SlideDefinition } from '../types';

interface OverviewGridProps {
  slides: SlideDefinition[];
  projects: ProjectRecord[];
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
}

const FILTERS: { value: ProjectDomain | 'all'; label: string }[] = [
  { value: 'all', label: 'Все слайды' },
  { value: 'quality-audit', label: 'Экспертиза КЭР' },
  { value: 'clinical-ai', label: 'Клинический ИИ' },
  { value: 'pharmacology', label: 'Фармакология' },
  { value: 'automation', label: 'Автоматизация' },
  { value: 'genomics', label: 'Аналитика' },
  { value: 'computational', label: 'R&D' },
];

export function OverviewGrid({
  slides,
  projects,
  activeSlideIndex,
  onSelectSlide,
}: OverviewGridProps) {
  const [domainFilter, setDomainFilter] = useState<ProjectDomain | 'all'>('all');
  const byId = new Map(projects.map((p) => [p.id, p]));

  const visibleSlides = slides.filter((slide) => {
    if (domainFilter === 'all') return true;
    return slide.domain === domainFilter;
  });

  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-4 border-b border-[#DCE2EA] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs text-[#64748B]">Навигация по презентации</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F172A]">
            Обзор всех слайдов ({visibleSlides.length})
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Фильтр слайдов по направлению"
          className="flex flex-wrap gap-1 rounded-md bg-[#F0F3F7] p-1"
        >
          {FILTERS.map((opt) => {
            const active = domainFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDomainFilter(opt.value)}
                className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleSlides.map((slide) => {
          const isCurrent = slide.index === activeSlideIndex;
          const project = slide.projectId ? byId.get(slide.projectId) : undefined;
          const displayNum = String(slide.index + 1).padStart(2, '0');
          const gallery = slide.projectId ? PROJECT_GALLERIES[slide.projectId] : undefined;
          const leadShot = gallery?.screenshots[0];

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(slide.index)}
              className={`group flex min-h-[164px] flex-col justify-between overflow-hidden border text-left transition-colors ${
                isCurrent
                  ? 'border-[#1D4ED8] bg-[#EFF6FF]/45'
                  : 'border-[#DCE2EA] bg-white hover:border-[#0F172A]'
              }`}
            >
              <div>
                {leadShot && gallery && (
                  <div
                    className={`aspect-[16/8.6] w-full overflow-hidden border-b border-[#DCE2EA] ${
                      gallery.surface === 'dark' ? 'bg-[#0B1220]' : 'bg-[#EEF2F6]'
                    }`}
                  >
                    <img
                      src={leadShot.src}
                      alt={`${slide.title} — ${leadShot.caption}`}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.03] ${
                        gallery.orientation === 'portrait'
                          ? 'object-contain py-1.5'
                          : 'object-cover object-top'
                      }`}
                    />
                  </div>
                )}

                <div className="p-4 pb-0">
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span className="font-mono tabular-nums">{displayNum}</span>
                    <span>
                      {project
                        ? VERIFICATION_LABELS[project.verificationLevel]
                        : slide.kind === 'cover'
                          ? 'Титульный'
                          : slide.kind === 'ecosystem'
                            ? 'Архитектура'
                            : slide.kind === 'comparison'
                              ? 'Таблица'
                              : slide.kind === 'synergy'
                                ? 'Сценарии'
                                : 'План'}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[#0F172A] group-hover:text-[#1D4ED8]">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                    {slide.subtitle}
                  </p>
                </div>
              </div>

              <div className="mx-4 mb-4 mt-3.5 flex items-center justify-between border-t border-[#DCE2EA] pt-2.5 text-[11px] text-[#64748B]">
                <span>
                  {project ? DOMAIN_LABELS[project.domain] : 'Весь портфель'}
                  {gallery ? ` · ${gallery.screenshots.length} экр.` : ''}
                </span>
                {isCurrent && <span className="font-medium text-[#1D4ED8]">Текущий</span>}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
