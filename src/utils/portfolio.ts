import {
  PortfolioExportPayload,
  ProjectDomain,
  ProjectRecord,
  SlideDefinition,
  SortDirection,
  SortKey,
  VerificationLevel,
} from '../types';

export const STORAGE_KEY = 'medtech_portfolio_presentation_v13';

const VERIFICATION_RANK: Record<VerificationLevel, number> = {
  confirmed: 1,
  partial: 2,
  hypothesis: 3,
};

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  if (Number.isNaN(index)) return 0;
  return Math.max(0, Math.min(totalSlides - 1, Math.trunc(index)));
}

export function buildSlides(projects: ProjectRecord[]): SlideDefinition[] {
  const slides: SlideDefinition[] = [
    {
      id: 'cover',
      index: 0,
      kind: 'cover',
      title: 'Портфель биомедицинских и ИИ-проектов',
      subtitle: 'Аналитический обзор, карта экосистемы и дорожная карта интеграции',
    },
    {
      id: 'ecosystem',
      index: 1,
      kind: 'ecosystem',
      title: 'Архитектура экосистемы',
      subtitle: 'Четыре технологических слоя и потоки данных между проектами',
    },
  ];

  for (const project of projects) {
    slides.push({
      id: `project-${project.id}`,
      index: slides.length,
      kind: 'project',
      title: project.name,
      subtitle: project.role,
      projectId: project.id,
      domain: project.domain,
    });
  }

  slides.push(
    {
      id: 'comparison',
      index: slides.length,
      kind: 'comparison',
      title: 'Сравнительная матрица портфеля',
      subtitle: 'Прозрачность данных, технологическая роль и приоритеты интеграции',
    },
    {
      id: 'synergy',
      index: slides.length + 1,
      kind: 'synergy',
      title: 'Сквозные клинические сценарии',
      subtitle: 'Как проекты усиливают друг друга в реальных рабочих процессах',
    },
    {
      id: 'roadmap',
      index: slides.length + 2,
      kind: 'roadmap',
      title: 'Дорожная карта и дальнейшие шаги',
      subtitle: 'От аудита закрытых репозиториев к единому проверенному конвейеру',
    },
  );

  return slides;
}

export function filterProjects(
  projects: ProjectRecord[],
  domain: ProjectDomain | 'all',
  query: string,
): ProjectRecord[] {
  const normalized = query.trim().toLowerCase();
  return projects.filter((project) => {
    if (domain !== 'all' && project.domain !== domain) return false;
    if (!normalized) return true;
    const haystack = [
      project.name,
      project.role,
      project.confirmedContext,
      project.inferredScope,
      project.targetUsers,
      ...project.techStack,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function sortProjects(
  projects: ProjectRecord[],
  sortKey: SortKey,
  direction: SortDirection,
): ProjectRecord[] {
  const multiplier = direction === 'asc' ? 1 : -1;
  return [...projects].sort((a, b) => {
    let diff = 0;
    if (sortKey === 'name') {
      diff = a.name.localeCompare(b.name, 'ru');
    } else if (sortKey === 'domain') {
      diff = a.domain.localeCompare(b.domain, 'ru');
    } else if (sortKey === 'verificationLevel') {
      diff = VERIFICATION_RANK[a.verificationLevel] - VERIFICATION_RANK[b.verificationLevel];
    } else if (sortKey === 'priority') {
      diff = a.priority - b.priority;
    }
    if (diff === 0) {
      return a.name.localeCompare(b.name, 'ru');
    }
    return diff * multiplier;
  });
}

export interface PortfolioStats {
  total: number;
  confirmed: number;
  partial: number;
  hypothesis: number;
  priorityOne: number;
  userEdited: number;
  readinessPercent: number;
  byDomain: Record<ProjectDomain, number>;
}

export function computePortfolioStats(projects: ProjectRecord[]): PortfolioStats {
  const byDomain: Record<ProjectDomain, number> = {
    'quality-audit': 0,
    genomics: 0,
    'clinical-ai': 0,
    pharmacology: 0,
    automation: 0,
    computational: 0,
  };

  let confirmed = 0;
  let partial = 0;
  let hypothesis = 0;
  let priorityOne = 0;
  let userEdited = 0;

  for (const project of projects) {
    byDomain[project.domain] += 1;
    if (project.verificationLevel === 'confirmed') confirmed += 1;
    else if (project.verificationLevel === 'partial') partial += 1;
    else hypothesis += 1;

    if (project.priority === 1) priorityOne += 1;
    if (project.isUserEdited) userEdited += 1;
  }

  const total = projects.length;
  const weightedScore = confirmed * 1 + partial * 0.5;
  const readinessPercent = total === 0 ? 0 : Math.round((weightedScore / total) * 100);

  return {
    total,
    confirmed,
    partial,
    hypothesis,
    priorityOne,
    userEdited,
    readinessPercent,
    byDomain,
  };
}

export function validateRepoUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return 'Ссылка должна начинаться с https:// или http://';
    }
    return null;
  } catch {
    return 'Введите корректный URL (например, https://github.com/org/repo)';
  }
}

export function parseTechStackInput(raw: string): string[] {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);
}

