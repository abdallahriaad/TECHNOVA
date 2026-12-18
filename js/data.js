/* =========================================================
   TechNova — Site Data
   Edit this file to change services, projects, courses,
   certificates, articles and team members.
   Every text field has { en, ar } values.
   ========================================================= */

const ICONS = {
  shield: '<i class="tn-ico fa-solid fa-shield-halved" aria-hidden="true"></i>',
  lock: '<i class="tn-ico fa-solid fa-lock" aria-hidden="true"></i>',
  code: '<i class="tn-ico fa-solid fa-code" aria-hidden="true"></i>',
  ai: '<i class="tn-ico fa-solid fa-brain" aria-hidden="true"></i>',
  radar: '<i class="tn-ico fa-solid fa-satellite-dish" aria-hidden="true"></i>',
  consult: '<i class="tn-ico fa-solid fa-comments" aria-hidden="true"></i>',
  tools: '<i class="tn-ico fa-solid fa-screwdriver-wrench" aria-hidden="true"></i>',
  cloud: '<i class="tn-ico fa-solid fa-cloud" aria-hidden="true"></i>',
  globe: '<i class="tn-ico fa-solid fa-globe" aria-hidden="true"></i>',
  news: '<i class="tn-ico fa-regular fa-newspaper" aria-hidden="true"></i>',
  calendar: '<i class="tn-ico fa-regular fa-calendar" aria-hidden="true"></i>',
  clock: '<i class="tn-ico fa-regular fa-clock" aria-hidden="true"></i>',
  users: '<i class="tn-ico fa-solid fa-users" aria-hidden="true"></i>',
  arrow: '<i class="tn-ico fa-solid fa-arrow-right arrow" aria-hidden="true"></i>',
  github: '<i class="tn-ico fa-brands fa-github" aria-hidden="true"></i>',
  external: '<i class="tn-ico fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>',
  mail: '<i class="tn-ico fa-regular fa-envelope" aria-hidden="true"></i>',
  phone: '<i class="tn-ico fa-solid fa-phone" aria-hidden="true"></i>',
  pin: '<i class="tn-ico fa-solid fa-location-dot" aria-hidden="true"></i>',
  linkedin: '<i class="tn-ico fa-brands fa-linkedin-in" aria-hidden="true"></i>',
  x: '<i class="tn-ico fa-brands fa-x-twitter" aria-hidden="true"></i>',
  facebook: '<i class="tn-ico fa-brands fa-facebook-f" aria-hidden="true"></i>',
  instagram: '<i class="tn-ico fa-brands fa-instagram" aria-hidden="true"></i>',
  whatsapp: '<i class="tn-ico fa-brands fa-whatsapp" aria-hidden="true"></i>',
  community: '<i class="tn-ico fa-solid fa-people-group" aria-hidden="true"></i>',
  upload: '<i class="tn-ico fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>',
  check: '<i class="tn-ico fa-solid fa-circle-check" aria-hidden="true"></i>',
  xcircle: '<i class="tn-ico fa-solid fa-circle-xmark" aria-hidden="true"></i>',
  up: '<i class="tn-ico fa-solid fa-arrow-up" aria-hidden="true"></i>',
  award: '<i class="tn-ico fa-solid fa-award" aria-hidden="true"></i>',
  rocket: '<i class="tn-ico fa-solid fa-rocket" aria-hidden="true"></i>',
  heart: '<i class="tn-ico fa-regular fa-heart" aria-hidden="true"></i>',
  book: '<i class="tn-ico fa-solid fa-book-open" aria-hidden="true"></i>',
  target: '<i class="tn-ico fa-solid fa-bullseye" aria-hidden="true"></i>',
  eye: '<i class="tn-ico fa-regular fa-eye" aria-hidden="true"></i>',
  chart: '<i class="tn-ico fa-solid fa-chart-column" aria-hidden="true"></i>',
  layout: '<i class="tn-ico fa-solid fa-pen-ruler" aria-hidden="true"></i>',
  eyeOff: '<i class="tn-ico fa-regular fa-eye-slash" aria-hidden="true"></i>',
  user: '<i class="tn-ico fa-regular fa-user" aria-hidden="true"></i>',
};

