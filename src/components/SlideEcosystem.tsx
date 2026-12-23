import { ProjectRecord } from '../types';
import { EcosystemMap } from './EcosystemMap';

interface SlideEcosystemProps {
  projects: ProjectRecord[];
  onOpenProject: (projectId: string) => void;
}

export function SlideEcosystem({ projects, onOpenProject }: SlideEcosystemProps) {
  return (
    <section className="slide-enter mx-auto flex w-full max-w-[1240px] flex-col gap-5 py-1 md:py-2">
      <div className="flex flex-col gap-1.5 border-b border-[#DCE2EA] pb-4">
        <p className="font-mono text-xs text-[#64748B]">Слайд 02 / 14 · Архитектурный каркас</p>
        <h2 className="font-display text-[clamp(1.8rem,2.7vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#0F172A]">
          Четыре слоя единой экосистемы
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[#3F4B5F]">
          Девять проектов выстраиваются вокруг ядра КЭР, безопасности и 152-ФЗ (<span className="font-mono text-[#0F172A]">ANFISA-QC</span>,{' '}
          <span className="font-mono text-[#0F172A]">QMS-AS-RUE</span> и{' '}
          <span className="font-mono text-[#0F172A]">MedicalFreeData</span>): от обезличивания и регистрации событий к ИИ-ассистентам, фармакобезопасности и R&amp;D.
        </p>
      </div>

      <EcosystemMap projects={projects} onOpenProjectSlide={onOpenProject} />

      <div className="grid grid-cols-1 gap-5 border-t border-[#DCE2EA] pt-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-xs text-[#1D4ED8]">Слой 01</p>
          <h3 className="mt-1 text-sm font-semibold text-[#0F172A]">Экспертиза КЭР и качество</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            ANFISA-QC (КИЛИ/ВК) и QMS-AS-RUE (АС РНС, SLA, RCA/CAPA).
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-[#1D4ED8]">Слой 02</p>
          <h3 className="mt-1 text-sm font-semibold text-[#0F172A]">Клинический ИИ</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            MedAssist-AI (офлайн Android, Kotlin, Vosk/LiteRT) и Anfisa_Medical_assistant (CPS, 4 комиссии, FHIR JSON).
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-[#1D4ED8]">Слой 03</p>
          <h3 className="mt-1 text-sm font-semibold text-[#0F172A]">Фармакобезопасность и R&amp;D</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            DrugChecker (RxNorm/ATC, Beers 2023, CYP450), EvoGen-Analytics (Evo 2, NGL.js, ВОЗ/HHS) и Qwanthorus (МГУ, Three.js).
          </p>
        </div>
        <div>
          <p className="font-mono text-xs text-[#1D4ED8]">Слой 04</p>
          <h3 className="mt-1 text-sm font-semibold text-[#0F172A]">Защита и автоматизация</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            MedicalFreeData (152/323-ФЗ, OCR, AES-256-GCM) и Form-Filling-Tool- (Заполняшка ЦРБ, Squid).
          </p>
        </div>
      </div>
    </section>
  );
}
