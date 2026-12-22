import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DOMAIN_LABELS, PRIORITY_LABELS, VERIFICATION_LABELS } from '../data/projects';
import {
  IntegrationPriority,
  ProjectDomain,
  ProjectRecord,
  VerificationLevel,
} from '../types';
import {
  parseLinesInput,
  parseTechStackInput,
  validateRepoUrl,
} from '../utils/portfolio';

interface ProjectEditModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
  onSave: (projectId: string, patch: Partial<ProjectRecord>) => void;
}

export function ProjectEditModal({ project, onClose, onSave }: ProjectEditModalProps) {
  const [role, setRole] = useState('');
  const [domain, setDomain] = useState<ProjectDomain>('genomics');
  const [verificationLevel, setVerificationLevel] = useState<VerificationLevel>('partial');
  const [priority, setPriority] = useState<IntegrationPriority>(1);
  const [repoUrl, setRepoUrl] = useState('');
  const [confirmedContext, setConfirmedContext] = useState('');
  const [inferredScope, setInferredScope] = useState('');
  const [techStackText, setTechStackText] = useState('');
  const [strengthsText, setStrengthsText] = useState('');
  const [risksText, setRisksText] = useState('');
  const [openQuestionsText, setOpenQuestionsText] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [presenterNotes, setPresenterNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    setRole(project.role);
    setDomain(project.domain);
    setVerificationLevel(project.verificationLevel);
    setPriority(project.priority);
    setRepoUrl(project.repoUrl);
    setConfirmedContext(project.confirmedContext);
    setInferredScope(project.inferredScope);
    setTechStackText(project.techStack.join(', '));
    setStrengthsText(project.strengths.join('\n'));
    setRisksText(project.risks.join('\n'));
    setOpenQuestionsText(project.openQuestions.join('\n'));
    setNextStep(project.nextStep);
    setPresenterNotes(project.presenterNotes);
    setError(null);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!project) return;
    const trimmedRole = role.trim();
    if (!trimmedRole) {
      setError('Краткое описание роли проекта не может быть пустым.');
      return;
    }
    const urlError = validateRepoUrl(repoUrl);
    if (urlError) {
      setError(urlError);
      return;
    }

    onSave(project.id, {
      role: trimmedRole,
      domain,
      verificationLevel,
      priority,
      repoUrl: repoUrl.trim(),
      confirmedContext: confirmedContext.trim(),
      inferredScope: inferredScope.trim(),
      techStack: parseTechStackInput(techStackText),
      strengths: parseLinesInput(strengthsText),
      risks: parseLinesInput(risksText),
      openQuestions: parseLinesInput(openQuestionsText),
      nextStep: nextStep.trim(),
      presenterNotes: presenterNotes.trim(),
      isUserEdited: true,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-project-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden border border-[#DCE2EA] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#DCE2EA] px-6 py-4">
          <div>
            <p className="font-mono text-xs text-[#64748B]">Обогащение карточки проекта</p>
            <h2 id="edit-project-title" className="font-display text-2xl font-semibold text-[#0F172A]">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно редактирования"
            className="rounded-md p-2 text-[#64748B] transition-colors hover:bg-[#F0F3F7] hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5 text-sm">
          {error && (
            <p role="alert" className="border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-xs font-medium text-[#991B1B]">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#3F4B5F]">Направление</span>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as ProjectDomain)}
                className="rounded-md border border-[#C4CDD9] bg-white px-3 py-2 text-sm text-[#0F172A]"
              >
                {Object.entries(DOMAIN_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#3F4B5F]">Уровень данных</span>
              <select
                value={verificationLevel}
                onChange={(e) => setVerificationLevel(e.target.value as VerificationLevel)}
                className="rounded-md border border-[#C4CDD9] bg-white px-3 py-2 text-sm text-[#0F172A]"
              >
                {Object.entries(VERIFICATION_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#3F4B5F]">Приоритет</span>
              <select
                value={priority}
                onChange={(e) => setPriority(Number(e.target.value) as IntegrationPriority)}
                className="rounded-md border border-[#C4CDD9] bg-white px-3 py-2 text-sm text-[#0F172A]"
              >
                {([1, 2, 3] as IntegrationPriority[]).map((p) => (
                  <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Роль проекта</span>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 text-sm text-[#0F172A]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Ссылка на репозиторий</span>
            <input
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/org/repo"
              className="rounded-md border border-[#C4CDD9] px-3 py-2 font-mono text-xs text-[#0F172A]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Подтверждённый контекст (из README / кода)</span>
            <textarea
              rows={3}
              value={confirmedContext}
              onChange={(e) => setConfirmedContext(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 text-sm leading-relaxed text-[#0F172A]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Предполагаемый охват / гипотеза</span>
            <textarea
              rows={2}
              value={inferredScope}
              onChange={(e) => setInferredScope(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 text-sm leading-relaxed text-[#0F172A]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Стек и форматы (через запятую)</span>
            <input
              type="text"
              value={techStackText}
              onChange={(e) => setTechStackText(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 font-mono text-xs text-[#0F172A]"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#3F4B5F]">Сильные стороны (по строке)</span>
              <textarea
                rows={3}
                value={strengthsText}
                onChange={(e) => setStrengthsText(e.target.value)}
                className="rounded-md border border-[#C4CDD9] px-3 py-2 text-xs leading-relaxed text-[#0F172A]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#3F4B5F]">Риски (по строке)</span>
              <textarea
                rows={3}
                value={risksText}
                onChange={(e) => setRisksText(e.target.value)}
                className="rounded-md border border-[#C4CDD9] px-3 py-2 text-xs leading-relaxed text-[#0F172A]"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Открытые вопросы (по строке)</span>
            <textarea
              rows={2}
              value={openQuestionsText}
              onChange={(e) => setOpenQuestionsText(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 text-xs leading-relaxed text-[#0F172A]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Рекомендуемый следующий шаг</span>
            <input
              type="text"
              value={nextStep}
              onChange={(e) => setNextStep(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 text-sm text-[#0F172A]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#3F4B5F]">Заметка докладчика</span>
            <textarea
              rows={2}
              value={presenterNotes}
              onChange={(e) => setPresenterNotes(e.target.value)}
              className="rounded-md border border-[#C4CDD9] px-3 py-2 text-sm text-[#0F172A]"
            />
          </label>

          <div className="flex items-center justify-end gap-3 border-t border-[#DCE2EA] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#C4CDD9] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:border-[#0F172A]"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#1D4ED8] px-5 py-2 text-xs font-medium text-white hover:bg-[#1E40AF]"
            >
              Сохранить изменения
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