/* ---------- Contact info (edit here) ---------- */
const CONTACT = {
  email: "technovao536@gmail.com",
  phone: "+972 51-248-5024",
  whatsapp: "+972 51-248-5024",
  whatsappCommunity: "https://chat.whatsapp.com/FO4bJfi597IIqFCHuMgUyw",
  address: { en: "Palestine", ar: "فلسطين" },
  socials: { linkedin: "https://www.linkedin.com/in/tech-nova-822220454/", instagram: "https://www.instagram.com/technova.community/", github: "#" }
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
    id: 7, cat: "events", icon: "users", date: "2026-12-18", read: 1,
    title: { en: "TechNova Ambassadors Initiative", ar: "مبادرة سفراء تيك نوفا" },
    excerpt: { en: "Bring TechNova workshops and learning opportunities to students at your university.", ar: "كن حلقة وصل بين تيك نوفا وطلاب جامعتك، وعرّف زملاءك بالورش وفرص التعلّم." },
    body: {
      en: ["TechNova Ambassadors connects students who are passionate about technology with their campus communities. Ambassadors share upcoming workshops and help classmates find training that matches their interests.", "Want to represent TechNova at your university? Visit the initiative page to get in touch."],
      ar: ["تجمع مبادرة سفراء تيك نوفا طلابًا شغوفين بالتقنية من مختلف الجامعات. يشارك السفراء مواعيد الورش مع زملائهم ويساعدونهم على اكتشاف البرامج التدريبية التي تناسب اهتماماتهم.", "هل ترغب في تمثيل تيك نوفا في جامعتك؟ تواصل معنا عبر صفحة المبادرة للاستفسار عن المشاركة."]
    },
    initiative: "ambassadors"
  },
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
  { name: { en: "Eng. Hamed Al-Aqqad", ar: "م. حامد العقاد" }, role: { en: "Operations Manager", ar: "مدير العمليات" }, bio: { en: "Manages day-to-day operations and project delivery.", ar: "يدير العمليات اليومية ومتابعة تنفيذ المشاريع." }, photo: "image/team/hamed-alaqqad.jpg", focus: "62% 39%", zoom: 1.2 },
  { name: { en: "Eng. Louay Nawajha", ar: "م. لؤي نواجحة" }, role: { en: "Secretary-General of the Board", ar: "الأمين العام لمجلس الإدارة" }, bio: { en: "Coordinates the board's work, meetings and decisions.", ar: "ينسّق أعمال مجلس الإدارة واجتماعاته وقراراته." }, photo: "image/team/louay-nawajha.jpg", focus: "50% 37%", zoom: 1 },
  { name: { en: "Abdallah Riad AbuGhorab", ar: "م. عبدالله أبوغراب" }, role: { en: "Director of Programming and Technology", ar: "مدير البرمجة والتكنولوجيا" }, bio: { en: "Leads software development and oversees the company's technology.", ar: "يقود تطوير البرمجيات ويشرف على تقنيات الشركة." }, photo: "image/team/abdallah-abughorab.jpg" },
  { name: { en: "Eng. Esraa Khalifa", ar: "م. إسراء خليفة" }, role: { en: "Executive Director", ar: "المديرة التنفيذية" }, photo: "image/team/avatar-female.svg" },
  { name: { en: "Eng. Saja Shahwan", ar: "م. سجى شهوان" }, role: { en: "Training Manager", ar: "مديرة التدريب" }, photo: "image/team/avatar-female.svg" },
  { name: { en: "Eng. Alaa Abu Shab", ar: "م. آلاء أبو شاب" }, role: { en: "Board Manager", ar: "مديرة المجلس" }, photo: "image/team/avatar-female.svg" },
];
const TEAM = [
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

/* ---------- Past workshops: "Workshops we've delivered" (academy.html) ----------
   To add a workshop, copy the template below into the list, remove the // and fill it in.
   - date:      "YYYY-MM-DD"
   - cover:     main photo (put photos in image/workshops/). Leave "" to show an icon instead.
   - gallery:   more photos shown when the card is opened. Leave [] if none.
   - attendees: number of participants (or 0 to hide it).

  {
    id: "pw1",
    title: { en: "Workshop title", ar: "عنوان الورشة" },
    desc: { en: "What the workshop covered.", ar: "وصف قصير لما تم تقديمه في الورشة." },
    date: "2026-11-15",
    location: { en: "Gaza", ar: "غزة" },
    trainer: { en: "Trainer name", ar: "اسم المدرب" },
    attendees: 30,
    cover: "image/workshops/pw1-cover.jpg",
    gallery: ["image/workshops/pw1-1.jpg", "image/workshops/pw1-2.jpg"]
  },
*/
const PAST_WORKSHOPS = [
];
