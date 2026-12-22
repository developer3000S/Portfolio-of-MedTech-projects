import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { ProjectGalleryMeta } from '../data/screenshots';
import { ScreenshotLightbox } from './ScreenshotLightbox';

interface ScreenshotShowcaseProps {
  projectName: string;
  gallery: ProjectGalleryMeta;
}

export function ScreenshotShowcase({ projectName, gallery }: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxIndex(null);
  }, [projectName]);

  const { screenshots, orientation, surface } = gallery;
  const total = screenshots.length;
  const safeIndex = Math.min(activeIndex, total - 1);
  const current = screenshots[safeIndex];
  const counter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  const frameBg = surface === 'dark' ? 'bg-[#0B1220]' : 'bg-[#EEF2F6]';
  const prevIdx = (safeIndex - 1 + total) % total;
  const nextIdx = (safeIndex + 1) % total;

  return (
    <>
      <div className="flex flex-col border border-[#DCE2EA] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE2EA] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#64748B]">
            <span className="shrink-0 font-mono font-semibold text-[#0F172A]">
              Скриншоты интерфейса
            </span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0 font-mono tabular-nums">{counter}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden truncate text-[#3F4B5F] sm:inline">{current.caption}</span>
          </div>

          <div className="no-print flex shrink-0 items-center gap-1.5">
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIndex(prevIdx)}
                  aria-label="Предыдущий скриншот"
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE2EA] bg-white text-[#3F4B5F] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(nextIdx)}
                  aria-label="Следующий скриншот"
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE2EA] bg-white text-[#3F4B5F] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setLightboxIndex(safeIndex)}
              className="inline-flex h-7 items-center gap-1.5 rounded border border-[#C4CDD9] bg-white px-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Увеличить</span>
            </button>
          </div>
        </div>

        {orientation === 'portrait' ? (
          <div className={`relative flex items-center justify-center gap-4 px-4 py-5 md:gap-6 md:px-6 ${frameBg}`}>
            {total > 2 && (
              <button
                type="button"
                onClick={() => setActiveIndex(prevIdx)}
                aria-label={`Перейти к скриншоту ${prevIdx + 1}`}
                className="hidden h-[320px] shrink-0 overflow-hidden rounded-md border border-white/15 opacity-55 transition-all hover:opacity-85 sm:block"
              >
                <img
                  src={screenshots[prevIdx].src}
                  alt={`${projectName} — ${screenshots[prevIdx].caption}`}
                  className="h-full w-auto object-contain"
                />
              </button>
            )}

            <button
              type="button"
              onClick={() => setLightboxIndex(safeIndex)}
              aria-label={`Открыть скриншот ${projectName} на весь экран`}
              className="group relative h-[360px] shrink-0 overflow-hidden rounded-md border-2 border-[#3B82F6]/80 bg-[#0B1220] shadow-lg transition-transform hover:scale-[1.01] md:h-[380px]"
            >
              <img
                src={current.src}
                alt={`${projectName} — ${current.caption}`}
                className="h-full w-auto object-contain"
              />
            </button>

            {total > 1 && (
              <button
                type="button"
                onClick={() => setActiveIndex(nextIdx)}
                aria-label={`Перейти к скриншоту ${nextIdx + 1}`}
                className="hidden h-[320px] shrink-0 overflow-hidden rounded-md border border-white/15 opacity-55 transition-all hover:opacity-85 sm:block"
              >
                <img
                  src={screenshots[nextIdx].src}
                  alt={`${projectName} — ${screenshots[nextIdx].caption}`}
                  className="h-full w-auto object-contain"
                />
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setLightboxIndex(safeIndex)}
            aria-label={`Открыть скриншот ${projectName} на весь экран`}
            className={`group relative block aspect-[16/8.2] w-full overflow-hidden p-2 md:p-3 ${frameBg}`}
          >
            <img
              src={current.src}
              alt={`${projectName} — ${current.caption}`}
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.008]"
            />
          </button>
        )}

        <div className="no-print flex items-center gap-2 overflow-x-auto border-t border-[#DCE2EA] bg-[#F7F8FA] px-3 py-2.5">
          {screenshots.map((shot, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Показать скриншот ${idx + 1}: ${shot.caption}`}
                aria-current={active ? 'true' : undefined}
                className={`group relative shrink-0 overflow-hidden border transition-all ${
                  orientation === 'portrait' ? 'h-12 w-7' : 'h-11 w-[78px]'
                } ${
                  active
                    ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                    : 'border-[#CBD5E1] opacity-70 hover:border-[#0F172A] hover:opacity-100'
                }`}
              >
                <img
                  src={shot.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            );
          })}
          <span className="ml-auto hidden shrink-0 pl-2 text-[11px] text-[#64748B] sm:inline">
            {current.caption}
          </span>
        </div>
      </div>

      <ScreenshotLightbox
        projectName={projectName}
        screenshots={screenshots}
        activeIndex={lightboxIndex}
        onChangeIndex={(idx) => {
          setActiveIndex(idx);
          setLightboxIndex(idx);
        }}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
