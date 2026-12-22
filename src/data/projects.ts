import { ClinicalScenario, ProjectDomain, ProjectRecord, RoadmapPhase, VerificationLevel } from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_biomed_ecosystem_1797921711802.jpg';

export interface PublicNeighborRepo {
  name: string;
  url: string;
  stack: string;
  updated: string;
  relevance: string;
}

export const PUBLIC_NEIGHBOR_REPOS: PublicNeighborRepo[] = [
  {
    name: 'redact_medical',
    url: 'https://github.com/developer3000S/redact_medical',
    stack: 'Python · PyMuPDF (fitz)',
    updated: '2026-12-19',
    relevance: 'Обезличивание медицинских PDF по 152-ФЗ и 323-ФЗ с физическим удалением текстового слоя — прямое дополнение к ANFISA-QC перед вызовами Gemini API.',
  },
  {
    name: 'Llama2-Medical-Chatbot',
    url: 'https://github.com/developer3000S/Llama2-Medical-Chatbot',
    stack: 'Python',
    updated: '2026-06-09',
    relevance: 'Локальный медицинский чат-бот — смежная база для MedAssist-AI и Anfisa_Medical_assistant.',
  },
  {
    name: 'openrag-rus',
    url: 'https://github.com/developer3000S/openrag-rus',
    stack: 'Python · Langflow · Docling · OpenSearch',
    updated: '2026-09-10',
    relevance: 'Self-hosted RAG-стек с разбором документов — база для локальной проверки федеральных КР МЗ РФ и СОПов клиники.',
  },
  {
    name: 'Uncensored-Local-Studio-Rus',
    url: 'https://github.com/developer3000S/Uncensored-Local-Studio-Rus',
    stack: 'JavaScript · Ollama · Whisper · Kokoro',
    updated: '2026-11-11',
    relevance: 'Офлайн-инференс без отправки медданных в облака — резервный контур для соблюдения врачебной тайны.',
  },
];

export const DOMAIN_LABELS: Record<ProjectDomain, string> = {
  'quality-audit': 'Экспертиза КЭР',
  'clinical-ai': 'Клинический ИИ',
  pharmacology: 'Фармакобезопасность',
  automation: 'Автоматизация',
  genomics: 'Геномика / аналитика',
  computational: 'Вычислительное ядро',
};

export const VERIFICATION_LABELS: Record<VerificationLevel, string> = {
  confirmed: 'Подтверждён (README)',
  partial: 'Частично подтверждён',
  hypothesis: 'Приватный / 404 — гипотеза',
};

export const PRIORITY_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Приоритет 1 — ядро',
  2: 'Приоритет 2 — развитие',
  3: 'Приоритет 3 — аудит',
};

