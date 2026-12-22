export type ProjectDomain =
  | 'quality-audit'
  | 'clinical-ai'
  | 'pharmacology'
  | 'automation'
  | 'genomics'
  | 'computational';

export type VerificationLevel = 'partial' | 'hypothesis' | 'confirmed';

export type IntegrationPriority = 1 | 2 | 3;

export type PresentationView = 'slides' | 'overview' | 'comparison' | 'roadmap';

export type SlideKind = 'cover' | 'ecosystem' | 'project' | 'comparison' | 'synergy' | 'roadmap';

export interface ProjectRecord {
  id: string;
  name: string;
  shortTitle: string;
  domain: ProjectDomain;
  verificationLevel: VerificationLevel;
  priority: IntegrationPriority;
  layer: 1 | 2 | 3 | 4;
  role: string;
  confirmedContext: string;
  inferredScope: string;
  keyModules?: { title: string; detail: string }[];
  targetUsers: string;
  techStack: string[];
  inputs: string;
  outputs: string;
  strengths: string[];
  risks: string[];
  openQuestions: string[];
  nextStep: string;
  relatedIds: string[];
  repoUrl: string;
  presenterNotes: string;
  imagePath?: string;
  imageAlt?: string;
  diagramType: 'qc-funnel' | 'qms-sla' | 'assistant-bridge' | 'evogen-curves' | 'qwanthorus-node' | 'drug-matrix' | 'triage-flow' | 'form-pipeline' | 'deid-vault';
  isUserEdited?: boolean;
}

export interface SlideDefinition {
  id: string;
  index: number;
  kind: SlideKind;
  title: string;
  subtitle: string;
  projectId?: string;
  domain?: ProjectDomain;
}

export interface ClinicalScenario {
  id: string;
  title: string;
  summary: string;
  steps: {
    projectId: string;
    action: string;
    handoff: string;
  }[];
  outcome: string;
}

export interface RoadmapPhase {
  id: string;
  order: string;
  title: string;
  timeframe: string;
  objective: string;
  deliverables: string[];
  projectIds: string[];
}

export type SortKey = 'name' | 'domain' | 'verificationLevel' | 'priority';
export type SortDirection = 'asc' | 'desc';

export interface PortfolioExportPayload {
  schemaVersion: number;
  exportedAt: string;
  projects: ProjectRecord[];
}
