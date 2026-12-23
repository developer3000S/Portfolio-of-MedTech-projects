import { ArrowUpRight, Download, Loader2, Pencil } from 'lucide-react';
import {
  DOMAIN_LABELS,
  PRIORITY_LABELS,
  VERIFICATION_LABELS,
} from '../data/projects';
import { PROJECT_GALLERIES } from '../data/screenshots';
import { ProjectRecord } from '../types';
import { ProjectDiagram } from './ProjectDiagram';
import { SafeImage } from './SafeImage';
import { ScreenshotShowcase } from './ScreenshotShowcase';

interface SlideProjectDetailProps {
  project: ProjectRecord;
  allProjects: ProjectRecord[];
  slideNumber: string;
  isAdmin: boolean;
  isExportingPptx: boolean;
  onEdit: (project: ProjectRecord) => void;
  onExportPptx: () => void;
  onJumpToProject: (projectId: string) => void;
}

export function SlideProjectDetail({
  project,
  allProjects,
  slideNumber,
  isAdmin,
  isExportingPptx,
  onEdit,
  onExportPptx,
  onJumpToProject,
}: SlideProjectDetailProps) {
  const statusColor =
    project.verificationLevel === 'confirmed'
      ? 'text-[#0F766E]'
      : project.verificationLevel === 'partial'
        ? 'text-[#1D4ED8]'
        : 'text-[#A16207]';

  const related = project.relatedIds
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is ProjectRecord => Boolean(p));

  const gallery = PROJECT_GALLERIES[project.id];

  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-6 py-2 md:py-4">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE2EA] pb-5">
        <div className="min-w-0 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B]">
            <span className="font-mono tabular-nums">{slideNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{DOMAIN_LABELS[project.domain]}</span>
            <span aria-hidden="true">·</span>
            <span className={`font-medium ${statusColor}`}>
              {VERIFICATION_LABELS[project.verificationLevel]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PRIORITY_LABELS[project.priority]}</span>
            {gallery && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#3F4B5F]">
                  {gallery.screenshots.length} экранов
                </span>
              </>
            )}
            {project.isUserEdited && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#0F766E]">Обновлено вами</span>
              </>
            )}
          </div>

          <h2 className="mt-2.5 break-words font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-tight tracking-[-0.02em] text-[#0F172A]">
            {project.name}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#3F4B5F]">{project.role}</p>
        </div>

        {isAdmin && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#C4CDD9] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
              >
                Репозиторий
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onExportPptx}
              disabled={isExportingPptx}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#1D4ED8]/40 bg-white px-4 py-2 text-xs font-medium text-[#1D4ED8] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isExportingPptx ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isExportingPptx ? 'Экспорт...' : 'Экспорт'}
            </button>
            <button
              type="button"
              onClick={() => onEdit(project)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Редактировать данные
            </button>
          </div>
        )}
      </div>

      {gallery && (
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ScreenshotShowcase projectName={project.name} gallery={gallery} />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="overflow-hidden border border-[#DCE2EA] bg-white">
              <div className="border-b border-[#DCE2EA] px-4 py-2.5">
                <p className="font-mono text-xs font-medium text-[#64748B]">
                  Архитектура потока данных
                </p>
              </div>
              <div className="aspect-[420/220] w-full bg-[#F0F3F7]">
                <ProjectDiagram project={project} />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 border border-[#DCE2EA] bg-white p-4 text-sm">
              <div>
                <p className="text-xs text-[#64748B]">Целевая аудитория</p>
                <p className="mt-1 leading-relaxed text-[#0F172A]">{project.targetUsers}</p>
              </div>
              {related.length > 0 && (
                <div className="border-t border-[#DCE2EA] pt-3">
                  <p className="text-[11px] text-[#64748B]">Связанные проекты</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                    {related.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onJumpToProject(rel.id)}
                        className="font-mono text-xs font-medium text-[#1D4ED8] underline-offset-4 hover:underline"
                      >
                        {rel.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-6 border border-[#DCE2EA] bg-white p-6 md:grid-cols-2">
            <div className="min-w-0">
              <h3 className="font-mono text-xs font-medium text-[#0F766E]">
                01. Подтверждённый контекст
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0F172A] [overflow-wrap:anywhere]">
                {project.confirmedContext}
              </p>
            </div>
            <div className="min-w-0 border-t border-[#DCE2EA] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <h3 className="font-mono text-xs font-medium text-[#64748B]">
                02. Открытые зоны / границы
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3F4B5F] [overflow-wrap:anywhere]">
                {project.inferredScope}
              </p>
            </div>
          </div>

          {project.keyModules && project.keyModules.length > 0 && (
            <div className="border border-[#DCE2EA] bg-white p-6">
              <h3 className="font-mono text-xs font-medium text-[#1D4ED8]">
                Подтверждённые модули системы
              </h3>
              <dl className="mt-3 divide-y divide-[#DCE2EA]">
                {project.keyModules.map((mod) => (
                  <div
                    key={mod.title}
                    className="grid grid-cols-1 gap-1 py-2.5 text-sm sm:grid-cols-[200px_1fr] sm:gap-4"
                  >
                    <dt className="font-medium text-[#0F172A]">{mod.title}</dt>
                    <dd className="text-xs leading-relaxed text-[#3F4B5F]">{mod.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 border-b border-[#DCE2EA] pb-6 md:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold text-[#0F172A]">Сильные стороны</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3F4B5F]">
                {project.strengths.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-[#0F766E]">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#0F172A]">Ключевые риски</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3F4B5F]">
                {project.risks.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-[#A16207]">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#0F172A]">Вопросы для аудита</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#3F4B5F]">
                {project.openQuestions.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-[#1D4ED8]">?</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs text-[#64748B]">Рекомендуемый следующий шаг</p>
            <p className="text-base font-medium leading-relaxed text-[#0F172A]">
              {project.nextStep}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          {!gallery && (
            <div className="overflow-hidden border border-[#DCE2EA] bg-white">
              {project.imagePath ? (
                <SafeImage
                  src={project.imagePath}
                  alt={project.imageAlt ?? project.name}
                  className="aspect-[4/3] w-full object-cover"
                  fallbackTitle={project.name}
                />
              ) : (
                <div className="aspect-[420/220] w-full bg-[#F0F3F7]">
                  <ProjectDiagram project={project} />
                </div>
              )}
            </div>
          )}

          <dl className="divide-y divide-[#DCE2EA] border border-[#DCE2EA] bg-white px-5 text-sm">
            {!gallery && (
              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Целевая аудитория</dt>
                <dd className="mt-1 text-[#0F172A]">{project.targetUsers}</dd>
              </div>
            )}
            <div className="py-3.5">
              <dt className="text-xs text-[#64748B]">
                {project.verificationLevel === 'confirmed'
                  ? 'Подтверждённый технологический стек'
                  : 'Предполагаемый стек и форматы'}
              </dt>
              <dd className="mt-1 font-mono text-xs leading-relaxed text-[#3F4B5F]">
                {project.techStack.join(' · ')}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-[#64748B]">Поток данных</dt>
              <dd className="mt-1 text-[#0F172A]">
                <span className="text-[#64748B]">Вход: </span>
                {project.inputs}
              </dd>
              <dd className="mt-1 text-[#0F172A]">
                <span className="text-[#64748B]">Выход: </span>
                {project.outputs}
              </dd>
            </div>
            {project.presenterNotes && (
              <div className="py-3.5">
                <dt className="text-xs text-[#64748B]">Заметка для выступления</dt>
                <dd className="mt-1 italic leading-relaxed text-[#3F4B5F]">
                  {project.presenterNotes}
                </dd>
              </div>
            )}
          </dl>

          {!gallery && related.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748B]">
              <span>Связанные проекты:</span>
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onJumpToProject(rel.id)}
                  className="font-mono font-medium text-[#1D4ED8] underline-offset-4 hover:underline"
                >
                  {rel.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