export const INITIAL_PROJECTS: ProjectRecord[] = [
  {
    id: 'anfisa-qc',
    name: 'ANFISA-QC',
    shortTitle: 'ANFISA-QC',
    domain: 'quality-audit',
    verificationLevel: 'confirmed',
    priority: 1,
    layer: 1,
    role: 'Автоматизированная система клинико-экспертной оценки медпомощи (КЭР), выявления дефектов по СОПам/стандартам МЗ РФ и формирования протоколов КИЛИ и ВК.',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Это НЕ геномный VCF-модуль ForomePlatform/anfisa, а полнофункциональная клинико-экспертная платформа для начмеда (зам. главврача по КЭР — Шестопалов Д.Л.), комиссий КИЛИ и ВК (включая Ризоева М., Крылова Ю.А.). Реализует иерархию стандартов: локальные приказы и СОПы МО (Приоритет 100) выше федеральных КР МЗ РФ (Приоритет 50).',
    inferredScope:
      'Полный функциональный контур подтверждён. Вне рамок README остаются только внутренние метрики точности выявления дефектов, детали авторизации/хранилища БД и схема обезличивания персональных данных перед передачей документов в @google/genai (Gemini).',
    keyModules: [
      {
        title: 'Навигация и роли',
        detail: 'Collapsible Sidebar (icon rail + localStorage), категории «Клинический контроль», «Аналитика и аудит», «Система», мобильный Drawer.',
      },
      {
        title: 'Case Registry и импорт/экспорт',
        detail: 'Фильтры по риску ТФОМС/Росздравнадзора и статусам, пакетный импорт PDF/DOCX/XLSX/CSV (МКБ-10, врач), экспорт Excel/Word/PDF, Case Compare.',
      },
      {
        title: '3-панельный Case DetailWorkbench',
        detail: 'Документы и AI-OCR (DOCX, TXT, MD, RTF, PDF) · Дефекты (caseQuote, normReference, типы нарушений) · Тактика AI с копированием.',
      },
      {
        title: 'Протоколы КИЛИ и ВК (protocolHistory)',
        detail: 'Автоархивирование всех редакций с откатом версий, экспорт DOCX и PDF с подписями членов комиссии.',
      },
      {
        title: 'Аналитика начмеда и справочник',
        detail: 'Диаграммы Recharts (Q1 2025, 6 категорий дефектов), выбор периода и пресеты, «Экспорт для начмеда» (PDF с печатью/подписью, CSV), Помощь/FAQ и CHANGELOG.md.',
      },
    ],
    targetUsers: 'Зам. главврача по КЭР (начмед), члены КИЛИ и ВК, эксперты качества медицинской помощи',
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Recharts',
      'Motion',
      'Lucide Icons',
      'docx / mammoth / xlsx / pdfjs-dist / html2canvas',
      'Node.js / Express / esbuild',
      '@google/genai (Gemini)',
      'Docker Compose',
    ],
    inputs: 'Истории болезни, выписки, карты вызовов и сканы (PDF, DOCX, XLSX, CSV, TXT, MD, RTF), локальные СОПы (100) и КР МЗ РФ (50)',
    outputs: 'Реестр дефектов с цитатами (caseQuote + normReference), протоколы КИЛИ/ВК (DOCX/PDF с историей версий), отчёты начмеда (PDF/CSV)',
    strengths: [
      'Завершённый практический продукт под реальный процесс КЭР, КИЛИ, ВК и риски ТФОМС/Росздравнадзора.',
      'Строгая доказательность каждого дефекта: точная цитата caseQuote и ссылка на норму normReference.',
      'Умная иерархия стандартов (локальные приказы и СОПы МО = 100, федеральные КР МЗ РФ = 50).',
      'Полный цикл работы с документами (AI-OCR, pdfjs-dist, mammoth, xlsx, docx, html2canvas) и версионирование протоколов.',
    ],
    risks: [
      'Обращение к внешнему облачному API Gemini (@google/genai) с медицинскими картами требует строгого обезличивания (152-ФЗ / 323-ФЗ — можно переиспользовать redact_medical).',
      'Точность AI-OCR на сложных рукописных сканах и стабильность детекции дефектов нуждаются в эталонной валидации экспертами.',
      'Вёрстка PDF/DOCX-отчётов и протоколов с подписями и печатью чувствительна к длинным таблицам и кириллическим шрифтам.',
    ],
    openQuestions: [
      'Как реализовано обезличивание ФИО/СНИЛС/полиса ОМС перед отправкой текста в Gemini API?',
      'Какая БД хранит кейсы, документы и protocolHistory в продакшн Docker Compose?',
      'Планируется ли перенос проверки назначений в DrugChecker и связка с Anfisa_Medical_assistant?',
    ],
    nextStep: 'Интегрировать модуль обезличивания redact_medical (152-ФЗ/323-ФЗ) перед вызовами Gemini API и зафиксировать контракт с Anfisa_Medical_assistant и DrugChecker.',
    relatedIds: ['qms-as-rue', 'medical-free-data', 'anfisa-medical-assistant', 'drugchecker', 'medassist-ai', 'form-filling-tool'],
    repoUrl: 'https://github.com/developer3000S/ANFISA-QC',
    presenterNotes: 'Ключевой флагманский проект портфеля! Внимание: прошлая ошибка с привязкой к ForomePlatform/anfisa полностью устранена — теперь слайд отражает реальную систему КЭР.',
    diagramType: 'qc-funnel',
    isUserEdited: true,
  },
  {
    id: 'qms-as-rue',
    name: 'QMS-AS-RUE',
    shortTitle: 'АС РНС (ЦРБ)',
    domain: 'quality-audit',
    verificationLevel: 'confirmed',
    priority: 1,
    layer: 1,
    role: 'Автоматизированная система регистрации и анализа нежелательных событий (АС РНС) для ВКК и БМД в ГУЗ «Суворовская ЦРБ».',
    confirmedContext:
      'Подтверждено по переданному описанию проекта QMS-AS-RUE (репозиторий developer3000S). Платформа автоматизирует полный цикл внутреннего контроля качества и безопасности медицинской деятельности по 323-ФЗ (ст. 89, 90, 13), Приказам МЗ РФ № 785н и № 203н, 152-ФЗ и локальному Приказу ГУЗ «Суворовская ЦРБ» от 30.09.2026 № 14-07-01/ЛП.',
    inferredScope:
      'Функциональный состав, нормативная база, SLA-контроль, RCA/CAPA, D3.js-карта рисков и экспорт DOCX/XLSX/CSV подтверждены. Вне переданного описания остаются точный стек фронтенда/бэкенда, способ хранения реестра инцидентов и механизм аутентификации/ролей.',
    keyModules: [
      {
        title: 'Регистрация, голос и Offline / PWA',
        detail: 'Карта анализа НС (Приложение № 7) и экспресс-форма Near-miss (Приложение № 16); голосовой ввод (Web Speech API, русский язык) с автоформатированием; Service Worker & PWA Caching для нестабильной сети в отделениях.',
      },
      {
        title: 'Реестры, пакетный выбор и экспорт',
        detail: 'Централизованный реестр службы КЭР и локальные реестры отделений, массовое назначение ответственного за RCA, прямой экспорт карточки и CAPA в .docx (библиотека docx), аналитика в .xlsx/CSV и режим обезличивания по 152-ФЗ.',
      },
      {
        title: 'SLA Core (контроль нормативных сроков)',
        detail: 'Автоматическое отслеживание критических контрольных точек: H + 2 ч (телефонный доклад), H + 24 ч (Росздравнадзор), H + 3 дн. (приказ комиссии), H + 30 дн. (Акт) с цветовой индикацией.',
      },
      {
        title: 'Лаборатория RCA и план CAPA',
        detail: 'Системные комиссионные расследования без поиска виновных: методика «5 Почему» (Five Whys), интерактивная диаграмма Исикавы («Рыбий скелет») и план CAPA с 5-уровневой шкалой эффективности.',
      },
      {
        title: 'KPI-карточки, D3.js Heatmap и Red Flags',
        detail: 'Тепловая матрица рисков больницы (D3.js: 15 категорий НС, шкала NCC MERP A–I, отделения и интервалы), KPI (активные RCA, время закрытия CAPA, SLA за квартал) и детектор сокрытия «Red Flags» (нулевая отчётность).',
      },
    ],
    targetUsers: 'Врачи, медсёстры, заведующие отделениями, эксперты службы КЭР и главный врач ГУЗ «Суворовская ЦРБ»',
    techStack: [
      'Service Worker & PWA Caching',
      'Web Speech API (ru-RU)',
      'D3.js (Heatmap рисков)',
      'docx (.docx генерация)',
      'Экспорт XLSX / CSV',
      'Режим обезличивания (152-ФЗ)',
      'Шкала NCC MERP A–I · RCA / CAPA',
    ],
    inputs: 'Карты НС (Приложение № 7), экспресс-формы Near-miss (Приложение № 16), голосовая диктовка фабулы, данные отделений и расследований RCA',
    outputs: 'Реестры КЭР и отделений, SLA-статусы (H+2ч / 24ч / 3д / 30д), диаграмма Исикавы, планы CAPA, тепловая карта D3.js, .docx / .xlsx / CSV и алерты Red Flags',
    strengths: [
      'Полное соответствие российской нормативной базе: 323-ФЗ, Приказы МЗ РФ № 785н и № 203н, 152-ФЗ и локальный приказ ГУЗ «Суворовская ЦРБ».',
      'Зрелая культура безопасности без поиска виновных: раздельный учёт Near-miss, «5 Почему», Исикава, 5-уровневая шкала CAPA и детектор сокрытия «Red Flags».',
      'Учёт реальных условий стационара: офлайн-кеш PWA для нестабильной сети, голосовой ввод фабулы, массовое назначение RCA и прямой выпуск Word/Excel.',
    ],
    risks: [
      'В переданном описании не указаны серверный стек, СУБД и ролевая модель доступа — критично для защиты врачебной тайны и неизменяемого аудита (323-ФЗ / 152-ФЗ).',
      'Кеширование инцидентов в Service Worker / браузере требует шифрования и строгой политики очистки на общих компьютерах отделений.',
      'Web Speech API в браузерах может отправлять аудиопоток на внешние серверы распознавания — необходимо явно учитывать требования 152-ФЗ или использовать локальный STT (по опыту MedAssist-AI).',
    ],
    openQuestions: [
      'Какой стек фронтенда/бэкенда и СУБД используется для централизованного реестра службы КЭР?',
      'Как настроены аутентификация, разграничение прав (отделения vs КЭР vs главврач) и аудит-лог правок?',
      'Планируется ли прямая связка АС РНС с ANFISA-QC (КИЛИ/ВК) и локальный STT вместо браузерного Web Speech API?',
    ],
    nextStep: 'Описать серверную БД/RBAC, оценить безопасность PWA-кеша и Web Speech API по 152-ФЗ и согласовать обмен событиями с ANFISA-QC.',
    relatedIds: ['anfisa-qc', 'medical-free-data', 'anfisa-medical-assistant', 'drugchecker', 'medassist-ai'],
    repoUrl: 'https://github.com/developer3000S/QMS-AS-RUE',
    presenterNotes: 'Восьмой подтверждённый проект (Слой 01, Приоритет 1): АС РНС для ГУЗ «Суворовская ЦРБ» — прямое дополнение ANFISA-QC в контуре ВКК и БМД.',
    diagramType: 'qms-sla',
  },
  {
    id: 'anfisa-medical-assistant',
    name: 'Anfisa_Medical_assistant',
    shortTitle: 'Anfisa Med',
    domain: 'clinical-ai',
    verificationLevel: 'confirmed',
    priority: 1,
    layer: 2,
    role: 'Клинический ИИ-ассистент для опроса пациентов, скоринга CPS, автомаршрутизации на 4 врачебные комиссии, 7-дневной аналитики виталей и экспорта HL7 FHIR JSON.',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Самостоятельная система внутри линейки ANFISA, принципиально отличающаяся от офлайн Android-помощника MedAssist-AI и от аудитора КЭР ANFISA-QC: фокус на адаптивном опросе, приоритизации CPS, маршрутизации на комиссии (онкоконсилиум, КК, КЭК, этика), симуляторе консилиумов и обмене через HL7 FHIR JSON.',
    inferredScope:
      'Полный продуктовый функционал подтверждён по README. Вне README остаются точный стек фронтенда/бэкенда, используемые LLM/STT/OCR-провайдеры (облачные или локальные) и версия/профиль экспорта HL7 FHIR.',
    keyModules: [
      {
        title: 'Адаптивный опрос и автоструктурирование',
        detail: 'Текстовый и голосовой ввод жалоб с медицинской транскрибацией, динамическими вопросами, раскладкой по блокам ЭМК (анамнез болезни/жизни, статус) и автосохранением (debounce).',
      },
      {
        title: 'Автомаршрутизация и скоринг CPS',
        detail: 'Привязка карты к 4 комиссиям (Онкоконсилиум, Контроль качества, КЭК, Этическая) со смарт-карточкой обоснования; Clinical Priority Score со светофором (Низкий / Средний / Высокий / Критический).',
      },
      {
        title: 'Аналитика виталей (7 дней) и мнение ИИ',
        detail: 'Графики АД/ЧСС (кардио), SpO2/T°C (общие), глюкоза ммоль/л (гликемия), автодетекция отклонений и динамическая карточка «Мнение ИИ-ассистента» с рекомендациями врачу.',
      },
      {
        title: 'Симулятор комиссий и консилиумов',
        detail: 'Интерактивная среда коллегиальных дебатов профильных специалистов с автоматической генерацией клинических протоколов и официальных заключений.',
      },
      {
        title: 'PDF, HL7 FHIR JSON, OCR и UX',
        detail: 'Экспорт выписок/протоколов/направлений в PDF и HL7 FHIR JSON для МИС; OCR-загрузка PDF и изображений; светлая/тёмная темы, skeleton screens и тосты критических событий.',
      },
    ],
    targetUsers: 'Лечащие врачи, дежурные смены, члены онкоконсилиумов, КЭК, этической и качественной комиссий',
    techStack: [
      'Стек не указан в README (уточнить)',
      'Voice STT + OCR (PDF / изображения)',
      'LLM (облако или локально — не указано)',
      'HL7 FHIR JSON',
      'PDF-экспорт',
      'Светлая / тёмная тема · Skeleton UX',
    ],
    inputs: 'Голосовые/текстовые ответы пациента, 7-дневные ряды виталей (АД, ЧСС, SpO2, T°C, глюкоза), загруженные PDF и изображения (OCR)',
    outputs: 'Структурированная ЭМК, индекс CPS, маршрутизация на 4 комиссии, 7-дневные графики, мнение ИИ, протоколы консилиумов, PDF и HL7 FHIR JSON',
    strengths: [
      'Замыкает полный цикл линейки ANFISA: первичный опрос и CPS-маршрутизация на входе + экспертиза КЭР в ANFISA-QC на выходе.',
      'Сразу ориентирована на интеграцию с МИС через международный стандарт HL7 FHIR JSON и симуляцию коллегиальных решений.',
      'Продуманная эргономика для дежурных смен: светлая/тёмная темы, debounced autosave, skeleton screens и критические тосты.',
    ],
    risks: [
      'Провайдеры LLM, STT и OCR не указаны в README — при использовании облачных API необходимы обезличивание (redact_medical) и серверный прокси по 152-ФЗ / 323-ФЗ.',
      'Автоматическая маршрутизация на онкоконсилиум и скоринг CPS несут высокий риск недооценки критических случаев и требуют обязательной клинической валидации.',
      'Пересечение с генерацией протоколов в ANFISA-QC и приёмом в MedAssist-AI требует чёткого единого JSON/FHIR-контракта между системами.',
    ],
    openQuestions: [
      'Какой стек и какие LLM/STT/OCR-движки используются внутри (облачные Gemini/OpenAI или локальные)?',
      'Какая версия и профиль HL7 FHIR JSON выгружаются (R4 / RuCore) и проверена ли совместимость с целевой МИС?',
      'Планируется ли прямая передача карт и протоколов комиссий из Anfisa_Medical_assistant в ANFISA-QC?',
    ],
    nextStep: 'Зафиксировать стек/провайдеры ИИ с соблюдением 152-ФЗ, согласовать единый контракт HL7 FHIR JSON с ANFISA-QC и провалидировать правила CPS на контрольной выборке.',
    relatedIds: ['anfisa-qc', 'medassist-ai', 'drugchecker'],
    repoUrl: 'https://github.com/developer3000S/Anfisa_Medical_assistant',
    presenterNotes: 'Последний (7 из 7) подтверждённый проект по README: адаптивный опрос, CPS, автомаршрутизация на 4 комиссии, 7-дневные витали, симулятор консилиумов, OCR, PDF и HL7 FHIR JSON.',
    imagePath: '/src/assets/images/visual_clinical_ai_1797921714721.jpg',
    imageAlt: 'Оптические стеклянные призмы и матовые панели, выстроенные в единую архитектурную структуру',
    diagramType: 'assistant-bridge',
  },
  {
    id: 'drugchecker',
    name: 'DrugChecker',
    shortTitle: 'DrugChecker',
    domain: 'pharmacology',
    verificationLevel: 'confirmed',
    priority: 1,
    layer: 3,
    role: 'Клиническая система поддержки принятия решений (CDSS) для анализа межлекарственных взаимодействий, фармакокинетики (CYP450) и пациентской безопасности.',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Интеллектуальная веб-платформа PharmacoVigilance AI CDSS объединяет локальную базу правил (JSON), нормализацию МНН по стандартам NIH NLM RxNorm / WHO ATC, расчёт рисков по критериям Beers 2023 и формуле Кокрофта-Голта с синтезом через Google Gemini.',
    inferredScope:
      'Функциональный контур и стек подтверждены по README. Вне README остаются состав и регулярность обновления локальной JSON-базы взаимодействий (связь с MedicalFreeData / ГРЛС), а также наличие серверного прокси для ключей Gemini API и обезличивания профилей пациентов.',
    keyModules: [
      {
        title: 'Двухуровневый анализ (RAG + JSON + Gemini)',
        detail: 'Нормализация МНН по NIH NLM RxNorm и WHO ATC; автономная локальная база правил JSON + интеллектуальный синтез через @google/genai (Gemini 3.6 Flash).',
      },
      {
        title: 'Профиль пациента и дозирование',
        detail: 'ИМТ, поправки на возраст (критерии Beers 2023 и педиатрия), формула Кокрофта-Голта (КК/СКФ с коррекцией Метформина, ПОАК, иАПФ), коморбидность МКБ-10 (ЯБ, кровотечения, QTc, гиперкалиемия).',
      },
      {
        title: 'Аналитика (Recharts & D3.js)',
        detail: 'DrugRegimenRiskDynamicsChart (симулятор де-прескрайбинга «What-If»), LabTrendVisualization (прогноз СКФ, МНО, K+, QTc), Cyp450PathwayVisualization (CYP3A4, CYP2C9, CYP2C19, P-gp).',
      },
      {
        title: 'Medication Alert и навигация',
        detail: 'Список постоянной терапии в профиле, мгновенные push-уведомления и звуковой гонг при конфликте нового препарата; складной sidebar с сохранением в localStorage.',
      },
      {
        title: 'Экспорт PDF/CSV и документация',
        detail: 'Детальный клинический PDF-протокол с планом лабконтроля (jsPDF + html2canvas), экспорт CSV для МИС / 1С, встроенный справочник архитектуры, Help и CHANGELOG.md.',
      },
    ],
    targetUsers: 'Клинические фармакологи, терапевты, врачи стационара и эксперты КЭР',
    techStack: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Recharts',
      'D3.js',
      'jsPDF',
      'html2canvas',
      '@google/genai (Gemini 3.6 Flash)',
      'RxNorm · WHO ATC · МКБ-10 · Beers 2023',
    ],
    inputs: 'Схема препаратов (МНН / RxNorm / ATC), возраст, вес, пол, креатинин сыворотки, диагнозы МКБ-10, постоянная терапия',
    outputs: 'Индекс риска и де-прескрайбинг What-If, тренды СКФ/МНО/K+/QTc, карта CYP450/P-gp, push-оповещения, PDF-протокол и CSV (МИС / 1С)',
    strengths: [
      'Двухуровневый контур: детерминированные локальные правила JSON отделены от пояснительного синтеза Gemini.',
      'Глубокая клиническая проработка: Кокрофт-Голт, Beers 2023, МКБ-10, QTc, CYP450 и симулятор отмены «What-If».',
      'Прямая связка с ANFISA-QC (проверка дефектов фармакотерапии) и интеграционный экспорт PDF/CSV для МИС / 1С.',
    ],
    risks: [
      'Вызовы Gemini API из React-фронтенда без серверного прокси создают риск утечки ключа и передачи персональных/клинических данных (152-ФЗ / 323-ФЗ).',
      'Источник, полнота и периодичность обновления локальной JSON-базы взаимодействий требуют формальной валидации (риск ложноотрицательных пропусков).',
      'Прогнозные тренды СКФ, МНО, K+ и QTc важно явно маркировать как оценочную поддержку, а не замену лабораторного контроля.',
    ],
    openQuestions: [
      'Откуда наполняется и как обновляется локальная база JSON (ГРЛС, openFDA, DrugBank, MedicalFreeData)?',
      'Вынесен ли вызов @google/genai за серверный прокси и используется ли обезличивание redact_medical?',
      'Планируется ли прямая API-связка DrugChecker с экраном дефектов лечения в ANFISA-QC?',
    ],
    nextStep: 'Добавить серверный прокси + обезличивание redact_medical перед Gemini, зафиксировать контракт JSON для ANFISA-QC и провалидировать локальную базу на контрольных клинических кейсах.',
    relatedIds: ['anfisa-qc', 'qwanthorus', 'medassist-ai', 'anfisa-medical-assistant', 'form-filling-tool'],
    repoUrl: 'https://github.com/developer3000S/DrugChecker',
    presenterNotes: 'Подтверждён по README пользователя: полноценная PharmacoVigilance AI CDSS (RxNorm, ATC, Beers 2023, Кокрофт-Голт, CYP450/D3.js, What-If, Medication Alert, jsPDF/CSV, Gemini 3.6 Flash).',
    imagePath: '/src/assets/images/visual_pharma_safety_1797921709952.jpg',
    imageAlt: 'Лабораторные боросиликатные флаконы и матовая молекулярная решётка в мягком дневном свете',
    diagramType: 'drug-matrix',
  },
  {
    id: 'medassist-ai',
    name: 'MedAssist-AI',
    shortTitle: 'MedAssist-AI',
    domain: 'clinical-ai',
    verificationLevel: 'confirmed',
    priority: 1,
    layer: 2,
    role: '100% автономный офлайн-помощник врача на Android (без разрешения INTERNET) для амбулаторного приёма, ФАП и выездных бригад.',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Это нативное Android-приложение на Kotlin 2.2.10 + Jetpack Compose + SQLite (Room v7): фоновая запись диалогов, офлайн-распознавание Vosk/Kaldi и LiteRT, локальный клинический парсер (< 50 мс), детекция «красных флагов», голосовой копайлот (Авто-TTS) и экспорт PDF без сети, облачных API и ключей.',
    inferredScope:
      'Архитектура, стек и 100% офлайн-контур полностью подтверждены по README. Вне README остаются фактическое качество ASR на зашумлённом приёме с русской медтерминологией и наличие шифрования локальных .m4a-файлов / БД Room (например, SQLCipher).',
    keyModules: [
      {
        title: 'Фоновая запись и выбор спикера',
        detail: 'ConsultationAudioService (Foreground Service, PARTIAL_WAKE_LOCK 4ч), RecordingManager (AAC-LC 44.1 кГц 128 кбит/с, сегменты ≤200 МБ, контроль ≥5 МБ), переключение «Пациент»/«Врач» из уведомления.',
      },
      {
        title: 'Офлайн-STT (Vosk / LiteRT)',
        detail: 'OfflineFileTranscriptionService, AudioFileDecoder (MediaCodec/WAV → 16 кГц PCM), VoskTranscriberJava (0.3.75), LiteRtSpeechTranscriber (1.4.0), импорт .zip/.tflite, OnDeviceAudioFileRecognizer и диагностика Logcat.',
      },
      {
        title: 'ClinicalAiEngine (< 50 мс)',
        detail: 'Извлечение виталей (АД, ЧСС, T, SpO2, ЧДД), жалоб, анамнеза, аллергий, диагноза МКБ-10 и Rp; учёт клинических отрицаний («болей нет»), авто-определение VisitType и мгновенное автосохранение в Room.',
      },
      {
        title: 'Красные флаги и Авто-TTS',
        detail: 'Скрининг ОКС, ОНМК, ТЭЛА, отёка гортани, острого живота, SpO2 < 93%, АД ≥ 180/110; проверка пенициллинов и НПВС; подсказки в чате и приоритетная озвучка DoctorTtsManager (Авто-TTS).',
      },
      {
        title: 'Room DB v7, симулятор и PDF',
        detail: 'Таблицы consultations, clinical_protocols, icd10_codes (60+ кодов); 3 демо-сценария (криз, ОРВИ+аллергия, ОКС); экспорт PdfDocument (EmkPdfExporter) + FileProvider (Bluetooth / печать).',
      },
    ],
    targetUsers: 'Врачи амбулаторного звена, фельдшеры ФАП и выездные бригады в отдалённых районах',
    techStack: [
      'Kotlin 2.2.10',
      'Jetpack Compose · Material 3',
      'Clean Arch / MVVM · Coroutines',
      'Jetpack Room v7 (SQLite, WAL)',
      'Vosk / Kaldi (0.3.75 + JNA)',
      'Google AI Edge LiteRT 1.4.0',
      'MediaRecorder / MediaCodec / TTS',
      'Android PdfDocument · FileProvider',
      'JUnit 4 · Robolectric · Compose UI Test',
      'Gradle (Kotlin DSL, libs.versions.toml)',
    ],
    inputs: 'Живая речь / аудиофайлы (.m4a, .wav, .mp3), текстовые реплики врача и пациента, справочник МКБ-10 и протоколов',
    outputs: 'Стенограмма по ролям, заполненная ЭМК с МКБ-10 и VisitType, баннеры «красных флагов», голосовые подсказки, локальный PDF-протокол',
    strengths: [
      '100% автономность без разрешения INTERNET — полностью исключает утечку медданных в облако (эталонный контур для 152-ФЗ / 323-ФЗ).',
      'Промышленная Android-архитектура: Foreground Service, WAL-режим Room v7 с миграциями 4→7, защита от зависания декодера, автосохранение и автотесты.',
      'Сразу решает «полевую» задачу: ФАП, выездная медицина, корректная обработка отрицаний и голосовые подсказки в реальном времени.',
    ],
    risks: [
      'Локальные файлы .m4a и БД SQLite (consultations) на устройстве требуют шифрования в покое (SQLCipher / Android Keystore) на случай утери смартфона.',
      'Точность офлайн-распознавания Vosk/LiteRT на сложных российских названиях препаратов и в шумных помещениях требует полевой валидации.',
      'Правило-ориентированный ClinicalAiEngine (< 50 мс) не должен пропускать атипичные формулировки симптомов и отрицаний.',
    ],
    openQuestions: [
      'Включено ли шифрование БД Room v7 и аудиофайлов .m4a средствами Android Keystore / SQLCipher?',
      'Какой размер и WER (частота ошибок) у используемых офлайн-моделей Vosk и LiteRT на реальных клинических диалогах?',
      'Планируется ли офлайн-экспорт JSON/PDF в ANFISA-QC или расширение проверки лекарств по базе DrugChecker?',
    ],
    nextStep: 'Оценить шифрование локального хранилища, провести замеры WER/полноты детекции «красных флагов» и описать опциональный локальный экспорт в ANFISA-QC / DrugChecker.',
    relatedIds: ['anfisa-qc', 'drugchecker', 'anfisa-medical-assistant', 'form-filling-tool'],
    repoUrl: 'https://github.com/developer3000S/MedAssist-AI',
    presenterNotes: 'Подтверждён по README: полностью офлайн Android-ассистент врача (Kotlin 2.2.10, Jetpack Compose, Room v7, без INTERNET, Vosk/LiteRT, ClinicalAiEngine <50мс, Красные флаги, Авто-TTS, PDF).',
    diagramType: 'triage-flow',
  },
  {
    id: 'evogen-analytics',
    name: 'EvoGen-Analytics',
    shortTitle: 'EvoGen',
    domain: 'genomics',
    verificationLevel: 'confirmed',
    priority: 2,
    layer: 1,
    role: 'Биоинформатическая платформа для Zero-Shot анализа вариантов, de novo генерации ДНК/РНК и симуляции клеточного развития на базе Evo 2 (StripedHyena 2) и Gemini AI.',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Платформа включает 11 аналитических модулей: от генерации регуляторных элементов (окно до 1M п.н.) и 3D-визуализации белков NGL.js до круговой карты генома D3.js, скрининга биобезопасности ВОЗ/US HHS и симулятора «ДНК-инкубатор».',
    inferredScope:
      'Все 11 модулей и клиентский стек подтверждены по README. Вне README остаётся архитектура бэкенда для инференса чекпоинтов evo2_1b..evo2_40b на NVIDIA Hopper GPU, а также способ совмещения заявленного Air-Gapped режима с облачным @google/genai.',
    keyModules: [
      {
        title: 'De Novo генерация и Zero-Shot предиктор',
        detail: 'Промпт-генерация ДНК/РНК (окно до 1 000 000 п.н., FASTA/GenBank), скоринг патогенности по ΔLL (Pathogenic / Benign / VUS), 3D ProteinViewer3D (NGL.js + RCSB PDB) и PDF-отчёты Gemini.',
      },
      {
        title: 'Энтропия, Batch и Геномный браузер',
        detail: 'Понуклеотидная энтропия, Naturalness Score, Sequence Alignment Diff, пакетный FASTA (CSV/JSON), линейный трек-браузер и круговая карта генома (Circular Genome Map на D3.js).',
      },
      {
        title: 'Эмбеддинги, SAE и Биобезопасность',
        detail: 'Проекции скрытых слоев (blocks.28.mlp.l3) и разреженные автоэнкодеры (SAE); скрининг по базам ВОЗ и US HHS (Filoviridae, Henipavirus, рицин, ботулотоксин, AMR).',
      },
      {
        title: 'ДНК-инкубатор (Recharts)',
        detail: 'Симуляция биомассы OD600 и экспрессии (E. coli, CHO, растения), порог нагрузки 95%, анализ чувствительности (10 пертурбаций), Compare Runs, история и экспорт PDF/JSON/CSV.',
      },
      {
        title: 'Библиотека генов и Кластер GPU',
        detail: 'Бенчмарки BRCA1, TP53, CFTR, SARS-CoV-2 Spike с PDB; мониторинг evo2_1b / 7b / 20b / 40b, квантования (bfloat16, FP8, INT4), VRAM NVIDIA Hopper и встроенный туториал/FAQ.',
      },
    ],
    targetUsers: 'Биоинформатики, генетики, молекулярные биологи и R&D-лаборатории',
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'D3.js',
      'Recharts',
      'NGL.js (RCSB PDB)',
      'Lucide React · Motion',
      'Evo 2 (StripedHyena 2)',
      '@google/genai · Docker (Nginx Alpine)',
    ],
    inputs: 'Последовательности ДНК/РНК (FASTA / GenBank), варианты REF/ALT, бенчмарк-гены (BRCA1, TP53, CFTR), параметры культивирования (E. coli, CHO)',
    outputs: 'ΔLL и класс патогенности, 3D-белок PDB, энтропия/GC/D3-карты, проекции SAE, отчёт биобезопасности, траектории OD600, экспорт FASTA/GB/CSV/JSON/PDF',
    strengths: [
      'Широкий сквозной конвейер из 11 модулей: генерация, анализ вариантов, D3.js геномный браузер, SAE, биобезопасность и симуляция роста.',
      'Сильная инженерная проработка UX: сравнение прогонов (Compare Runs), чувствительность с 10 пертурбациями, библиотека бенчмарк-генов и интерактивный туториал.',
      'Высокая культура упаковки: multi-stage Dockerfile (Node.js 20 Builder + Nginx Alpine) и docker-run.sh.',
    ],
    risks: [
      'Заявленный Air-Gapped / HIPAA / GDPR режим противоречит прямым облачным вызовам @google/genai (Gemini) без локального LLM-прокси.',
      'Тяжёлый фронтенд (Nginx Alpine) не раскрывает, выполняется ли инференс evo2_40b (1M п.н.) и активаций SAE на реальном GPU-кластере или симулируется.',
      'Скрининг биобезопасности (ВОЗ / US HHS) требует детерминированных, проверяемых баз сигнатур и формального аудита ложноотрицательных пропусков.',
    ],
    openQuestions: [
      'Подключён ли реальный GPU-бэкенд для чекпоинтов evo2_1b..40b или в текущей сборке используется демо/симуляция метрик NVIDIA Hopper?',
      'Как разделяются офлайн-контур (Air-Gapped) и облачные вызовы Gemini API для PDF-заключений?',
      'Какие контрольные базы и алгоритмы сопоставления используются в Biosecurity Screener (BLAST / k-mer / правила)?',
    ],
    nextStep: 'Чётко разделить в UI реальный GPU-инференс Evo 2 и локальные симуляции, изолировать Air-Gapped скрининг ВОЗ/US HHS от облачных вызовов Gemini и описать API-контракт с Qwanthorus.',
    relatedIds: ['qwanthorus', 'drugchecker', 'anfisa-qc'],
    repoUrl: 'https://github.com/developer3000S/EvoGen-Analytics',
    presenterNotes: 'Подтверждён по README: полноценная Evo 2 / StripedHyena 2 биоинформатическая платформа из 11 модулей (Zero-Shot ΔLL, NGL.js, D3.js круговая карта, SAE, биобезопасность ВОЗ/HHS, ДНК-инкубатор, Docker Nginx).',
    imagePath: '/src/assets/images/visual_genomics_qc_1797921711773.jpg',
    imageAlt: 'Прозрачная микрофлюидная чип-ячейка секвенирования ДНК с синими каналами на светлом лабораторном фоне',
    diagramType: 'evogen-curves',
  },
  {
    id: 'qwanthorus',
    name: 'Qwanthorus',
    shortTitle: 'Qwanthorus',
    domain: 'computational',
    verificationLevel: 'confirmed',
    priority: 2,
    layer: 4,
    role: 'Квантовохимическая платформа для 3D-моделирования молекул, спектральных расчётов (ИК, УФ-Вид, ЯМР) и практикума Химфака МГУ.',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Это научно-исследовательская и образовательная платформа для биотехнологий, фармацевтики, материаловедения и наноэлектроники, внедрённая в учебную программу химического факультета МГУ имени М.В. Ломоносова.',
    inferredScope:
      'Полный функциональный контур подтверждён. Вне README остаются детали того, какие расчёты выполняются реальным внешним квантовохимическим солвером, а какие — клиентской аппроксимацией / симуляцией очереди HPC «Ломоносов-2».',
    keyModules: [
      {
        title: '3D-Студия (Three.js)',
        detail: 'WebGL + Software fallback, стили Ball-and-stick / Spacefill VDW / Wireframe, оверлеи |μ|, HOMO/LUMO, ESP, автовращение, редактирование атомов и связей.',
      },
      {
        title: 'Расчётный модуль (HPC & Local)',
        detail: 'RHF/UHF, DFT (B3LYP, PBE0), MP2, PM6 · базисы STO-3G, 6-31G*, 6-311+G**, cc-pVDZ · SCRF/PCM/SMD (вакуум, вода ε=78.4, хлороформ ε=4.8, ацетонитрил ε=37.5) · симуляция очередей «Ломоносов-2» МГУ.',
      },
      {
        title: 'Spectroscopy Studio',
        detail: 'ИК-спектроскопия (C=O, O-H, C-H, N-H), УФ-Вид (переходы π→π*, n→π*), ЯМР (химические сдвиги ¹H и ¹³C).',
      },
      {
        title: 'Практикум Химфака МГУ',
        detail: '4 интерактивные лабы: ацетилацетон (кето-енольная таутомерия), аспирин (фармакофоры), кофеин (H-связи и заряды), паклитаксел / Таксол (противоопухолевый агент).',
      },
      {
        title: 'PDF-отчёты и Gemini AI',
        detail: 'Экспорт jsPDF (формула, 2D/3D, HOMO/LUMO, ΔEgap, |μ|, Etotal, пики, поле рецензии преподавателя) + AI-прогнозирование синтеза, токсичности и термодинамики.',
      },
    ],
    targetUsers: 'Студенты и преподаватели Химфака МГУ, исследователи в фармацевтике, биотехнологиях и материаловедении',
    techStack: [
      'React 19',
      'TypeScript 5.8',
      'Tailwind CSS v4',
      'Motion (Framer Motion)',
      'Three.js (WebGL + Canvas fallback)',
      'jsPDF',
      'Lucide React',
      'Vite 6',
      'Google Gemini API',
      'Docker (Alpine + serve)',
    ],
    inputs: '3D-геометрия молекул, выбранный метод (RHF/DFT/MP2/PM6), базис, растворитель (SCRF/PCM/SMD), задания практикума',
    outputs: 'Интерактивные 3D-орбитали HOMO/LUMO и ESP, спектры ИК/УФ-Вид/ЯМР, PDF-отчёты (jsPDF) и AI-прогноз свойств',
    strengths: [
      'Богатейший научно-образовательный функционал: 3D-студия, квантовые расчёты, 3 типа спектроскопии и готовый практикум МГУ.',
      'Отказоустойчивый рендеринг Three.js с программным fallback — стабильно работает даже без GPU.',
      'Естественный мост к фармацевтической части портфеля (аспирин, кофеин, паклитаксел ↔ DrugChecker).',
      'Сборка в лёгкий Docker-контейнер (multi-stage Alpine Linux).',
    ],
    risks: [
      'Фронтенд-стек (Docker + serve) без отдельного бэкенд-солвера (PySCF/ORCA/Gaussian) — важно явно маркировать симулируемые/учебные расчёты и очереди «Ломоносов-2».',
      'Прямые вызовы Gemini API из браузера без прокси-сервера создают риск утечки ключа.',
      'Точность AI-прогнозов токсикологии и реакционной способности требует обязательной экспериментальной проверки.',
    ],
    openQuestions: [
      'Подключён ли реальный расчётный бэкенд (например, PySCF/xTB/ORCA) или вычисления работают в режиме учебной симуляции?',
      'Как проксируется ключ Google Gemini в Docker-образе на основе Alpine + serve?',
      'Планируется ли экспорт фармакофорных и токсикологических дескрипторов в DrugChecker?',
    ],
    nextStep: 'Чётко разделить в UI учебные/приближённые расчёты от ab-initio API, вынести вызовы Gemini на серверный прокси и описать связь с DrugChecker.',
    relatedIds: ['drugchecker', 'evogen-analytics'],
    repoUrl: 'https://github.com/developer3000S/Qwanthorus',
    presenterNotes: 'Второй полностью подтверждённый флагман портфеля: мощный научно-образовательный продукт, внедрённый в практикум Химфака МГУ!',
    diagramType: 'qwanthorus-node',
    isUserEdited: true,
  },
  {
    id: 'form-filling-tool',
    name: 'Form-Filling-Tool-',
    shortTitle: 'Заполняшка ЦРБ',
    domain: 'automation',
    verificationLevel: 'confirmed',
    priority: 2,
    layer: 4,
    role: 'Заполняшка ЦРБ — веб-автоматизатор и валидатор 3 пациентских Яндекс Форм районной больницы (Yandex Forms Gateway, Selenium, Squid, Telegram, ИИ-ассистент).',
    confirmedContext:
      'Подтверждено по реальному README пользователя (сам репозиторий на GitHub приватный — HTTP 404). Это НЕ генератор клинических бланков/протоколов ЭМК, а инструмент автоматизации и проверки схем 3 анкет Яндекс Форм ЦРБ: диспансеризация (21 поле), приём в поликлинике / жалоба на врача (26 полей с ветвлением) и питание в стационаре (12 полей).',
    inferredScope:
      'Схемы анкет, 3 режима отправки (http_dry_run, http_real, selenium_worker), Squid/SSH и Telegram-логирование подтверждены по README. Вне README остаются политика допустимости боевого режима (http_real) в ЦРБ и меры защиты секретов/ПДн жалоб (ветка 154146742).',
    keyModules: [
      {
        title: 'Схемы 3 целевых Яндекс Форм',
        detail: '1) Диспансеризация/осмотр (21 поле, 11 оценок 1–5); 2) «Помогите нам стать лучше» (26 полей, ветки: 154141111 оценка приёма в 35 МО / 154146742 жалоба с телефоном и ФИО); 3) Питание в стационаре (12 полей, лимит 200 симв.).',
      },
      {
        title: '3 режима отправки (SubmissionMode)',
        detail: 'http_dry_run (3-шаговый GET/getSurvey/postSurvey с dryRun: true, получение реальных answer_id/answer_key), http_real (dryRun: false), selenium_worker (Chromium worker/selenium_worker.py с fallback на Node.js HTTP).',
      },
      {
        title: 'Squid, SmartCaptcha и SSH (Debian 12)',
        detail: 'HTTPS CONNECT прокси с Basic-auth, диагностика задержки/302 SmartCaptcha/403 (POST /api/proxy/test), опция fallbackDirectOnCaptcha и перезапуск службы Squid через ssh2 (sudo systemctl restart squid).',
      },
      {
        title: 'Планировщик, Telegram и Логи',
        detail: 'ScheduleManager (часы и дни недели), уведомления в Telegram по итерациям и сериям (answer_id, answer_key, ошибки), LogsTab с фильтрами (Dry-Run OK / Успешно / Ошибка) и инспектором JSON Payload.',
      },
      {
        title: 'ИИ-ассистент (ChatTab)',
        detail: 'Поддержка GEMINI_API_KEY (@google/genai), OpenAI-совместимого API (OPENAI_BASE_URL / OPENAI_API_KEY / OPENAI_MODEL) и офлайн-подсказок.',
      },
    ],
    targetUsers: 'ИТ-/QA-инженеры и администраторы мониторинга анкет районной больницы (ЦРБ)',
    techStack: [
      'TypeScript / React / Node.js',
      'Yandex Forms Gateway HTTP',
      'Python Selenium ChromeDriver',
      'Squid Proxy (HTTPS CONNECT)',
      'ssh2 (Debian 12 systemctl)',
      'Telegram Bot Notifications',
      '@google/genai · OpenAI-compatible API',
    ],
    inputs: 'Схемы Яндекс Форм (src/data/surveys.ts), расписание ScheduleManager, параметры прокси Squid, запросы в ChatTab',
    outputs: 'Dry-run / real ответы (answer_id, answer_key), журнал LogsTab с JSON Payload, уведомления в Telegram, статус прокси',
    strengths: [
      'Безопасный режим по умолчанию http_dry_run (dryRun: true) реально проверяет шлюз, cookies, CSRF и типы полей без загрязнения боевой базы ЦРБ.',
      'Надёжная диагностика инфраструктуры: проверка задержки и SmartCaptcha, резервный переход на Node.js HTTP, прозрачный инспектор JSON Payload.',
      'Полная гибкость провайдеров ИИ в ChatTab: Gemini, OpenAI-совместимый API или офлайн-подсказки.',
    ],
    risks: [
      'КРИТИЧНО (этика и комплаенс): боевой режим http_real с планировщиком, прокси и fallbackDirectOnCaptcha при автоматической генерации ответов на опросы пациентов искажает официальную статистику качества медпомощи и может нарушать условия Яндекс Форм.',
      'Ветка жалоб 154146742 содержит ПДн (телефон, имя, описание проблемы) — без маскирования LogsTab и Telegram нарушают требования 152-ФЗ.',
      'Использование ssh2 с sudo systemctl restart squid, PROXY_PASSWORD и API-ключей требует строгого RBAC и хранения секретов исключительно на сервере.',
    ],
    openQuestions: [
      'Используется ли проект строго для QA-мониторинга доступности (http_dry_run) или также запускается в боевом режиме http_real?',
      'Применяется ли маскирование ПДн в LogsTab и Telegram для ветки жалоб (154146742)?',
      'Какие ограничения sudoers и авторизации настроены для SSH-перезапуска Squid на Debian 12?',
    ],
    nextStep: 'Зафиксировать политику «только dry-run / QA-мониторинг» (отключить/ограничить http_real для синтетики), замаскировать ПДн в логах/Telegram и ограничить права SSH.',
    relatedIds: ['anfisa-qc', 'anfisa-medical-assistant'],
    repoUrl: 'https://github.com/developer3000S/Form-Filling-Tool-',
    presenterNotes: 'Подтверждён по README: Заполняшка ЦРБ — автоматизатор/валидатор 3 Яндекс Форм (dispanz/приём-жалоба/питание). Важно честно отметить риск режима http_real для метрик качества ЦРБ vs полезный http_dry_run.',
    diagramType: 'form-pipeline',
  },
  {
    id: 'medical-free-data',
    name: 'MedicalFreeData',
    shortTitle: 'MedicalFreeData',
    domain: 'automation',
    verificationLevel: 'confirmed',
    priority: 1,
    layer: 4,
    role: 'Веб-приложение для локального обезличивания медицинских и текстовых документов по 152-ФЗ, 323-ФЗ и режиму врачебной тайны (ст. 13 323-ФЗ) с очисткой метаданных и шифрованием.',
    confirmedContext:
      'Подтверждено по переданному описанию проекта MedicalFreeData (репозиторий developer3000S). Разбор файлов, поиск и замена ПДн, локальный OCR (tesseract.js, rus+eng), очистка метаданных и шифрование (Web Crypto API) выполняются локально в браузере без передачи документов в облако. Включает 3 режима (маскировка, полная очистка / блоки █, псевдонимизация), 4 профиля (Базовый 152-ФЗ, Медицинский 323-ФЗ, Максимальный, Пользовательский) и опциональную серверную ИИ-проверку /api/analyze (store: false).',
    inferredScope:
      'Поддерживаемые форматы, алгоритмы очистки метаданных, криптографические параметры, оценка риска и отчётность подтверждены. Вне переданного описания остаются точный фреймворк фронтенда/бэкенда, провайдер/модель за опциональным /api/analyze и метрики полноты NER/OCR на рукописных сканах.',
    keyModules: [
      {
        title: 'Выявление ПДн и мед. реквизитов',
        detail: 'ФИО (полные/инициалы), ДР, контакты, адреса, паспорт РФ, СНИЛС, ИНН, ОМС/ДМС/ЕНП, карты/счета, госномера ТС, номера медкарт/историй/протоколов, МО (ОГРН, лицензии), ФИО врачей, СМО/ДМС и договоры; стоп-список, исключения и ручное выделение.',
      },
      {
        title: 'Режимы, профили и сохранение структуры',
        detail: 'Маскировка (И***** И.И.), полная очистка (метки категории, [УДАЛЕНО] или блоки █), псевдонимизация ([Пациент_01], [Врач_01], [МедОрг_01], [СМО_01]); 4 профиля; замена символ в символ с сохранением <w:rPr> в DOCX, отступов JSON, CRLF/LF и BOM в CSV/TXT, DOM HTML/XML и макета PDF.',
      },
      {
        title: 'Форматы, OCR и очистка метаданных',
        detail: 'TXT, MD, DOCX, XLSX, ODT, RTF, PDF, CSV (UTF-8 BOM), JSON, HTML, XML, PNG/JPG/WEBP; локальный OCR tesseract.js (rus+eng), визуальная ретушь PDF без скрытого текстового слоя, очистка docProps/*.xml, word/comments.xml, XLSX Props/Custprops/примечаний, ODT meta.xml и RTF \\info.',
      },
      {
        title: 'Сравнение, пакет и аудит риска',
        detail: 'Окно сравнения с синхронной прокруткой, редактированием замены по клику и фильтрами строк; пакетная загрузка с выгрузкой ZIP (otchet_paketa.html/json); локальная оценка риска (0–100), SHA-256 до/после, вкладка «История» (аудит без ПДн) и экспорт HTML/CSV/JSON/PDF.',
      },
      {
        title: 'Шифрование (.medenc) и .medmap',
        detail: 'Локальный Web Crypto API (AES-256-GCM, PBKDF2-SHA256, 100 000 итераций), сохранение только шифротекста и пакеты .medenc; зашифрованная карта псевдонимов .medmap для сквозной обработки и локальной де-псевдонимизации; опциональный /api/analyze (store: false).',
      },
    ],
    targetUsers: 'Служба КЭР, врачи, юристы, ИБ-специалисты и исследователи при подготовке обезличенных меддокументов по 152-ФЗ / 323-ФЗ',
    techStack: [
      'TypeScript (локально в браузере)',
      'tesseract.js (OCR rus+eng)',
      'Web Crypto API (AES-256-GCM)',
      'PBKDF2-SHA256 (100 000 итераций)',
      'SHA-256 контрольные суммы',
      'DOCX / XLSX / ODT / RTF / PDF / ZIP',
      '.medenc · .medmap · /api/analyze',
    ],
    inputs: 'Медицинские и текстовые документы (TXT, MD, DOCX, XLSX, ODT, RTF, PDF, CSV, JSON, HTML, XML), сканы PNG/JPG/WEBP, стоп-списки и карты .medmap',
    outputs: 'Обезличенные файлы в исходном формате (PDF без скрытого текстового слоя), ZIP-пакет, отчёты (HTML/CSV/JSON/PDF с SHA-256), .medenc и .medmap',
    strengths: [
      '100% локальное ядро в браузере: разбор файлов, OCR, очистка метаданных и шифрование не передают исходные ПДн в облако.',
      'Глубокая работа со сложными форматами (DOCX <w:rPr>, XLSX, ODT, RTF, CSV UTF-8 BOM, PDF с удалением скрытого текстового слоя) и 152-ФЗ/323-ФЗ.',
      'Зрелая криптография и аудит: AES-256-GCM, .medenc, сквозные псевдонимы .medmap, SHA-256 до/после, оценка риска 0–100 и история без исходных ПДн.',
    ],
    risks: [
      'Шаблонное распознавание и локальный OCR (tesseract.js) могут пропускать нестандартные формулировки и рукописный текст — обязателен контроль риска (0–100) и ручная сверка.',
      'Опциональный серверный маршрут /api/analyze (даже при store: false) выводит текст за пределы браузера — требуется явная политика предварительной локальной маскировки.',
      'Утрата пароля от контейнеров .medenc / .medmap делает де-псевдонимизацию невозможной; точный стек и провайдер модели за /api/analyze в описании не указаны.',
    ],
    openQuestions: [
      'Какая модель/провайдер используется на опциональном сервере /api/analyze и как гарантируется отсутствие логирования?',
      'Каковы замеры полноты (recall) выявления ФИО/адресов и качества OCR rus+eng на реальных сканах выписок ЦРБ?',
      'Планируется ли встраивание ядра MedicalFreeData в качестве обязательного шлюза перед ИИ-вызовами в ANFISA-QC и DrugChecker?',
    ],
    nextStep: 'Подключить MedicalFreeData как обязательный локальный контур обезличивания перед ИИ-анализом в ANFISA-QC, QMS-AS-RUE и DrugChecker.',
    relatedIds: ['anfisa-qc', 'qms-as-rue', 'anfisa-medical-assistant', 'drugchecker', 'form-filling-tool'],
    repoUrl: 'https://github.com/developer3000S/MedicalFreeData',
    presenterNotes: 'Девятый подтверждённый проект (Слой 04, Приоритет 1): переведён из списка смежных репо в полноценный слайд — закрывает ключевой риск 152-ФЗ/323-ФЗ для всего портфеля.',
    diagramType: 'deid-vault',
  },
];

