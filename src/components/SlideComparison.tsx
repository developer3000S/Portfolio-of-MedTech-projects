import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import {
  DOMAIN_LABELS,
  PRIORITY_LABELS,
  VERIFICATION_LABELS,
} from '../data/projects';
import { ProjectDomain, ProjectRecord, SortDirection, SortKey } from '../types';
import { filterProjects, sortProjects } from '../utils/portfolio';

interface SlideComparisonProps {
  projects: ProjectRecord[];
  onOpenProject: (projectId: string) => void;
}

const DOMAIN_OPTIONS: { value: ProjectDomain | 'all'; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'quality-audit', label: 'Экспертиза КЭР' },
  { value: 'clinical-ai', label: 'Клинический ИИ' },
  { value: 'pharmacology', label: 'Фармакология' },
  { value: 'automation', label: 'Автоматизация' },
  { value: 'genomics', label: 'Аналитика' },
  { value: 'computational', label: 'R&D' },
];

export function SlideComparison({ projects, onOpenProject }: SlideComparisonProps) {
  const [domain, setDomain] = useState<ProjectDomain | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('priority');
  const [direction, setDirection] = useState<SortDirection>('asc');

  const rows = useMemo(
    () => sortProjects(filterProjects(projects, domain, query), sortKey, direction),
    [projects, domain, query, sortKey, direction],
  );

  function toggleSort(nextKey: SortKey) {
    if (sortKey === nextKey) {
      setDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(nextKey);
      setDirection('asc');
    }
  }

  function renderSortIcon(key: SortKey) {
    if (sortKey !== key) return null;
    return direction === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
    );
  }

  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-6 py-2 md:py-4">
      <div className="flex flex-col gap-2 border-b border-[#DCE2EA] pb-5">
        <p className="font-mono text-xs text-[#64748B]">Сводный анализ портфеля</p>
        <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] text-[#0F172A]">
          Сравнительная матрица проектов
        </h2>
        <p className="max-w-2xl text-sm text-[#3F4B5F]">
          Сопоставление доменов, уровня подтверждения публичных данных, приоритета интеграции и
          ключевых связей внутри экосистемы. Нажмите на проект для перехода к подробному слайду.
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Фильтр по направлению"
          className="flex flex-wrap items-center gap-1 rounded-md bg-[#F0F3F7] p-1"
        >
          {DOMAIN_OPTIONS.map((opt) => {
            const active = domain === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDomain(opt.value)}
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

        <label className="relative flex w-full items-center lg:w-72">
          <span className="sr-only">Поиск по проектам</span>
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по проекту или стеку..."
            className="w-full rounded-md border border-[#C4CDD9] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8]"
          />
        </label>
      </div>

      <div className="overflow-x-auto border border-[#DCE2EA] bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#DCE2EA] bg-[#F7F8FA] text-xs font-medium text-[#64748B]">
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort('name')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#0F172A]"
                >
                  Проект {renderSortIcon('name')}
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort('domain')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#0F172A]"
                >
                  Направление {renderSortIcon('domain')}
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort('verificationLevel')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#0F172A]"
                >
                  Уровень данных {renderSortIcon('verificationLevel')}
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleSort('priority')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#0F172A]"
                >
                  Приоритет {renderSortIcon('priority')}
                </button>
              </th>
              <th className="px-4 py-3.5">Слой</th>
              <th className="px-4 py-3.5">Связи</th>
              <th className="px-4 py-3.5">Основная роль</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE2EA]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-[#64748B]">
                  По заданному фильтру проекты не найдены.
                </td>
              </tr>
            ) : (
              rows.map((project) => (
                <tr key={project.id} className="transition-colors hover:bg-[#F7F8FA]">
                  <td className="px-4 py-4 font-medium text-[#0F172A]">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="text-left font-semibold text-[#1D4ED8] underline-offset-4 hover:underline"
                    >
                      {project.name}
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-[#3F4B5F]">
                    {DOMAIN_LABELS[project.domain]}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-xs font-medium">
                    <span
                      className={
                        project.verificationLevel === 'confirmed'
                          ? 'text-[#0F766E]'
                          : project.verificationLevel === 'partial'
                            ? 'text-[#1D4ED8]'
                            : 'text-[#A16207]'
                      }
                    >
                      {VERIFICATION_LABELS[project.verificationLevel]}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-xs tabular-nums text-[#3F4B5F]">
                    {PRIORITY_LABELS[project.priority]}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs tabular-nums text-[#3F4B5F]">
                    0{project.layer}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs tabular-nums text-[#3F4B5F]">
                    {project.relatedIds.length}
                  </td>
                  <td className="max-w-xs px-4 py-4 text-xs leading-relaxed text-[#3F4B5F]">
                    {project.role}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-xs tabular-nums text-[#64748B]">
        Показано проектов: {rows.length} из {projects.length}
      </p>
    </section>
  );
}
