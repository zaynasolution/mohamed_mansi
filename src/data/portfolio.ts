/**
 * PORTFOLIO CONTENT — edit profile details, translations, and contact links here.
 * Source: Mohamed Ismail Ahmed I Executive Financial Portfolio.pdf.
 * Services, courses, and the Mansy spelling supplied by the owner.
 * Expertise: pp.2–7,9; tools/education: p.8; contact: p.10.
 * Certification completion is not established in the PDF.
 */
export type Language = 'en' | 'ar'

export const LANGUAGE_STORAGE_KEY = 'mia-portfolio-language-v1'

export const profile = {
  // Set to the final public HTTPS address when deploying, for absolute sharing URLs.
  siteUrl: '',
  formspreeEndpoint: 'https://formspree.io/f/xeagwkrp',
  email: 'Mohammedmancy.27@gmail.com',
  phones: [
    { display: '+966 54 460 9263', href: '+966544609263' },
    { display: '+966 50 044 3486', href: '+966500443486' },
    { display: '+20 111 709 6529', href: '+201117096529' },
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
  hero: { eyebrow: string; introduction: string; services: string; contact: string; imageAlt: string; imageCaption: string; pillars: string[] }
  about: { eyebrow: string; title: string; paragraphs: string[]; principle: string; principleLabel: string }
  industries: { eyebrow: string; items: { name: string; icon: IconName }[] }
  services: { eyebrow: string; title: string; introduction: string; action: string; items: { title: string; icon: IconName }[] }
  courses: { eyebrow: string; title: string; introduction: string; action: string; subject: string; items: { title: string; description: string; category: string; icon: IconName }[] }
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
    name: 'Mohamed Ismail Mansy',
    nameLines: ['Mohamed', 'Ismail Mansy'],
    shortName: 'Mohamed Ismail Mansy',
    monogram: 'MIM',
    roles: ['Finance Manager', 'Financial Controller'],
    location: 'Riyadh, Saudi Arabia',
    meta: {
      title: 'Mohamed Ismail Mansy | Accounting & Finance Services in Riyadh',
      description: 'Accounting and financial advisory with Mohamed Ismail Mansy in Riyadh: bookkeeping, IFRS statements, VAT, real estate finance, and practical accounting courses.',
      locale: 'en_US',
      imageAlt: 'Mohamed Ismail Mansy — Finance Manager and Financial Controller, Riyadh',
    },
    a11y: { skip: 'Skip to main content', home: 'Mohamed Ismail Mansy, home', navigation: 'Main navigation', language: 'Select language', openMenu: 'Open navigation menu', closeMenu: 'Close navigation menu', email: 'Email Mohamed Ismail Mansy', phone: 'Call', backToTop: 'Back to the top of the page' },
    nav: [{ id: 'about', label: 'About' }, { id: 'services', label: 'Services' }, { id: 'expertise', label: 'Expertise' }, { id: 'courses', label: 'Courses' }, { id: 'education', label: 'Education' }],
    hero: {
      eyebrow: 'Executive financial portfolio',
      introduction: 'Bringing clarity to financial decisions through strategic planning, reliable reporting, and disciplined financial control.',
      services: 'Explore services', contact: 'Get in touch',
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
    services: {
      eyebrow: 'Services for your business', title: 'Accounting &\nFinancial Advisory',
      introduction: 'Reliable accounts, clearer forecasts, and informed decisions. Practical financial support tailored to your company and real estate projects.',
      action: 'Discuss your business needs',
      items: [
        { title: 'Bookkeeping & accounting records', icon: 'report' },
        { title: 'IFRS-compliant financial statements', icon: 'shield' },
        { title: 'VAT file management', icon: 'tax' },
        { title: 'VAT refund applications for real estate developers', icon: 'building' },
        { title: 'Real estate feasibility studies', icon: 'analysis' },
        { title: 'Cash-flow planning for real estate projects', icon: 'construction' },
        { title: 'Corporate cash-flow planning', icon: 'liquidity' },
        { title: 'Multi-year budgets & financial forecasts', icon: 'plan' },
        { title: 'Real estate cost budgets, monitoring & variance analysis', icon: 'cost' },
        { title: 'Financial statement analysis & project-specific insights', icon: 'analysis' },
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
    courses: {
      eyebrow: 'Courses & practical workshops', title: 'Build the skills.\nAdvance your finance career.',
      introduction: 'Turn financial knowledge into practical skills. Learn with me through focused courses and workshops built around everyday accounting challenges.',
      action: 'Ask about this course', subject: 'Training enquiry',
      items: [
        { title: 'Professional Financial Accounting', description: 'Build confidence in journal entries, reconciliations, period-end closing, and preparing financial statements with practical accounting examples.', category: 'Course', icon: 'report' },
        { title: 'Build a Practical Budget', description: 'Turn revenue and expense assumptions into a clear budget, then learn how to compare actual results with your plan.', category: 'Workshop', icon: 'plan' },
        { title: 'Create a Cash-Flow Forecast', description: 'Map cash inflows and outflows, identify potential funding gaps, and build a forecast that supports day-to-day decisions.', category: 'Workshop', icon: 'liquidity' },
        { title: 'Construction & Contracting Accounting', description: 'Develop practical skills in project cost tracking, progress billing, retentions, and understanding financial performance across contracts.', category: 'Course', icon: 'construction' },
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
      introduction: 'Looking for accounting support, financial advice, or details about a course? Send a message or get in touch directly.',
      emailLabel: 'Email', phoneLabel: 'Mobile', locationLabel: 'Based in', action: 'Start a conversation',
      form: {
        title: 'Send a message', subject: 'New portfolio enquiry — Mohamed Ismail Mansy', required: 'All fields are required.', name: 'Name', namePlaceholder: 'Your full name',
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
    meta: { title: 'محمد إسماعيل منسي | خدمات محاسبية ومالية في الرياض', description: 'خدمات محاسبية واستشارات مالية مع محمد إسماعيل منسي في الرياض: إمساك الدفاتر، القوائم المالية، القيمة المضافة، تمويل المشاريع العقارية، ودورات محاسبية عملية.', locale: 'ar_SA', imageAlt: 'محمد إسماعيل منسي — مدير مالي ومراقب مالي، الرياض' },
    a11y: { skip: 'انتقل إلى المحتوى الرئيسي', home: 'محمد إسماعيل منسي، الصفحة الرئيسية', navigation: 'التنقل الرئيسي', language: 'اختر اللغة', openMenu: 'افتح قائمة التنقل', closeMenu: 'أغلق قائمة التنقل', email: 'راسل محمد إسماعيل منسي عبر البريد الإلكتروني', phone: 'اتصل على', backToTop: 'العودة إلى أعلى الصفحة' },
    nav: [{ id: 'about', label: 'نبذة عني' }, { id: 'services', label: 'الخدمات' }, { id: 'expertise', label: 'مجالات التخصص' }, { id: 'courses', label: 'الدورات' }, { id: 'education', label: 'التعليم' }],
    hero: { eyebrow: 'الملف المهني في الإدارة المالية', introduction: 'رؤية مالية واضحة تدعم القرار، من خلال التخطيط الاستراتيجي، والتقارير الموثوقة، والرقابة المالية الفعّالة.', services: 'استعرض الخدمات', contact: 'تواصل معي', imageAlt: 'رسم توضيحي لآلة حاسبة ودفتر حسابات مفتوح وقلم ذهبي', imageCaption: 'دقّة في التفاصيل. وضوح في الرؤية.', pillars: ['الإدارة المالية الاستراتيجية', 'التخطيط المالي', 'الأداء والرقابة'] },
    about: { eyebrow: 'الرؤية المهنية', title: 'أسس مالية راسخة.\nقرارات مدروسة.', paragraphs: ['قيادة مالية تنطلق من فهم طبيعة الأعمال وما وراء الأرقام. تمتد خبرتي إلى قطاعات السيارات والمقاولات والتطوير العقاري والتجارة في المملكة العربية السعودية ومصر.', 'أجمع بين إعداد التقارير المالية وإدارة التدفقات النقدية والموازنات والتحليل المالي، مع تطوير الضوابط الداخلية؛ لتزويد الإدارة العليا بمعلومات موثوقة تدعم التخطيط وتقييم الأداء واتخاذ القرار.'], principle: 'معلومات موثوقة.\nرؤية واضحة.', principleLabel: 'نهجي في القيادة المالية' },
    industries: { eyebrow: 'خبرات تتكامل عبر القطاعات', items: [{ name: 'السيارات', icon: 'car' }, { name: 'المقاولات', icon: 'construction' }, { name: 'التطوير العقاري', icon: 'building' }, { name: 'التجارة', icon: 'trade' }] },
    services: {
      eyebrow: 'خدمات تدعم أعمالك', title: 'الخدمات المحاسبية\nوالاستشارات المالية',
      introduction: 'حسابات موثوقة، وتوقعات أوضح، وقرارات مدروسة. دعم مالي عملي يتناسب مع احتياجات شركتك ومشاريعك العقارية.',
      action: 'لنتحدث عن احتياجات شركتك',
      items: [
        { title: 'إمساك الدفاتر المحاسبية', icon: 'report' },
        { title: 'إعداد قوائم مالية مطابقة للمعايير الدولية', icon: 'shield' },
        { title: 'إدارة ملفات ضريبة القيمة المضافة', icon: 'tax' },
        { title: 'إعداد ومتابعة طلبات استرداد الضريبة للمطورين العقاريين', icon: 'building' },
        { title: 'إعداد دراسات جدوى للمشاريع العقارية', icon: 'analysis' },
        { title: 'إعداد التدفقات النقدية للمشاريع العقارية', icon: 'construction' },
        { title: 'إعداد التدفقات النقدية للشركات', icon: 'liquidity' },
        { title: 'إعداد موازنات مالية وتقديرية لسنوات قادمة', icon: 'plan' },
        { title: 'إعداد موازنات تكاليف المشاريع العقارية ومراقبتها وتحليل النتائج', icon: 'cost' },
        { title: 'تحليل القوائم المالية وتقديم تحليل مالي يناسب كل مشروع', icon: 'analysis' },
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
    courses: {
      eyebrow: 'دورات وورش عمل تطبيقية', title: 'طوّر مهاراتك.\nارتقِ بمسارك المالي.',
      introduction: 'حوّل المعرفة المالية إلى مهارات عملية. تعلّم معي من خلال دورات وورش مركّزة تنطلق من التحديات المحاسبية اليومية.',
      action: 'تواصل لمعرفة التفاصيل', subject: 'استفسار عن التدريب',
      items: [
        { title: 'كورس المحاسب المالي المحترف', description: 'طوّر مهاراتك في القيود المحاسبية والتسويات والإقفال وإعداد القوائم المالية، من خلال أمثلة عملية تعزّز ثقتك في العمل.', category: 'كورس', icon: 'report' },
        { title: 'ورشة كيفية إعداد موازنة تقديرية', description: 'تعلّم تحويل توقعات الإيرادات والمصروفات إلى موازنة واضحة، ومقارنة النتائج الفعلية بالمخطط لدعم قرارات أفضل.', category: 'ورشة عمل', icon: 'plan' },
        { title: 'ورشة كيفية إعداد كاش فلو', description: 'تعلّم إعداد توقعات التدفقات النقدية، وتحديد الفجوات التمويلية، وتخطيط السيولة بما يخدم احتياجات العمل.', category: 'ورشة عمل', icon: 'liquidity' },
        { title: 'كورس محاسبة المقاولات', description: 'اكتسب مهارات عملية في متابعة تكاليف المشاريع والمستخلصات والمحتجزات، وفهم الأداء المالي للعقود.', category: 'كورس', icon: 'construction' },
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
      introduction: 'تبحث عن دعم محاسبي، أو استشارة مالية، أو تفاصيل إحدى الدورات؟ يسعدني استقبال رسالتك أو تواصلك مباشرة.',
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
