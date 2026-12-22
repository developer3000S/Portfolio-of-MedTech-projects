import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLINICAL_SCENARIOS, VERIFICATION_LABELS } from '../data/projects';
import { ProjectRecord } from '../types';

interface SlideSynergyProps {
  projects: ProjectRecord[];
  onOpenProject: (projectId: string) => void;
}

export function SlideSynergy({ projects, onOpenProject }: SlideSynergyProps) {
  const [scenarioId, setScenarioId] = useState<string>(CLINICAL_SCENARIOS[0].id);
  const scenario = CLINICAL_SCENARIOS.find((s) => s.id === scenarioId) ?? CLINICAL_SCENARIOS[0];
  const byId = new Map(projects.map((p) => [p.id, p]));

  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-8 py-2 md:py-4">
      <div className="flex flex-col gap-2 border-b border-[#DCE2EA] pb-5">
        <p className="font-mono text-xs text-[#64748B]">Интеграция и синергия</p>
        <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] text-[#0F172A]">
          Сквозные клинические сценарии
        </h2>
        <p className="max-w-2xl text-sm text-[#3F4B5F]">
          Выберите рабочий процесс, чтобы увидеть, как модули передают данные друг другу и где
          возникает основной синергетический эффект портфеля.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Выбор сценария"
        className="flex flex-wrap gap-2 border-b border-[#DCE2EA] pb-4"
      >
        {CLINICAL_SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setScenarioId(item.id)}
              className={`rounded-md border px-4 py-2 text-left text-sm font-medium transition-colors ${
                active
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-[#DCE2EA] bg-white text-[#3F4B5F] hover:border-[#0F172A] hover:text-[#0F172A]'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-6">
        <p className="max-w-3xl text-base leading-relaxed text-[#3F4B5F]">{scenario.summary}</p>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {scenario.steps.map((step, idx) => {
            const project = byId.get(step.projectId);
            if (!project) return null;
            return (
              <li
                key={`${scenario.id}-${idx}-${step.projectId}`}
                className="flex flex-col justify-between gap-5 border border-[#DCE2EA] bg-white p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[#64748B]">
                    <span className="font-mono tabular-nums">Шаг 0{idx + 1}</span>
                    <span>{VERIFICATION_LABELS[project.verificationLevel]}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0F172A]">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3F4B5F]">{step.action}</p>
                </div>

                <div className="border-t border-[#DCE2EA] pt-3.5">
                  <p className="text-[11px] text-[#64748B]">Передаваемый результат</p>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-[#0F172A]">
                    {step.handoff}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                  >
                    Подробнее о модуле
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-col gap-1 border-y border-[#DCE2EA] bg-white px-6 py-5 md:flex-row md:items-center md:justify-between">
          <span className="font-mono text-xs text-[#64748B]">Ожидаемый эффект сценария</span>
          <p className="text-sm font-medium text-[#0F172A]">{scenario.outcome}</p>
        </div>
      </div>
    </section>
  );
}
