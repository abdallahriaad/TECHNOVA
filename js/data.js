/* =========================================================
   TechNova — Site Data
   Edit this file to change services, projects, courses,
   certificates, articles and team members.
   Every text field has { en, ar } values.
   ========================================================= */

const ICONS = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/><path d="m14 4-4 16"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v3l2 2"/></svg>',
  consult: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
  tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>',
  xcircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
};

/* ---------- Contact info (edit here) ---------- */
const CONTACT = {
  email: "info@technova.com",
  phone: "+970 000 000 000",
  address: { en: "Palestine", ar: "فلسطين" },
  socials: { linkedin: "#", x: "#", facebook: "#", instagram: "#", github: "#" }
};

/* ---------- Services ---------- */
const SERVICES = [
  {
    id: "cybersecurity", icon: "shield",
    title: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    short: { en: "Penetration testing, vulnerability assessment and incident response that keep attackers out.", ar: "اختبار الاختراق وتقييم الثغرات والاستجابة للحوادث لإبقاء المهاجمين خارج أنظمتك." },
    desc: { en: "We assess your systems the way a real attacker would, then help you close every gap. From web and network penetration testing to 24/7 monitoring and incident response, we protect what matters most to your business.", ar: "نفحص أنظمتك بالطريقة التي يفكر بها المهاجم الحقيقي، ثم نساعدك على سد كل ثغرة. من اختبار اختراق الويب والشبكات إلى المراقبة على مدار الساعة والاستجابة للحوادث، نحمي ما يهم عملك أكثر." },
    features: { en: ["Web & network penetration testing", "Vulnerability assessment", "Incident response", "Security monitoring (SOC)"], ar: ["اختبار اختراق الويب والشبكات", "تقييم الثغرات الأمنية", "الاستجابة للحوادث", "المراقبة الأمنية (SOC)"] }
  },
  {
    id: "infosec", icon: "lock",
    title: { en: "Information Security", ar: "أمن المعلومات" },
    short: { en: "Policies, risk management and compliance that protect your data end to end.", ar: "سياسات وإدارة مخاطر وامتثال لحماية بياناتك من البداية إلى النهاية." },
    desc: { en: "Security is more than technology. We build information security programs: risk assessments, security policies, data classification, access control and compliance with international standards such as ISO 27001.", ar: "الأمن ليس تقنية فقط. نبني برامج أمن معلومات متكاملة: تقييم المخاطر، السياسات الأمنية، تصنيف البيانات، التحكم بالوصول، والامتثال للمعايير الدولية مثل ISO 27001." },
    features: { en: ["Risk assessment & management", "Security policies & procedures", "ISO 27001 readiness", "Security awareness training"], ar: ["تقييم وإدارة المخاطر", "السياسات والإجراءات الأمنية", "التأهيل لمعيار ISO 27001", "التوعية الأمنية للموظفين"] }
  },
  {
    id: "software", icon: "code",
    title: { en: "Software Development", ar: "تطوير البرمجيات" },
    short: { en: "Secure web, mobile and enterprise applications built to scale.", ar: "تطبيقات ويب وجوال وأنظمة مؤسسية آمنة وقابلة للتوسع." },
    desc: { en: "We design and build modern software with security built in from day one: web platforms, mobile apps, dashboards, APIs and custom enterprise systems.", ar: "نصمم ونبني برمجيات حديثة مع دمج الأمان منذ اليوم الأول: منصات ويب، تطبيقات جوال، لوحات تحكم، واجهات API، وأنظمة مؤسسية مخصصة." },
    features: { en: ["Web platforms & portals", "Mobile applications", "APIs & integrations", "Secure SDLC"], ar: ["منصات وبوابات الويب", "تطبيقات الهواتف الذكية", "واجهات API والتكامل", "دورة تطوير آمنة SDLC"] }
  },
  {
    id: "ai", icon: "ai",
    title: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
    short: { en: "Machine learning and AI solutions that turn your data into decisions.", ar: "حلول تعلم الآلة والذكاء الاصطناعي التي تحوّل بياناتك إلى قرارات." },
    desc: { en: "From intelligent chatbots to predictive analytics and computer vision, we build practical AI solutions that automate work and uncover insights hidden in your data.", ar: "من المساعدات الذكية إلى التحليلات التنبؤية والرؤية الحاسوبية، نبني حلول ذكاء اصطناعي عملية تؤتمت العمل وتكشف الرؤى المخفية في بياناتك." },
    features: { en: ["Machine learning models", "AI assistants & chatbots", "Computer vision", "AI-powered threat detection"], ar: ["نماذج تعلم الآلة", "المساعدات الذكية والدردشة", "الرؤية الحاسوبية", "كشف التهديدات بالذكاء الاصطناعي"] }
  },
  {
    id: "osint", icon: "radar",
    title: { en: "OSINT & Digital Intelligence", ar: "الاستخبارات الرقمية OSINT" },
    short: { en: "Open-source intelligence and digital investigations done ethically.", ar: "استخبارات المصادر المفتوحة والتحقيقات الرقمية بأسلوب أخلاقي." },
    desc: { en: "We collect and analyze publicly available information to map your digital footprint, detect brand impersonation and data leaks, and support digital investigations.", ar: "نجمع ونحلل المعلومات المتاحة للعامة لرسم بصمتك الرقمية، واكتشاف انتحال العلامة التجارية وتسريب البيانات، ودعم التحقيقات الرقمية." },
    features: { en: ["Digital footprint analysis", "Threat intelligence", "Data leak monitoring", "Digital investigations"], ar: ["تحليل البصمة الرقمية", "استخبارات التهديدات", "رصد تسريب البيانات", "التحقيقات الرقمية"] }
  },
  {
    id: "consulting", icon: "consult",
    title: { en: "IT Consulting", ar: "الاستشارات التقنية" },
    short: { en: "Expert guidance to plan, modernize and secure your technology.", ar: "استشارات خبيرة لتخطيط وتحديث وتأمين بنيتك التقنية." },
    desc: { en: "Our consultants help you make the right technology decisions: digital transformation roadmaps, architecture reviews, cloud strategy and security posture improvement.", ar: "يساعدك مستشارونا في اتخاذ القرارات التقنية الصحيحة: خطط التحول الرقمي، مراجعة البنى التقنية، استراتيجية الحوسبة السحابية، وتحسين الوضع الأمني." },
    features: { en: ["Digital transformation", "Architecture review", "Cloud strategy", "Technology audits"], ar: ["التحول الرقمي", "مراجعة البنية التقنية", "استراتيجية السحابة", "التدقيق التقني"] }
  },
  {
    id: "solutions", icon: "tools",
    title: { en: "Technical Solutions", ar: "الحلول التقنية" },
    short: { en: "Infrastructure, networks and support solutions tailored to you.", ar: "حلول بنية تحتية وشبكات ودعم فني مصممة لاحتياجاتك." },
    desc: { en: "We deliver end-to-end technical solutions: network design, server and cloud infrastructure, backup and disaster recovery, and ongoing technical support.", ar: "نقدم حلولاً تقنية متكاملة: تصميم الشبكات، البنية التحتية للخوادم والسحابة، النسخ الاحتياطي والتعافي من الكوارث، والدعم الفني المستمر." },
    features: { en: ["Network design & setup", "Cloud & server infrastructure", "Backup & disaster recovery", "Managed IT support"], ar: ["تصميم وتجهيز الشبكات", "البنية السحابية والخوادم", "النسخ الاحتياطي والتعافي", "الدعم الفني المُدار"] }
  }
];

