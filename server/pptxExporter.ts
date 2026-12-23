import fs from 'node:fs';
import path from 'node:path';
import PptxGenJS from 'pptxgenjs';
import {
  CLINICAL_SCENARIOS,
  DOMAIN_LABELS,
  HERO_IMAGE_PATH,
  INITIAL_PROJECTS,
  PRIORITY_LABELS,
  ROADMAP_PHASES,
  VERIFICATION_LABELS,
} from '../src/data/projects';
import { PROJECT_GALLERIES, TOTAL_SCREENSHOT_COUNT } from '../src/data/screenshots';
import { ProjectRecord } from '../src/types';
import { computePortfolioStats } from '../src/utils/portfolio';

const FONT = 'Calibri';

const COLOR = {
  bg: 'F7F8FA',
  white: 'FFFFFF',
  ink: '0F172A',
  secondary: '3F4B5F',
  muted: '64748B',
  border: 'DCE2EA',
  panelAlt: 'F0F3F7',
  cobalt: '1D4ED8',
  cobaltSoft: 'EFF6FF',
  teal: '0F766E',
  tealSoft: 'F0FDFA',
  amber: 'A16207',
  amberSoft: 'FEFCE8',
  darkFrame: '0B1120',
};

function truncate(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(0, maxChars - 1)).trimEnd()}…`;
}

const ALLOWED_IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function resolveSafeAssetPath(rootDir: string, publicPath: string): string | null {
  const relative = publicPath.replace(/^\/+/, '');
  const ext = path.extname(relative).toLowerCase();
  if (!ALLOWED_IMAGE_EXTS.has(ext)) {
    return null;
  }
  const candidateRoots = [path.resolve(rootDir), path.resolve(rootDir, 'dist')];
  for (const normalizedRoot of candidateRoots) {
    const resolved = path.resolve(normalizedRoot, relative);
    if (!resolved.startsWith(`${normalizedRoot}${path.sep}`)) {
      continue;
    }
    const base = path.basename(resolved);
    if (base === '.DS_Store' || base.startsWith('._')) {
      continue;
    }
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }
  return null;
}

function addSlideHeader(
  slide: PptxGenJS.Slide,
  kicker: string,
  title: string,
  subtitle?: string,
): void {
  slide.background = { color: COLOR.bg };
  slide.addText(kicker, {
    x: 0.55,
    y: 0.28,
    w: 11.2,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    color: COLOR.muted,
    bold: false,
    margin: 0,
  });
  slide.addText(truncate(title, 90), {
    x: 0.55,
    y: 0.52,
    w: 12.2,
    h: 0.48,
    fontFace: FONT,
    fontSize: 22,
    color: COLOR.ink,
    bold: true,
    margin: 0,
  });
  if (subtitle) {
    slide.addText(truncate(subtitle, 190), {
      x: 0.55,
      y: 0.99,
      w: 12.2,
      h: 0.36,
      fontFace: FONT,
      fontSize: 10.5,
      color: COLOR.secondary,
      margin: 0,
      valign: 'top',
    });
  }
  slide.addShape('line', {
    x: 0.55,
    y: subtitle ? 1.4 : 1.08,
    w: 12.23,
    h: 0,
    line: { color: COLOR.border, width: 1 },
  });
}

function addSlideFooter(slide: PptxGenJS.Slide, index: number, total: number, label: string): void {
  slide.addShape('line', {
    x: 0.55,
    y: 7.06,
    w: 12.23,
    h: 0,
    line: { color: COLOR.border, width: 0.75 },
  });
  slide.addText(`${String(index).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, {
    x: 0.55,
    y: 7.12,
    w: 1.2,
    h: 0.24,
    fontFace: FONT,
    fontSize: 8.5,
    bold: true,
    color: COLOR.ink,
    margin: 0,
  });
  slide.addText(truncate(label, 90), {
    x: 1.75,
    y: 7.12,
    w: 8.5,
    h: 0.24,
    fontFace: FONT,
    fontSize: 8.5,
    color: COLOR.muted,
    margin: 0,
  });
  slide.addText('Портфель медтех-проектов', {
    x: 10.2,
    y: 7.12,
    w: 2.58,
    h: 0.24,
    fontFace: FONT,
    fontSize: 8.5,
    color: COLOR.muted,
    align: 'right',
    margin: 0,
  });
}

