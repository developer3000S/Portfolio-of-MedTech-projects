/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { AdminLoginModal } from './components/AdminLoginModal';
import { OverviewGrid } from './components/OverviewGrid';
import { ProjectEditModal } from './components/ProjectEditModal';
import { SlideComparison } from './components/SlideComparison';
import { SlideCover } from './components/SlideCover';
import { SlideEcosystem } from './components/SlideEcosystem';
import { SlideProjectDetail } from './components/SlideProjectDetail';
import { SlideRoadmap } from './components/SlideRoadmap';
import { SlideSynergy } from './components/SlideSynergy';
import { TopBar } from './components/TopBar';
import { INITIAL_PROJECTS } from './data/projects';
import { PresentationView, ProjectRecord } from './types';
import {
  buildSlides,
  clampSlideIndex,
  computePortfolioStats,
  mergeSavedProjects,
  serializePortfolioExport,
  STORAGE_KEY,
} from './utils/portfolio';

function loadInitialProjects(): ProjectRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return mergeSavedProjects(INITIAL_PROJECTS, raw).projects;
  } catch {
    return INITIAL_PROJECTS;
  }
}

export default function App() {
  const [projects, setProjects] = useState<ProjectRecord[]>(loadInitialProjects);
  const [activeView, setActiveView] = useState<PresentationView>('slides');
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [isExportingPptx, setIsExportingPptx] = useState<boolean>(false);

  const isAdmin = Boolean(adminToken);

  const slides = useMemo(() => buildSlides(projects), [projects]);
  const stats = useMemo(() => computePortfolioStats(projects), [projects]);
  const currentSlide = slides[clampSlideIndex(activeSlideIndex, slides.length)];
  const editingProject = useMemo(
    () => (isAdmin ? (projects.find((p) => p.id === editingProjectId) ?? null) : null),
    [projects, editingProjectId, isAdmin],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializePortfolioExport(projects));
    } catch {
      // Ignore storage quota errors in restricted iframe environments.
    }
  }, [projects]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      setActiveSlideIndex(clampSlideIndex(index, slides.length));
      setActiveView('slides');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [slides.length],
  );

  const openProjectSlide = useCallback(
    (projectId: string) => {
      const idx = slides.findIndex((s) => s.projectId === projectId);
      if (idx >= 0) {
        goToSlide(idx);
      }
    },
    [slides, goToSlide],
  );

  const handleNext = useCallback(() => {
    setActiveSlideIndex((prev) => clampSlideIndex(prev + 1, slides.length));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setActiveSlideIndex((prev) => clampSlideIndex(prev - 1, slides.length));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slides.length]);

  const handleToggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (editingProjectId || loginModalOpen || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (activeView === 'slides') {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          handlePrev();
        }
      }
      if (e.key.toLowerCase() === 'o') {
        setActiveView((prev) => (prev === 'overview' ? 'slides' : 'overview'));
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, editingProjectId, loginModalOpen, handleNext, handlePrev]);

  function handleSaveProject(projectId: string, patch: Partial<ProjectRecord>) {
    if (!isAdmin) return;
    setProjects((prev) =>
      prev.map((item) => (item.id === projectId ? { ...item, ...patch, isUserEdited: true } : item)),
    );
    setNotice('Изменения сохранены локально');
  }

  function handleLoginSuccess(token: string, email: string) {
    setAdminToken(token);
    setAdminEmail(email);
    setLoginModalOpen(false);
    setNotice('Вы вошли как администратор');
  }

  async function handleLogout() {
    const token = adminToken;
    setAdminToken(null);
    setAdminEmail(null);
    setEditingProjectId(null);
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setNotice('Сеанс администратора завершён');
  }

  async function handleExportPptx() {
    if (!adminToken || isExportingPptx) return;
    setIsExportingPptx(true);
    try {
      const response = await fetch('/api/export/pptx', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ projects }),
      });

      if (response.status === 401) {
        setAdminToken(null);
        setAdminEmail(null);
        setEditingProjectId(null);
        setLoginModalOpen(true);
        setNotice('Сессия истекла — войдите снова');
        return;
      }

      if (!response.ok) {
        const errPayload = (await response.json().catch(() => null)) as { error?: string } | null;
        setNotice(errPayload?.error ?? 'Ошибка формирования PPTX');
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'medtech-portfolio-presentation.pptx';
      anchor.click();
      URL.revokeObjectURL(url);
      setNotice('Презентация PPTX скачана');
    } catch {
      setNotice('Не удалось связаться с сервером для экспорта');
    } finally {
      setIsExportingPptx(false);
    }
  }

  function handleExportJson() {
    const json = serializePortfolioExport(projects);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'medtech-portfolio-analysis.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice('JSON-отчёт выгружен');
  }

  function handleImportJson(raw: string) {
    const result = mergeSavedProjects(INITIAL_PROJECTS, raw);
    if (result.error) {
      setImportError(result.error);
      return;
    }
    setImportError(null);
    setProjects(result.projects);
    setNotice('Данные портфеля импортированы');
  }

  function handleResetDefaults() {
    setProjects(INITIAL_PROJECTS);
    setImportError(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    setNotice('Восстановлены исходные данные');
  }

  const progressPercent = ((currentSlide.index + 1) / slides.length) * 100;
  const formattedCounter = `${String(currentSlide.index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#0F172A]">
      <TopBar
        activeView={activeView}
        onSelectView={setActiveView}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isAdmin={isAdmin}
        adminEmail={adminEmail}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={handleLogout}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-4 top-16 z-40 border border-[#0F766E]/30 bg-white px-4 py-2 text-xs font-medium text-[#0F766E] shadow-sm"
        >
          {notice}
        </div>
      )}

      <main className="flex-1">
        {activeView === 'overview' && (
          <OverviewGrid
            slides={slides}
            projects={projects}
            activeSlideIndex={currentSlide.index}
            onSelectSlide={goToSlide}
          />
        )}

        {activeView === 'comparison' && (
          <div className="px-4 py-6 md:px-8 md:py-8">
            <SlideComparison projects={projects} onOpenProject={openProjectSlide} />
          </div>
        )}

        {activeView === 'roadmap' && (
          <div className="px-4 py-6 md:px-8 md:py-8">
            <SlideRoadmap
              projects={projects}
              stats={stats}
              importError={importError}
              onExportJson={handleExportJson}
              onImportJson={handleImportJson}
              onResetDefaults={handleResetDefaults}
              onOpenProject={openProjectSlide}
            />
          </div>
        )}

        {activeView === 'slides' && (
          <div className="px-4 pb-8 pt-6 md:px-8 md:pb-8 md:pt-6">
            {currentSlide.kind === 'cover' && (
              <SlideCover
                projects={projects}
                stats={stats}
                onStart={() => goToSlide(1)}
                onOpenOverview={() => setActiveView('overview')}
                onOpenProject={openProjectSlide}
              />
            )}

            {currentSlide.kind === 'ecosystem' && (
              <SlideEcosystem projects={projects} onOpenProject={openProjectSlide} />
            )}

            {currentSlide.kind === 'project' && currentSlide.projectId && (() => {
              const project = projects.find((p) => p.id === currentSlide.projectId);
              if (!project) return null;
              return (
                <SlideProjectDetail
                  project={project}
                  allProjects={projects}
                  slideNumber={`Слайд ${formattedCounter}`}
                  isAdmin={isAdmin}
                  isExportingPptx={isExportingPptx}
                  onEdit={(proj) => {
                    if (isAdmin) setEditingProjectId(proj.id);
                  }}
                  onExportPptx={handleExportPptx}
                  onJumpToProject={openProjectSlide}
                />
              );
            })()}

            {currentSlide.kind === 'comparison' && (
              <SlideComparison projects={projects} onOpenProject={openProjectSlide} />
            )}

            {currentSlide.kind === 'synergy' && (
              <SlideSynergy projects={projects} onOpenProject={openProjectSlide} />
            )}

            {currentSlide.kind === 'roadmap' && (
              <SlideRoadmap
                projects={projects}
                stats={stats}
                importError={importError}
                onExportJson={handleExportJson}
                onImportJson={handleImportJson}
                onResetDefaults={handleResetDefaults}
                onOpenProject={openProjectSlide}
              />
            )}
          </div>
        )}
      </main>

      {activeView === 'slides' && (
        <footer
          aria-label="Управление слайдами"
          className="no-print sticky bottom-0 z-20 border-t border-[#DCE2EA] bg-white"
        >
          <div className="h-[2px] w-full bg-[#E2E8F0]">
            <div
              className="h-full bg-[#1D4ED8] transition-all duration-200 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="mx-auto flex h-[50px] max-w-[1240px] items-center justify-between gap-3 px-4 md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[#0F172A]">
                {formattedCounter}
              </span>
              <span className="hidden truncate text-xs text-[#64748B] sm:inline">
                {currentSlide.title}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveView('overview')}
                aria-label="Открыть сетку всех слайдов"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#DCE2EA] px-2.5 text-xs font-medium text-[#3F4B5F] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Сетка</span>
              </button>

              <button
                type="button"
                onClick={handlePrev}
                disabled={currentSlide.index === 0}
                aria-label="Предыдущий слайд"
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#C4CDD9] bg-white px-3 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Назад</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={currentSlide.index === slides.length - 1}
                aria-label="Следующий слайд"
                className="inline-flex h-8 items-center gap-1 rounded-md bg-[#0F172A] px-3 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="hidden sm:inline">Далее</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </footer>
      )}

      <ProjectEditModal
        project={editingProject}
        onClose={() => setEditingProjectId(null)}
        onSave={handleSaveProject}
      />

      <AdminLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