/* ---------- Projects ---------- */
const PROJECTS = [
  {
    id: 1, icon: "shield", category: "security", image: "",
    title: { en: "SentinelScan", ar: "سنتينل سكان" },
    short: { en: "Automated web vulnerability scanner with clear, prioritized reports.", ar: "ماسح آلي لثغرات مواقع الويب مع تقارير واضحة ومرتبة حسب الأولوية." },
    details: { en: "SentinelScan crawls web applications, detects OWASP Top 10 vulnerabilities and generates executive and technical reports with remediation steps.", ar: "يقوم SentinelScan بفحص تطبيقات الويب واكتشاف ثغرات OWASP Top 10 وإنشاء تقارير تنفيذية وتقنية مع خطوات المعالجة." },
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker"], github: "#", link: ""
  },
  {
    id: 2, icon: "radar", category: "osint",
    title: { en: "TraceLens", ar: "تريس لينز" },
    short: { en: "OSINT toolkit for mapping an organization's digital footprint.", ar: "أداة OSINT لرسم البصمة الرقمية للمؤسسات." },
    details: { en: "TraceLens gathers domains, exposed services, leaked credentials and social presence into one interactive graph to help security teams reduce their attack surface.", ar: "يجمع TraceLens النطاقات والخدمات المكشوفة وبيانات الاعتماد المسربة والحضور الاجتماعي في رسم تفاعلي واحد لمساعدة فرق الأمن على تقليل سطح الهجوم." },
    tech: ["Python", "Neo4j", "React"], github: "#", link: ""
  },
  {
    id: 3, icon: "ai", category: "ai",
    title: { en: "PhishGuard AI", ar: "فيش جارد AI" },
    short: { en: "Machine-learning model that detects phishing emails and URLs.", ar: "نموذج تعلم آلة يكتشف رسائل وروابط التصيد الاحتيالي." },
    details: { en: "PhishGuard AI analyzes email content, headers and URLs with a trained classifier and flags phishing attempts in real time through a browser extension and API.", ar: "يحلل PhishGuard AI محتوى البريد والترويسات والروابط باستخدام مصنّف مُدرَّب ويكشف محاولات التصيد لحظياً عبر إضافة للمتصفح وواجهة API." },
    tech: ["TensorFlow", "Python", "Node.js", "Chrome API"], github: "#", link: "#"
  },
  {
    id: 4, icon: "code", category: "software",
    title: { en: "EduNova Platform", ar: "منصة إديونوفا" },
    short: { en: "Learning management platform for courses, trainees and certificates.", ar: "منصة لإدارة التعلم تشمل الدورات والمتدربين والشهادات." },
    details: { en: "A complete learning platform with course management, online registration, progress tracking and verifiable digital certificates with QR codes.", ar: "منصة تعليمية متكاملة تشمل إدارة الدورات والتسجيل الإلكتروني ومتابعة التقدم وإصدار شهادات رقمية قابلة للتحقق برمز QR." },
    tech: ["Next.js", "Supabase", "Tailwind"], github: "", link: "#"
  },
  {
    id: 5, icon: "cloud", category: "software",
    title: { en: "VaultSync", ar: "فولت سينك" },
    short: { en: "Encrypted backup and file-sharing service for small businesses.", ar: "خدمة نسخ احتياطي ومشاركة ملفات مشفرة للشركات الصغيرة." },
    details: { en: "VaultSync encrypts files on the client before upload, supports versioning and secure sharing links with expiry, and keeps an audit log of every action.", ar: "يقوم VaultSync بتشفير الملفات على جهاز المستخدم قبل الرفع، ويدعم الإصدارات وروابط المشاركة الآمنة محددة المدة، ويحتفظ بسجل تدقيق لكل عملية." },
    tech: ["Go", "AWS S3", "React", "AES-256"], github: "#", link: ""
  },
  {
    id: 6, icon: "eye", category: "ai",
    title: { en: "ThreatPulse", ar: "ثريت بلس" },
    short: { en: "Real-time security dashboard with AI-assisted anomaly detection.", ar: "لوحة أمنية لحظية مع كشف الأنماط الشاذة بمساعدة الذكاء الاصطناعي." },
    details: { en: "ThreatPulse collects logs from servers and network devices, visualizes them in a live dashboard and uses anomaly detection to raise early alerts.", ar: "يجمع ThreatPulse السجلات من الخوادم وأجهزة الشبكة ويعرضها في لوحة حية ويستخدم كشف الأنماط الشاذة لإطلاق تنبيهات مبكرة." },
    tech: ["Elastic", "Python", "Grafana", "Kafka"], github: "#", link: "#"
  }
];
const PROJECT_CATS = {
  all: { en: "All", ar: "الكل" },
  security: { en: "Cybersecurity", ar: "أمن سيبراني" },
  osint: { en: "OSINT", ar: "OSINT" },
  ai: { en: "AI", ar: "ذكاء اصطناعي" },
  software: { en: "Software", ar: "برمجيات" }
};