function addPanelCard(
  slide: PptxGenJS.Slide,
  x: number,
  y: number,
  w: number,
  h: number,
  options?: { fill?: string; border?: string },
): void {
  slide.addShape('rect', {
    x,
    y,
    w,
    h,
    fill: { color: options?.fill ?? COLOR.white },
    line: { color: options?.border ?? COLOR.border, width: 0.75 },
  });
}

export async function generatePortfolioPptxBuffer(
  projects: ProjectRecord[] = INITIAL_PROJECTS,
  workspaceRoot: string = process.cwd(),
): Promise<Buffer> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Портфель медтех-проектов';
  pptx.subject = 'Аналитическая презентация биомедицинской и ИИ-экосистемы';
  pptx.title = 'Портфель биомедицинских и ИИ-проектов';

  const totalSlides = projects.length + 5; // cover + ecosystem + projects + comparison + synergy + roadmap
  const stats = computePortfolioStats(projects);

  // ---------------------------------------------------------------------------
  // Slide 1: Cover
  // ---------------------------------------------------------------------------
  const cover = pptx.addSlide();
  cover.background = { color: COLOR.bg };

  cover.addText(`Аналитическая презентация · ${stats.total} проектов · ${totalSlides} слайдов · ${TOTAL_SCREENSHOT_COUNT} экранов`, {
    x: 0.65,
    y: 0.78,
    w: 6.7,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10,
    color: COLOR.cobalt,
    bold: true,
    margin: 0,
  });

  cover.addText('Биомедицинская и ИИ-экосистема: разбор портфеля', {
    x: 0.65,
    y: 1.18,
    w: 6.65,
    h: 1.85,
    fontFace: FONT,
    fontSize: 34,
    bold: true,
    color: COLOR.ink,
    margin: 0,
    valign: 'top',
  });

  cover.addText(
    `Верифицированный обзор всех ${stats.total} платформ по реальным описаниям и скриншотам интерфейсов: ${projects.map((p) => p.name).join(', ')}.`,
    {
      x: 0.65,
      y: 3.16,
      w: 6.55,
      h: 1.15,
      fontFace: FONT,
      fontSize: 12.5,
      color: COLOR.secondary,
      margin: 0,
      lineSpacingMultiple: 1.25,
    },
  );

  const heroFile = resolveSafeAssetPath(workspaceRoot, HERO_IMAGE_PATH);
  if (heroFile) {
    cover.addImage({
      path: heroFile,
      x: 7.55,
      y: 0.78,
      w: 5.15,
      h: 3.85,
      sizing: { type: 'cover', w: 5.15, h: 3.85 },
    });
  } else {
    addPanelCard(cover, 7.55, 0.78, 5.15, 3.85, { fill: COLOR.panelAlt });
  }

  const kpis = [
    { label: 'Проектов в анализе', value: String(stats.total), note: '4 слоя архитектуры' },
    { label: 'Подтверждено по фактам', value: String(stats.confirmed), note: `Подтверждено: ${stats.confirmed} · Частично: ${stats.partial}` },
    { label: 'Скриншоты интерфейсов', value: String(TOTAL_SCREENSHOT_COUNT), note: `${Object.keys(PROJECT_GALLERIES).length} / ${stats.total} систем с галереей` },
    { label: 'Ключевое ядро (Приоритет 1)', value: String(stats.priorityOne), note: 'Основа клинического потока' },
  ];
  kpis.forEach((kpi, idx) => {
    const x = 0.65 + idx * 3.07;
    addPanelCard(cover, x, 5.05, 2.86, 1.48, { fill: COLOR.white });
    cover.addShape('rect', {
      x,
      y: 5.05,
      w: 2.86,
      h: 0.05,
      fill: { color: idx === 2 ? COLOR.cobalt : idx === 1 ? COLOR.teal : COLOR.ink },
      line: { type: 'none' },
    });
    cover.addText(kpi.label, {
      x: x + 0.18,
      y: 5.22,
      w: 2.5,
      h: 0.25,
      fontFace: FONT,
      fontSize: 9,
      color: COLOR.muted,
      margin: 0,
    });
    cover.addText(kpi.value, {
      x: x + 0.18,
      y: 5.5,
      w: 2.5,
      h: 0.56,
      fontFace: FONT,
      fontSize: 29,
      bold: true,
      color: COLOR.ink,
      margin: 0,
    });
    cover.addText(kpi.note, {
      x: x + 0.18,
      y: 6.13,
      w: 2.5,
      h: 0.26,
      fontFace: FONT,
      fontSize: 8.5,
      color: COLOR.secondary,
      margin: 0,
    });
  });

  addSlideFooter(cover, 1, totalSlides, 'Портфель биомедицинских и ИИ-проектов');

  // ---------------------------------------------------------------------------
  // Slide 2: Ecosystem Architecture
  // ---------------------------------------------------------------------------
  const ecoSlide = pptx.addSlide();
  addSlideHeader(
    ecoSlide,
    `Слайд 02 / ${String(totalSlides).padStart(2, '0')} · Карта архитектуры`,
    'Архитектура экосистемы',
    'Четыре технологических слоя и роль каждого подтверждённого проекта',
  );

  const layers: { layer: 1 | 2 | 3 | 4; title: string; desc: string; color: string }[] = [
    {
      layer: 1,
      title: 'Слой 1 · Клиническое ядро и КЭР',
      desc: 'Аудит качества, регистрация НС/SLA, врачебные комиссии и маршрутизация',
      color: COLOR.teal,
    },
    {
      layer: 2,
      title: 'Слой 2 · Безопасность терапии и мобильный контур',
      desc: 'Межлекарственные взаимодействия, расчёт доз и офлайн-помощник врача',
      color: COLOR.cobalt,
    },
    {
      layer: 3,
      title: 'Слой 3 · R&D, геномика и квантовые расчёты',
      desc: 'Evo 2 анализ ДНК, 3D-моделирование молекул, спектроскопия и HPC',
      color: COLOR.ink,
    },
    {
      layer: 4,
      title: 'Слой 4 · Автоматизация и защита ПДн (152-ФЗ)',
      desc: 'Обезличивание медицинских документов, очистка PDF и QA-автоматизация форм',
      color: COLOR.amber,
    },
  ];

  layers.forEach((item, idx) => {
    const y = 1.65 + idx * 1.3;
    const layerProjects = projects.filter((p) => p.layer === item.layer);
    addPanelCard(ecoSlide, 0.55, y, 12.23, 1.12, { fill: COLOR.white });
    ecoSlide.addShape('rect', {
      x: 0.55,
      y,
      w: 0.1,
      h: 1.12,
      fill: { color: item.color },
      line: { type: 'none' },
    });

    ecoSlide.addText(item.title, {
      x: 0.8,
      y: y + 0.14,
      w: 3.7,
      h: 0.3,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: COLOR.ink,
      margin: 0,
    });
    ecoSlide.addText(item.desc, {
      x: 0.8,
      y: y + 0.46,
      w: 3.7,
      h: 0.52,
      fontFace: FONT,
      fontSize: 9,
      color: COLOR.secondary,
      margin: 0,
      valign: 'top',
    });

    const cardCount = Math.max(1, layerProjects.length);
    const areaW = 7.95;
    const gap = 0.16;
    const cardW = Math.min(3.85, (areaW - gap * (cardCount - 1)) / cardCount);

    layerProjects.forEach((proj, pIdx) => {
      const px = 4.65 + pIdx * (cardW + gap);
      addPanelCard(ecoSlide, px, y + 0.14, cardW, 0.84, { fill: COLOR.panelAlt });
      ecoSlide.addText(proj.name, {
        x: px + 0.14,
        y: y + 0.22,
        w: cardW - 0.28,
        h: 0.26,
        fontFace: FONT,
        fontSize: 10.5,
        bold: true,
        color: COLOR.ink,
        margin: 0,
      });
      ecoSlide.addText(truncate(proj.role, 85), {
        x: px + 0.14,
        y: y + 0.49,
        w: cardW - 0.28,
        h: 0.4,
        fontFace: FONT,
        fontSize: 8,
        color: COLOR.secondary,
        margin: 0,
        valign: 'top',
      });
    });
  });

  addSlideFooter(ecoSlide, 2, totalSlides, 'Архитектура экосистемы');

  // ---------------------------------------------------------------------------
  // Slides 3..11: Project Detail Slides
  // ---------------------------------------------------------------------------
  projects.forEach((project, idx) => {
    const slideNum = idx + 3;
    const slide = pptx.addSlide();
    const gallery = PROJECT_GALLERIES[project.id];
    const screenCountLabel = gallery ? ` · ${gallery.screenshots.length} экранов` : '';

    addSlideHeader(
      slide,
      `Слайд ${String(slideNum).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')} · ${DOMAIN_LABELS[project.domain]} · ${VERIFICATION_LABELS[project.verificationLevel]} · ${PRIORITY_LABELS[project.priority]}${screenCountLabel}`,
      project.name,
      project.role,
    );

    // Left column: Screenshot showcase frame (or fallback info box)
    const imgBoxX = 0.55;
    const imgBoxY = 1.62;
    const imgBoxW = 7.25;
    const imgBoxH = 3.55;

    addPanelCard(slide, imgBoxX, imgBoxY, imgBoxW, imgBoxH, {
      fill: gallery?.surface === 'dark' ? COLOR.darkFrame : COLOR.white,
    });

    if (gallery && gallery.screenshots.length > 0) {
      if (gallery.orientation === 'portrait') {
        const shots = gallery.screenshots.slice(0, 3);
        const gap = 0.18;
        const slotW = (imgBoxW - 0.4 - gap * (shots.length - 1)) / shots.length;
        const slotH = imgBoxH - 0.34;
        shots.forEach((shot, sIdx) => {
          const abs = resolveSafeAssetPath(workspaceRoot, shot.src);
          if (abs) {
            slide.addImage({
              path: abs,
              x: imgBoxX + 0.2 + sIdx * (slotW + gap),
              y: imgBoxY + 0.17,
              w: slotW,
              h: slotH,
              sizing: { type: 'contain', w: slotW, h: slotH },
            });
          }
        });
      } else {
        const lead = gallery.screenshots[0];
        const abs = resolveSafeAssetPath(workspaceRoot, lead.src);
        if (abs) {
          slide.addImage({
            path: abs,
            x: imgBoxX + 0.08,
            y: imgBoxY + 0.08,
            w: imgBoxW - 0.16,
            h: imgBoxH - 0.42,
            sizing: { type: 'contain', w: imgBoxW - 0.16, h: imgBoxH - 0.42 },
          });
        }
        slide.addText(truncate(lead.caption, 95), {
          x: imgBoxX + 0.16,
          y: imgBoxY + imgBoxH - 0.31,
          w: imgBoxW - 0.32,
          h: 0.24,
          fontFace: FONT,
          fontSize: 8.5,
          color: gallery.surface === 'dark' ? 'CBD5E1' : COLOR.muted,
          margin: 0,
        });
      }
    } else {
      slide.addText('Скриншоты отсутствуют', {
        x: imgBoxX,
        y: imgBoxY + 1.5,
        w: imgBoxW,
        h: 0.4,
        fontFace: FONT,
        fontSize: 12,
        color: COLOR.muted,
        align: 'center',
      });
    }

    // Right column: Context, audience, stack, data flow
    const rightX = 8.02;
    const rightW = 4.76;

    addPanelCard(slide, rightX, 1.62, rightW, 1.58, { fill: COLOR.white });
    slide.addText('01. Подтверждённый контекст', {
      x: rightX + 0.18,
      y: 1.74,
      w: rightW - 0.36,
      h: 0.24,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: COLOR.teal,
      margin: 0,
    });
    slide.addText(truncate(project.confirmedContext, 360), {
      x: rightX + 0.18,
      y: 2.0,
      w: rightW - 0.36,
      h: 1.08,
      fontFace: FONT,
      fontSize: 9,
      color: COLOR.ink,
      margin: 0,
      valign: 'top',
    });

    addPanelCard(slide, rightX, 3.34, rightW, 1.83, { fill: COLOR.white });
    slide.addText('Целевая аудитория и стек', {
      x: rightX + 0.18,
      y: 3.45,
      w: rightW - 0.36,
      h: 0.22,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: COLOR.cobalt,
      margin: 0,
    });
    slide.addText(truncate(project.targetUsers, 140), {
      x: rightX + 0.18,
      y: 3.69,
      w: rightW - 0.36,
      h: 0.44,
      fontFace: FONT,
      fontSize: 8.8,
      color: COLOR.ink,
      margin: 0,
      valign: 'top',
    });
    slide.addShape('line', {
      x: rightX + 0.18,
      y: 4.18,
      w: rightW - 0.36,
      h: 0,
      line: { color: COLOR.border, width: 0.5 },
    });
    slide.addText(truncate(project.techStack.join(' · '), 195), {
      x: rightX + 0.18,
      y: 4.26,
      w: rightW - 0.36,
      h: 0.46,
      fontFace: FONT,
      fontSize: 8.2,
      color: COLOR.secondary,
      margin: 0,
      valign: 'top',
    });
    slide.addText(truncate(`Вход: ${project.inputs}`, 95), {
      x: rightX + 0.18,
      y: 4.74,
      w: rightW - 0.36,
      h: 0.2,
      fontFace: FONT,
      fontSize: 7.8,
      color: COLOR.muted,
      margin: 0,
    });
    slide.addText(truncate(`Выход: ${project.outputs}`, 95), {
      x: rightX + 0.18,
      y: 4.93,
      w: rightW - 0.36,
      h: 0.2,
      fontFace: FONT,
      fontSize: 7.8,
      color: COLOR.muted,
      margin: 0,
    });

    // Bottom row: Strengths | Risks | Next Step & Scope
    const botY = 5.34;
    const botH = 1.56;
    const cardW3 = 3.92;
    const gap3 = 0.235;

    addPanelCard(slide, 0.55, botY, cardW3, botH, { fill: COLOR.tealSoft, border: '99F6E4' });
    slide.addText('Сильные стороны', {
      x: 0.72,
      y: botY + 0.1,
      w: cardW3 - 0.34,
      h: 0.24,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: COLOR.teal,
      margin: 0,
    });
    slide.addText(
      project.strengths
        .slice(0, 3)
        .map((s) => `+ ${truncate(s, 88)}`)
        .join('\n'),
      {
        x: 0.72,
        y: botY + 0.37,
        w: cardW3 - 0.34,
        h: 1.08,
        fontFace: FONT,
        fontSize: 8.3,
        color: COLOR.ink,
        margin: 0,
        valign: 'top',
        lineSpacingMultiple: 1.15,
      },
    );

    const riskX = 0.55 + cardW3 + gap3;
    addPanelCard(slide, riskX, botY, cardW3, botH, { fill: COLOR.amberSoft, border: 'FDE68A' });
    slide.addText('Ключевые риски', {
      x: riskX + 0.17,
      y: botY + 0.1,
      w: cardW3 - 0.34,
      h: 0.24,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: COLOR.amber,
      margin: 0,
    });
    slide.addText(
      project.risks
        .slice(0, 3)
        .map((r) => `! ${truncate(r, 88)}`)
        .join('\n'),
      {
        x: riskX + 0.17,
        y: botY + 0.37,
        w: cardW3 - 0.34,
        h: 1.08,
        fontFace: FONT,
        fontSize: 8.3,
        color: COLOR.ink,
        margin: 0,
        valign: 'top',
        lineSpacingMultiple: 1.15,
      },
    );

    const stepX = riskX + cardW3 + gap3;
    addPanelCard(slide, stepX, botY, cardW3, botH, { fill: COLOR.cobaltSoft, border: 'BFDBFE' });
    slide.addText('Следующий шаг', {
      x: stepX + 0.17,
      y: botY + 0.1,
      w: cardW3 - 0.34,
      h: 0.24,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: COLOR.cobalt,
      margin: 0,
    });
    slide.addText(truncate(project.nextStep, 210), {
      x: stepX + 0.17,
      y: botY + 0.37,
      w: cardW3 - 0.34,
      h: 1.08,
      fontFace: FONT,
      fontSize: 8.6,
      color: COLOR.ink,
      margin: 0,
      valign: 'top',
      lineSpacingMultiple: 1.2,
    });

    addSlideFooter(slide, slideNum, totalSlides, project.name);
  });

  // ---------------------------------------------------------------------------
  // Slide 12: Comparison Matrix
  // ---------------------------------------------------------------------------
  const cmpSlideNum = projects.length + 3;
  const cmpSlide = pptx.addSlide();
  addSlideHeader(
    cmpSlide,
    `Слайд ${String(cmpSlideNum).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')} · Сводная матрица`,
    'Сравнительная матрица портфеля',
    'Статус подтверждения, технологический слой, приоритет и число экранов по всем проектам',
  );

  const tableRows: PptxGenJS.TableRow[] = [
    [
      { text: 'Проект', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5 } },
      { text: 'Домен', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5 } },
      { text: 'Слой', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5, align: 'center' } },
      { text: 'Статус', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5 } },
      { text: 'Приоритет', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5 } },
      { text: 'Экраны', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5, align: 'center' } },
      { text: 'Ключевая роль', options: { bold: true, color: COLOR.white, fill: { color: COLOR.ink }, fontSize: 9.5 } },
    ],
  ];

  projects.forEach((p, rIdx) => {
    const fill = rIdx % 2 === 0 ? COLOR.white : COLOR.panelAlt;
    const screens = PROJECT_GALLERIES[p.id]?.screenshots.length ?? 0;
    tableRows.push([
      { text: p.name, options: { bold: true, color: COLOR.ink, fill: { color: fill }, fontSize: 8.5 } },
      { text: DOMAIN_LABELS[p.domain], options: { color: COLOR.secondary, fill: { color: fill }, fontSize: 8.3 } },
      { text: String(p.layer), options: { color: COLOR.ink, fill: { color: fill }, fontSize: 8.5, align: 'center' } },
      { text: VERIFICATION_LABELS[p.verificationLevel], options: { color: COLOR.teal, fill: { color: fill }, fontSize: 8.2 } },
      { text: PRIORITY_LABELS[p.priority], options: { color: COLOR.secondary, fill: { color: fill }, fontSize: 8.2 } },
      { text: String(screens), options: { color: COLOR.cobalt, bold: true, fill: { color: fill }, fontSize: 8.5, align: 'center' } },
      { text: truncate(p.role, 72), options: { color: COLOR.secondary, fill: { color: fill }, fontSize: 8 } },
    ]);
  });

  cmpSlide.addTable(tableRows, {
    x: 0.55,
    y: 1.72,
    w: 12.23,
    colW: [2.15, 1.55, 0.65, 1.85, 1.65, 0.78, 3.6],
    rowH: [0.42, ...projects.map(() => 0.49)],
    border: { pt: 0.5, color: COLOR.border },
    fontFace: FONT,
    valign: 'middle',
    margin: [4, 7, 4, 7],
  });

  addSlideFooter(cmpSlide, cmpSlideNum, totalSlides, 'Сравнительная матрица портфеля');

  // ---------------------------------------------------------------------------
  // Slide 13: Clinical Scenarios / Synergy
  // ---------------------------------------------------------------------------
  const synSlideNum = projects.length + 4;
  const synSlide = pptx.addSlide();
  addSlideHeader(
    synSlide,
    `Слайд ${String(synSlideNum).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')} · Синергия`,
    'Сквозные клинические сценарии',
    'Как проекты усиливают друг друга в реальных рабочих процессах',
  );

  const scW = 3.92;
  const scGap = 0.235;
  CLINICAL_SCENARIOS.forEach((scenario, sIdx) => {
    const x = 0.55 + sIdx * (scW + scGap);
    addPanelCard(synSlide, x, 1.72, scW, 5.1, { fill: COLOR.white });
    synSlide.addShape('rect', {
      x,
      y: 1.72,
      w: scW,
      h: 0.06,
      fill: { color: sIdx === 0 ? COLOR.teal : sIdx === 1 ? COLOR.cobalt : COLOR.ink },
      line: { type: 'none' },
    });
    synSlide.addText(`Сценарий 0${sIdx + 1}`, {
      x: x + 0.18,
      y: 1.88,
      w: scW - 0.36,
      h: 0.22,
      fontFace: FONT,
      fontSize: 8.5,
      color: COLOR.muted,
      margin: 0,
    });
    synSlide.addText(truncate(scenario.title, 70), {
      x: x + 0.18,
      y: 2.1,
      w: scW - 0.36,
      h: 0.52,
      fontFace: FONT,
      fontSize: 12.5,
      bold: true,
      color: COLOR.ink,
      margin: 0,
      valign: 'top',
    });

    scenario.steps.slice(0, 4).forEach((step, stIdx) => {
      const sy = 2.74 + stIdx * 0.82;
      const proj = projects.find((p) => p.id === step.projectId);
      addPanelCard(synSlide, x + 0.16, sy, scW - 0.32, 0.72, { fill: COLOR.panelAlt });
      synSlide.addText(`${stIdx + 1}. ${proj?.name ?? step.projectId}`, {
        x: x + 0.26,
        y: sy + 0.06,
        w: scW - 0.52,
        h: 0.2,
        fontFace: FONT,
        fontSize: 8.5,
        bold: true,
        color: COLOR.cobalt,
        margin: 0,
      });
      synSlide.addText(truncate(step.action, 76), {
        x: x + 0.26,
        y: sy + 0.28,
        w: scW - 0.52,
        h: 0.38,
        fontFace: FONT,
        fontSize: 7.7,
        color: COLOR.secondary,
        margin: 0,
        valign: 'top',
      });
    });

    synSlide.addText(`Итог: ${truncate(scenario.outcome, 115)}`, {
      x: x + 0.18,
      y: 6.1,
      w: scW - 0.36,
      h: 0.62,
      fontFace: FONT,
      fontSize: 8.4,
      italic: true,
      color: COLOR.ink,
      margin: 0,
      valign: 'top',
    });
  });

  addSlideFooter(synSlide, synSlideNum, totalSlides, 'Сквозные клинические сценарии');

  // ---------------------------------------------------------------------------
  // Slide 14: Roadmap
  // ---------------------------------------------------------------------------
  const rdSlideNum = projects.length + 5;
  const rdSlide = pptx.addSlide();
  addSlideHeader(
    rdSlide,
    `Слайд ${String(rdSlideNum).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')} · План действий`,
    'Дорожная карта и дальнейшие шаги',
    'От аудита и защиты ПДн (152-ФЗ / 323-ФЗ) к единому проверенному конвейеру',
  );

  ROADMAP_PHASES.forEach((phase, pIdx) => {
    const x = 0.55 + pIdx * (scW + scGap);
    addPanelCard(rdSlide, x, 1.72, scW, 5.1, { fill: COLOR.white });
    rdSlide.addText(`Этап ${phase.order} · ${phase.timeframe}`, {
      x: x + 0.18,
      y: 1.9,
      w: scW - 0.36,
      h: 0.24,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: COLOR.cobalt,
      margin: 0,
    });
    rdSlide.addText(truncate(phase.title, 65), {
      x: x + 0.18,
      y: 2.18,
      w: scW - 0.36,
      h: 0.52,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: COLOR.ink,
      margin: 0,
    });
    rdSlide.addText(truncate(phase.objective, 180), {
      x: x + 0.18,
      y: 2.75,
      w: scW - 0.36,
      h: 0.72,
      fontFace: FONT,
      fontSize: 9,
      color: COLOR.secondary,
      margin: 0,
      valign: 'top',
    });
    rdSlide.addShape('line', {
      x: x + 0.18,
      y: 3.55,
      w: scW - 0.36,
      h: 0,
      line: { color: COLOR.border, width: 0.75 },
    });
    rdSlide.addText('Ключевые результаты', {
      x: x + 0.18,
      y: 3.68,
      w: scW - 0.36,
      h: 0.24,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: COLOR.ink,
      margin: 0,
    });
    rdSlide.addText(
      phase.deliverables.map((d) => `• ${truncate(d, 115)}`).join('\n\n'),
      {
        x: x + 0.18,
        y: 3.98,
        w: scW - 0.36,
        h: 2.6,
        fontFace: FONT,
        fontSize: 8.7,
        color: COLOR.secondary,
        margin: 0,
        valign: 'top',
        lineSpacingMultiple: 1.15,
      },
    );
  });

  addSlideFooter(rdSlide, rdSlideNum, totalSlides, 'Дорожная карта и дальнейшие шаги');

  const rawOutput = await pptx.write({ outputType: 'nodebuffer' });
  if (Buffer.isBuffer(rawOutput)) {
    return rawOutput;
  }
  if (rawOutput instanceof ArrayBuffer) {
    return Buffer.from(rawOutput);
  }
  if (rawOutput instanceof Uint8Array) {
    return Buffer.from(rawOutput);
  }
  throw new Error('Не удалось сформировать буфер PPTX.');
}
