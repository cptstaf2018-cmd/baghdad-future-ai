/**
 * Baghdad Future AI — single source of truth for the public landing page.
 *
 * Every product and project has ONE id and ONE url here, with localized
 * names/descriptions. All URLs below were opened and returned HTTP 200 on
 * 2026-12-15. Nothing here is a statistic unless it is a verified fact
 * (founding year, number of published products, academy facts copied from
 * the academy site).
 */

export type Lang = 'ar' | 'en';
export type L = { ar: string; en: string };

// ─── Contact ────────────────────────────────────────────────────────────────
export const CONTACT = {
  /** Verified sales WhatsApp number (international format, digits only). */
  whatsApp: '9647806688044',
  whatsAppDisplay: '+964 780 668 8044',
  address: { ar: 'بغداد — المنصور، قرب فلكة أبو جعفر المنصور', en: 'Baghdad — Al-Mansour, near Abu Jaafar Al-Mansour Square' },
  branch: { ar: 'أربيل — شارع 100، قرب أثاث التركي', en: 'Erbil — 100 Street, near Al-Turki Furniture' },
};

export function waLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsApp}?text=${encodeURIComponent(message)}`;
}

export const LINKS = {
  virtualHQ: 'https://hq.wakeel-iq.store/',
  founderFacebook: 'https://www.facebook.com/www.cptsaad/',
  privacy: '/privacy/',
  terms: '/terms/',
};

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/baghdad_future_ai' },
  { label: 'Facebook', href: 'https://www.facebook.com/www.cptsaad' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/baghdad-future-ai-a888b335a/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@زيزوالشمري-م9ك' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@b.f.ai' },
];

// ─── Navigation ─────────────────────────────────────────────────────────────
export const NAV: { id: string; label: L }[] = [
  { id: 'products', label: { ar: 'منتجاتنا', en: 'Products' } },
  { id: 'work', label: { ar: 'أعمالنا', en: 'Work' } },
  { id: 'services', label: { ar: 'خدماتنا', en: 'Services' } },
  { id: 'about', label: { ar: 'من نحن', en: 'About' } },
  { id: 'academy', label: { ar: 'الأكاديمية', en: 'Academy' } },
];

// ─── Products (company-owned) ───────────────────────────────────────────────
export type ProductId = 'wakeel' | 'masar' | 'carecar' | 'sanad' | 'testahil' | 'farm' | 'clinic' | 'marketing';

export type Product = {
  id: ProductId;
  name: L;
  category: L;
  /** Showcase headline (featured products). */
  headline: L;
  desc: L;
  points?: L[];
  url: string;
  img: string;
  /** Product accent, used on dark surfaces. */
  accent: string;
  /** Darker accent variant readable on the ivory surface. */
  ink: string;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: 'wakeel',
    featured: true,
    name: { ar: 'وكيل', en: 'Wakeel' },
    category: { ar: 'موظف ذكي على واتساب', en: 'AI employee on WhatsApp' },
    headline: { ar: 'موظفك الذكي على واتساب.', en: 'Your AI employee on WhatsApp.' },
    desc: {
      ar: 'يرد على زبائنك بلهجتهم خلال ثوانٍ، يسجّل الطلبات والمواعيد، ويرسلها لك مرتبة على واتساب.',
      en: 'Replies to your customers in their own dialect within seconds, records orders and appointments, and sends them to you neatly on WhatsApp.',
    },
    points: [
      { ar: 'يفهم اللهجة العراقية ويحسب بالدينار', en: 'Understands Iraqi Arabic and prices in dinar' },
      { ar: 'يسجّل الطلبات والعناوين والمواعيد', en: 'Records orders, addresses and appointments' },
      { ar: 'يعمل على مدار الساعة', en: 'Works around the clock' },
    ],
    url: 'https://www.wakeel-iq.store/about',
    img: '/images/pf-wakeel.png',
    accent: '#82FFD4',
    ink: '#0B7A5C',
  },
  {
    id: 'masar',
    featured: true,
    name: { ar: 'مسار', en: 'Masar' },
    category: { ar: 'إدارة المدارس الأهلية', en: 'Private school management' },
    headline: { ar: 'مدرستك بالكامل في منصة واحدة.', en: 'Your whole school on one platform.' },
    desc: {
      ar: 'مسار ينظّم يوم المدرسة: الحضور عند البوابة، الأقساط والوصولات، طلبات التسجيل، النتائج والرواتب، ورسائل واتساب لأولياء الأمور.',
      en: 'Masar runs the school day: attendance at the gate, tuition and receipts, enrolment requests, results and payroll, and WhatsApp messages to parents.',
    },
    points: [
      { ar: 'حضور الطلاب بالهوية والباركود', en: 'Student attendance with barcode IDs' },
      { ar: 'الأقساط والوصولات والرواتب', en: 'Tuition, receipts and payroll' },
      { ar: 'تواصل مباشر مع أولياء الأمور', en: 'Direct communication with parents' },
    ],
    url: 'https://masar.baghdad-future-ai.my/about',
    img: '/images/pf-masar.png',
    accent: '#9DB4FF',
    ink: '#2F4BB8',
  },
  {
    id: 'carecar',
    featured: true,
    name: { ar: 'كير كار', en: 'CareCar' },
    category: { ar: 'إدارة مراكز السيارات', en: 'Car service center management' },
    headline: { ar: 'إدارة أذكى لمراكز السيارات.', en: 'Smarter management for car service centers.' },
    desc: {
      ar: 'لكل مركز يخدم السيارات: تبديل زيت، إطارات، غسيل، ميكانيك وتكييف. مواعيد، سجل لكل سيارة، وصولات، مخزون، ديون، وتذكير واتساب.',
      en: 'For every center that serves cars: oil changes, tyres, washing, mechanics and A/C. Appointments, a history for every car, receipts, stock, debts and WhatsApp reminders.',
    },
    points: [
      { ar: 'المواعيد وسجل الزبائن', en: 'Appointments and customer records' },
      { ar: 'تاريخ الخدمة لكل سيارة', en: 'Service history for every car' },
      { ar: 'وصولات وتذكير تلقائي بالصيانة', en: 'Invoices and automatic service reminders' },
    ],
    url: 'https://carecar.online/about',
    img: '/images/pf-carecar.png',
    accent: '#FFC36B',
    ink: '#9A5A00',
  },
  {
    id: 'sanad',
    featured: true,
    name: { ar: 'سند', en: 'Sanad' },
    category: { ar: 'مساعد صوتي لشغل المكتب', en: 'Voice assistant for office work' },
    headline: { ar: 'أنجز أعمالك المكتبية بصوتك.', en: 'Get office work done with your voice.' },
    desc: {
      ar: 'برنامج لويندوز يكتب الكتب الرسمية على فورما دائرتك، يعدّل، يسوي جداول وإكسل ويطبع، بس تحجي أو تكتب طلبك.',
      en: 'A Windows app that writes official letters on your organisation’s letterhead, edits them, builds tables and Excel sheets and prints — just say or type what you need.',
    },
    points: [
      { ar: 'يفهم الأوامر باللهجة العراقية', en: 'Understands requests in Iraqi Arabic' },
      { ar: 'كتب رسمية على فورما مؤسستك', en: 'Official letters on your own letterhead' },
      { ar: 'جداول وإكسل وطباعة مباشرة', en: 'Tables, Excel and direct printing' },
    ],
    url: 'https://sanad.wakeel-iq.store/',
    img: '/images/pf-sanad.png',
    accent: '#5EE7E5',
    ink: '#0E7C7A',
  },
  {
    id: 'testahil',
    featured: true,
    name: { ar: 'تستاهل', en: 'Testahil' },
    category: { ar: 'السوبرماركت والمولات', en: 'Supermarkets and malls' },
    headline: { ar: 'كل زيارة تستاهل مكافأة.', en: 'Every visit deserves a reward.' },
    desc: {
      ar: 'كاشير وولاء ونقاط وحضور الموظفين للسوبرماركت والمولات في لوحة واحدة.',
      en: 'Point of sale, loyalty points and staff attendance for supermarkets and malls in one dashboard.',
    },
    url: 'https://testahil.baghdad-future-ai.my/',
    img: '/images/pf-testahil.png',
    accent: '#F2D27A',
    ink: '#8A6A12',
  },
  {
    id: 'farm',
    name: { ar: 'الحقل الذكي', en: 'Smart Farm' },
    category: { ar: 'الدواجن والمواشي', en: 'Poultry and livestock' },
    headline: { ar: 'مراقبة ذكية للحقول.', en: 'Smart monitoring for farms.' },
    desc: {
      ar: 'منصة مراقبة ذكية للدواجن والأبقار والأغنام: صحة الحيوان، التغذية، الإنتاج واللقاحات.',
      en: 'A smart monitoring platform for poultry, cattle and sheep: animal health, feeding, production and vaccinations.',
    },
    url: 'https://alhql-aldhky.vercel.app/',
    img: '/images/pf-farm.png',
    accent: '#5FD3F3',
    ink: '#0B6E8A',
  },
  {
    id: 'clinic',
    featured: true,
    name: { ar: 'الذهبي', en: 'Al-Thahabi' },
    category: { ar: 'العيادات والصيدليات والمختبرات', en: 'Clinics, pharmacies and labs' },
    headline: { ar: 'إدارة عيادتك بذكاء.', en: 'Run your clinic intelligently.' },
    desc: {
      ar: 'منصة لإدارة العيادات في العراق: بوت واتساب يحجز المواعيد، تذكيرات تلقائية، سجلات طبية، وشاشة انتظار.',
      en: 'A clinic management platform for Iraq: a WhatsApp bot that books appointments, automatic reminders, medical records and a waiting-room screen.',
    },
    url: 'https://www.clinic-ai-pro.com/about',
    img: '/images/pf-clinic.jpg',
    accent: '#6EE7B7',
    ink: '#0F7A55',
  },
  {
    id: 'marketing',
    name: { ar: 'الترويج التسويقي', en: 'Marketing Studio' },
    category: { ar: 'استوديو إعلانات ذكي', en: 'AI ad studio' },
    headline: { ar: 'محتوى إعلاني لمحلك كل يوم.', en: 'Ad content for your store, every day.' },
    desc: {
      ar: 'يصمم للماركتات والمولات منشورات وستوريات وريلز بصوت عراقي مع كابشن جاهز، بدون مصمم.',
      en: 'Designs posts, stories and Reels with an Iraqi voice-over and ready captions for markets and malls — no designer needed.',
    },
    url: 'https://tikmart-content-bot.vercel.app/',
    img: '/images/pf-marketing-bot.jpg',
    accent: '#FF9F6B',
    ink: '#A4441A',
  },
];

// ─── Client & custom work ───────────────────────────────────────────────────
export type WorkItem = { id: string; name: L; category: L; desc: L; url: string; img: string };

/** Projects built for clients (or as custom builds). Visibility and links can be overridden from /admin. */
export const CLIENT_WORK: WorkItem[] = [
  {
    id: 'karma',
    name: { ar: 'نادي الكرمة الرياضي', en: 'Al-Karma Sport Club' },
    category: { ar: 'موقع نادٍ رياضي', en: 'Sports club website' },
    desc: { ar: 'موقع لنادي كرة قدم عراقي في دوري نجوم العراق، تأسس النادي عام 1974.', en: 'Website for an Iraqi Stars League football club, founded in 1974.' },
    url: 'https://karmaclub-sandy.vercel.app/',
    img: '/images/pf-karma.jpg',
  },
  {
    id: 'erbil',
    name: { ar: 'نادي أربيل الرياضي', en: 'Erbil Sport Club' },
    category: { ar: 'موقع نادٍ رياضي', en: 'Sports club website' },
    desc: { ar: 'موقع نادي أربيل، من أبرز أندية كرة القدم العراقية، تأسس عام 1968.', en: 'Website for Erbil SC, one of Iraq’s best-known football clubs, founded in 1968.' },
    url: 'https://glowing-rugelach-33ae09.netlify.app/',
    img: '/images/pf-erbil.jpg',
  },
  {
    id: 'onetouch',
    name: { ar: 'ون تاتش للهندسة والإنشاء', en: 'OneTouch Engineering' },
    category: { ar: 'موقع شركة هندسية', en: 'Engineering firm website' },
    desc: { ar: 'موقع مكتب هندسي عراقي متخصص في التصميم والإنشاء.', en: 'Website for an Iraqi engineering office specialised in design and construction.' },
    url: 'https://gregarious-dodol-f11d3f.netlify.app/',
    img: '/images/pf-onetouch.jpg',
  },
  {
    id: 'darbonna',
    name: { ar: 'تكسي دربونة', en: 'Darbonna Taxi' },
    category: { ar: 'منصة نقل', en: 'Transport platform' },
    desc: { ar: 'منصة لحجز سيارات الأجرة مع تتبع الرحلة.', en: 'A taxi booking platform with trip tracking.' },
    url: 'https://darbonna-taxi.vercel.app/',
    img: '/images/pf-darbonna.jpg',
  },
  {
    id: 'tikmart',
    name: { ar: 'تيك مارت', en: 'TikMart' },
    category: { ar: 'متجر إلكتروني', en: 'Online store' },
    desc: { ar: 'متجر إلكتروني لسوبرماركت في تكريت، مع سلة شراء وطلب عبر واتساب.', en: 'An online store for a supermarket in Tikrit, with a cart and WhatsApp ordering.' },
    url: 'https://zesty-licorice-3717d7.netlify.app/',
    img: '/images/pf-tikmart.jpg',
  },
  {
    id: 'salon',
    name: { ar: 'صالون كلاس تكريت', en: 'Salon Class Tikrit' },
    category: { ar: 'موقع تجاري', en: 'Business website' },
    desc: { ar: 'موقع صالون تجميل مع نظام حجوزات.', en: 'A beauty salon website with bookings.' },
    url: 'https://superlative-cheesecake-4963e9.netlify.app/',
    img: '/images/pf-salon.jpg',
  },
  {
    id: 'kyn',
    name: { ar: 'منيو كيان', en: 'Kayan Menu' },
    category: { ar: 'منيو إلكتروني', en: 'Digital menu' },
    desc: { ar: 'منيو إلكتروني بالأقسام والأسعار بالدينار، يفتح من الهاتف.', en: 'A digital menu with categories and dinar prices that opens on any phone.' },
    url: 'https://kyn-app.vercel.app/',
    img: '/images/pf-kyn.jpg',
  },
];

/** Screenshots that have optimized AVIF/WebP variants in /images/opt (640 and 1280 wide). */
export const OPTIMIZED = new Set([
  ...PRODUCTS.map(p => p.img),
  ...CLIENT_WORK.map(w => w.img),
]);

// ─── Solution finder ────────────────────────────────────────────────────────
export type Need = {
  id: string;
  label: L;
  /** A product id, or null when the answer is a service. */
  product: ProductId | null;
  title: L;
  benefit: L;
  link?: { href: string; label: L };
  wa: L;
};

export const NEEDS: Need[] = [
  {
    id: 'support',
    label: { ar: 'أتمتة خدمة العملاء', en: 'Automate customer service' },
    product: 'wakeel',
    title: { ar: 'وكيل — موظفك الذكي على واتساب', en: 'Wakeel — your AI employee on WhatsApp' },
    benefit: { ar: 'يرد على أسئلة زبائنك ويسجّل طلباتهم حتى خارج أوقات الدوام، فما تضيع رسالة.', en: 'Answers your customers and records their orders even after hours, so no message goes unanswered.' },
    wa: { ar: 'السلام عليكم، أريد أتمتة خدمة العملاء لنشاطي عن طريق وكيل.', en: 'Hello, I would like to automate customer service for my business with Wakeel.' },
  },
  {
    id: 'school',
    label: { ar: 'إدارة مدرسة', en: 'Run a school' },
    product: 'masar',
    title: { ar: 'مسار — إدارة المدارس الأهلية', en: 'Masar — private school management' },
    benefit: { ar: 'الحضور والأقساط والنتائج والرواتب ورسائل أولياء الأمور في مكان واحد.', en: 'Attendance, tuition, results, payroll and parent messages in one place.' },
    wa: { ar: 'السلام عليكم، أريد استشارة حول نظام مسار لإدارة مدرستنا.', en: 'Hello, I would like a consultation about Masar for our school.' },
  },
  {
    id: 'cars',
    label: { ar: 'إدارة مركز سيارات', en: 'Run a car center' },
    product: 'carecar',
    title: { ar: 'كير كار — إدارة مراكز السيارات', en: 'CareCar — car center management' },
    benefit: { ar: 'سجل لكل سيارة، وصولات ومخزون، وتذكير واتساب يرجّع الزبون في موعد صيانته.', en: 'A record for every car, receipts and stock, and WhatsApp reminders that bring customers back on time.' },
    wa: { ar: 'السلام عليكم، أريد استشارة حول نظام كير كار لمركز السيارات مالتي.', en: 'Hello, I would like a consultation about CareCar for my car service center.' },
  },
  {
    id: 'clinic',
    label: { ar: 'إدارة عيادة', en: 'Run a clinic' },
    product: 'clinic',
    title: { ar: 'الذهبي — إدارة العيادات', en: 'Al-Thahabi — clinic management' },
    benefit: { ar: 'حجز مواعيد تلقائي عبر واتساب، تذكيرات للمرضى، وسجلات طبية منظمة.', en: 'Automatic WhatsApp booking, patient reminders and organised medical records.' },
    wa: { ar: 'السلام عليكم، أريد استشارة حول نظام الذهبي لإدارة عيادتي.', en: 'Hello, I would like a consultation about Al-Thahabi for my clinic.' },
  },
  {
    id: 'web',
    label: { ar: 'تطوير موقع أو تطبيق', en: 'Build a website or app' },
    product: null,
    title: { ar: 'تطوير المواقع والتطبيقات', en: 'Website and app development' },
    benefit: { ar: 'نصمم ونبني موقعك أو تطبيقك بالعربية والإنجليزية، سريعاً على الهاتف ومرتبطاً بواتساب.', en: 'We design and build your website or app in Arabic and English — fast on mobile and connected to WhatsApp.' },
    link: { href: '#work', label: { ar: 'شاهد أعمالنا', en: 'See our work' } },
    wa: { ar: 'السلام عليكم، أريد تطوير موقع أو تطبيق لنشاطي.', en: 'Hello, I would like a website or app for my business.' },
  },
  {
    id: 'custom',
    label: { ar: 'نظام مخصص لشركتي', en: 'A custom system for my company' },
    product: null,
    title: { ar: 'أنظمة مخصصة للشركات', en: 'Custom business systems' },
    benefit: { ar: 'نحلل طريقة عملكم ونبني نظاماً يربط الفروع والمخازن والحسابات والموظفين.', en: 'We study how you work and build a system that connects branches, stock, accounts and staff.' },
    link: { href: '#services', label: { ar: 'تعرّف على خدماتنا', en: 'Explore our services' } },
    wa: { ar: 'السلام عليكم، أريد نظاماً مخصصاً لشركتنا.', en: 'Hello, I would like a custom system for our company.' },
  },
];

// ─── Services ───────────────────────────────────────────────────────────────
export type Service = { title: L; desc: L; items: L[]; wa: L };

export const SERVICES: Service[] = [
  {
    title: { ar: 'الذكاء الاصطناعي والأتمتة', en: 'AI and automation' },
    desc: { ar: 'مساعدات ذكية ترد على زبائنك، وأتمتة للأعمال المتكررة حتى يتفرغ فريقك للشغل المهم.', en: 'AI assistants that answer your customers, and automation for repetitive work so your team can focus on what matters.' },
    items: [
      { ar: 'بوتات واتساب تفهم اللهجة العراقية', en: 'WhatsApp bots that understand Iraqi Arabic' },
      { ar: 'أتمتة الطلبات والحجوزات والتذكيرات', en: 'Automated orders, bookings and reminders' },
      { ar: 'ربط الذكاء الاصطناعي بأنظمتك الحالية', en: 'AI connected to your existing systems' },
    ],
    wa: { ar: 'السلام عليكم، أريد استشارة في الذكاء الاصطناعي والأتمتة لنشاطي.', en: 'Hello, I would like a consultation on AI and automation.' },
  },
  {
    title: { ar: 'تطوير المواقع والتطبيقات', en: 'Websites and apps' },
    desc: { ar: 'مواقع وتطبيقات سريعة بالعربية والإنجليزية، مصممة لهاتف زبونك أولاً.', en: 'Fast websites and apps in Arabic and English, designed for your customer’s phone first.' },
    items: [
      { ar: 'مواقع الشركات والأندية والمؤسسات', en: 'Websites for companies, clubs and institutions' },
      { ar: 'تطبيقات ويب ولوحات تحكم', en: 'Web apps and dashboards' },
      { ar: 'تحسين الظهور في محركات البحث', en: 'Search engine optimisation' },
    ],
    wa: { ar: 'السلام عليكم، أريد تطوير موقع أو تطبيق.', en: 'Hello, I would like a website or app.' },
  },
  {
    title: { ar: 'أنظمة إدارة الشركات', en: 'Business management systems' },
    desc: { ar: 'أنظمة تربط فروعك ومخازنك وحساباتك وموظفيك في مكان واحد، مبنية على طريقة شغلك.', en: 'Systems that connect your branches, stock, accounts and staff in one place, built around how you work.' },
    items: [
      { ar: 'المخزون والمبيعات والحسابات', en: 'Stock, sales and accounting' },
      { ar: 'الفروع والصلاحيات والتقارير', en: 'Branches, permissions and reports' },
      { ar: 'تدريب فريقك ودعم بعد الإطلاق', en: 'Team training and post-launch support' },
    ],
    wa: { ar: 'السلام عليكم، أريد نظام إدارة لشركتنا.', en: 'Hello, I would like a management system for our company.' },
  },
  {
    title: { ar: 'المتاجر الإلكترونية', en: 'Online stores' },
    desc: { ar: 'متجر يعرض منتجاتك بشكل احترافي ويستقبل الطلبات على واتساب وبطرق الدفع المحلية.', en: 'A store that presents your products professionally and takes orders on WhatsApp and local payment methods.' },
    items: [
      { ar: 'سلة شراء وإدارة منتجات', en: 'Cart and product management' },
      { ar: 'طلب مباشر عبر واتساب', en: 'Direct ordering via WhatsApp' },
      { ar: 'سريع على إنترنت الهاتف', en: 'Fast on mobile data' },
    ],
    wa: { ar: 'السلام عليكم، أريد متجراً إلكترونياً لمنتجاتي.', en: 'Hello, I would like an online store for my products.' },
  },
  {
    title: { ar: 'أنظمة الحضور والدوام', en: 'Attendance and shift systems' },
    desc: { ar: 'حضور وانصراف بالبصمة أو الباركود، مع حساب الدوام والرواتب تلقائياً.', en: 'Check-in by fingerprint or barcode, with hours and payroll calculated automatically.' },
    items: [
      { ar: 'بصمة وباركود وهويات', en: 'Fingerprint, barcode and ID cards' },
      { ar: 'جداول الدوام والإجازات', en: 'Shifts and leave' },
      { ar: 'تقارير الرواتب', en: 'Payroll reports' },
    ],
    wa: { ar: 'السلام عليكم، أريد نظام حضور ودوام لموظفينا.', en: 'Hello, I would like an attendance system for our staff.' },
  },
  {
    title: { ar: 'التسويق الرقمي', en: 'Digital marketing' },
    desc: { ar: 'حملات ومحتوى للسوشل ميديا حتى يعرف الناس بمنتجك ويوصلون لك.', en: 'Social media campaigns and content so people discover your product and reach you.' },
    items: [
      { ar: 'إدارة صفحات السوشل ميديا', en: 'Social media management' },
      { ar: 'محتوى وإعلانات بالذكاء الاصطناعي', en: 'AI-assisted content and ads' },
      { ar: 'حملات ممولة', en: 'Paid campaigns' },
    ],
    wa: { ar: 'السلام عليكم، أريد خدمة التسويق الرقمي لنشاطي.', en: 'Hello, I would like digital marketing for my business.' },
  },
];

// ─── Academy (facts copied from the academy site on 2026-12-15) ─────────────
export const ACADEMY = {
  url: 'https://baghdad-future-ai-academy.vercel.app/',
  registerUrl: 'https://baghdad-future-ai-academy.vercel.app/register',
  curriculumUrl: 'https://baghdad-future-ai-academy.vercel.app/#curriculum',
  seats: 50,
  lectures: [
    { ar: 'مقدمة عن الذكاء الاصطناعي واستخدام ChatGPT', en: 'Introduction to AI and using ChatGPT' },
    { ar: 'كتابة الأوامر الاحترافية Prompt Engineering', en: 'Professional prompt engineering' },
    { ar: 'إنشاء الصور والفيديوهات باستخدام أدوات AI', en: 'Creating images and videos with AI tools' },
    { ar: 'بناء موقع إلكتروني بمساعدة الذكاء الاصطناعي', en: 'Building a website with the help of AI' },
    { ar: 'إنشاء مساعد ذكاء اصطناعي بسيط', en: 'Building a simple AI assistant' },
    { ar: 'تنفيذ مشروع عملي ومناقشة مشاريع الطلاب', en: 'A hands-on project and student project reviews' },
  ] as L[],
};

// ─── Wakeel demo (sample data, shown as a demonstration) ───────────────────
export const WAKEEL_DEMO: { from: 'customer' | 'bot'; text: L }[] = [
  { from: 'customer', text: { ar: 'السلام عليكم، شكد التوصيل للمنصور؟', en: 'Hi, how much is delivery to Al-Mansour?' } },
  { from: 'bot', text: { ar: 'وعليكم السلام، التوصيل للمنصور ٣,٠٠٠ دينار.', en: 'Hello! Delivery to Al-Mansour is 3,000 IQD.' } },
  { from: 'customer', text: { ar: 'تمام، أريد أثبت الطلب.', en: 'Great, I want to confirm the order.' } },
  { from: 'bot', text: { ar: 'أكيد، ممكن ترسل عنوان التوصيل؟', en: 'Of course — could you send the delivery address?' } },
];
