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
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
  layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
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
    id: "software", icon: "code",
    title: { en: "Software Development", ar: "تطوير البرمجيات" },
    short: { en: "Web, mobile and enterprise applications built to perform and scale.", ar: "تطبيقات ويب وجوال وأنظمة مؤسسية عالية الأداء وقابلة للتوسع." },
    desc: { en: "We design and build modern software that solves real business problems: web platforms, mobile apps, dashboards, APIs and custom enterprise systems — delivered in agile iterations with clean, maintainable code.", ar: "نصمم ونبني برمجيات حديثة تحل مشكلات أعمال حقيقية: منصات ويب، تطبيقات جوال، لوحات تحكم، واجهات API، وأنظمة مؤسسية مخصصة — نسلّمها بمراحل مرنة وبكود نظيف وسهل الصيانة." },
    features: { en: ["Web platforms & portals", "iOS & Android apps", "APIs & system integration", "Enterprise systems (ERP / CRM)"], ar: ["منصات وبوابات الويب", "تطبيقات iOS و Android", "واجهات API وتكامل الأنظمة", "أنظمة مؤسسية (ERP / CRM)"] }
  },
  {
    id: "ai", icon: "ai",
    title: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
    short: { en: "Machine learning and AI solutions that turn your data into decisions.", ar: "حلول تعلم الآلة والذكاء الاصطناعي التي تحوّل بياناتك إلى قرارات." },
    desc: { en: "From intelligent assistants to predictive analytics and computer vision, we build practical AI solutions that automate work, improve customer experience and uncover insights hidden in your data.", ar: "من المساعدات الذكية إلى التحليلات التنبؤية والرؤية الحاسوبية، نبني حلول ذكاء اصطناعي عملية تؤتمت العمل وتحسّن تجربة العملاء وتكشف الرؤى المخفية في بياناتك." },
    features: { en: ["Machine learning models", "AI assistants & chatbots", "Computer vision", "Process automation"], ar: ["نماذج تعلم الآلة", "المساعدات الذكية والدردشة", "الرؤية الحاسوبية", "أتمتة العمليات"] }
  },
  {
    id: "data", icon: "chart",
    title: { en: "Data & Business Intelligence", ar: "البيانات وذكاء الأعمال" },
    short: { en: "Dashboards, reports and analytics that show what's really happening in your business.", ar: "لوحات وتقارير وتحليلات تُظهر ما يحدث فعلاً في عملك." },
    desc: { en: "We collect, clean and connect your data, then turn it into clear dashboards and reports. Your teams get one reliable source of truth and the numbers they need to make faster, better decisions.", ar: "نجمع بياناتك وننظفها ونربطها، ثم نحوّلها إلى لوحات وتقارير واضحة. تحصل فرقك على مصدر موحّد وموثوق للأرقام التي تحتاجها لاتخاذ قرارات أسرع وأدق." },
    features: { en: ["Interactive dashboards", "Data warehousing & pipelines", "Reporting & KPIs", "Data analysis & insights"], ar: ["لوحات بيانات تفاعلية", "مستودعات البيانات وخطوط المعالجة", "التقارير ومؤشرات الأداء", "تحليل البيانات واستخلاص الرؤى"] }
  },
  {
    id: "solutions", icon: "cloud",
    title: { en: "Cloud & Infrastructure", ar: "الحوسبة السحابية والبنية التحتية" },
    short: { en: "Cloud, servers and networks set up to run reliably and grow with you.", ar: "حوسبة سحابية وخوادم وشبكات تعمل بثبات وتنمو مع عملك." },
    desc: { en: "We plan, migrate and manage your infrastructure: cloud hosting, servers, networks, DevOps pipelines, backup and disaster recovery — plus ongoing technical support so your systems stay up.", ar: "نخطط وننقل وندير بنيتك التحتية: الاستضافة السحابية، الخوادم، الشبكات، خطوط DevOps، النسخ الاحتياطي والتعافي من الكوارث — مع دعم فني مستمر لتبقى أنظمتك تعمل دون انقطاع." },
    features: { en: ["Cloud migration & hosting", "DevOps & CI/CD", "Network design & setup", "Managed IT support"], ar: ["الانتقال والاستضافة السحابية", "DevOps والتكامل والنشر المستمر", "تصميم وتجهيز الشبكات", "الدعم الفني المُدار"] }
  },
  {
    id: "design", icon: "layout",
    title: { en: "UI/UX & Product Design", ar: "تصميم المنتجات وتجربة المستخدم" },
    short: { en: "Interfaces people enjoy using, designed around your users and goals.", ar: "واجهات يستمتع الناس باستخدامها، مصممة حول مستخدميك وأهدافك." },
    desc: { en: "We research your users, map their journeys and design clear, accessible interfaces — from early wireframes to polished, developer-ready design systems for web and mobile.", ar: "ندرس مستخدميك ونرسم رحلتهم ونصمم واجهات واضحة وسهلة الوصول — من النماذج الأولية إلى أنظمة تصميم متكاملة جاهزة للتطوير على الويب والجوال." },
    features: { en: ["User research", "Wireframes & prototypes", "UI design for web & mobile", "Design systems"], ar: ["أبحاث المستخدمين", "النماذج الأولية والتفاعلية", "تصميم واجهات الويب والجوال", "أنظمة التصميم"] }
  },
  {
    id: "consulting", icon: "consult",
    title: { en: "IT Consulting & Digital Transformation", ar: "الاستشارات التقنية والتحول الرقمي" },
    short: { en: "Expert guidance to plan, modernize and get the most out of your technology.", ar: "استشارات خبيرة لتخطيط وتحديث بنيتك التقنية والاستفادة القصوى منها." },
    desc: { en: "Our consultants help you make the right technology decisions: digital transformation roadmaps, process automation, architecture reviews, cloud strategy and choosing the right tools for your team.", ar: "يساعدك مستشارونا في اتخاذ القرارات التقنية الصحيحة: خطط التحول الرقمي، أتمتة الإجراءات، مراجعة البنى التقنية، استراتيجية الحوسبة السحابية، واختيار الأدوات المناسبة لفريقك." },
    features: { en: ["Digital transformation roadmaps", "Architecture review", "Cloud strategy", "Technology audits"], ar: ["خطط التحول الرقمي", "مراجعة البنية التقنية", "استراتيجية السحابة", "التدقيق التقني"] }
  },
  {
    id: "cybersecurity", icon: "shield",
    title: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    short: { en: "Security assessments and best practices that keep your systems and data protected.", ar: "تقييمات أمنية وأفضل الممارسات لحماية أنظمتك وبياناتك." },
    desc: { en: "Security is part of everything we build. We also help organizations assess and strengthen their systems: penetration testing, vulnerability assessment, security policies and ISO 27001 readiness.", ar: "الأمان جزء من كل ما نبنيه. كما نساعد المؤسسات على تقييم أنظمتها وتعزيزها: اختبار الاختراق، تقييم الثغرات، السياسات الأمنية، والتأهيل لمعيار ISO 27001." },
    features: { en: ["Penetration testing", "Vulnerability assessment", "Security policies & compliance", "Security awareness training"], ar: ["اختبار الاختراق", "تقييم الثغرات الأمنية", "السياسات الأمنية والامتثال", "التوعية الأمنية للموظفين"] }
  }
];

