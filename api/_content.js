import { get, put } from '@vercel/blob';

const PROJECTS_BLOB_PATH = 'content/projects.json';

export const defaultProjects = [
  { href: 'https://www.wakeel-iq.store/about', img: '/images/pf-wakeel.png', catAr: 'موظف ذكي على واتساب', catEn: 'WhatsApp AI Employee', nameAr: 'Wakeel — موظفك الذكي على واتساب', nameEn: 'Wakeel — Your AI Employee on WhatsApp', descAr: 'مساعد ذكاء اصطناعي يرد على زبائنك بلهجتهم على واتساب، يسجّل الطلبات والمواعيد ويبلغك بكل شي', descEn: 'AI assistant that replies to your customers in their dialect on WhatsApp, logs orders & appointments and notifies you' },
  { href: 'https://tikmart-content-bot.vercel.app/', img: '/images/pf-marketing-bot.jpg', catAr: 'استوديو إعلانات ذكي', catEn: 'AI Ad Studio', nameAr: 'الترويج التسويقي — استوديو إعلانات ذكي', nameEn: 'AI Marketing Promotion — Ad Studio', descAr: 'يصمم للماركتات والمولات صور منشورات وستوريات وفيديوهات ريلز بصوت عراقي ويا كابشن جاهز، كل يوم وبدون مصمم', descEn: 'Designs posts, stories and Reels with Iraqi voiceover plus ready captions for markets and malls, every day, no designer needed' },
  { href: 'https://sanad.wakeel-iq.store/', img: '/images/pf-sanad.png', catAr: 'مساعد صوتي لويندوز', catEn: 'Voice Assistant for Windows', nameAr: 'سند — مساعدك الصوتي لشغل المكتب', nameEn: 'Sanad — Your Voice Office Assistant', descAr: 'برنامج لويندوز يفهم عراقي: يكتب الكتب الرسمية على فورما دائرتك، يسوي جداول وإكسل ويطبع، بس تحجي أو تكتب طلبك', descEn: 'A Windows app that understands Iraqi Arabic: writes official letters in your office format, builds tables and Excel sheets and prints — just say or type what you need' },
  { href: 'https://masar.baghdad-future-ai.my/about', img: '/images/pf-masar.png', catAr: 'نظام SaaS للمدارس', catEn: 'School Management SaaS', nameAr: 'مسار — إدارة المدارس الأهلية', nameEn: 'Masar — Private School Management', descAr: 'منصة SaaS متكاملة للمدارس الأهلية — هويات الطلاب بالباركود، الأقساط، رواتب الموظفين وبوابة أولياء الأمور', descEn: 'Integrated SaaS platform for private schools — student QR IDs, tuition payments, staff payroll & parent portal' },
  { href: 'https://carecar.online/about', img: '/images/pf-carecar.png', catAr: 'نظام SaaS للسيارات', catEn: 'Car Management SaaS', nameAr: 'كير كار — إدارة مراكز السيارات', nameEn: 'CareCar — Car Service Management', descAr: 'منصة SaaS متكاملة لإدارة مراكز صيانة وغسيل السيارات — المواعيد، العملاء، الفواتير والتقارير', descEn: 'Integrated SaaS platform for car service & wash centers — appointments, clients, billing & reports' },
  { href: 'https://alhql-aldhky.vercel.app/dashboard', img: '/images/pf-farm.png', catAr: 'نظام زراعي ذكي', catEn: 'Smart Farm System', nameAr: 'الحقل الذكي — إدارة المواشي', nameEn: 'Smart Farm — Livestock Management', descAr: 'نظام ذكاء اصطناعي متكامل لإدارة الدواجن والأغنام والأبقار — صحة الحيوان، التغذية، الإنتاج واللقاحات', descEn: 'AI-powered system for managing poultry, sheep & cattle — health monitoring, feeding, production & vaccinations' },
  { href: 'https://www.clinic-ai-pro.com/about', img: '/images/pf-clinic.jpg', catAr: 'نظام طبي', catEn: 'Medical System', nameAr: 'كلينيك — إدارة العيادات', nameEn: 'Clinicplt — Clinic Management', descAr: 'نظام SaaS متكامل للعيادات والمراكز الطبية', descEn: 'Integrated SaaS system for clinics and medical centers' },
  { href: 'https://kyn-app.vercel.app/', img: '/images/pf-kyn.jpg', catAr: 'تطبيق ذكي', catEn: 'Smart App', nameAr: 'KYN App', nameEn: 'KYN App', descAr: 'منصة ذكية متكاملة بتجربة مستخدم احترافية', descEn: 'Integrated smart platform with professional UX', hidden: true },
  { href: 'https://darbonna-taxi.vercel.app/', img: '/images/pf-darbonna.jpg', catAr: 'تطبيق نقل', catEn: 'Transport App', nameAr: 'Darbonna Taxi', nameEn: 'Darbonna Taxi', descAr: 'منصة حجز سيارات أجرة ذكية مع تتبع مباشر', descEn: 'Smart taxi booking platform with live tracking' },
  { href: 'https://superlative-cheesecake-4963e9.netlify.app/', img: '/images/pf-salon.jpg', catAr: 'موقع تجاري', catEn: 'Business Website', nameAr: 'صالون كلاس تكريت', nameEn: 'Salon Class Tikrit', descAr: 'موقع صالون تجميل فاخر مع نظام حجوزات', descEn: 'Luxury beauty salon website with booking system' },
  { href: 'https://zesty-licorice-3717d7.netlify.app/', img: '/images/pf-tikmart.jpg', catAr: 'متجر إلكتروني', catEn: 'E-Commerce', nameAr: 'متجر إلكتروني احترافي', nameEn: 'Professional Online Store', descAr: 'منصة تسوق متكاملة مع إدارة منتجات وسلة شراء', descEn: 'Integrated shopping platform with product management and cart' },
  { href: 'https://karmaclub-sandy.vercel.app/', img: '/images/pf-karma.jpg', catAr: 'موقع نادي رياضي', catEn: 'Sports Club Website', nameAr: 'نادي الكرمة الرياضي', nameEn: 'Al-Karma Sport Club', descAr: 'موقع احترافي لنادي كرة قدم عراقي في دوري النجوم — تأسس 1974', descEn: 'Professional website for an Iraqi football club in the Stars League — founded 1974' },
  { href: 'https://glowing-rugelach-33ae09.netlify.app/', img: '/images/pf-erbil.jpg', catAr: 'موقع نادي رياضي', catEn: 'Sports Club Website', nameAr: 'نادي أربيل الرياضي', nameEn: 'Erbil Sport Club', descAr: 'موقع نادي أربيل الرياضي — من أبرز أندية كرة القدم العراقية، تأسس 1968', descEn: 'Erbil Sport Club — one of Iraq\'s most celebrated football clubs, founded 1968' },
  { href: 'https://gregarious-dodol-f11d3f.netlify.app/', img: '/images/pf-onetouch.jpg', catAr: 'موقع شركة هندسية', catEn: 'Engineering Firm Website', nameAr: 'ون تاتش للهندسة والإنشاء', nameEn: 'OneTouch Engineering', descAr: 'مكتب هندسي عراقي متخصص في التصميم والإنشاء — أكثر من 500 مشروع منذ 2003', descEn: 'Iraqi engineering office in design & construction — 500+ projects since 2003' },
];

export async function readProjects() {
  try {
    const result = await get(PROJECTS_BLOB_PATH, { access: 'private', useCache: false });
    if (!result?.stream) return defaultProjects;

    const response = new Response(result.stream);
    const text = await response.text();
    return JSON.parse(text);
  } catch (error) {
    if (error?.message?.includes('does not exist') || error?.message?.includes('not exist')) {
      return defaultProjects;
    }
    throw error;
  }
}

export async function writeProjects(projects) {
  await put(PROJECTS_BLOB_PATH, JSON.stringify(projects, null, 2), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}
