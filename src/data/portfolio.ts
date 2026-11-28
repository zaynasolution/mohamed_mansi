/**
 * PORTFOLIO CONTENT — edit profile details, translations, and contact links here.
 * Source: Mohamed Ismail Ahmed I Executive Financial Portfolio.pdf.
 * Display name updated to Mohamed Ismail Mansi at the owner's request.
 * Experience: p.3; expertise: pp.2–7,9; tools/education: p.8; contact: p.10.
 * No employment dates or certification completion are established in the PDF.
 * Company names in Arabic are transliterations, not verified legal names.
 */
export type Language = 'en' | 'ar'

export const LANGUAGE_STORAGE_KEY = 'mia-portfolio-language-v1'

export const profile = {
  // Set to the final public HTTPS address when deploying, for absolute sharing URLs.
  siteUrl: '',
  formspreeEndpoint: 'https://formspree.io/f/xeagwkrp',
  email: 'Mohamedmancy.ia@gmail.com',
  phones: [
    { display: '+966 54 460 9263', href: '+966544609263' },
    { display: '+966 50 044 3486', href: '+966500443486' },
  ],
  // Replace this decorative SVG with a supplied finance image, then update both alt texts.
  heroImage: 'finance-study.svg',
  // Add a LinkedIn link only after the actual profile URL is supplied.
}

export type IconName = 'pin' | 'mail' | 'phone' | 'car' | 'construction' | 'building' | 'trade' | 'plan' | 'report' | 'liquidity' | 'analysis' | 'cost' | 'tax' | 'shield' | 'team' | 'education' | 'globe' | 'menu' | 'close' | 'plus' | 'minus'

type Content = {
  name: string
  nameLines: [string, string]
  shortName: string
  monogram: string
  roles: [string, string]
  location: string
  meta: { title: string; description: string; locale: string; imageAlt: string }
  a11y: { skip: string; home: string; navigation: string; language: string; openMenu: string; closeMenu: string; email: string; phone: string; backToTop: string }
  nav: { id: string; label: string }[]
  hero: { eyebrow: string; introduction: string; experience: string; contact: string; imageAlt: string; imageCaption: string; pillars: string[] }
  about: { eyebrow: string; title: string; paragraphs: string[]; principle: string; principleLabel: string }
  industries: { eyebrow: string; items: { name: string; icon: IconName }[] }
  experience: { eyebrow: string; title: string; introduction: string; details: string; items: { id: string; company: string; role: string; location: string; industry: string; summary: string; responsibilities: string[] }[] }
  expertise: { eyebrow: string; title: string; introduction: string; items: { title: string; description: string; icon: IconName }[] }
  tools: { eyebrow: string; title: string; introduction: string; items: string[] }
  education: { eyebrow: string; title: string; degreeLabel: string; degree: string; university: string; location: string; developmentLabel: string; items: { title: string; description: string; category: string }[] }
  contact: {
    eyebrow: string; title: string; introduction: string; emailLabel: string; phoneLabel: string; locationLabel: string; action: string
    form: {
      title: string; subject: string; required: string; name: string; namePlaceholder: string
      phone: string; phonePlaceholder: string; city: string; cityPlaceholder: string
      cityHint: string; cityLoading: string; cityUnavailable: string; cityNoResults: string; cityResults: string
      company: string; companyPlaceholder: string; note: string; notePlaceholder: string
      noteLimit: string; submit: string; submitting: string; success: string; privacy: string
      error: string; networkError: string; rateLimitError: string; unavailableError: string
      verificationError: string; verify: string; validationSummary: string; requiredError: string; phoneError: string; lengthError: string
    }
  }
  footer: { descriptor: string; backToTop: string; copyright: string }
}