/* ---------- Projects ---------- */
const PROJECTS = [
  {
    id: 1, icon: "ai", category: "ai", image: "",
    title: { en: "NovaAssist", ar: "نوفا أسيست" },
    short: { en: "Bilingual AI assistant that answers customers 24/7 in Arabic and English.", ar: "مساعد ذكي ثنائي اللغة يرد على العملاء على مدار الساعة بالعربية والإنجليزية." },
    details: { en: "NovaAssist connects to a company's knowledge base and answers customer questions on the website, WhatsApp and social media, handing complex cases to a human agent with full context.", ar: "يتصل NovaAssist بقاعدة معرفة الشركة ويجيب عن أسئلة العملاء عبر الموقع وواتساب ومنصات التواصل، ويحوّل الحالات المعقدة إلى موظف بشري مع كامل السياق." },
    tech: ["Python", "LLMs", "FastAPI", "React"], github: "#", link: "#"
  },
  {
    id: 2, icon: "code", category: "software",
    title: { en: "EduNova Platform", ar: "منصة إديونوفا" },
    short: { en: "Learning management platform for courses, trainees and certificates.", ar: "منصة لإدارة التعلم تشمل الدورات والمتدربين والشهادات." },
    details: { en: "A complete learning platform with course management, online registration, progress tracking and verifiable digital certificates with QR codes.", ar: "منصة تعليمية متكاملة تشمل إدارة الدورات والتسجيل الإلكتروني ومتابعة التقدم وإصدار شهادات رقمية قابلة للتحقق برمز QR." },
    tech: ["Next.js", "Supabase", "Tailwind"], github: "", link: "#"
  },
  {
    id: 3, icon: "chart", category: "data",
    title: { en: "InsightBoard", ar: "إنسايت بورد" },
    short: { en: "Business intelligence dashboard that unifies sales, stock and finance data.", ar: "لوحة ذكاء أعمال توحّد بيانات المبيعات والمخزون والمالية." },
    details: { en: "InsightBoard pulls data from POS, ERP and spreadsheets into one warehouse and presents live KPIs, trends and automated weekly reports for management.", ar: "يجمع InsightBoard البيانات من أنظمة نقاط البيع و ERP والجداول في مستودع واحد، ويعرض مؤشرات أداء حية واتجاهات وتقارير أسبوعية آلية للإدارة." },
    tech: ["Python", "PostgreSQL", "dbt", "Power BI"], github: "#", link: ""
  },
  {
    id: 4, icon: "cloud", category: "software",
    title: { en: "VaultSync", ar: "فولت سينك" },
    short: { en: "Cloud backup and file-sharing service for small businesses.", ar: "خدمة سحابية للنسخ الاحتياطي ومشاركة الملفات للشركات الصغيرة." },
    details: { en: "VaultSync syncs files across devices, supports versioning and sharing links with expiry, and encrypts everything before upload.", ar: "يزامن VaultSync الملفات بين الأجهزة، ويدعم الإصدارات وروابط المشاركة محددة المدة، ويشفّر كل شيء قبل الرفع." },
    tech: ["Go", "AWS S3", "React"], github: "#", link: ""
  },
  {
    id: 5, icon: "eye", category: "ai",
    title: { en: "VisionCheck", ar: "فيجن تشيك" },
    short: { en: "Computer-vision system that inspects products on the production line.", ar: "نظام رؤية حاسوبية يفحص المنتجات على خط الإنتاج." },
    details: { en: "VisionCheck uses cameras and a trained model to spot defects in real time, logs every inspection and shows quality trends on a live dashboard.", ar: "يستخدم VisionCheck الكاميرات ونموذجاً مدرّباً لاكتشاف العيوب لحظياً، ويسجّل كل عملية فحص ويعرض اتجاهات الجودة على لوحة حية." },
    tech: ["PyTorch", "OpenCV", "Python", "Grafana"], github: "#", link: "#"
  },
  {
    id: 6, icon: "shield", category: "security",
    title: { en: "SentinelScan", ar: "سنتينل سكان" },
    short: { en: "Automated website health and security checker with clear reports.", ar: "أداة آلية لفحص سلامة وأمان المواقع مع تقارير واضحة." },
    details: { en: "SentinelScan checks web applications for common vulnerabilities and misconfigurations, then generates clear reports with prioritized fixes for development teams.", ar: "يفحص SentinelScan تطبيقات الويب بحثاً عن الثغرات والإعدادات الخاطئة الشائعة، ثم يُنشئ تقارير واضحة مع إصلاحات مرتبة حسب الأولوية لفرق التطوير." },
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker"], github: "#", link: ""
  }
];
const PROJECT_CATS = {
  all: { en: "All", ar: "الكل" },
  software: { en: "Software", ar: "برمجيات" },
  ai: { en: "AI", ar: "ذكاء اصطناعي" },
  data: { en: "Data", ar: "بيانات" },
  security: { en: "Security", ar: "أمن" }
};

