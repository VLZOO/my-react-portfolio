export const profile = {
  name: 'وحیدرضا',
  title: 'Software Developer | Full Stack Development',
  location: 'ایران - یزد',
  email: 'vahidrezazare1388@gmail.com',
  github: 'https://github.com/VLZOO',
  personalLink: 'https://guns.lol/vlzo',
  linkedin: 'https://linkedin.com',
  resumeUrl: '/resume.pdf',
  avatar: '/images/profile.png',
  typewriterTexts: [
    'Full Stack Developer',
    'Web & Backend Developer',
    'DevOps & Server Infrastructure',
    'Bot Development | Discord & Telegram',
  ],
  bio: 'یک توسعه‌دهنده نرم‌افزار با بیش از 3 سال تجربه در توسعه وب، طراحی و پیاده‌سازی API، ساخت اپلیکیشن‌های موبایل، توسعه ربات‌های تلگرام و دیسکورد، و مدیریت زیرساخت‌های سرور و شبکه.',
  stats: {
    experience: '+3',
    projects: '+10',
    clients: '+9',
    experienceLabel: 'سال سابقه',
    projectsLabel: 'پروژه انجام‌شده',
    clientsLabel: 'کارفرمای راضی',
  },
};

export const navItems = [
  { id: 'hero', label: 'خانه' },
  { id: 'skills', label: 'مهارت‌ها' },
  { id: 'experience', label: 'سوابق' },
  { id: 'projects', label: 'پروژه‌ها' },
  { id: 'contact', label: 'تماس' },
];

// Skill categories - clicking a category title expands its skills
export const skillCategories = [
  {
    id: 'programming',
    title: 'زبان‌های برنامه‌نویسی',
    icon: 'code',
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'PHP', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'Java', level: 20 },
    ],
  },
  {
    id: 'frontend',
    title: 'توسعه وب (Front-End)',
    icon: 'layers',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Next.js', level: 80 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 85 },
      { name: 'Responsive Design', level: 90 },
      { name: 'UI Development', level: 80 },
    ],
  },
  {
    id: 'backend',
    title: 'توسعه سمت سرور (Back-End)',
    icon: 'briefcase',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 80 },
      { name: 'PHP Backend Development', level: 80 },
      { name: 'Laravel', level: 50 },
      { name: 'Django', level: 70 },
      { name: 'REST API Development', level: 85 },
      { name: 'Authentication Systems', level: 80 },
    ],
  },
  {
    id: 'database',
    title: 'پایگاه داده',
    icon: 'database',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'Database Design', level: 80 },
      { name: 'Query Optimization', level: 70 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps، سرور و شبکه',
    icon: 'server',
    skills: [
      { name: 'Linux Server Management', level: 80 },
      { name: 'Docker', level: 75 },
      { name: 'Git', level: 70 },
      { name: 'VPS Management', level: 85 },
      { name: 'Nginx', level: 75 },
      { name: 'Apache HTTP Server', level: 80 },
      { name: 'Cloudflare', level: 85 },
      { name: 'Reverse Proxy', level: 75 },
      { name: 'DNS Management', level: 80 },
      { name: 'Network Configuration', level: 75 },
      { name: 'Object Caching Systems', level: 70 },
      { name: 'Infrastructure Troubleshooting', level: 80 },
    ],
  },
  {
    id: 'security',
    title: 'امنیت',
    icon: 'shield',
    skills: [
      { name: 'Web Security', level: 75 },
      { name: 'Network Security Fundamentals', level: 70 },
      { name: 'Authentication & Access Control', level: 80 },
      { name: 'Server Hardening', level: 70 },
      { name: 'Common Web Attack Prevention', level: 70 },
    ],
  },
];

export const otherSkills = [
  'توسعه ربات‌های Discord',
  'توسعه ربات‌های Telegram',
  'توسعه پلاگین‌های Minecraft',
  'توسعه ابزارهای دسکتاپ',
  'Mobile Dev با Python/Kivy',
  'Git & Version Control',
  'Linux Environment',
  'API Integration',
  'System Administration',
];

