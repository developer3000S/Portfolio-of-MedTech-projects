import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PROJECTS } from '../data/projects';
import {
  buildSlides,
  clampSlideIndex,
  computePortfolioStats,
  filterProjects,
  mergeSavedProjects,
  parseLinesInput,
  parseTechStackInput,
  serializePortfolioExport,
  sortProjects,
  validateRepoUrl,
} from './portfolio';

test('buildSlides produces 12 sequential slides covering all 7 projects', () => {
  const slides = buildSlides(INITIAL_PROJECTS);
  assert.equal(slides.length, 12);
  slides.forEach((slide, idx) => {
    assert.equal(slide.index, idx);
  });
  const projectSlides = slides.filter((s) => s.kind === 'project');
  assert.equal(projectSlides.length, 7);
  INITIAL_PROJECTS.forEach((p) => {
    assert.ok(p.repoUrl.startsWith('https://github.com/developer3000S/'));
  });
});

test('clampSlideIndex bounds out-of-range and NaN indices', () => {
  assert.equal(clampSlideIndex(-5, 12), 0);
  assert.equal(clampSlideIndex(42, 12), 11);
  assert.equal(clampSlideIndex(Number.NaN, 12), 0);
  assert.equal(clampSlideIndex(3.8, 12), 3);
  assert.equal(clampSlideIndex(2, 0), 0);
});

test('filterProjects filters by domain and Cyrillic/Latin search query', () => {
  const ker = filterProjects(INITIAL_PROJECTS, 'quality-audit', '');
  assert.equal(ker.length, 1);
  assert.equal(ker[0].id, 'anfisa-qc');
  assert.equal(ker[0].verificationLevel, 'confirmed');
  assert.ok(ker[0].role.includes('КЭР'));

  const genomics = filterProjects(INITIAL_PROJECTS, 'genomics', '');
  assert.deepEqual(
    genomics.map((p) => p.id),
    ['evogen-analytics'],
  );

  const byQuery = filterProjects(INITIAL_PROJECTS, 'all', 'фармако');
  assert.ok(byQuery.some((p) => p.id === 'drugchecker'));

  const qwan = filterProjects(INITIAL_PROJECTS, 'computational', 'qwanthorus');
  assert.equal(qwan.length, 1);
  assert.equal(qwan[0].id, 'qwanthorus');
});

test('sortProjects sorts deterministically by priority and verificationLevel', () => {
  const byPriority = sortProjects(INITIAL_PROJECTS, 'priority', 'asc');
  assert.equal(byPriority[0].priority, 1);
  assert.equal(byPriority[byPriority.length - 1].priority, 2);

  const mixed = INITIAL_PROJECTS.map((p) =>
    p.id === 'form-filling-tool' ? { ...p, verificationLevel: 'hypothesis' as const } : p,
  );
  const byVerificationDesc = sortProjects(mixed, 'verificationLevel', 'desc');
  assert.equal(byVerificationDesc[0].verificationLevel, 'hypothesis');
});

test('computePortfolioStats computes accurate transparent breakdown', () => {
  const stats = computePortfolioStats(INITIAL_PROJECTS);
  assert.equal(stats.total, 7);
  assert.equal(stats.confirmed, 7);
  assert.equal(stats.partial, 0);
  assert.equal(stats.hypothesis, 0);
  assert.equal(stats.priorityOne, 4);
  assert.equal(stats.readinessPercent, 100);

  const downgraded = INITIAL_PROJECTS.map((p) =>
    p.id === 'anfisa-medical-assistant'
      ? { ...p, verificationLevel: 'partial' as const, isUserEdited: true }
      : p,
  );
  const downgradedStats = computePortfolioStats(downgraded);
  assert.equal(downgradedStats.confirmed, 6);
  assert.equal(downgradedStats.partial, 1);
  assert.equal(downgradedStats.readinessPercent, 93);
});

test('validateRepoUrl accepts empty or http(s) URLs and rejects invalid ones', () => {
  assert.equal(validateRepoUrl(''), null);
  assert.equal(validateRepoUrl('https://github.com/ForomePlatform/anfisa'), null);
  assert.ok(validateRepoUrl('javascript:alert(1)') !== null);
  assert.ok(validateRepoUrl('not-a-url') !== null);
});

test('parseTechStackInput and parseLinesInput normalize user input cleanly', () => {
  assert.deepEqual(parseTechStackInput('Python, , FastAPI, React '), ['Python', 'FastAPI', 'React']);
  assert.deepEqual(parseLinesInput('First\n\n  Second  \n'), ['First', 'Second']);
});

test('serializePortfolioExport and mergeSavedProjects round-trip edits safely', () => {
  const edited = INITIAL_PROJECTS.map((p) =>
    p.id === 'qwanthorus'
      ? {
          ...p,
          verificationLevel: 'confirmed' as const,
          role: 'Подтверждённое ядро квантового анализа',
          repoUrl: 'https://github.com/example/qwanthorus',
          isUserEdited: true,
        }
      : p,
  );

  const json = serializePortfolioExport(edited, '2026-12-21T12:00:00.000Z');
  const merged = mergeSavedProjects(INITIAL_PROJECTS, json);
  assert.equal(merged.restored, true);
  assert.equal(merged.error, null);
  const qwan = merged.projects.find((p) => p.id === 'qwanthorus');
  assert.equal(qwan?.verificationLevel, 'confirmed');
  assert.equal(qwan?.repoUrl, 'https://github.com/example/qwanthorus');
  assert.equal(qwan?.isUserEdited, true);

  const bad = mergeSavedProjects(INITIAL_PROJECTS, '{bad json');
  assert.equal(bad.restored, false);
  assert.ok(bad.error !== null);
});