/* ---------- Academy ---------- */
const COURSES = [
  {
    id: "c1", type: "course", level: { en: "Beginner", ar: "مبتدئ" },
    title: { en: "Full-Stack Web Development", ar: "تطوير الويب المتكامل Full-Stack" },
    desc: { en: "Build complete web applications from the interface to the database.", ar: "ابنِ تطبيقات ويب كاملة من الواجهة حتى قاعدة البيانات." },
    topics: { en: ["HTML, CSS & JavaScript", "React", "Node.js & APIs", "Databases & deployment"], ar: ["HTML و CSS و JavaScript", "React", "Node.js وواجهات API", "قواعد البيانات والنشر"] },
    duration: { en: "8 weeks", ar: "8 أسابيع" }, date: "2026-12-05", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "c2", type: "course", level: { en: "Beginner", ar: "مبتدئ" },
    title: { en: "AI & Machine Learning with Python", ar: "الذكاء الاصطناعي وتعلم الآلة بلغة بايثون" },
    desc: { en: "Build your first machine-learning models with Python, from data to deployment.", ar: "ابنِ أول نماذج تعلم الآلة باستخدام بايثون، من البيانات حتى النشر." },
    topics: { en: ["Python for data", "Supervised learning", "Neural networks", "Mini project"], ar: ["بايثون لتحليل البيانات", "التعلم الموجّه", "الشبكات العصبية", "مشروع تطبيقي"] },
    duration: { en: "6 weeks", ar: "6 أسابيع" }, date: "2027-01-10", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "c3", type: "course", level: { en: "Intermediate", ar: "متوسط" },
    title: { en: "Data Analysis & Power BI", ar: "تحليل البيانات و Power BI" },
    desc: { en: "Clean, analyze and visualize data, and build dashboards decision-makers trust.", ar: "نظّف البيانات وحللها واعرضها، وابنِ لوحات يثق بها صنّاع القرار." },
    topics: { en: ["Excel & SQL essentials", "Data cleaning", "Power BI dashboards", "Data storytelling"], ar: ["أساسيات Excel و SQL", "تنظيف البيانات", "لوحات Power BI", "عرض البيانات بأسلوب قصصي"] },
    duration: { en: "4 weeks", ar: "4 أسابيع" }, date: "2027-01-20", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "c4", type: "course", level: { en: "Beginner", ar: "مبتدئ" },
    title: { en: "Cybersecurity Fundamentals", ar: "أساسيات الأمن السيبراني" },
    desc: { en: "A solid foundation in networks, common threats and how to defend against them.", ar: "أساس متين في الشبكات والتهديدات الشائعة وطرق الحماية منها." },
    topics: { en: ["Networking basics", "Common threats", "Linux essentials", "Security best practices"], ar: ["أساسيات الشبكات", "التهديدات الشائعة", "أساسيات لينكس", "أفضل الممارسات الأمنية"] },
    duration: { en: "6 weeks", ar: "6 أسابيع" }, date: "2027-02-01", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "w1", type: "workshop", level: { en: "Workshop", ar: "ورشة" },
    title: { en: "Build Your First Mobile App", ar: "ابنِ أول تطبيق جوال لك" },
    desc: { en: "A practical session where you design and build a simple cross-platform app.", ar: "جلسة عملية تصمم فيها وتبني تطبيقاً بسيطاً يعمل على أكثر من منصة." },
    topics: { en: ["Flutter basics", "Building screens", "Publishing your app"], ar: ["أساسيات Flutter", "بناء الشاشات", "نشر التطبيق"] },
    duration: { en: "4 hours", ar: "4 ساعات" }, date: "2026-12-12", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  },
  {
    id: "w2", type: "workshop", level: { en: "Workshop", ar: "ورشة" },
    title: { en: "TechNova Hackathon Day", ar: "يوم هاكاثون TechNova" },
    desc: { en: "Form a team and turn an idea into a working prototype in one day.", ar: "كوّن فريقك وحوّل فكرة إلى نموذج أولي يعمل خلال يوم واحد." },
    topics: { en: ["Ideation", "Rapid prototyping", "Pitching"], ar: ["توليد الأفكار", "النمذجة السريعة", "عرض المشروع"] },
    duration: { en: "1 day", ar: "يوم واحد" }, date: "2026-12-20", trainer: { en: "TechNova Team", ar: "فريق TechNova" }
  },
  {
    id: "w3", type: "workshop", level: { en: "Workshop", ar: "ورشة" },
    title: { en: "Prompt Engineering for Professionals", ar: "هندسة الأوامر للمحترفين" },
    desc: { en: "Use AI tools effectively and responsibly in your daily work.", ar: "استخدم أدوات الذكاء الاصطناعي بفعالية ومسؤولية في عملك اليومي." },
    topics: { en: ["Prompt patterns", "AI for productivity", "Data privacy with AI"], ar: ["أنماط كتابة الأوامر", "الذكاء الاصطناعي للإنتاجية", "خصوصية البيانات مع الذكاء الاصطناعي"] },
    duration: { en: "4 hours", ar: "4 ساعات" }, date: "2027-01-05", trainer: { en: "TechNova Trainer", ar: "مدرب TechNova" }
  }
];