export const CLINICAL_SCENARIOS: ClinicalScenario[] = [
  {
    id: 'ker-kili-audit',
    title: 'Экспертиза случая, дефекты и протокол КИЛИ / ВК',
    summary:
      'Подтверждённый флагманский процесс на базе QMS-AS-RUE (АС РНС) и ANFISA-QC: от регистрации нежелательных событий и SLA-контроля до экспертизы истории болезни, выявления дефектов и утверждения протокола начмедом.',
    steps: [
      {
        projectId: 'qms-as-rue',
        action: 'Регистрация НС / Near-miss (Прил. №7/16), SLA (H+2ч / 24ч / 3д / 30д), RCA «5 Почему»/Исикава и CAPA',
        handoff: 'Тепловая карта D3.js (NCC MERP), отчёт Red Flags и пакет .docx / .xlsx',
      },
      {
        projectId: 'anfisa-qc',
        action: 'Импорт PDF/DOCX/XLSX/CSV и AI-OCR, сверка с СОПами МО (100) и КР МЗ РФ (50)',
        handoff: 'Выявленные дефекты (caseQuote + normReference) и риск ТФОМС',
      },
      {
        projectId: 'drugchecker',
        action: 'Анализ фармакотерапии: RxNorm/ATC, Beers 2023, КК (Кокрофт-Голт) и пути CYP450',
        handoff: 'Индекс риска, тренды СКФ/МНО/K+/QTc и CSV/PDF для дефектов лечения',
      },
      {
        projectId: 'anfisa-medical-assistant',
        action: 'Опрос, скоринг CPS, автомаршрутизация на 4 комиссии (Онко/КК/КЭК/Этика) и симулятор консилиумов',
        handoff: '7-дневная динамика виталей, протокол обсуждения и HL7 FHIR JSON',
      },
    ],
    outcome: 'Единый контур ВКК и БМД: от фиксации НС/Near-miss и SLA в АС РНС до экспертизы КЭР и протоколов КИЛИ/ВК.',
  },
  {
    id: 'primary-therapy',
    title: 'Первичный приём и безопасный подбор терапии',
    summary:
      'Поддержка клинициста при разборе жалоб пациента, проверке назначений и оформлении карты приёма с привязкой к стандартам.',
    steps: [
      {
        projectId: 'medassist-ai',
        action: 'Офлайн-запись на Android (Vosk/LiteRT), ClinicalAiEngine (<50 мс), «красные флаги» и Авто-TTS',
        handoff: 'Локальная ЭМК в Room v7, МКБ-10, VisitType и PDF (FileProvider)',
      },
      {
        projectId: 'drugchecker',
        action: 'Проверка DDI (JSON + Gemini), поправки КК/Beers 2023, What-If и Medication Alert',
        handoff: 'PDF-протокол с планом лабконтроля и оповещения о конфликтах терапии',
      },
      {
        projectId: 'medical-free-data',
        action: 'Локальное обезличивание (152-ФЗ/323-ФЗ), очистка метаданных и PDF без скрытого слоя',
        handoff: 'Очищенный документ + отчёт риска (0–100), SHA-256 и пакет .medenc/.medmap',
      },
      {
        projectId: 'anfisa-qc',
        action: 'Последующий контроль качества (СОПы 100 / МЗ 50) и выпуск протокола ВК/КИЛИ (DOCX/PDF)',
        handoff: 'Утверждённый акт экспертизы начмедом и история редакций protocolHistory',
      },
    ],
    outcome: 'Снижение риска дефектов лечения и утечки ПДн на всём пути от ФАП до комиссии КЭР.',
  },
  {
    id: 'rd-exploration',
    title: 'Цифровой R&D и молекулярное проектирование (Qwanthorus)',
    summary:
      'Подтверждённый научно-образовательный контур на базе Qwanthorus (Химфак МГУ): от 3D-моделирования лекарственных молекул до прогноза свойств и оценки безопасности.',
    steps: [
      {
        projectId: 'qwanthorus',
        action: '3D-сборка и оптимизация геометрии (аспирин, кофеин, паклитаксел), оверлеи HOMO/LUMO и ESP',
        handoff: 'ΔEgap, дипольный момент |μ|, полная энергия Etotal',
      },
      {
        projectId: 'qwanthorus',
        action: 'Spectroscopy Studio (ИК, УФ-Вид, ЯМР ¹H/¹³C) и AI-прогноз синтеза и токсичности',
        handoff: 'Лабораторный PDF-отчёт (jsPDF) и профиль реакционной способности',
      },
      {
        projectId: 'drugchecker',
        action: 'Сверка классов кандидатов по WHO ATC, метаболизму CYP450/P-gp и профилю безопасности (гипотеза связки)',
        handoff: 'Оценка рисков взаимодействий и коррекции доз',
      },
      {
        projectId: 'evogen-analytics',
        action: 'Zero-Shot анализ вариантов (ΔLL, BRCA1/TP53/CFTR), 3D NGL.js, скрининг ВОЗ/US HHS и ДНК-инкубатор (OD600)',
        handoff: 'FASTA/GB, класс патогенности, проекции SAE и отчёт биобезопасности',
      },
    ],
    outcome: 'Сквозной цикл цифрового R&D: от генома (Evo 2) и 3D-молекул (Qwanthorus) до оценки безопасности терапии.',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    order: '01',
    title: 'Границы и 152-ФЗ (9/9 подтверждено)',
    timeframe: 'Недели 1–2',
    objective: 'Все 9 проектов подтверждены по реальным описаниям. Фокус — закрыть пробелы по стеку, локальному STT и закрепить роль MedicalFreeData.',
    deliverables: [
      'Уточнить серверный стек, СУБД и RBAC в QMS-AS-RUE (АС РНС) и режим LLM/STT/OCR в Anfisa_Medical_assistant.',
      'Закрепить MedicalFreeData как обязательный шлюз локального обезличивания (152-ФЗ / 323-ФЗ) для облачных ИИ-модулей.',
      'В Form-Filling-Tool- зафиксировать политику http_dry_run для QA-мониторинга анкет ЦРБ.',
    ],
    projectIds: ['medical-free-data', 'qms-as-rue', 'anfisa-medical-assistant', 'form-filling-tool'],
  },
  {
    id: 'phase-2',
    order: '02',
    title: 'Защита данных и контракты',
    timeframe: 'Недели 3–6',
    objective: 'Закрыть риски 152-ФЗ/323-ФЗ для вызовов Gemini/OpenAI, /api/analyze, Web Speech API, PWA-кеша и SSH.',
    deliverables: [
      'Связать MedicalFreeData (.medmap / .medenc / PDF без текстового слоя) с конвейерами ANFISA-QC, QMS-AS-RUE и DrugChecker.',
      'Замаскировать ПДн ветки жалоб (154146742) в логах/Telegram и ограничить sudoers для ssh2 в Form-Filling-Tool-.',
      'Оценить безопасность PWA-кеша и Web Speech API в АС РНС; продумать политику хранения паролей .medmap.',
    ],
    projectIds: ['medical-free-data', 'qms-as-rue', 'anfisa-qc', 'drugchecker'],
  },
  {
    id: 'phase-3',
    order: '03',
    title: 'Валидация и масштабирование',
    timeframe: 'Недели 7–10',
    objective: 'Подтвердить полноту де-идентификации, точность экспертизы и SLA-мониторинга на контрольных выборках КЭР.',
    deliverables: [
      'Замерить полноту обезличивания и OCR (rus+eng) в MedicalFreeData, точность дефектов в ANFISA-QC и WER в MedAssist-AI.',
      'Проверить SLA Core, матрицу рисков D3.js и детектор «Red Flags» на исторических данных отделений ЦРБ.',
      'Развести реальный GPU/HPC-инференс и локальные симуляции в EvoGen-Analytics (Evo 2) и Qwanthorus.',
    ],
    projectIds: ['medical-free-data', 'anfisa-qc', 'medassist-ai', 'drugchecker'],
  },
];