export function parseLinesInput(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 10);
}

export function serializePortfolioExport(
  projects: ProjectRecord[],
  exportedAt: string = new Date().toISOString(),
): string {
  const payload: PortfolioExportPayload = {
    schemaVersion: 1,
    exportedAt,
    projects,
  };
  return JSON.stringify(payload, null, 2);
}

const VALID_DOMAINS = new Set<ProjectDomain>([
  'quality-audit',
  'genomics',
  'clinical-ai',
  'pharmacology',
  'automation',
  'computational',
]);

const VALID_VERIFICATION = new Set<VerificationLevel>(['confirmed', 'partial', 'hypothesis']);

export function mergeSavedProjects(
  defaults: ProjectRecord[],
  rawJson: string | null,
): { projects: ProjectRecord[]; restored: boolean; error: string | null } {
  if (!rawJson) {
    return { projects: defaults, restored: false, error: null };
  }
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    const candidateList = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as { projects?: unknown }).projects)
        ? (parsed as { projects: unknown[] }).projects
        : null;

    if (!candidateList) {
      return { projects: defaults, restored: false, error: 'Некорректный формат JSON: ожидается список projects.' };
    }

    const byId = new Map<string, Partial<ProjectRecord>>();
    for (const item of candidateList) {
      if (item && typeof item === 'object' && typeof (item as { id?: unknown }).id === 'string') {
        byId.set((item as { id: string }).id, item as Partial<ProjectRecord>);
      }
    }

    const merged = defaults.map((base) => {
      const override = byId.get(base.id);
      if (!override) return base;

      const domain =
        override.domain && VALID_DOMAINS.has(override.domain) ? override.domain : base.domain;
      const verificationLevel =
        override.verificationLevel && VALID_VERIFICATION.has(override.verificationLevel)
          ? override.verificationLevel
          : base.verificationLevel;
      const priority =
        override.priority === 1 || override.priority === 2 || override.priority === 3
          ? override.priority
          : base.priority;

      return {
        ...base,
        domain,
        verificationLevel,
        priority,
        role: typeof override.role === 'string' && override.role.trim() ? override.role.trim() : base.role,
        confirmedContext:
          typeof override.confirmedContext === 'string' ? override.confirmedContext : base.confirmedContext,
        inferredScope: typeof override.inferredScope === 'string' ? override.inferredScope : base.inferredScope,
        targetUsers: typeof override.targetUsers === 'string' ? override.targetUsers : base.targetUsers,
        techStack: Array.isArray(override.techStack)
          ? override.techStack.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          : base.techStack,
        strengths: Array.isArray(override.strengths)
          ? override.strengths.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          : base.strengths,
        risks: Array.isArray(override.risks)
          ? override.risks.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          : base.risks,
        openQuestions: Array.isArray(override.openQuestions)
          ? override.openQuestions.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          : base.openQuestions,
        nextStep: typeof override.nextStep === 'string' ? override.nextStep : base.nextStep,
        repoUrl:
          typeof override.repoUrl === 'string' && !validateRepoUrl(override.repoUrl)
            ? override.repoUrl.trim()
            : base.repoUrl,
        presenterNotes:
          typeof override.presenterNotes === 'string' ? override.presenterNotes : base.presenterNotes,
        isUserEdited: Boolean(override.isUserEdited),
      };
    });

    return { projects: merged, restored: true, error: null };
  } catch {
    return { projects: defaults, restored: false, error: 'Не удалось прочитать JSON-файл.' };
  }
}
