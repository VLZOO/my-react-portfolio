(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&t(o)}).observe(document,{childList:!0,subtree:!0});function l(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(n){if(n.ep)return;n.ep=!0;const a=l(n);fetch(n.href,a)}})();const i={logo:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 inline-block ml-1"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',sun:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',moon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',menu:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',close:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',download:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',arrowLeft:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',github:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',linkedin:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',mail:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',location:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',briefcase:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',layers:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',database:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',server:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',shield:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',chevronDown:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="6 9 12 15 18 9"/></svg>',externalLink:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'},r={name:"وحیدرضا",title:"Software Developer | Full Stack Development",location:"ایران - یزد",email:"vahidrezazare1388@gmail.com",github:"https://github.com/VLZOO",personalLink:"https://guns.lol/vlzo",resumeUrl:"/resume.pdf",avatar:"/images/profile.jpg",typewriterTexts:["Full Stack Developer","Web & Backend Developer","DevOps & Server Infrastructure","Bot Development | Discord & Telegram"],bio:"یک توسعه‌دهنده نرم‌افزار با بیش از 3 سال تجربه در توسعه وب، طراحی و پیاده‌سازی API، ساخت اپلیکیشن‌های موبایل، توسعه ربات‌های تلگرام و دیسکورد، و مدیریت زیرساخت‌های سرور و شبکه.",stats:{experience:"+3",projects:"+10",clients:"+9",experienceLabel:"سال سابقه",projectsLabel:"پروژه انجام‌شده",clientsLabel:"کارفرمای راضی"}},A=[{id:"hero",label:"خانه"},{id:"skills",label:"مهارت‌ها"},{id:"experience",label:"سوابق"},{id:"projects",label:"پروژه‌ها"},{id:"contact",label:"تماس"}],P=[{id:"programming",title:"زبان‌های برنامه‌نویسی",icon:"code",skills:[{name:"JavaScript",level:85},{name:"TypeScript",level:75},{name:"PHP",level:80},{name:"Python",level:75},{name:"Java",level:20}]},{id:"frontend",title:"توسعه وب (Front-End)",icon:"layers",skills:[{name:"React.js",level:85},{name:"Next.js",level:80},{name:"HTML5",level:95},{name:"CSS3",level:85},{name:"Responsive Design",level:90},{name:"UI Development",level:80}]},{id:"backend",title:"توسعه سمت سرور (Back-End)",icon:"briefcase",skills:[{name:"Node.js",level:85},{name:"Express.js",level:80},{name:"PHP Backend Development",level:80},{name:"Laravel",level:50},{name:"Django",level:70},{name:"REST API Development",level:85},{name:"Authentication Systems",level:80}]},{id:"database",title:"پایگاه داده",icon:"database",skills:[{name:"MySQL",level:85},{name:"Database Design",level:80},{name:"Query Optimization",level:70}]},{id:"devops",title:"DevOps، سرور و شبکه",icon:"server",skills:[{name:"Linux Server Management",level:80},{name:"Docker",level:75},{name:"Git",level:70},{name:"VPS Management",level:85},{name:"Nginx",level:75},{name:"Apache HTTP Server",level:80},{name:"Cloudflare",level:85},{name:"Reverse Proxy",level:75},{name:"DNS Management",level:80},{name:"Network Configuration",level:75},{name:"Object Caching Systems",level:70},{name:"Infrastructure Troubleshooting",level:80}]},{id:"security",title:"امنیت",icon:"shield",skills:[{name:"Web Security",level:75},{name:"Network Security Fundamentals",level:70},{name:"Authentication & Access Control",level:80},{name:"Server Hardening",level:70},{name:"Common Web Attack Prevention",level:70}]}],B=["توسعه ربات‌های Discord","توسعه ربات‌های Telegram","توسعه پلاگین‌های Minecraft","توسعه ابزارهای دسکتاپ","Mobile Dev با Python/Kivy","Git & Version Control","Linux Environment","API Integration","System Administration"],C=[{period:"۱۴۰۵ — اکنون",role:"توسعه‌دهنده فول‌استک — MegaMC Website",company:"megamc.ir",description:"طراحی و توسعه یک وب‌سایت کامل و واکنش‌گرا با PHP در بک‌اند و HTML، CSS و Tailwind CSS در فرانت‌اند. ساختار ماژولار برای مدیریت بخش‌های مختلف، تمرکز ویژه بر UX، ریسپانسیو بودن و بهینه‌سازی عملکرد.",tags:["PHP","Tailwind CSS","HTML5","Responsive Design"]},{period:"۱۴۰۴ — ۱۴۰۵",role:"Network Traffic Analyzer / Anti-DDoS Tool",company:"پروژه شخصی",description:"ابزار مانیتورینگ و تحلیل ترافیک شبکه با Python. بررسی و شناسایی بسته‌های شبکه در لایه‌های TCP, UDP, HTTP, HTTPS. شناسایی درخواست‌های مشکوک و الگوهای حمله مانند Flooding، ثبت لاگ، هشداردهی و بلاک IPهای مخرب.",tags:["Python","Network Security","Packet Analysis","DDoS Protection"]},{period:"۱۴۰۳ — ۱۴۰۴",role:"Mini Web Application Firewall (WAF)",company:"پروژه شخصی",description:"ساخت WAF سبک برای بررسی درخواست‌های ورودی وب‌سایت. تشخیص و بلاک کردن حملات SQL Injection و XSS، محدودسازی IPهای مشکوک و ذخیره لاگ تمام درخواست‌های خطرناک.",tags:["Security","WAF","Reverse Proxy","Web Attack Prevention"]},{period:"۱۴۰۲ — ۱۴۰۳",role:"ربات دیسکورد چندمنظوره",company:"پروژه فریلنس",description:"ساخت ربات دیسکورد با قابلیت‌های سیستم فروشگاه، خرید و فروش، مدیریت تیکت‌ها و Moderation برای سرورهای بزرگ.",tags:["JavaScript","Discord.js","MongoDB","Economy System"]},{period:"۱۴۰۱ — ۱۴۰۲",role:"پلاگین وردپرس — بهینه‌سازی سایت",company:"اولین پروژه",description:"توسعه پلاگین وردپرس برای بهینه‌سازی عملکرد سایت و پایگاه داده. شامل پاکسازی جداول، فشرده‌سازی داده‌ها و بهبود سرعت بارگذاری.",tags:["PHP","WordPress","MySQL","Optimization"]}],D=[{title:"MegaMC Website",description:"فروشگاه آنلاین کامل با سبد خرید، درگاه پرداخت و پنل مدیریت محصولات و سفارشات.",image:"/images/MegaMC.png",tags:["PHP","Tailwind CSS","MySQL"],link:"https://megamc.ir"},{title:"ربات دیسکورد چندمنظوره",description:"ربات دیسکورد با قابلیت‌های سیستم فروشگاه، خرید و فروش، مدیریت تیکت‌ها و Moderation.",image:"/images/discordbot.png",tags:["JavaScript","Discord.js","MongoDB"],link:"https://discord.gg/v2QzdZBJ2P"},{title:"Mini Web Application Firewall (WAF)",description:"فایروال وب سبک برای بررسی درخواست‌های ورودی، تشخیص و بلاک کردن حملات SQL Injection و XSS.",image:"/images/WAF.png",tags:["Security","WAF","Reverse Proxy"],link:"https://megamc.ir"},{title:"Network Traffic Analyzer / Anti-DDoS",description:"ابزار مانیتورینگ و تحلیل ترافیک شبکه با قابلیت شناسایی حملات DDoS و بلاک IPهای مخرب.",image:"/images/Anti-DDoS.png",tags:["Python","Network Security","DDoS Protection"],link:"https://github.com/0vm/NetDeflect"}];function I(){const e=document.getElementById("nav-logo");e.innerHTML=`${i.logo}<span>${r.name}</span>`;const s=document.getElementById("nav-links"),l=document.getElementById("mobile-nav-links");A.forEach(t=>{s.innerHTML+=`<li><a href="#${t.id}" class="nav-link" data-section="${t.id}">${t.label}</a></li>`,l.innerHTML+=`<li><a href="#${t.id}" class="nav-link block" data-section="${t.id}">${t.label}</a></li>`})}function T(){const e=document.getElementById("hero");e.innerHTML=`
    <div class="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center w-full min-w-0">
      <div class="order-2 lg:order-1 min-w-0">
        <div class="hero-item hero-delay-1 section-badge">
          <span class="status-dot"></span>
          آماده همکاری
        </div>

        <p class="hero-item hero-delay-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
          سلام، من
        </p>

        <h1 class="hero-item hero-delay-2 text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white mb-4">
          ${r.name}
        </h1>

        <p class="hero-item hero-delay-3 text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300 mb-6 min-h-[2.5rem] break-words">
          <span id="typewriter" class="typewriter-cursor gradient-text"></span>
        </p>

        <p class="hero-item hero-delay-3 text-slate-500 dark:text-slate-400 text-base sm:text-lg leading-[1.9] mb-8 max-w-lg">
          ${r.bio}
        </p>

        <p class="hero-item hero-delay-3 about-text text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-[1.9] mb-8 max-w-lg">
          علاقه‌مند به یادگیری فناوری‌های جدید، حل مسائل پیچیده و ساخت نرم‌افزارهای کاربردی. توانایی حضور در بخش‌های مختلف چرخه توسعه نرم‌افزار از طراحی تا استقرار و نگهداری.
        </p>

        <div class="hero-item hero-delay-4 flex flex-wrap gap-3 mb-10">
          <a href="${r.resumeUrl}" download class="btn-primary" id="download-resume">
            ${i.download}
            دریافت رزومه
          </a>
          <a href="#projects" class="btn-outline">
            ${i.layers}
            دیدن نمونه‌کارها
          </a>
        </div>

        <div class="hero-item hero-delay-5 grid grid-cols-3 gap-2 sm:gap-3 max-w-md mb-8 min-w-0">
          <div class="stat-card">
            <div class="stat-value">${r.stats.experience}</div>
            <div class="stat-label">${r.stats.experienceLabel}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${r.stats.projects}</div>
            <div class="stat-label">${r.stats.projectsLabel}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${r.stats.clients}</div>
            <div class="stat-label">${r.stats.clientsLabel}</div>
          </div>
        </div>

        <div class="hero-item hero-delay-5 flex flex-wrap items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
          <span class="flex items-center gap-2">${i.location} ${r.location}</span>
          <span class="flex items-center gap-2">${i.mail} ${r.email}</span>
        </div>
      </div>

      <div class="hero-item hero-delay-3 order-1 lg:order-2 flex justify-center lg:justify-end min-w-0 w-full">
        <div class="profile-wrap">
          <div class="profile-ring"></div>
          <div class="relative glass-card p-6 w-full max-w-[260px] sm:max-w-[280px] mx-auto shadow-card">
            <div class="status-badge">
              <span class="status-dot"></span>
              آنلاین
            </div>
            <div class="w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
              ${`<img src="${r.avatar}" alt="${r.name}" loading="lazy" class="w-full h-full object-cover" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'text-white text-7xl font-black select-none',textContent:'${r.name.charAt(0)}'}))" />`}
            </div>
            <div class="mt-5 text-center">
              <p class="font-bold text-lg text-slate-900 dark:text-white">${r.name}</p>
              <p class="text-primary-600 dark:text-primary-400 text-sm mt-1 font-medium">${r.title}</p>
            </div>
            <div class="flex justify-center gap-2 mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-700/50">
              <a href="${r.github}" target="_blank" rel="noopener noreferrer" class="icon-btn !p-2" aria-label="گیت‌هاب">${i.github}</a>
              <a href="${r.personalLink}" target="_blank" rel="noopener noreferrer" class="icon-btn !p-2" aria-label="لینک شخصی">${i.externalLink}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function H(){const e=document.getElementById("skills"),s=P.map((t,n)=>{const a=t.skills.map((o,p)=>`
            <div class="skill-item" style="transition-delay:${p*50}ms">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium text-slate-700 dark:text-slate-300">${o.name}</span>
                <span class="text-sm font-bold text-primary-600 dark:text-primary-400">${o.level}٪</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="--progress:${o.level}%"></div>
              </div>
            </div>`).join("");return`
        <div class="skill-category glass-card reveal" style="transition-delay:${n*60}ms" data-category="${t.id}">
          <button class="skill-category-header" aria-expanded="false">
            <div class="flex items-center gap-3">
              <span class="skill-category-icon">${i[t.icon]||i.code}</span>
              <span class="skill-category-title">${t.title}</span>
              <span class="skill-category-count">${t.skills.length} مهارت</span>
            </div>
            <span class="skill-category-chevron">${i.chevronDown}</span>
          </button>
          <div class="skill-category-content closed">
            <div class="space-y-5">
              ${a}
            </div>
          </div>
        </div>`}).join(""),l=B.map((t,n)=>`<span class="skill-tag reveal" style="transition-delay:${n*40}ms">${t}</span>`).join("");e.innerHTML=`
    <div class="reveal mb-12">
      <div class="section-badge">${i.code} مهارت‌ها</div>
      <h2 class="section-title">فناوری‌ها و مهارت‌های من</h2>
      <p class="section-subtitle">روی هر دسته کلیک کنید تا مهارت‌های آن بخش را ببینید.</p>
    </div>

    <div class="grid gap-4 mb-10">
      ${s}
    </div>

    <div class="glass-card p-6 sm:p-8 reveal">
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-5">سایر مهارت‌ها</h3>
      <div class="flex flex-wrap gap-2.5">${l}</div>
    </div>
  `,requestAnimationFrame(()=>{document.querySelectorAll(".skill-category-header").forEach(t=>{t.addEventListener("click",()=>{const a=t.closest(".skill-category").querySelector(".skill-category-content"),o=t.getAttribute("aria-expanded")==="true",p=t.querySelector(".skill-category-chevron");document.querySelectorAll(".skill-category-header").forEach(c=>{if(c!==t){const j=c.closest(".skill-category").querySelector(".skill-category-content"),E=c.querySelector(".skill-category-chevron");c.setAttribute("aria-expanded","false"),j.classList.add("closed"),E.style.transform="rotate(0deg)"}}),o?(t.setAttribute("aria-expanded","false"),a.classList.add("closed"),p.style.transform="rotate(0deg)"):(t.setAttribute("aria-expanded","true"),a.classList.remove("closed"),p.style.transform="rotate(180deg)",requestAnimationFrame(()=>{a.querySelectorAll(".progress-fill").forEach(c=>{c.classList.add("animate")})}))})})})}function O(){const e=document.getElementById("experience"),s=C.map((l,t)=>`
      <div class="relative pr-10 pb-10 last:pb-0 reveal" style="transition-delay:${t*100}ms">
        <div class="timeline-dot"></div>
        <div class="glass-card-hover p-6">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="text-xs font-bold px-3 py-1 rounded-lg bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400">${l.period}</span>
            <span class="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5">${i.briefcase} ${l.company}</span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">${l.role}</h3>
          <p class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">${l.description}</p>
          <div class="flex flex-wrap gap-2">
            ${l.tags.map(n=>`<span class="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">${n}</span>`).join("")}
          </div>
        </div>
      </div>`).join("");e.innerHTML=`
    <div class="reveal mb-12">
      <div class="section-badge">${i.briefcase} سوابق</div>
      <h2 class="section-title">مسیر حرفه‌ای من</h2>
      <p class="section-subtitle">نگاهی به مسیر شغلی‌ام؛ از اولین پروژه‌ها تا کارهای اخیر.</p>
    </div>
    <div class="relative mr-1">${s}<div class="timeline-line" aria-hidden="true"></div></div>
  `}function F(){const e=document.getElementById("projects"),s=D.map((l,t)=>`
      <article class="project-card group reveal" style="transition-delay:${t*80}ms">
        <div class="project-image-wrap">
          <img src="${l.image}" alt="${l.title}" class="project-image" loading="lazy" />
          <div class="project-overlay">
            <h3 class="text-white font-bold text-lg mb-1">${l.title}</h3>
            <p class="text-slate-300 text-sm mb-3 leading-relaxed">${l.description}</p>
            <div class="flex flex-wrap gap-1.5 mb-3">
              ${l.tags.map(n=>`<span class="text-xs px-2 py-0.5 rounded-md bg-white/15 text-white/90">${n}</span>`).join("")}
            </div>
            <a href="${l.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white transition-all duration-300">
              مشاهده ${i.externalLink}
            </a>
          </div>
        </div>
        <div class="p-5">
          <h3 class="font-bold text-slate-900 dark:text-white mb-1">${l.title}</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">${l.description}</p>
        </div>
      </article>`).join("");e.innerHTML=`
    <div class="reveal mb-12">
      <div class="section-badge">${i.layers} پروژه‌ها</div>
      <h2 class="section-title">نمونه‌کارهای منتخب</h2>
      <p class="section-subtitle">چند نمونه از پروژه‌هایی که طراحی و توسعه‌شون رو بر عهده داشتم.</p>
    </div>
    <div class="grid sm:grid-cols-2 gap-5">${s}</div>
  `}function z(){const e=document.getElementById("contact");e.innerHTML=`
    <div class="glass-card p-10 sm:p-14 text-center reveal relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 pointer-events-none"></div>
      <div class="relative">
        <div class="section-badge mx-auto">تماس</div>
        <h2 class="section-title mb-3">همکاری کنیم؟</h2>
        <p class="section-subtitle !mb-8 mx-auto">اگر پروژه‌ای دارید یا به دنبال نیروی فول‌استک هستید، خوشحال می‌شوم باهاتون صحبت کنم.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="mailto:${r.email}" class="btn-primary">${i.mail} ارسال ایمیل</a>
          <a href="${r.personalLink}" target="_blank" rel="noopener noreferrer" class="btn-outline">${i.externalLink} Guns.lol</a>
        </div>
      </div>
    </div>
  `}function N(){const e=document.getElementById("footer"),s=new Date().getFullYear();e.innerHTML=`
    <div class="border-t border-slate-200/60 dark:border-slate-800/60">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
        <p>© ${s} ${r.name}</p>
        <p class="flex items-center gap-1.5">طراحی و توسعه با ${i.code}</p>
      </div>
    </div>
  `}function q(){I(),T(),H(),O(),F(),z(),N()}q();const y="resume-theme",x=document.documentElement,f=document.getElementById("theme-toggle");function W(){const e=localStorage.getItem(y);return e==="dark"||e==="light"?e:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function k(e){x.classList.toggle("dark",e==="dark"),f.innerHTML=e==="dark"?i.sun:i.moon,localStorage.setItem(y,e)}k(W());f.addEventListener("click",()=>{const e=x.classList.contains("dark")?"light":"dark";x.style.setProperty("color-scheme",e),k(e)});const v=document.getElementById("mobile-menu-btn"),V=document.getElementById("mobile-menu");let b=!1;function $(e){b=e,V.classList.toggle("hidden",!e),v.innerHTML=e?i.close:i.menu,v.setAttribute("aria-expanded",String(e)),v.setAttribute("aria-label",e?"بستن منو":"باز کردن منو")}v.innerHTML=i.menu;v.addEventListener("click",()=>$(!b));document.getElementById("mobile-nav-links").addEventListener("click",e=>{e.target.closest("a")&&$(!1)});const R=document.getElementById("header");window.addEventListener("scroll",()=>{R.classList.toggle("header-scrolled",window.scrollY>20)},{passive:!0});const Q=document.querySelectorAll("section[id]"),_=document.querySelectorAll(".nav-link");function J(e){_.forEach(s=>{s.classList.toggle("nav-link-active",s.dataset.section===e)})}const U=new IntersectionObserver(e=>{e.forEach(s=>{s.isIntersecting&&J(s.target.id)})},{rootMargin:"-35% 0px -45% 0px",threshold:0});Q.forEach(e=>U.observe(e));document.addEventListener("click",e=>{const s=e.target.closest('a[href^="#"]');if(!s)return;const l=s.getAttribute("href").slice(1),t=document.getElementById(l);t&&(e.preventDefault(),t.scrollIntoView({behavior:"smooth",block:"start"}),history.pushState(null,"",`#${l}`))});const S=new IntersectionObserver(e=>{e.forEach(s=>{if(!s.isIntersecting)return;s.target.classList.add("visible");const l=s.target.querySelector(".progress-fill");l&&requestAnimationFrame(()=>l.classList.add("animate")),S.unobserve(s.target)})},{threshold:.15,rootMargin:"0px 0px -40px 0px"});function G(){document.querySelectorAll(".reveal").forEach(e=>S.observe(e))}G();const h=document.getElementById("typewriter"),w=r.typewriterTexts;let g=0,d=0,u=!1,m=80;function L(){const e=w[g];u?(h.textContent=e.substring(0,d-1),d--,d===0?(u=!1,g=(g+1)%w.length,m=500):m=40):(h.textContent=e.substring(0,d+1),d++,d===e.length?(u=!0,m=2e3):m=80),setTimeout(L,m)}setTimeout(L,1e3);const M=new IntersectionObserver(e=>{e.forEach(s=>{s.isIntersecting&&(s.target.classList.add("animate"),M.unobserve(s.target))})},{threshold:.5});document.querySelectorAll(".progress-fill").forEach(e=>M.observe(e));
