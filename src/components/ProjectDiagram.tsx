import { ProjectRecord } from '../types';

interface ProjectDiagramProps {
  project: ProjectRecord;
}

export function ProjectDiagram({ project }: ProjectDiagramProps) {
  switch (project.diagramType) {
    case 'qc-funnel':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Трёхпанельная архитектура ANFISA-QC: документы и AI-OCR, дефекты с цитатами и тактика AI с протоколом КИЛИ/ВК">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="26" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600">
            Case DetailWorkbench · СОП МО (100) &gt; КР МЗ РФ (50)
          </text>
          <rect x="20" y="38" width="118" height="114" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.5" fontWeight="600">1. Документы</text>
          <text x="79" y="76" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.8">PDF · DOCX · RTF</text>
          <text x="79" y="92" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.8">TXT · MD · AI-OCR</text>
          <rect x="34" y="108" width="90" height="26" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="125" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="8.5">Качество OCR</text>

          <rect x="151" y="38" width="118" height="114" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.5" fontWeight="600">2. Дефекты</text>
          <text x="210" y="76" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.8">caseQuote</text>
          <text x="210" y="92" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.8">normReference</text>
          <rect x="165" y="108" width="90" height="26" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="125" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.5">МКБ-10 · СОПы</text>

          <rect x="282" y="38" width="118" height="114" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.5" fontWeight="600">3. Тактика AI</text>
          <text x="341" y="76" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.8">Gemini API</text>
          <text x="341" y="92" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.8">Дообследование</text>
          <rect x="296" y="108" width="90" height="26" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="125" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.5">Копировать</text>

          <path d="M79 152 V164 M210 152 V164 M341 152 V164 M79 164 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="170" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="191" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono" fontSize="9.8">
            Протокол КИЛИ / ВК (protocolHistory) · DOCX / PDF / XLSX
          </text>
        </svg>
      );
    case 'assistant-bridge':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура Anfisa_Medical_assistant: опрос и OCR, скоринг CPS и автомаршрутизация на 4 комиссии, 7-дневная аналитика виталей, симулятор консилиумов и экспорт HL7 FHIR JSON">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.1" fontWeight="600">
            Anfisa_Medical_assistant · CPS и Комиссии
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Опрос / OCR</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.3">Текст и голос</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">Блоки ЭМК · Debounce</text>
          <rect x="33" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="124" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.1">PDF / Фото OCR</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">CPS и Маршрут</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.3">Онко · КК · КЭК</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">Этическая комиссия</text>
          <rect x="164" y="106" width="92" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="124" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.1">Светофор CPS</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Витали 7 дней</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.3">АД · ЧСС · SpO2</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">T°C · Глюкоза</text>
          <rect x="295" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="124" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="8.2">Мнение ИИ</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.5">
            Симулятор консилиумов · PDF протоколы · HL7 FHIR JSON (МИС)
          </text>
        </svg>
      );
    case 'evogen-curves':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура EvoGen-Analytics: Evo 2 StripedHyena 2, Zero-Shot ΔLL, 3D NGL.js, геномный браузер D3.js, биобезопасность ВОЗ/HHS и ДНК-инкубатор">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.2" fontWeight="600">
            EvoGen-Analytics · Evo 2 (StripedHyena 2 · 1M bp)
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="79" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Геном / Zero-Shot</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.4">De Novo · ΔLL</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">FASTA · GenBank</text>
          <rect x="33" y="106" width="92" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="79" y="124" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.2">SAE · blocks.28</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="210" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Браузер и 3D</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.4">D3.js · Circular</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">GC · Alignment</text>
          <rect x="164" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="210" y="124" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.2">NGL.js · PDB</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Инкубатор / Bio</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.4">OD600 · CHO/E.coli</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">Порог 95% · 10×SA</text>
          <rect x="295" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="124" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="8.1">ВОЗ / US HHS</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.5">
            evo2_1b..40b (FP8/INT4) · Hopper GPU · Gemini · PDF/CSV/JSON
          </text>
        </svg>
      );
    case 'qwanthorus-node':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура Qwanthorus: 3D-студия Three.js, расчётный модуль HPC, Spectroscopy Studio и экспорт PDF с Gemini AI">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.3" fontWeight="600">
            Qwanthorus · Химфак МГУ · «Ломоносов-2» (HPC sim)
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="79" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.5" fontWeight="600">3D-Студия</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.6">Three.js · Fallback</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.5">HOMO / LUMO</text>
          <rect x="34" y="106" width="90" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="79" y="124" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.4">ESP · |μ| · VDW</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="210" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.5" fontWeight="600">Квантовый расчёт</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.5">RHF · DFT · MP2</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.4">PM6 · cc-pVDZ</text>
          <rect x="165" y="106" width="90" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="210" y="124" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="8.2">SCRF/PCM/SMD</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.5" fontWeight="600">Spectroscopy</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.6">ИК (C=O, O-H)</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.5">УФ-Вид · ЯМР</text>
          <rect x="296" y="106" width="90" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="124" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.4">¹H · ¹³C пики</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono" fontSize="9.5">
            PDF-отчёт (jsPDF) · Практикум МГУ (4 лабы) · Gemini AI
          </text>
        </svg>
      );
    case 'drug-matrix':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура DrugChecker PharmacoVigilance AI CDSS: профиль пациента, двухуровневый анализ RAG+JSON+Gemini, панели CYP450 и экспорт PDF/CSV">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.2" fontWeight="600">
            DrugChecker · PharmacoVigilance AI CDSS
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Профиль / Коды</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.5">RxNorm · WHO ATC</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.3">МКБ-10 · Beers 2023</text>
          <rect x="33" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="124" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="8.3">КК Кокрофт-Голт</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Анализ DDI</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.5">JSON правила</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.3">+ Gemini 3.6 Flash</text>
          <rect x="164" y="106" width="92" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="124" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.2">Alert · Гонг</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Панели (D3/RC)</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.4">CYP450 · P-gp</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">СКФ · МНО · K+ · QTc</text>
          <rect x="295" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="124" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.2">What-If отмена</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.8">
            PDF-протокол (jsPDF + html2canvas) · CSV для МИС / 1С
          </text>
        </svg>
      );
    case 'triage-flow':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура MedAssist-AI: 100% офлайн Android без разрешения INTERNET, фоновая запись, Vosk/LiteRT, ClinicalAiEngine, красные флаги, Авто-TTS и Room v7">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.1" fontWeight="600">
            MedAssist-AI · Offline Android (No INTERNET)
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Аудио / Запись</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.3">Foreground Svc</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">AAC 44.1кГц .m4a</text>
          <rect x="33" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="124" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.1">Врач / Пациент</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Локальный STT/ИИ</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.3">Vosk · LiteRT 1.4</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">16кГц PCM · Отриц.</text>
          <rect x="164" y="106" width="92" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="124" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.2">Engine &lt; 50 мс</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Копайлот и ЭМК</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.3">ОКС/ОНМК/ТЭЛА</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">МКБ-10 (60+) · Rp</text>
          <rect x="295" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="124" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="8.2">Авто-TTS · Демо</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.6">
            Kotlin 2.2 · Room v7 (SQLite WAL) · PdfDocument + FileProvider
          </text>
        </svg>
      );
    case 'form-pipeline':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура Form-Filling-Tool- (Заполняшка ЦРБ): 3 анкеты Яндекс Форм, режимы dry-run/real/Selenium, Squid прокси + SSH Debian 12, Telegram и журнал JSON">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.1" fontWeight="600">
            Заполняшка ЦРБ · Yandex Forms Gateway
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">3 Анкеты ЦРБ</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.2">Диспансеризация (21)</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">Приём / Жалоба (26)</text>
          <rect x="33" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="124" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="8.2">Питание (12 пол.)</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Режим отправки</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.2">http_dry_run (def.)</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.2">http_real (риск)</text>
          <rect x="164" y="106" width="92" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="124" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="8.1">Selenium Worker</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Сеть и Прокси</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.2">Squid CONNECT</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.1">Captcha 302 / 403</text>
          <rect x="295" y="106" width="92" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="124" textAnchor="middle" fill="#A16207" fontFamily="IBM Plex Mono" fontSize="8.1">ssh2 · Debian 12</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.4">
            ScheduleManager · Telegram · LogsTab (JSON) · ChatTab (AI)
          </text>
        </svg>
      );
    case 'qms-sla':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура QMS-AS-RUE (АС РНС): регистрация НС и Near-miss с голосовым вводом и PWA, SLA Core, RCA/CAPA, тепловая карта D3.js и экспорт DOCX/XLSX">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.1" fontWeight="600">
            QMS-AS-RUE · АС РНС · Суворовская ЦРБ
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Регистрация</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.2">Прил. №7 · №16</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.1">Near-miss / НС</text>
          <rect x="28" y="106" width="102" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="123.5" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="7.9">Голос · PWA Cache</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">SLA Core</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.2">H+2ч · H+24ч (РЗН)</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.1">H+3д · H+30д Акт</text>
          <rect x="159" y="106" width="102" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="123.5" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="7.7">Red Flags · сокрыт.</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">RCA / CAPA</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.2">5 Почему · Исикава</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.1">5 уровней CAPA</text>
          <rect x="290" y="106" width="102" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="123.5" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="7.9">D3.js · NCC MERP</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.4">
            323-ФЗ · 785н · 203н · 152-ФЗ · DOCX / XLSX / CSV
          </text>
        </svg>
      );
    case 'deid-vault':
      return (
        <svg viewBox="0 0 420 220" className="h-full w-full" role="img" aria-label="Архитектура MedicalFreeData: локальный разбор форматов и OCR rus+eng, маскировка и псевдонимизация по 152-ФЗ/323-ФЗ, очистка метаданных и шифрование AES-256-GCM (.medenc и .medmap)">
          <rect x="0" y="0" width="420" height="220" fill="#F0F3F7" />
          <text x="20" y="25" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="9.1" fontWeight="600">
            MedicalFreeData · Локально в браузере (152/323-ФЗ)
          </text>

          <rect x="20" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="79" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Вход и OCR</text>
          <text x="79" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.0">DOCX · XLSX · ODT</text>
          <text x="79" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.0">PDF · RTF · Сканы</text>
          <rect x="28" y="106" width="102" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="79" y="123.5" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Mono" fontSize="7.7">tesseract rus+eng</text>

          <rect x="151" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="210" y="58" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Обезличивание</text>
          <text x="210" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.0">Маска · █ · Псевдон.</text>
          <text x="210" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.0">Ретушь · Метаданные</text>
          <rect x="159" y="106" width="102" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="210" y="123.5" textAnchor="middle" fill="#1D4ED8" fontFamily="IBM Plex Mono" fontSize="7.8">Риск 0–100 · SHA</text>

          <rect x="282" y="38" width="118" height="112" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
          <text x="341" y="58" textAnchor="middle" fill="#0F172A" fontFamily="IBM Plex Sans" fontSize="10.4" fontWeight="600">Криптоархив</text>
          <text x="341" y="75" textAnchor="middle" fill="#3F4B5F" fontFamily="IBM Plex Mono" fontSize="8.0">AES-256-GCM</text>
          <text x="341" y="91" textAnchor="middle" fill="#64748B" fontFamily="IBM Plex Mono" fontSize="8.0">PBKDF2 · 100k</text>
          <rect x="290" y="106" width="102" height="28" rx="3" fill="#F0F3F7" stroke="#CBD5E1" />
          <text x="341" y="123.5" textAnchor="middle" fill="#0F766E" fontFamily="IBM Plex Mono" fontSize="7.9">.medenc · .medmap</text>

          <path d="M79 150 V163 M210 150 V163 M341 150 V163 M79 163 H341" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          <rect x="20" y="169" width="380" height="34" rx="4" fill="#0F172A" />
          <text x="210" y="190" textAnchor="middle" fill="#F8FAFC" fontFamily="IBM Plex Mono" fontSize="8.2">
            ZIP · Отчёт HTML/CSV/JSON · /api/analyze (store: false)
          </text>
        </svg>
      );
  }
}
