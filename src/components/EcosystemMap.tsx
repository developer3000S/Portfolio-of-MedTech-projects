import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DOMAIN_LABELS, VERIFICATION_LABELS } from '../data/projects';
import { ProjectRecord } from '../types';

interface EcosystemMapProps {
  projects: ProjectRecord[];
  onOpenProjectSlide: (projectId: string) => void;
}

const NODE_POSITIONS: Record<string, { x: number; y: number; w: number; h: number }> = {
  'anfisa-qc': { x: 40, y: 92, w: 172, h: 64 },
  'qms-as-rue': { x: 40, y: 204, w: 172, h: 64 },
  'anfisa-medical-assistant': { x: 282, y: 92, w: 184, h: 64 },
  'medassist-ai': { x: 282, y: 204, w: 184, h: 64 },
  drugchecker: { x: 530, y: 58, w: 170, h: 64 },
  'evogen-analytics': { x: 530, y: 148, w: 170, h: 64 },
  qwanthorus: { x: 530, y: 238, w: 170, h: 64 },
  'medical-free-data': { x: 752, y: 92, w: 168, h: 64 },
  'form-filling-tool': { x: 752, y: 204, w: 168, h: 64 },
};

const EDGES: { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: 'anfisa-qc', to: 'qms-as-rue', label: 'КЭР / ВКК' },
  { from: 'anfisa-qc', to: 'anfisa-medical-assistant', label: 'FHIR / Протоколы' },
  { from: 'qms-as-rue', to: 'anfisa-medical-assistant', dashed: true },
  { from: 'anfisa-medical-assistant', to: 'drugchecker', dashed: true },
  { from: 'medassist-ai', to: 'drugchecker', dashed: true },
  { from: 'drugchecker', to: 'medical-free-data', dashed: true },
  { from: 'anfisa-medical-assistant', to: 'form-filling-tool', dashed: true },
  { from: 'evogen-analytics', to: 'qwanthorus', dashed: true },
];

export function EcosystemMap({ projects, onOpenProjectSlide }: EcosystemMapProps) {
  const [selectedId, setSelectedId] = useState<string>('anfisa-qc');
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];

  const relatedSet = new Set(selected?.relatedIds ?? []);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div className="border border-[#DCE2EA] bg-white p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#64748B]">
          <span>Интерактивная схема: нажмите на узел для изучения связей</span>
          <span className="font-mono">Сплошная — общая линейка · Пунктир — потенциал интеграции</span>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 960 330"
            className="h-auto w-full min-w-[680px]"
            role="img"
            aria-label="Архитектурная карта девяти проектов портфеля"
          >
            <g className="text-[10px]" fontFamily="IBM Plex Mono" fill="#64748B">
              <text x="126" y="34" textAnchor="middle">01. Экспертиза и КЭР</text>
              <text x="374" y="34" textAnchor="middle">02. Клинический ИИ</text>
              <text x="615" y="34" textAnchor="middle">03. Фармакобезопасность и R&amp;D</text>
              <text x="836" y="34" textAnchor="middle">04. Защита и автоматизация</text>
            </g>

            <g stroke="#E2E8F0" strokeWidth="1">
              <line x1="247" y1="48" x2="247" y2="312" />
              <line x1="501" y1="48" x2="501" y2="312" />
              <line x1="723" y1="48" x2="723" y2="312" />
            </g>

            {EDGES.map((edge) => {
              const from = NODE_POSITIONS[edge.from];
              const to = NODE_POSITIONS[edge.to];
              if (!from || !to) return null;

              const isHighlighted = edge.from === selectedId || edge.to === selectedId;
              const isVertical = from.x === to.x;
              const startX = isVertical ? from.x + from.w / 2 : from.x + from.w;
              const startY = isVertical ? from.y + from.h : from.y + from.h / 2;
              const endX = isVertical ? to.x + to.w / 2 : to.x;
              const endY = isVertical ? to.y : to.y + to.h / 2;

              const midX = (startX + endX) / 2;
              const pathD =
                startX === endX
                  ? `M ${startX} ${startY} L ${endX} ${endY}`
                  : edge.from === 'anfisa-medical-assistant' && edge.to === 'form-filling-tool'
                    ? `M ${startX} ${startY} C ${startX + 44} ${startY}, ${startX + 26} 314, 615 314 C 718 314, ${endX - 42} ${endY}, ${endX} ${endY}`
                    : `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={pathD}
                  fill="none"
                  stroke={isHighlighted ? '#1D4ED8' : '#CBD5E1'}
                  strokeWidth={isHighlighted ? 2.2 : 1.3}
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                />
              );
            })}

            {projects.map((project) => {
              const pos = NODE_POSITIONS[project.id];
              if (!pos) return null;
              const isSelected = project.id === selectedId;
              const isRelated = relatedSet.has(project.id);
              const isHypothesis = project.verificationLevel === 'hypothesis';

              return (
                <g
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Выбрать проект ${project.name}`}
                  onClick={() => setSelectedId(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(project.id);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width={pos.w}
                    height={pos.h}
                    rx="4"
                    fill={isSelected ? '#0F172A' : '#FFFFFF'}
                    stroke={isSelected ? '#0F172A' : isRelated ? '#1D4ED8' : '#CBD5E1'}
                    strokeWidth={isSelected || isRelated ? 1.8 : 1.1}
                    strokeDasharray={!isSelected && isHypothesis ? '4 3' : undefined}
                  />
                  <text
                    x={pos.x + 14}
                    y={pos.y + 26}
                    fill={isSelected ? '#FFFFFF' : '#0F172A'}
                    fontFamily="IBM Plex Sans"
                    fontSize="12.5"
                    fontWeight="600"
                  >
                    {project.shortTitle}
                  </text>
                  <text
                    x={pos.x + 14}
                    y={pos.y + 46}
                    fill={isSelected ? '#CBD5E1' : '#64748B'}
                    fontFamily="IBM Plex Mono"
                    fontSize="10"
                  >
                    {VERIFICATION_LABELS[project.verificationLevel]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {selected && (
        <aside className="flex flex-col gap-5 border border-[#DCE2EA] bg-white p-6">
          <div>
            <p className="text-xs text-[#64748B]">
              {DOMAIN_LABELS[selected.domain]}
              <span aria-hidden="true"> · </span>
              {VERIFICATION_LABELS[selected.verificationLevel]}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F172A]">
              {selected.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#3F4B5F]">{selected.role}</p>
          </div>

          <div className="border-t border-[#DCE2EA] pt-4 text-sm">
            <p className="text-xs font-medium text-[#64748B]">Вход</p>
            <p className="mt-1 text-[#0F172A]">{selected.inputs}</p>
            <p className="mt-3 text-xs font-medium text-[#64748B]">Выход</p>
            <p className="mt-1 text-[#0F172A]">{selected.outputs}</p>
          </div>

          <div className="border-t border-[#DCE2EA] pt-4">
            <button
              type="button"
              onClick={() => onOpenProjectSlide(selected.id)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              Открыть слайд проекта
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