export const experiences = [
  {
    period: '۱۴۰۵ — اکنون',
    role: 'توسعه‌دهنده فول‌استک — MegaMC Website',
    company: 'megamc.ir',
    description:
      'طراحی و توسعه یک وب‌سایت کامل و واکنش‌گرا با PHP در بک‌اند و HTML، CSS و Tailwind CSS در فرانت‌اند. ساختار ماژولار برای مدیریت بخش‌های مختلف، تمرکز ویژه بر UX، ریسپانسیو بودن و بهینه‌سازی عملکرد.',
    tags: ['PHP', 'Tailwind CSS', 'HTML5', 'Responsive Design'],
  },
  {
    period: '۱۴۰۴ — ۱۴۰۵',
    role: 'Network Traffic Analyzer / Anti-DDoS Tool',
    company: 'پروژه شخصی',
    description:
      'ابزار مانیتورینگ و تحلیل ترافیک شبکه با Python. بررسی و شناسایی بسته‌های شبکه در لایه‌های TCP, UDP, HTTP, HTTPS. شناسایی درخواست‌های مشکوک و الگوهای حمله مانند Flooding، ثبت لاگ، هشداردهی و بلاک IPهای مخرب.',
    tags: ['Python', 'Network Security', 'Packet Analysis', 'DDoS Protection'],
  },
  {
    period: '۱۴۰۳ — ۱۴۰۴',
    role: 'Mini Web Application Firewall (WAF)',
    company: 'پروژه شخصی',
    description:
      'ساخت WAF سبک برای بررسی درخواست‌های ورودی وب‌سایت. تشخیص و بلاک کردن حملات SQL Injection و XSS، محدودسازی IPهای مشکوک و ذخیره لاگ تمام درخواست‌های خطرناک.',
    tags: ['Security', 'WAF', 'Reverse Proxy', 'Web Attack Prevention'],
  },
  {
    period: '۱۴۰۲ — ۱۴۰۳',
    role: 'ربات دیسکورد چندمنظوره',
    company: 'پروژه فریلنس',
    description:
      'ساخت ربات دیسکورد با قابلیت‌های سیستم فروشگاه، خرید و فروش، مدیریت تیکت‌ها و Moderation برای سرورهای بزرگ.',
    tags: ['JavaScript', 'Discord.js', 'MongoDB', 'Economy System'],
  },
  {
    period: '۱۴۰۱ — ۱۴۰۲',
    role: 'پلاگین وردپرس — بهینه‌سازی سایت',
    company: 'اولین پروژه',
    description:
      'توسعه پلاگین وردپرس برای بهینه‌سازی عملکرد سایت و پایگاه داده. شامل پاکسازی جداول، فشرده‌سازی داده‌ها و بهبود سرعت بارگذاری.',
    tags: ['PHP', 'WordPress', 'MySQL', 'Optimization'],
  },
];

const svgFont = 'Vazirmatn, Tahoma, sans-serif';

function projectImage(title, color1, color2) {
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${color1}"/><stop offset="100%" style="stop-color:${color2}"/></linearGradient></defs><rect fill="url(#g)" width="400" height="240"/><text x="200" y="125" text-anchor="middle" fill="white" font-family="${svgFont}" font-size="20">${title}</text></svg>`)
  );
}

export const projects = [
  {
    title: 'MegaMC Website',
    description: 'فروشگاه آنلاین کامل با سبد خرید، درگاه پرداخت و پنل مدیریت محصولات و سفارشات.',
    image: '/images/MegaMC.png',
    tags: ['PHP', 'Tailwind CSS', 'MySQL'],
    link: 'https://megamc.ir',
  },
  {
    title: 'ربات دیسکورد چندمنظوره',
    description: 'ربات دیسکورد با قابلیت‌های سیستم فروشگاه، خرید و فروش، مدیریت تیکت‌ها و Moderation.',
    image: '/images/discordbot.png',
    tags: ['JavaScript', 'Discord.js', 'MongoDB'],
    link: 'https://discord.gg/v2QzdZBJ2P',
  },
  {
    title: 'Mini Web Application Firewall (WAF)',
    description: 'فایروال وب سبک برای بررسی درخواست‌های ورودی، تشخیص و بلاک کردن حملات SQL Injection و XSS.',
    image: '/images/WAF.png',
    tags: ['Security', 'WAF', 'Reverse Proxy'],
    link: 'https://megamc.ir',
  },
  {
    title: 'Network Traffic Analyzer / Anti-DDoS',
    description: 'ابزار مانیتورینگ و تحلیل ترافیک شبکه با قابلیت شناسایی حملات DDoS و بلاک IPهای مخرب.',
    image: '/images/Anti-DDoS.png',
    tags: ['Python', 'Network Security', 'DDoS Protection'],
    link: 'https://github.com/0vm/NetDeflect',
  },
];