/* ---------- Academy ---------- */
const COURSES = [
  {
    id: "c1", type: "course", level: { en: "Beginner", ar: "مبتدئ" },
    title: { en: "Cybersecurity Fundamentals", ar: "أساسيات الأمن السيبراني" },
    desc: { en: "Start your security career with a solid foundation in networks, threats and defense.", ar: "ابدأ مسيرتك في الأمن بأساس متين في الشبكات والتهديدات وطرق الحماية." },
    topics: { en: ["Networking basics", "Common attacks & threats", "Linux for security", "Security tools hands-on"], ar: ["أساسيات الشبكات", "الهجمات والتهديدات الشائعة", "لينكس للأمن", "تطبيق عملي على الأدوات"] },
    duration: { en: "6 weeks", ar: "6 أسابيع" }, date: "2026-12-05", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "c2", type: "course", level: { en: "Intermediate", ar: "متوسط" },
    title: { en: "Ethical Hacking & Penetration Testing", ar: "الاختراق الأخلاقي واختبار الاختراق" },
    desc: { en: "Learn to think like an attacker and test systems legally and professionally.", ar: "تعلّم التفكير كمهاجم واختبار الأنظمة بشكل قانوني واحترافي." },
    topics: { en: ["Reconnaissance", "Web app hacking", "Exploitation", "Reporting"], ar: ["جمع المعلومات", "اختراق تطبيقات الويب", "استغلال الثغرات", "كتابة التقارير"] },
    duration: { en: "8 weeks", ar: "8 أسابيع" }, date: "2027-01-10", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "c3", type: "course", level: { en: "Intermediate", ar: "متوسط" },
    title: { en: "OSINT Investigations", ar: "تحقيقات المصادر المفتوحة OSINT" },
    desc: { en: "Collect, verify and analyze open-source information like a professional analyst.", ar: "اجمع المعلومات المفتوحة وتحقق منها وحللها كمحلل محترف." },
    topics: { en: ["OSINT methodology", "Social media intelligence", "Image & geolocation", "Ethics & legal limits"], ar: ["منهجية OSINT", "استخبارات التواصل الاجتماعي", "تحليل الصور والمواقع", "الأخلاقيات والحدود القانونية"] },
    duration: { en: "4 weeks", ar: "4 أسابيع" }, date: "2027-01-20", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "c4", type: "course", level: { en: "Beginner", ar: "مبتدئ" },
    title: { en: "AI & Machine Learning with Python", ar: "الذكاء الاصطناعي وتعلم الآلة بلغة بايثون" },
    desc: { en: "Build your first machine-learning models with Python, from data to deployment.", ar: "ابنِ أول نماذج تعلم الآلة باستخدام بايثون، من البيانات حتى النشر." },
    topics: { en: ["Python for data", "Supervised learning", "Neural networks", "Mini project"], ar: ["بايثون لتحليل البيانات", "التعلم الموجّه", "الشبكات العصبية", "مشروع تطبيقي"] },
    duration: { en: "6 weeks", ar: "6 أسابيع" }, date: "2027-02-01", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "w1", type: "workshop", level: { en: "Workshop", ar: "ورشة" },
    title: { en: "Secure Your Social Media", ar: "أمّن حساباتك على التواصل الاجتماعي" },
    desc: { en: "A practical session on protecting accounts, privacy settings and spotting scams.", ar: "جلسة عملية حول حماية الحسابات وإعدادات الخصوصية واكتشاف الاحتيال." },
    topics: { en: ["Two-factor authentication", "Privacy settings", "Spotting phishing"], ar: ["المصادقة الثنائية", "إعدادات الخصوصية", "كشف التصيد"] },
    duration: { en: "3 hours", ar: "3 ساعات" }, date: "2026-12-12", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "w2", type: "workshop", level: { en: "Workshop", ar: "ورشة" },
    title: { en: "Capture The Flag (CTF) Day", ar: "يوم مسابقة التقاط العلم CTF" },
    desc: { en: "Team-based hacking challenges to sharpen your skills in a safe environment.", ar: "تحديات اختراق جماعية لصقل مهاراتك في بيئة آمنة." },
    topics: { en: ["Web challenges", "Cryptography", "Forensics"], ar: ["تحديات الويب", "التشفير", "التحليل الجنائي"] },
    duration: { en: "1 day", ar: "يوم واحد" }, date: "2026-12-20", trainer: { en: "TechNova Team", ar: "فريق TechNova" }
  },
  {
    id: "w3", type: "workshop", level: { en: "Workshop", ar: "ورشة" },
    title: { en: "Prompt Engineering for Professionals", ar: "هندسة الأوامر للمحترفين" },
    desc: { en: "Use AI tools effectively and safely in your daily work.", ar: "استخدم أدوات الذكاء الاصطناعي بفعالية وأمان في عملك اليومي." },
    topics: { en: ["Prompt patterns", "AI for productivity", "Data privacy with AI"], ar: ["أنماط كتابة الأوامر", "الذكاء الاصطناعي للإنتاجية", "خصوصية البيانات مع الذكاء الاصطناعي"] },
    duration: { en: "4 hours", ar: "4 ساعات" }, date: "2027-01-05", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  }
];