/* ---------- Certificates (demo database) ---------- */
const CERTIFICATES = [
  { id: "TN-2026-0001", name: { en: "Sample Trainee One", ar: "متدرب تجريبي 1" }, course: { en: "Full-Stack Web Development", ar: "تطوير الويب المتكامل Full-Stack" }, date: "2026-03-15", hours: 64 },
  { id: "TN-2026-0002", name: { en: "Sample Trainee Two", ar: "متدرب تجريبي 2" }, course: { en: "AI & Machine Learning with Python", ar: "الذكاء الاصطناعي وتعلم الآلة بلغة بايثون" }, date: "2026-06-02", hours: 48 },
  { id: "TN-2026-0003", name: { en: "Sample Trainee Three", ar: "متدرب تجريبي 3" }, course: { en: "Data Analysis & Power BI", ar: "تحليل البيانات و Power BI" }, date: "2026-08-20", hours: 32 },
  { id: "TN-2026-0004", name: { en: "Sample Trainee Four", ar: "متدرب تجريبي 4" }, course: { en: "Cybersecurity Fundamentals", ar: "أساسيات الأمن السيبراني" }, date: "2026-10-01", hours: 48 }
];

/* ---------- Blog & News ---------- */
const POSTS = [
  {
    id: 1, cat: "tech", icon: "rocket", date: "2026-11-10", read: 6, featured: true,
    title: { en: "Digital Transformation: Where Should a Small Business Start?", ar: "التحول الرقمي: من أين تبدأ الشركات الصغيرة؟" },
    excerpt: { en: "You don't need a huge budget to go digital. Start with the processes that cost you the most time.", ar: "لا تحتاج ميزانية ضخمة لتتحول رقمياً. ابدأ بالإجراءات التي تستهلك أكثر وقتك." },
    body: { en: ["Digital transformation is not about buying new software. It's about finding the slow, manual work in your business and fixing it.", "Start small: move your files and email to the cloud, put sales and stock in one system, and automate repetitive reports.", "Measure the time saved, then move on to the next process. Small wins add up quickly."], ar: ["التحول الرقمي لا يعني شراء برمجيات جديدة، بل اكتشاف الأعمال اليدوية البطيئة في شركتك ومعالجتها.", "ابدأ بخطوات صغيرة: انقل ملفاتك وبريدك إلى السحابة، واجمع المبيعات والمخزون في نظام واحد، وأتمت التقارير المتكررة.", "قِس الوقت الذي وفّرته، ثم انتقل إلى الإجراء التالي. المكاسب الصغيرة تتراكم بسرعة."] }
  },
  {
    id: 2, cat: "news", icon: "rocket", date: "2026-11-01", read: 3,
    title: { en: "TechNova Launches Its New Digital Platform", ar: "TechNova تطلق منصتها الرقمية الجديدة" },
    excerpt: { en: "Our new website brings services, academy and certificate verification together in one place.", ar: "موقعنا الجديد يجمع الخدمات والأكاديمية والتحقق من الشهادات في مكان واحد." },
    body: { en: ["We are proud to launch the new TechNova platform, built to serve our clients, trainees and partners.", "The platform includes our full services catalogue, the TechNova Academy and a public certificate verification system."], ar: ["يسعدنا إطلاق منصة TechNova الجديدة، التي بُنيت لخدمة عملائنا ومتدربينا وشركائنا.", "تضم المنصة دليل خدماتنا الكامل وأكاديمية TechNova ونظاماً عاماً للتحقق من الشهادات."] }
  },
  {
    id: 3, cat: "events", icon: "calendar", date: "2026-10-22", read: 2,
    title: { en: "Join Our Hackathon Day This December", ar: "انضم إلى يوم الهاكاثون في ديسمبر" },
    excerpt: { en: "Form a team and build a working prototype in one day. Registration is open.", ar: "كوّن فريقك وابنِ نموذجاً أولياً يعمل خلال يوم واحد. التسجيل مفتوح الآن." },
    body: { en: ["Our Hackathon Day is back. Teams of up to four will turn an idea into a working prototype and pitch it to a panel of judges.", "Register through the TechNova Academy page."], ar: ["يعود يوم الهاكاثون. ستحوّل الفرق المكونة من أربعة أعضاء كحد أقصى فكرةً إلى نموذج أولي يعمل وتعرضه أمام لجنة التحكيم.", "سجّل من خلال صفحة أكاديمية TechNova."] }
  },
  {
    id: 4, cat: "tech", icon: "ai", date: "2026-10-12", read: 7,
    title: { en: "5 Practical Ways Businesses Use AI Today", ar: "5 طرق عملية تستخدم بها الشركات الذكاء الاصطناعي اليوم" },
    excerpt: { en: "From customer support to forecasting: where AI already saves time and money, and where it doesn't yet.", ar: "من خدمة العملاء إلى التنبؤ: أين يوفّر الذكاء الاصطناعي الوقت والمال اليوم، وأين لا يزال محدوداً." },
    body: { en: ["AI is no longer just for large tech companies. Chat assistants, document processing and sales forecasting are now within reach of small teams.", "But AI is not a silver bullet: models need quality data, clear goals and human oversight to deliver real value."], ar: ["لم يعد الذكاء الاصطناعي حكراً على شركات التقنية الكبرى. المساعدات الذكية ومعالجة المستندات والتنبؤ بالمبيعات أصبحت في متناول الفرق الصغيرة.", "لكن الذكاء الاصطناعي ليس حلاً سحرياً: فالنماذج تحتاج إلى بيانات جيدة وأهداف واضحة وإشراف بشري لتحقق قيمة حقيقية."] }
  },
  {
    id: 5, cat: "tech", icon: "cloud", date: "2026-09-28", read: 5,
    title: { en: "Cloud or On-Premise? Choosing the Right Setup", ar: "السحابة أم الخوادم المحلية؟ كيف تختار الأنسب" },
    excerpt: { en: "Cost, control and scalability: a simple guide to deciding where your systems should run.", ar: "التكلفة والتحكم وقابلية التوسع: دليل مبسّط لتحديد أين يجب أن تعمل أنظمتك." },
    body: { en: ["The cloud gives you flexibility and lower upfront costs; on-premise servers give you full control. Many companies end up with a mix of both.", "Start by listing your workloads, how much they grow and what regulations apply — the right answer usually becomes clear."], ar: ["تمنحك السحابة المرونة وتكلفة بدء أقل، بينما تمنحك الخوادم المحلية تحكماً كاملاً. وكثير من الشركات تنتهي بمزيج من الاثنين.", "ابدأ بحصر أنظمتك ومعدل نموها والأنظمة التنظيمية التي تنطبق عليها — وعادةً ما تتضح الإجابة الصحيحة."] }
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
  photo: "image/team/malek-alastal.jpg"
};
const MANAGEMENT = [
  { name: { en: "Member Name", ar: "اسم العضو" }, role: { en: "Chief Technology Officer", ar: "المدير التقني" }, bio: { en: "Leads engineering and product strategy.", ar: "يقود الهندسة واستراتيجية المنتجات." } },
  { name: { en: "Member Name", ar: "اسم العضو" }, role: { en: "Head of AI & Data", ar: "رئيس قسم الذكاء الاصطناعي والبيانات" }, bio: { en: "Oversees AI, data and analytics projects.", ar: "يشرف على مشاريع الذكاء الاصطناعي والبيانات والتحليلات." } },
  { name: { en: "Member Name", ar: "اسم العضو" }, role: { en: "Academy Director", ar: "مدير الأكاديمية" }, bio: { en: "Runs training programs and certifications.", ar: "يدير البرامج التدريبية والشهادات." } }
];
const TEAM = [
  { name: { en: "Abdallah Riad AbuGhorab", ar: "عبدالله رياض أبو غراب" }, role: { en: "Full-Stack Developer", ar: "مطور ويب متكامل" }, photo: "image/team/abdallah-abughorab.jpg" },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Mobile Developer", ar: "مطور تطبيقات جوال" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "AI Engineer", ar: "مهندس ذكاء اصطناعي" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Data Analyst", ar: "محلل بيانات" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Cloud & DevOps Engineer", ar: "مهندس سحابة و DevOps" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "UI/UX Designer", ar: "مصمم واجهات وتجربة مستخدم" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Cybersecurity Engineer", ar: "مهندس أمن سيبراني" } },
  { name: { en: "Team Member", ar: "عضو الفريق" }, role: { en: "Training Coordinator", ar: "منسق التدريب" } }
];

/* ---------- Partners (replace with logo images if available) ---------- */
const PARTNERS = ["PARTNER 01", "PARTNER 02", "PARTNER 03", "PARTNER 04", "PARTNER 05", "PARTNER 06"];