export const content: Record<Language, Content> = {
  en: {
    name: 'Mohamed Ismail Mansi',
    nameLines: ['Mohamed', 'Ismail Mansi'],
    shortName: 'Mohamed Ismail Mansi',
    monogram: 'MIM',
    roles: ['Finance Manager', 'Financial Controller'],
    location: 'Riyadh, Saudi Arabia',
    meta: {
      title: 'Mohamed Ismail Mansi | Finance Manager & Financial Controller',
      description: 'Explore Mohamed Ismail Mansi’s experience in strategic finance, financial planning, IFRS reporting, and financial control across Saudi Arabia and Egypt. Based in Riyadh.',
      locale: 'en_US',
      imageAlt: 'Mohamed Ismail Mansi — Finance Manager and Financial Controller, Riyadh',
    },
    a11y: { skip: 'Skip to main content', home: 'Mohamed Ismail Mansi, home', navigation: 'Main navigation', language: 'Select language', openMenu: 'Open navigation menu', closeMenu: 'Close navigation menu', email: 'Email Mohamed Ismail Mansi', phone: 'Call', backToTop: 'Back to the top of the page' },
    nav: [{ id: 'about', label: 'About' }, { id: 'experience', label: 'Experience' }, { id: 'expertise', label: 'Expertise' }, { id: 'education', label: 'Education' }],
    hero: {
      eyebrow: 'Executive financial portfolio',
      introduction: 'Bringing clarity to financial decisions through strategic planning, reliable reporting, and disciplined financial control.',
      experience: 'View experience', contact: 'Get in touch',
      imageAlt: 'Decorative illustration of a calculator, an open ledger, and a gold pen',
      imageCaption: 'Precision. Perspective. Purpose.',
      pillars: ['Strategic finance', 'Financial planning', 'Performance & control'],
    },
    about: {
      eyebrow: 'The perspective', title: 'Sound finance.\nConsidered decisions.',
      paragraphs: [
        'Financial leadership with a clear understanding of the business behind the numbers. My experience spans automotive, contracting, real estate development, and commerce in Saudi Arabia and Egypt.',
        'I bring together financial reporting, cash-flow management, budgeting, and analysis with strong internal controls—giving executive teams reliable information to plan, evaluate performance, and make informed decisions.',
      ],
      principle: 'Reliable information.\nA clear direction.', principleLabel: 'My approach to financial leadership',
    },
    industries: { eyebrow: 'A cross-industry perspective', items: [{ name: 'Automotive', icon: 'car' }, { name: 'Contracting', icon: 'construction' }, { name: 'Real estate development', icon: 'building' }, { name: 'Commerce & trading', icon: 'trade' }] },
    experience: {
      eyebrow: 'Professional experience', title: 'Financial leadership,\nacross businesses.',
      introduction: 'Experience across key sectors in Saudi Arabia and Egypt, connecting day-to-day financial operations with strategic priorities.',
      details: 'Responsibilities',
      items: [
        { id: 'luxury-vehicles', company: 'Luxury Vehicles Company', role: 'Finance Manager', location: 'Riyadh, Saudi Arabia', industry: 'Automotive', summary: 'Financial leadership and strategic planning, aligning liquidity, budgets, and financing with operational and expansion needs.', responsibilities: ['Oversee financial management, cash flow, and liquidity.', 'Develop budgets and monitor financial and tax compliance.', 'Coordinate with financing institutions to support company requirements.'] },
        { id: 'jadat', company: 'Jadat Al Masharie Contracting', role: 'Accounting Manager', location: 'Riyadh, Saudi Arabia', industry: 'Contracting', summary: 'Leadership of accounting operations, financial statements, and tax documentation, supported by stronger internal controls.', responsibilities: ['Lead accounting operations and prepare financial reports and statements.', 'Manage tax files and develop internal control systems.', 'Supervise teams and develop financial systems and procedures.'] },
        { id: 'dar-al-majed', company: 'Dar Al Majed Real Estate', role: 'Accounting Manager', location: 'Riyadh, Saudi Arabia', industry: 'Real estate development', summary: 'Financial oversight of real estate development, with a focus on budgets, project costs, cash flow, and reporting accuracy.', responsibilities: ['Oversee financial and accounting operations for real estate development.', 'Prepare budgets and monitor cash flows and project costs.', 'Coordinate with external auditors on reporting accuracy and accounting standards.'] },
        { id: 'national-motors', company: 'National Motors', role: 'Accounting Manager', location: 'Cairo, Egypt', industry: 'Automotive', summary: 'Management of daily accounting, sales and inventory accounts, financial analysis, and reporting for senior management.', responsibilities: ['Manage daily accounting operations and analyze financial results.', 'Monitor sales and inventory accounts.', 'Prepare management reports and develop accounting procedures.'] },
      ],
    },
    expertise: {
      eyebrow: 'Core expertise', title: 'A complete view\nof financial performance.',
      introduction: 'From planning and reporting to the controls that keep a business on course.',
      items: [
        { title: 'Strategy & planning', description: 'Financial strategy, budgets, forecasts, and medium- to long-term financial plans.', icon: 'plan' },
        { title: 'Reporting & IFRS', description: 'Financial statements, periodic closing, reconciliations, and IFRS reporting.', icon: 'report' },
        { title: 'Cash flow & liquidity', description: 'Cash-flow forecasting, funding requirements, liquidity, and working capital.', icon: 'liquidity' },
        { title: 'Analysis & performance', description: 'Financial analysis, performance reporting, and insights for executive decisions.', icon: 'analysis' },
        { title: 'Project cost control', description: 'Project budgets, cost monitoring, and analysis of actual-to-budget variances.', icon: 'cost' },
        { title: 'VAT & tax documentation', description: 'Tax files, returns, supporting records, and real estate developer VAT refunds.', icon: 'tax' },
        { title: 'Internal controls', description: 'Financial policies, accounting procedures, internal controls, and audit coordination.', icon: 'shield' },
        { title: 'Team leadership', description: 'Finance team management, allocation of responsibilities, and executive decision support.', icon: 'team' },
      ],
    },
    tools: { eyebrow: 'Tools & technical expertise', title: 'The tools behind\nthe insight.', introduction: 'Practical capabilities for dependable reporting and informed financial analysis.', items: ['Microsoft Excel', 'Financial modeling', 'Power BI', 'ERP systems', 'Financial reporting', 'Budgeting & forecasting', 'Financial data analysis', 'IFRS reporting', 'Pivot tables & Excel macros', 'Management reporting'] },
    education: {
      eyebrow: 'Education & development', title: 'A foundation of knowledge.\nA commitment to learning.',
      degreeLabel: 'Academic qualification', degree: 'Bachelor of Commerce & Business Administration', university: 'Helwan University', location: 'Egypt', developmentLabel: 'Professional development',
      items: [
        { title: 'Financial Modeling & Valuation Analyst (FMVA)', description: 'Financial modeling and valuation · Corporate Finance Institute (CFI)', category: 'Professional program' },
        { title: 'International Financial Reporting Standards (IFRS)', description: 'Professional study and preparation in IFRS · ACCA', category: 'Professional study' },
        { title: 'Management Accounting (CMA)', description: 'Professional study in management accounting and financial control', category: 'Professional study' },
        { title: 'Data Analysis & Power BI', description: 'Training in data analysis and reporting with digital tools', category: 'Training' },
      ],
    },
    contact: {
      eyebrow: 'Let’s connect', title: 'A good conversation\nstarts with clarity.',
      introduction: 'For professional opportunities and conversations about financial leadership, send a message or get in touch directly.',
      emailLabel: 'Email', phoneLabel: 'Mobile', locationLabel: 'Based in', action: 'Start a conversation',
      form: {
        title: 'Send a message', subject: 'New portfolio enquiry — Mohamed Ismail Mansi', required: 'All fields are required.', name: 'Name', namePlaceholder: 'Your full name',
        phone: 'Phone number', phonePlaceholder: '+966 5X XXX XXXX', city: 'City in Saudi Arabia', cityPlaceholder: 'Search or enter your city',
        cityHint: 'Search in English or Arabic, or type your city.', cityLoading: 'Loading cities…',
        cityUnavailable: 'City suggestions are unavailable. You can still type your city.',
        cityNoResults: 'No matching cities. You can use the city you typed.', cityResults: 'City suggestions. Type more to narrow the list.',
        company: 'Company name', companyPlaceholder: 'Your company', note: 'Short note', notePlaceholder: 'How can I help?',
        noteLimit: 'Up to 600 characters.', submit: 'Send message', submitting: 'Sending…',
        success: 'Your message has been sent. Thank you for getting in touch.', privacy: 'Your details will be used to respond to your enquiry.',
        error: 'Your message could not be sent. Please try again or use the email link.',
        networkError: 'Delivery could not be confirmed. Please check your connection and wait before trying again, or contact me directly.',
        rateLimitError: 'Too many attempts. Please wait a few minutes before trying again.',
        unavailableError: 'The contact form is temporarily unavailable. Please use the email or phone links.',
        verificationError: 'Please complete the verification step to send your message.', verify: 'Continue to verification',
        validationSummary: 'Please check the highlighted fields.', requiredError: 'Please complete this field.',
        phoneError: 'Enter a valid phone number with 7–15 digits, including the country code if needed.', lengthError: 'Please shorten this field.',
      },
    },
    footer: { descriptor: 'Finance with perspective.', backToTop: 'Back to top', copyright: 'All rights reserved.' },
  },
  ar: {
    name: 'محمد إسماعيل منسي', nameLines: ['محمد', 'إسماعيل منسي'], shortName: 'محمد إسماعيل منسي', monogram: 'م إ م',
    roles: ['مدير مالي', 'مراقب مالي'], location: 'الرياض، المملكة العربية السعودية',
    meta: { title: 'محمد إسماعيل منسي | مدير مالي ومراقب مالي', description: 'تعرّف على خبرات محمد إسماعيل منسي في الإدارة المالية والتخطيط وإعداد التقارير والرقابة المالية، عبر قطاعات متنوعة في السعودية ومصر. مقيم في الرياض.', locale: 'ar_SA', imageAlt: 'محمد إسماعيل منسي — مدير مالي ومراقب مالي، الرياض' },
    a11y: { skip: 'انتقل إلى المحتوى الرئيسي', home: 'محمد إسماعيل منسي، الصفحة الرئيسية', navigation: 'التنقل الرئيسي', language: 'اختر اللغة', openMenu: 'افتح قائمة التنقل', closeMenu: 'أغلق قائمة التنقل', email: 'راسل محمد إسماعيل منسي عبر البريد الإلكتروني', phone: 'اتصل على', backToTop: 'العودة إلى أعلى الصفحة' },
    nav: [{ id: 'about', label: 'نبذة عني' }, { id: 'experience', label: 'الخبرات' }, { id: 'expertise', label: 'مجالات التخصص' }, { id: 'education', label: 'التعليم' }],
    hero: { eyebrow: 'الملف المهني في الإدارة المالية', introduction: 'رؤية مالية واضحة تدعم القرار، من خلال التخطيط الاستراتيجي، والتقارير الموثوقة، والرقابة المالية الفعّالة.', experience: 'استعرض الخبرات', contact: 'تواصل معي', imageAlt: 'رسم توضيحي لآلة حاسبة ودفتر حسابات مفتوح وقلم ذهبي', imageCaption: 'دقّة في التفاصيل. وضوح في الرؤية.', pillars: ['الإدارة المالية الاستراتيجية', 'التخطيط المالي', 'الأداء والرقابة'] },
    about: { eyebrow: 'الرؤية المهنية', title: 'أسس مالية راسخة.\nقرارات مدروسة.', paragraphs: ['قيادة مالية تنطلق من فهم طبيعة الأعمال وما وراء الأرقام. تمتد خبرتي إلى قطاعات السيارات والمقاولات والتطوير العقاري والتجارة في المملكة العربية السعودية ومصر.', 'أجمع بين إعداد التقارير المالية وإدارة التدفقات النقدية والموازنات والتحليل المالي، مع تطوير الضوابط الداخلية؛ لتزويد الإدارة العليا بمعلومات موثوقة تدعم التخطيط وتقييم الأداء واتخاذ القرار.'], principle: 'معلومات موثوقة.\nرؤية واضحة.', principleLabel: 'نهجي في القيادة المالية' },
    industries: { eyebrow: 'خبرات تتكامل عبر القطاعات', items: [{ name: 'السيارات', icon: 'car' }, { name: 'المقاولات', icon: 'construction' }, { name: 'التطوير العقاري', icon: 'building' }, { name: 'التجارة', icon: 'trade' }] },
    experience: {
      eyebrow: 'الخبرات المهنية', title: 'قيادة مالية\nعبر قطاعات متنوعة.', introduction: 'خبرة في قطاعات رئيسية بالمملكة العربية السعودية ومصر، تربط العمليات المالية اليومية بالأولويات الاستراتيجية.', details: 'المسؤوليات',
      items: [
        { id: 'luxury-vehicles', company: 'شركة السيارات الفاخرة', role: 'مدير مالي', location: 'الرياض، المملكة العربية السعودية', industry: 'السيارات', summary: 'الإشراف على الإدارة المالية والتخطيط الاستراتيجي، وربط السيولة والموازنات والتمويل باحتياجات التشغيل والتوسع.', responsibilities: ['الإشراف على الإدارة المالية وإدارة السيولة والتدفقات النقدية.', 'تطوير الموازنات ومتابعة الالتزام المالي والضريبي.', 'التنسيق مع الجهات التمويلية لدعم احتياجات الشركة.'] },
        { id: 'jadat', company: 'جادات المشاريع للمقاولات', role: 'مدير حسابات', location: 'الرياض، المملكة العربية السعودية', industry: 'المقاولات', summary: 'قيادة العمليات المحاسبية وإعداد القوائم والتقارير المالية وإدارة الملفات الضريبية، مع تطوير أنظمة الرقابة الداخلية.', responsibilities: ['قيادة العمليات المحاسبية وإعداد التقارير والقوائم المالية.', 'إدارة الملفات الضريبية وتطوير أنظمة الرقابة الداخلية.', 'الإشراف على فرق العمل وتطوير الأنظمة والإجراءات المالية.'] },
        { id: 'dar-al-majed', company: 'دار الماجد العقارية', role: 'مدير حسابات', location: 'الرياض، المملكة العربية السعودية', industry: 'التطوير العقاري', summary: 'الإشراف المالي على أعمال التطوير العقاري، مع التركيز على الموازنات وتكاليف المشاريع والتدفقات النقدية ودقة التقارير.', responsibilities: ['الإشراف على العمليات المالية والمحاسبية لقطاع التطوير العقاري.', 'إعداد الموازنات ومراقبة التدفقات النقدية وتكاليف المشاريع.', 'التنسيق مع المراجعين الخارجيين لضمان دقة التقارير والالتزام بالمعايير المحاسبية.'] },
        { id: 'national-motors', company: 'ناشيونال موتورز', role: 'مدير حسابات', location: 'القاهرة، جمهورية مصر العربية', industry: 'السيارات', summary: 'إدارة العمليات المحاسبية اليومية وحسابات المبيعات والمخزون، وتحليل النتائج المالية وإعداد التقارير للإدارة العليا.', responsibilities: ['إدارة العمليات المحاسبية اليومية وتحليل النتائج المالية.', 'مراقبة الحسابات المتعلقة بالمبيعات والمخزون.', 'إعداد التقارير للإدارة العليا وتطوير إجراءات العمل المحاسبي.'] },
      ],
    },
    expertise: {
      eyebrow: 'مجالات التخصص', title: 'رؤية متكاملة\nللأداء المالي.', introduction: 'من التخطيط وإعداد التقارير، إلى الضوابط التي تدعم استقرار الأعمال وكفاءة أدائها.',
      items: [
        { title: 'الاستراتيجية والتخطيط', description: 'الاستراتيجية المالية والموازنات والتوقعات، وإعداد الخطط المالية متوسطة وطويلة الأجل.', icon: 'plan' },
        { title: 'التقارير والمعايير الدولية', description: 'القوائم المالية والإقفالات الدورية والتسويات، وإعداد التقارير وفق المعايير الدولية للتقرير المالي (IFRS).', icon: 'report' },
        { title: 'التدفقات النقدية والسيولة', description: 'التنبؤ بالتدفقات النقدية وتقييم الاحتياجات التمويلية وإدارة السيولة ورأس المال العامل.', icon: 'liquidity' },
        { title: 'التحليل وتقييم الأداء', description: 'تحليل البيانات المالية وإعداد تقارير الأداء وتقديم رؤى تدعم قرارات الإدارة العليا.', icon: 'analysis' },
        { title: 'الرقابة على تكاليف المشاريع', description: 'إعداد موازنات المشاريع ومراقبة التكاليف وتحليل الانحرافات بين الأداء الفعلي والمخطط.', icon: 'cost' },
        { title: 'الضريبة والمستندات الضريبية', description: 'إدارة الملفات والإقرارات والمستندات الضريبية، ومتابعة استرداد ضريبة القيمة المضافة للمطورين العقاريين.', icon: 'tax' },
        { title: 'الرقابة الداخلية', description: 'تطوير السياسات المالية والإجراءات المحاسبية والضوابط الداخلية والتنسيق مع المراجعين.', icon: 'shield' },
        { title: 'قيادة الفرق المالية', description: 'إدارة الفرق المالية وتوزيع المسؤوليات وتقديم المعلومات والتحليلات الداعمة للقرار.', icon: 'team' },
      ],
    },
    tools: { eyebrow: 'الأدوات والخبرات التقنية', title: 'أدوات تدعم\nعمق التحليل.', introduction: 'خبرات عملية لإعداد تقارير موثوقة وتحليلات مالية تدعم القرار.', items: ['مايكروسوفت إكسل', 'النمذجة المالية', 'باور بي آي', 'أنظمة تخطيط موارد المؤسسة (ERP)', 'إعداد التقارير المالية', 'الموازنات والتنبؤ المالي', 'تحليل البيانات المالية', 'التقارير وفق المعايير الدولية (IFRS)', 'الجداول المحورية ووحدات الماكرو في إكسل', 'تقارير الإدارة'] },
    education: {
      eyebrow: 'التعليم والتطوير المهني', title: 'أساس معرفي راسخ.\nوتعلّم مستمر.', degreeLabel: 'المؤهل الأكاديمي', degree: 'بكالوريوس التجارة وإدارة الأعمال', university: 'جامعة حلوان', location: 'جمهورية مصر العربية', developmentLabel: 'التطوير المهني',
      items: [
        { title: 'النمذجة المالية والتقييم (FMVA)', description: 'النمذجة المالية والتقييم المالي · معهد تمويل الشركات (CFI)', category: 'برنامج مهني' },
        { title: 'المعايير الدولية للتقرير المالي (IFRS)', description: 'دراسة وتأهيل مهني في المعايير الدولية للتقرير المالي · جمعية المحاسبين القانونيين المعتمدين (ACCA)', category: 'دراسة مهنية' },
        { title: 'المحاسبة الإدارية (CMA)', description: 'دراسة مهنية في المحاسبة الإدارية والرقابة المالية', category: 'دراسة مهنية' },
        { title: 'تحليل البيانات وباور بي آي', description: 'التدريب على تحليل البيانات وإعداد التقارير باستخدام الأدوات الرقمية', category: 'تدريب' },
      ],
    },
    contact: {
      eyebrow: 'لنبقَ على تواصل', title: 'حوار مثمر\nيبدأ برؤية واضحة.',
      introduction: 'للفرص المهنية ومناقشة مجالات القيادة المالية، يسعدني استقبال رسالتكم أو تواصلكم مباشرة.',
      emailLabel: 'البريد الإلكتروني', phoneLabel: 'الجوال', locationLabel: 'مقر الإقامة', action: 'ابدأ التواصل',
      form: {
        title: 'أرسل رسالة', subject: 'رسالة جديدة من الملف المهني — محمد إسماعيل منسي', required: 'جميع الحقول مطلوبة.', name: 'الاسم', namePlaceholder: 'الاسم الكامل',
        phone: 'رقم الجوال', phonePlaceholder: '+966 5X XXX XXXX', city: 'المدينة في السعودية', cityPlaceholder: 'ابحث عن مدينتك أو اكتب اسمها',
        cityHint: 'ابحث بالعربية أو الإنجليزية، أو اكتب اسم مدينتك.', cityLoading: 'جارٍ تحميل المدن…',
        cityUnavailable: 'تعذّر تحميل اقتراحات المدن. يمكنك كتابة اسم مدينتك مباشرة.',
        cityNoResults: 'لا توجد مدن مطابقة. يمكنك استخدام اسم المدينة الذي كتبته.', cityResults: 'مدن مقترحة. واصل الكتابة لتحديد النتائج.',
        company: 'اسم الشركة', companyPlaceholder: 'اسم شركتك', note: 'ملاحظة مختصرة', notePlaceholder: 'كيف يمكنني مساعدتك؟',
        noteLimit: 'بحد أقصى ٦٠٠ حرف.', submit: 'إرسال الرسالة', submitting: 'جارٍ الإرسال…',
        success: 'تم إرسال رسالتك بنجاح. شكرًا لتواصلك.', privacy: 'تُستخدم بياناتك للرد على استفسارك.',
        error: 'تعذّر إرسال الرسالة. يرجى المحاولة مرة أخرى أو التواصل عبر البريد الإلكتروني.',
        networkError: 'تعذّر تأكيد وصول الرسالة. يرجى التحقق من اتصالك والانتظار قبل إعادة المحاولة، أو التواصل معي مباشرة.',
        rateLimitError: 'تكررت محاولات الإرسال. يرجى الانتظار بضع دقائق ثم المحاولة مرة أخرى.',
        unavailableError: 'نموذج التواصل غير متاح مؤقتًا. يرجى استخدام البريد الإلكتروني أو أرقام الجوال.',
        verificationError: 'يرجى إكمال خطوة التحقق لإرسال رسالتك.', verify: 'المتابعة إلى التحقق',
        validationSummary: 'يرجى مراجعة الحقول المحددة.', requiredError: 'يرجى تعبئة هذا الحقل.',
        phoneError: 'يرجى إدخال رقم هاتف صحيح من ٧ إلى ١٥ رقمًا، مع رمز الدولة عند الحاجة.', lengthError: 'يرجى اختصار النص في هذا الحقل.',
      },
    },
    footer: { descriptor: 'إدارة مالية برؤية واضحة.', backToTop: 'العودة للأعلى', copyright: 'جميع الحقوق محفوظة.' },
  },
}