/* ---------- Certificates (demo database) ---------- */
const CERTIFICATES = [
  { id: "TN-2026-0001", name: { en: "Sample Trainee One", ar: "متدرب تجريبي 1" }, course: { en: "Cybersecurity Fundamentals", ar: "أساسيات الأمن السيبراني" }, date: "2026-03-15", hours: 48 },
  { id: "TN-2026-0002", name: { en: "Sample Trainee Two", ar: "متدرب تجريبي 2" }, course: { en: "Ethical Hacking & Penetration Testing", ar: "الاختراق الأخلاقي واختبار الاختراق" }, date: "2026-06-02", hours: 64 },
  { id: "TN-2026-0003", name: { en: "Sample Trainee Three", ar: "متدرب تجريبي 3" }, course: { en: "OSINT Investigations", ar: "تحقيقات المصادر المفتوحة OSINT" }, date: "2026-08-20", hours: 32 },
  { id: "TN-2026-0004", name: { en: "Sample Trainee Four", ar: "متدرب تجريبي 4" }, course: { en: "AI & Machine Learning with Python", ar: "الذكاء الاصطناعي وتعلم الآلة بلغة بايثون" }, date: "2026-10-01", hours: 48 }
];

/* ---------- Blog & News ---------- */
const POSTS = [
  {
    id: 1, cat: "tech", icon: "shield", date: "2026-11-10", read: 6, featured: true,
    title: { en: "10 Security Habits Every Small Business Should Adopt", ar: "10 عادات أمنية يجب أن تتبناها كل شركة صغيرة" },
    excerpt: { en: "Most breaches start with simple mistakes. Here are ten habits that drastically reduce your risk.", ar: "تبدأ معظم الاختراقات بأخطاء بسيطة. إليك عشر عادات تقلل المخاطر بشكل كبير." },
    body: { en: ["Most cyber attacks on small businesses are not sophisticated. They exploit weak passwords, unpatched systems and untrained staff.", "Start with multi-factor authentication on every account, keep systems updated automatically, and back up your data following the 3-2-1 rule.", "Finally, train your team regularly. People are your first line of defense when they know what to look for."], ar: ["معظم الهجمات السيبرانية على الشركات الصغيرة ليست معقدة، بل تستغل كلمات المرور الضعيفة والأنظمة غير المحدثة والموظفين غير المدربين.", "ابدأ بتفعيل المصادقة متعددة العوامل على كل الحسابات، وحدّث الأنظمة تلقائياً، واحفظ نسخاً احتياطية وفق قاعدة 3-2-1.", "وأخيراً، درّب فريقك بانتظام. الموظفون هم خط الدفاع الأول عندما يعرفون ما يجب الانتباه إليه."] }
  },
  {
    id: 2, cat: "news", icon: "rocket", date: "2026-11-01", read: 3,
    title: { en: "TechNova Launches Its New Digital Platform", ar: "TechNova تطلق منصتها الرقمية الجديدة" },
    excerpt: { en: "Our new website brings services, academy and certificate verification together in one place.", ar: "موقعنا الجديد يجمع الخدمات والأكاديمية والتحقق من الشهادات في مكان واحد." },
    body: { en: ["We are proud to launch the new TechNova platform, built to serve our clients, trainees and partners.", "The platform includes our full services catalogue, the TechNova Academy and a public certificate verification system."], ar: ["يسعدنا إطلاق منصة TechNova الجديدة، التي بُنيت لخدمة عملائنا ومتدربينا وشركائنا.", "تضم المنصة دليل خدماتنا الكامل وأكاديمية TechNova ونظاماً عاماً للتحقق من الشهادات."] }
  },
  {
    id: 3, cat: "events", icon: "calendar", date: "2026-10-22", read: 2,
    title: { en: "Join Our CTF Day This December", ar: "انضم إلى يوم CTF في ديسمبر" },
    excerpt: { en: "Form a team and compete in web, crypto and forensics challenges. Registration is open.", ar: "كوّن فريقك وتنافس في تحديات الويب والتشفير والتحليل الجنائي. التسجيل مفتوح الآن." },
    body: { en: ["Our Capture The Flag day is back. Teams of up to four will solve hands-on challenges in a safe, legal environment.", "Register through the TechNova Academy page."], ar: ["يعود يوم مسابقة التقاط العلم. ستحل الفرق المكونة من أربعة أعضاء كحد أقصى تحديات عملية في بيئة آمنة وقانونية.", "سجّل من خلال صفحة أكاديمية TechNova."] }
  },
  {
    id: 4, cat: "tech", icon: "ai", date: "2026-10-12", read: 7,
    title: { en: "How AI Is Changing Threat Detection", ar: "كيف يغيّر الذكاء الاصطناعي طرق كشف التهديدات" },
    excerpt: { en: "From anomaly detection to automated triage: where AI helps defenders today, and where it doesn't.", ar: "من كشف الأنماط الشاذة إلى الفرز الآلي: أين يساعد الذكاء الاصطناعي المدافعين اليوم وأين لا يساعد." },
    body: { en: ["Security teams face more alerts than they can handle. AI models help by spotting unusual behavior and prioritizing what matters.", "But AI is not a silver bullet: models need quality data, tuning and human oversight to stay effective."], ar: ["تواجه فرق الأمن تنبيهات أكثر مما تستطيع معالجته. تساعد نماذج الذكاء الاصطناعي في رصد السلوك غير المعتاد وترتيب الأولويات.", "لكن الذكاء الاصطناعي ليس حلاً سحرياً: فالنماذج تحتاج إلى بيانات جيدة وضبط مستمر وإشراف بشري لتبقى فعالة."] }
  },
  {
    id: 5, cat: "tech", icon: "radar", date: "2026-09-28", read: 5,
    title: { en: "OSINT Basics: What Your Company Reveals Online", ar: "أساسيات OSINT: ماذا تكشف شركتك على الإنترنت" },
    excerpt: { en: "Attackers start with public information. Learn how to see your company through their eyes.", ar: "يبدأ المهاجمون بالمعلومات العامة. تعلّم كيف ترى شركتك بعيونهم." },
    body: { en: ["Job posts, employee profiles, DNS records and old documents can reveal far more than you expect.", "A regular OSINT review helps you find and reduce this exposure before attackers use it."], ar: ["إعلانات الوظائف وملفات الموظفين وسجلات DNS والمستندات القديمة قد تكشف أكثر مما تتوقع.", "تساعدك مراجعة OSINT الدورية على اكتشاف هذا الانكشاف وتقليله قبل أن يستغله المهاجمون."] }
  },
  {
    id: 6, cat: "news", icon: "award", date: "2026-09-15", read: 2,
    title: { en: "TechNova Academy Graduates Its First Cohort", ar: "أكاديمية TechNova تخرّج دفعتها الأولى" },
    excerpt: { en: "Congratulations to our first trainees. All certificates can be verified online.", ar: "تهانينا لمتدربينا الأوائل. جميع الشهادات قابلة للتحقق عبر الإنترنت." },
    body: { en: ["We celebrated the graduation of the first TechNova Academy cohort.", "Every certificate carries a unique verification number and QR code."], ar: ["احتفلنا بتخريج الدفعة الأولى من أكاديمية TechNova.", "تحمل كل شهادة رقم تحقق فريداً ورمز QR."] }
  }
];
const POST_CATS = {
  all: { en: "All", ar: "الكل" },
  tech: { en: "Tech Articles", ar: "مقالات تقنية" },
  news: { en: "Company News", ar: "أخبار الشركة" },
  events: { en: "Events", ar: "الفعاليات والإعلانات" }
};

