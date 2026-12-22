import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { ProjectScreenshot } from '../data/screenshots';

interface ScreenshotLightboxProps {
  projectName: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ScreenshotLightbox({
  projectName,
  screenshots,
  activeIndex,
  onChangeIndex,
  onClose,
}: ScreenshotLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < screenshots.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const currentIndex = activeIndex;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        onChangeIndex((currentIndex + 1) % screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        onChangeIndex((currentIndex - 1 + screenshots.length) % screenshots.length);
      }
    }
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [activeIndex, isOpen, onChangeIndex, onClose, screenshots.length]);

  if (!isOpen || activeIndex === null) return null;

  const current = screenshots[activeIndex];
  const counter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(screenshots.length).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Просмотр скриншота ${projectName}`}
      className="no-print fixed inset-0 z-50 flex flex-col bg-[#0B1120] text-white"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 md:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 text-xs text-slate-400">
            <span className="font-mono font-medium tabular-nums text-white">{counter}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-300">{projectName}</span>
          </div>
          <p className="mt-0.5 truncate text-sm text-slate-100">{current.caption}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={current.src}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/20 px-3 text-xs font-medium text-slate-100 transition-colors hover:border-white/50 hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Оригинал</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/20 text-slate-100 transition-colors hover:border-white/50 hover:bg-white/10"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 md:px-16"
        onClick={(e) => e.stopPropagation()}
      >
        {screenshots.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length)}
            aria-label="Предыдущий скриншот"
            className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0B1120]/80 text-white transition-colors hover:border-white hover:bg-white/15 md:left-5"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <img
          src={current.src}
          alt={`${projectName} — ${current.caption}`}
          className="max-h-full max-w-full rounded border border-white/10 bg-[#0F172A] object-contain"
        />

        {screenshots.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % screenshots.length)}
            aria-label="Следующий скриншот"
            className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0B1120]/80 text-white transition-colors hover:border-white hover:bg-white/15 md:right-5"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {screenshots.length > 1 && (
        <div
          className="flex items-center gap-2 overflow-x-auto border-t border-white/10 px-4 py-3 md:justify-center md:px-6"
          onClick={(e) => e.stopPropagation()}
        >
          {screenshots.map((shot, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`Скриншот ${idx + 1}: ${shot.caption}`}
                aria-current={active ? 'true' : undefined}
                className={`relative h-12 w-20 shrink-0 overflow-hidden rounded border transition-all ${
                  active
                    ? 'border-[#60A5FA] opacity-100 ring-2 ring-[#60A5FA]/50'
                    : 'border-white/15 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={shot.src}
                  alt=""
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