/* ---------- Leadership & Team ---------- */
const FOUNDER = {
  name: { en: "Eng. Malek Al-astal", ar: "م. مالك الأسطل" },
  role: { en: "Founder & CEO", ar: "المؤسس والرئيس التنفيذي" },
  photo: "" /* e.g. "assets/founder.jpg" */
};
const MANAGEMENT = [
  { name: { en: "Member Name", ar: "اسم العضو" }, role: { en: "Chief Technology Officer", ar: "المدير التقني" }, bio: { en: "Leads engineering and product strategy.", ar: "يقود الهندسة واستراتيجية المنتجات." } },
  { name: { en: "Member Name", ar: "اسم العضو" }, role: { en: "Head of Cybersecurity", ar: "رئيس قسم الأمن السيبراني" }, bio: { en: "Oversees security services and the SOC.", ar: "يشرف على الخدمات الأمنية ومركز العمليات." } },
  { name: { en: "Member Name", ar: "اسم العضو" }, role: { en: "Academy Director", ar: "مدير الأكاديمية" }, bio: { en: "Runs training programs and certifications.", ar: "يدير البرامج التدريبية والشهادات." } }
];
const TEAM = [
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Penetration Tester", ar: "مختبر اختراق" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Full-Stack Developer", ar: "مطور ويب متكامل" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "AI Engineer", ar: "مهندس ذكاء اصطناعي" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "OSINT Analyst", ar: "محلل OSINT" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "SOC Analyst", ar: "محلل مركز العمليات الأمنية" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "UI/UX Designer", ar: "مصمم واجهات وتجربة مستخدم" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "IT Consultant", ar: "مستشار تقني" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Training Coordinator", ar: "منسق التدريب" } }
];

/* ---------- Partners (replace with logo images if available) ---------- */
const PARTNERS = ["PARTNER 01", "PARTNER 02", "PARTNER 03", "PARTNER 04", "PARTNER 05", "PARTNER 06"];
