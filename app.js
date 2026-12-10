const USERS_KEY = "qweismeh_sec_teachers_v1";
const SESSION_KEY = "qweismeh_sec_session_v1";
const FILES_KEY = "qweismeh_sec_files_v1";
const NEWS_KEY = "qweismeh_sec_news_v1";
const SLIDES_KEY = "qweismeh_sec_slides_v1";
const ADMIN_SESSION_KEY = "qweismeh_sec_admin_session_v1";
const ADMIN_CREDS_KEY = "qweismeh_sec_admin_creds_v1";
const FULL_ADMIN_AUTH_KEY = "qweismeh_sec_full_admin_auth_v1";
const PENDING_OTP_KEY = "qweismeh_sec_pending_otp_v1";

const SCHOOL_GRADES = [
  "العاشر (أعمال وتكنولوجيا)",
  "الأول ثانوي — أكاديمي حقول",
  "الأول ثانوي — أعمال",
  "الأول ثانوي — تكنولوجيا المعلومات",
  "الثاني ثانوي (التوجيهي) — أكاديمي حقول",
  "الثاني ثانوي (التوجيهي) — تكنولوجيا المعلومات",
  "الثاني ثانوي (التوجيهي) — أعمال"
];

const ICONS = {
  pin: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
  eye: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  download: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  trash: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>`,
  edit: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  file: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  news: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h5"/></svg>`,
  calc: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="12" y1="10" x2="14" y2="10"/><line x1="16" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="12" y1="14" x2="14" y2="14"/><line x1="16" y1="14" x2="16" y2="18"/><line x1="8" y1="18" x2="14" y2="18"/></svg>`
};

const defaultAdminCreds = {
  username: "admin",
  password: "1234",
  phone: "0790000000"
};

const defaultUsers = [
  {
    username: "math_ahmed",
    password: "123",
    name: "أ. أحمد محمود",
    subject: "الرياضيات",
    grades: [
      "العاشر (أعمال وتكنولوجيا)",
      "الأول ثانوي — أكاديمي حقول",
      "الثاني ثانوي (التوجيهي) — أكاديمي حقول"
    ]
  },
  {
    username: "it_sami",
    password: "123",
    name: "أ. سامي خالد",
    subject: "تكنولوجيا المعلومات",
    grades: [
      "العاشر (أعمال وتكنولوجيا)",
      "الأول ثانوي — تكنولوجيا المعلومات",
      "الثاني ثانوي (التوجيهي) — تكنولوجيا المعلومات"
    ]
  },
  {
    username: "bus_omar",
    password: "123",
    name: "أ. عمر حسن",
    subject: "الأعمال والإدارة",
    grades: [
      "العاشر (أعمال وتكنولوجيا)",
      "الأول ثانوي — أعمال",
      "الثاني ثانوي (التوجيهي) — أعمال"
    ]
  }
];

const defaultFiles = [
  {
    id: "f-101",
    title: "ورقة عمل: النهايات والاتصال",
    subject: "الرياضيات",
    grade: "الثاني ثانوي (التوجيهي) — أكاديمي حقول",
    type: "ورقة عمل",
    teacherName: "أ. أحمد محمود",
    teacherUsername: "math_ahmed",
    notes: "أسئلة تدريبية مراجعة للوحدة الأولى.",
    content: "ورقة عمل — الرياضيات\nالمسار: الثاني ثانوي (التوجيهي) — أكاديمي حقول\n\n1. جد نهاية الاقتران عندما س -> 3.\n2. ابحث في اتصال الاقتران عند س = 0.",
    fileName: null,
    fileMime: null,
    fileDataUrl: null
  },
  {
    id: "f-102",
    title: "امتحان تجريبي: قواعد البيانات والشبكات",
    subject: "تكنولوجيا المعلومات",
    grade: "الثاني ثانوي (التوجيهي) — تكنولوجيا المعلومات",
    type: "امتحان",
    teacherName: "أ. سامي خالد",
    teacherUsername: "it_sami",
    notes: "نموذج تدريبي شامل للمراجعة.",
    content: "امتحان تجريبي — تكنولوجيا المعلومات\nالمسار: الثاني ثانوي (التوجيهي) — تكنولوجيا المعلومات\n\nالسؤال الأول: وضّح مفهوم المفاتيح الأساسية والأجنبية في قواعد البيانات.\nالسؤال الثاني: قارن بين أنماط الربط الشبكي.",
    fileName: null,
    fileMime: null,
    fileDataUrl: null
  },
  {
    id: "f-103",
    title: "ملخص: أساسيات المشاريع والأعمال",
    subject: "الأعمال والإدارة",
    grade: "الأول ثانوي — أعمال",
    type: "ملخص",
    teacherName: "أ. عمر حسن",
    teacherUsername: "bus_omar",
    notes: "ملخص مفاهيم الفصل الدراسي.",
    content: "ملخص — الأعمال والإدارة\nالصف: الأول ثانوي — أعمال\n\nمحاور الملخص:\n- عناصر خطة العمل.\n- إدارة الموارد والتسويق.",
    fileName: null,
    fileMime: null,
    fileDataUrl: null
  }
];

const defaultNews = [
  {
    id: "n-1",
    category: "إعلان رسمي",
    date: "2026-12-07",
    expiresAt: "",
    pinned: true,
    title: "إطلاق البوابة الرقمية لمدرسة القويسمة الثانوية الشاملة للبنين",
    body: "تعلن إدارة المدرسة عن تفعيل المنصة لطلبة الصف العاشر والأول ثانوي والثاني ثانوي (التوجيهي) بمساراتها المعتمدة."
  },
  {
    id: "n-2",
    category: "امتحانات",
    date: "2026-12-05",
    expiresAt: "",
    pinned: false,
    title: "تحديث بنك أوراق العمل والامتحانات حسب المسارات",
    body: "يمكن للطلبة متابعة أوراق العمل والامتحانات والملخصات المرفوعة من المعلمين وتصفية المحتوى حسب المسار والصف."
  },
  {
    id: "n-3",
    category: "أنشطة طلابية",
    date: "2026-12-02",
    expiresAt: "",
    pinned: false,
    title: "أنشطة ومشاريع طلبة المسارات الأكاديمية والمهنية",
    body: "تشجع إدارة المدرسة مشاركة الطلبة في المبادرات العلمية والتطبيقية داخل المختبرات والصفوف."
  }
];

const defaultSlides = [
  {
    id: "s-1",
    badge: "مشروع تعليمي • أكاديمي و BTEC",
    badgeStyle: "gold",
    title: "من أجل مستقبل أفضل لطلبة القويسمة",
    description: "توظيف التكنولوجيا والأنشطة التطبيقية لدعم طلبة العاشر والأول ثانوي والتوجيهي في مساراتهم المعتمدة.",
    image: "logo.jpg"
  },
  {
    id: "s-2",
    badge: "المسارات الأكاديمية والمهنية",
    badgeStyle: "navy",
    title: "تخصصات واضحة ومواكبة للمستقبل",
    description: "أكاديمي حقول، أعمال، وتكنولوجيا المعلومات بإشراف الهيئة التدريسية في المدرسة.",
    image: "logo.jpg"
  },
  {
    id: "s-3",
    badge: "أوراق العمل والامتحانات",
    badgeStyle: "emerald",
    title: "متابعة مستمرة وموارد جاهزة للطلبة",
    description: "ملخصات وأوراق عمل ونماذج امتحانية يرفعها المعلمون لتسهيل المراجعة والاستعداد.",
    image: "logo.jpg"
  }
];

function getAdminAccount() {
  const saved = localStorage.getItem(ADMIN_CREDS_KEY);
  if (!saved) {
    localStorage.setItem(ADMIN_CREDS_KEY, JSON.stringify(defaultAdminCreds));
    return { ...defaultAdminCreds };
  }
  const parsed = JSON.parse(saved);
  return {
    username: parsed.username || defaultAdminCreds.username,
    password: parsed.password || defaultAdminCreds.password,
    phone: parsed.phone || defaultAdminCreds.phone
  };
}

function saveAdminAccount(acc) {
  localStorage.setItem(ADMIN_CREDS_KEY, JSON.stringify(acc));
}

function getUsers() {
  const saved = localStorage.getItem(USERS_KEY);
  if (!saved) {
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return JSON.parse(JSON.stringify(defaultUsers));
  }
  return JSON.parse(saved);
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function getFiles() {
  const saved = localStorage.getItem(FILES_KEY);
  if (!saved) {
    localStorage.setItem(FILES_KEY, JSON.stringify(defaultFiles));
    return JSON.parse(JSON.stringify(defaultFiles));
  }
  return JSON.parse(saved);
}

function saveFiles(files) {
  localStorage.setItem(FILES_KEY, JSON.stringify(files));
}

function getNews() {
  const saved = localStorage.getItem(NEWS_KEY);
  if (!saved) {
    localStorage.setItem(NEWS_KEY, JSON.stringify(defaultNews));
    return JSON.parse(JSON.stringify(defaultNews));
  }
  return JSON.parse(saved);
}

function saveNews(items) {
  localStorage.setItem(NEWS_KEY, JSON.stringify(items));
}

function getSlides() {
  const saved = localStorage.getItem(SLIDES_KEY);
  if (!saved) {
    localStorage.setItem(SLIDES_KEY, JSON.stringify(defaultSlides));
    return JSON.parse(JSON.stringify(defaultSlides));
  }
  return JSON.parse(saved);
}

function saveSlides(slides) {
  localStorage.setItem(SLIDES_KEY, JSON.stringify(slides));
}

function isAdminLoggedIn() {
  return localStorage.getItem(ADMIN_SESSION_KEY) === "true" || sessionStorage.getItem(FULL_ADMIN_AUTH_KEY) === "true";
}

function isFullAdminAuthenticated() {
  return sessionStorage.getItem(FULL_ADMIN_AUTH_KEY) === "true";
}

function isNewsExpired(item) {
  if (!item.expiresAt) return false;
  const today = new Date().toISOString().slice(0, 10);
  return item.expiresAt < today;
}

function showAlert(el, text, ok = true) {
  if (!el) return;
  el.textContent = text;
  el.className = `alert-box ${ok ? "ok" : "err"}`;
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function triggerDownload(f) {
  if (f.fileDataUrl && f.fileName) {
    const a = document.createElement("a");
    a.href = f.fileDataUrl;
    a.download = f.fileName;
    a.click();
    return;
  }
  const text = `${f.title}\nالمعلم: ${f.teacherName}\nالمادة: ${f.subject}\nالصف / المسار: ${f.grade}\nالنوع: ${f.type}\n\n${f.notes ? "ملاحظات: " + f.notes + "\n\n" : ""}${f.content || f.title}`;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${f.title.replace(/[^\w\u0600-\u06FF-]+/g, "_")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function renderSharedHeader() {
  const headerEl = document.querySelector("header");
  if (!headerEl) return;

  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  const navItems = [
    {
      href: "index.html",
      label: "الرئيسية",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`
    },
    {
      href: "news.html",
      label: "الأخبار والإعلانات",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/></svg>`
    },
    {
      href: "files.html",
      label: "أوراق العمل والامتحانات",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`
    },
    {
      href: "btec-calculator.html",
      label: "حاسبة BTEC",
      icon: ICONS.calc
    },
    {
      href: "teachers.html",
      label: "بوابة المعلمين",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
    },
    {
      href: "guide.html",
      label: "الدليل والتقويم",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
    },
    {
      href: "contact.html",
      label: "تواصل معنا",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
    },
    {
      href: "admin.html",
      label: "لوحة الإدارة",
      icon: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
    }
  ];

  const linksHtml = navItems
    .map((item) => {
      const isActive = currentPage === item.href.toLowerCase();
      return `<a class="${isActive ? "active" : ""}" href="${item.href}">${item.icon}${item.label}</a>`;
    })
    .join("");

  headerEl.innerHTML = `
    <div class="container nav-wrap">
      <a class="brand" href="index.html">
        <img
          class="brand-logo"
          src="logo.jpg"
          alt="شعار مدرسة القويسمة الثانوية الشاملة للبنين"
          onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='grid';"
        />
        <span class="brand-mark" style="display:none;">ق</span>
        <span>مدرسة القويسمة الثانوية الشاملة للبنين</span>
      </a>
      <nav>${linksHtml}</nav>
    </div>
  `;
}

function renderPinnedBanner() {
  const wrap = document.getElementById("pinnedBannerContainer");
  if (!wrap) return;
  const pinned = getNews().find((n) => n.pinned && !isNewsExpired(n));
  if (!pinned) {
    wrap.innerHTML = "";
    return;
  }
  wrap.innerHTML = `
    <div class="pinned-strip no-print">
      <div class="container pinned-row">
        <div style="flex:1;min-width:240px;">
          <span class="chip gold">${ICONS.pin} إعلان مثبت</span>
          <strong>${pinned.title}:</strong>
          <span>${pinned.body}</span>
        </div>
        <a class="btn btn-sm btn-gold" style="flex-shrink:0;" href="news.html">${ICONS.news} الأخبار والإعلانات</a>
      </div>
    </div>
  `;
}

let sliderAutoTimer = null;

function initShowcaseSlider() {
  const slider = document.getElementById("homeShowcaseSlider");
  const track = document.getElementById("showcaseTrack");
  const dotsWrap = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("sliderPrevBtn");
  const nextBtn = document.getElementById("sliderNextBtn");
  if (!slider || !track || !dotsWrap) return;

  if (sliderAutoTimer) {
    clearInterval(sliderAutoTimer);
    sliderAutoTimer = null;
  }

  const slidesData = getSlides();
  if (!slidesData.length) {
    slider.style.display = "none";
    return;
  }
  slider.style.display = "block";

  track.innerHTML = slidesData
    .map((s) => {
      const chipClass = s.badgeStyle === "navy" ? "chip navy" : s.badgeStyle === "emerald" ? "chip" : "chip gold";
      const imgSrc = s.image || "logo.jpg";
      return `
        <div class="showcase-slide">
          <div class="showcase-content">
            <span class="${chipClass}">${s.badge || "إعلان تعليمي"}</span>
            <h2>${s.title}</h2>
            <p>${s.description}</p>
          </div>
          <div class="showcase-media">
            <img src="${imgSrc}" alt="${s.title}" onerror="this.onerror=null;this.src='logo.jpg';" />
          </div>
        </div>
      `;
    })
    .join("");

  const slides = Array.from(track.children);
  let index = 0;

  dotsWrap.innerHTML = slides
    .map((_, i) => `<button type="button" class="slider-dot ${i === 0 ? "active" : ""}" aria-label="شريحة ${i + 1}"></button>`)
    .join("");

  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(${index * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle("active", idx === index));
  }

  function startAuto() {
    if (sliderAutoTimer) clearInterval(sliderAutoTimer);
    if (slides.length > 1) {
      sliderAutoTimer = setInterval(() => goTo(index + 1), 4500);
    }
  }

  function stopAuto() {
    if (sliderAutoTimer) {
      clearInterval(sliderAutoTimer);
      sliderAutoTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.onclick = () => {
      goTo(index + 1);
      startAuto();
    };
  }

  if (prevBtn) {
    prevBtn.onclick = () => {
      goTo(index - 1);
      startAuto();
    };
  }

  dots.forEach((dot, idx) => {
    dot.onclick = () => {
      goTo(idx);
      startAuto();
    };
  });

  slider.onmouseenter = stopAuto;
  slider.onmouseleave = startAuto;

  goTo(0);
  startAuto();
}

window.addEventListener("storage", (e) => {
  if (e.key === SLIDES_KEY) {
    initShowcaseSlider();
  } else if (e.key === NEWS_KEY) {
    renderPinnedBanner();
    initHomePage();
  }
});

function initHomePage() {
  const grid = document.getElementById("latestNewsGrid");
  if (!grid) return;

  const list = getNews()
    .filter((n) => !isNewsExpired(n))
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
    .slice(0, 3);

  grid.innerHTML = list
    .map(
      (item) => `
        <article class="panel ${item.pinned ? "featured-pin" : ""}">
          ${item.pinned ? `<span class="chip gold">${ICONS.pin} مثبت</span>` : ""}
          <span class="chip">${item.category}</span>
          <span class="chip navy">${item.date}</span>
          <h3 style="margin-top:8px;">${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function initFilesPage() {
  const listEl = document.getElementById("filesList");
  if (!listEl) return;

  const searchInput = document.getElementById("searchInput");
  const gradeFilter = document.getElementById("gradeFilter");
  const typeFilter = document.getElementById("typeFilter");
  const modal = document.getElementById("previewModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalBody = document.getElementById("modalBody");
  const modalDownloadBtn = document.getElementById("modalDownloadBtn");
  const modalPrintBtn = document.getElementById("modalPrintBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const session = getSession();

  let currentFile = null;

  function render() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const gr = gradeFilter?.value || "all";
    const tp = typeFilter?.value || "all";
    const files = getFiles();

    const filtered = files.filter((f) => {
      const matchText =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.teacherName.toLowerCase().includes(q) ||
        f.subject.toLowerCase().includes(q) ||
        f.grade.toLowerCase().includes(q) ||
        (f.fileName && f.fileName.toLowerCase().includes(q));
      const matchGrade = gr === "all" || f.grade === gr;
      const matchType = tp === "all" || f.type === tp;
      return matchText && matchGrade && matchType;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="panel"><p>لا توجد ملفات مطابقة للبحث أو التصفية الحالية.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((f) => {
        const canDel = session && session.username === f.teacherUsername;
        const sourceInfo = f.fileName ? `ملف مرفق: ${f.fileName}` : "محتوى نصي";
        return `
          <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div>
              <span class="chip">${ICONS.file} ${f.type}</span>
              <span class="chip navy">${f.subject}</span>
              <span class="chip gold">${f.grade}</span>
              <h3 style="margin-top:8px;">${f.title}</h3>
              <p style="color:var(--muted);font-size:0.89rem;">المعلم: <strong>${f.teacherName}</strong> • ${sourceInfo}</p>
              <p style="margin-top:6px;">${f.notes || ""}</p>
            </div>
            <div class="action-row">
              <button class="btn btn-sm" onclick="openPreview('${f.id}')">${ICONS.eye} معاينة</button>
              <button class="btn btn-sm btn-navy" onclick="downloadFile('${f.id}')">${ICONS.download} تحميل</button>
              ${canDel ? `<button class="btn btn-sm btn-danger" onclick="deleteFile('${f.id}')">${ICONS.trash} حذف</button>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  window.openPreview = (id) => {
    const f = getFiles().find((x) => x.id === id);
    if (!f || !modal) return;
    currentFile = f;
    modalTitle.textContent = f.title;
    modalMeta.textContent = `المعلم: ${f.teacherName} | المادة: ${f.subject} | ${f.grade} | ${f.type}`;

    if (f.fileDataUrl && f.fileMime && f.fileMime.startsWith("image/")) {
      modalBody.innerHTML = `
        ${f.notes ? `<p style="margin-bottom:10px;"><strong>ملاحظات:</strong> ${f.notes}</p>` : ""}
        <img class="doc-media" src="${f.fileDataUrl}" alt="${f.title}" />
      `;
    } else if (f.fileDataUrl && f.fileMime === "application/pdf") {
      modalBody.innerHTML = `
        ${f.notes ? `<p style="margin-bottom:10px;"><strong>ملاحظات:</strong> ${f.notes}</p>` : ""}
        <iframe src="${f.fileDataUrl}" style="width:100%;height:420px;border:1px solid var(--border);border-radius:12px;"></iframe>
      `;
    } else {
      modalBody.innerHTML = `
        ${f.notes ? `<p style="margin-bottom:10px;"><strong>ملاحظات:</strong> ${f.notes}</p>` : ""}
        <div class="doc-preview">${f.content || f.notes || "لا يوجد محتوى نصي."}</div>
      `;
    }
    modal.classList.add("open");
  };

  window.downloadFile = (id) => {
    const f = getFiles().find((x) => x.id === id);
    if (f) triggerDownload(f);
  };

  window.deleteFile = (id) => {
    saveFiles(getFiles().filter((x) => x.id !== id));
    render();
  };

  modalDownloadBtn?.addEventListener("click", () => {
    if (currentFile) triggerDownload(currentFile);
  });

  modalPrintBtn?.addEventListener("click", () => window.print());
  closeModalBtn?.addEventListener("click", () => modal?.classList.remove("open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  searchInput?.addEventListener("input", render);
  gradeFilter?.addEventListener("change", render);
  typeFilter?.addEventListener("change", render);
  render();
}

function initTeachersPage() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  const registerForm = document.getElementById("registerForm");
  const uploadForm = document.getElementById("uploadForm");
  const editFileForm = document.getElementById("editFileForm");
  const editFileBox = document.getElementById("editFileBox");
  const cancelEditBtn = document.getElementById("cancelEditFileBtn");
  const authSection = document.getElementById("authSection");
  const teacherPortal = document.getElementById("teacherPortal");
  const activeTeacherInfo = document.getElementById("activeTeacherInfo");
  const teacherStats = document.getElementById("teacherStats");
  const myFilesList = document.getElementById("myFilesList");
  const logoutBtn = document.getElementById("logoutBtn");

  function syncUI() {
    const user = getSession();
    if (user) {
      if (authSection) authSection.style.display = "none";
      if (teacherPortal) teacherPortal.style.display = "block";
      const grades = Array.isArray(user.grades) && user.grades.length ? user.grades : SCHOOL_GRADES;
      if (activeTeacherInfo) {
        activeTeacherInfo.textContent = `${user.name} — المادة المعتمدة: ${user.subject} — المسارات الموكلة: ${grades.join(" | ")}`;
      }

      const subjField = document.getElementById("fSubject");
      if (subjField && !subjField.value.trim()) {
        subjField.value = user.subject;
      }

      const gradeSelect = document.getElementById("fGrade");
      if (gradeSelect) {
        gradeSelect.innerHTML = grades.map((g) => `<option value="${g}">${g}</option>`).join("");
      }

      renderMine(user);
    } else {
      if (authSection) authSection.style.display = "";
      if (teacherPortal) teacherPortal.style.display = "none";
    }
  }

  function renderMine(user) {
    const mine = getFiles().filter((f) => f.teacherUsername === user.username);
    if (teacherStats) {
      teacherStats.innerHTML = `${ICONS.file} إجمالي الملفات المنشورة: ${mine.length}`;
    }
    if (!myFilesList) return;

    if (!mine.length) {
      myFilesList.innerHTML = `<p style="color:var(--muted);">لم تقم بنشر أي ملفات بعد.</p>`;
      return;
    }

    myFilesList.innerHTML = mine
      .map(
        (f) => `
          <div class="panel" style="padding:16px;box-shadow:none;background:var(--surface-tint);">
            <span class="chip">${f.type}</span>
            <span class="chip navy">${f.subject}</span>
            <span class="chip gold">${f.grade}</span>
            <h4 style="margin-top:6px;color:var(--emerald-dark);">${f.title}</h4>
            <p style="font-size:0.88rem;color:var(--muted);">${f.notes || ""} ${f.fileName ? "• مرفق: " + f.fileName : ""}</p>
            <div class="action-row" style="margin-top:10px;">
              <button class="btn btn-sm btn-gold" type="button" onclick="editTeacherFile('${f.id}')">${ICONS.edit} تعديل</button>
              <button class="btn btn-sm btn-danger" type="button" onclick="deleteTeacherFile('${f.id}')">${ICONS.trash} حذف</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  window.editTeacherFile = (id) => {
    const f = getFiles().find((x) => x.id === id);
    if (!f || !editFileBox) return;
    document.getElementById("editFileId").value = f.id;
    document.getElementById("editFileTitle").value = f.title;
    document.getElementById("editFileNotes").value = f.notes || "";
    document.getElementById("editFileContent").value = f.content || "";
    editFileBox.style.display = "block";
    editFileBox.scrollIntoView({ behavior: "smooth" });
  };

  window.deleteTeacherFile = (id) => {
    const user = getSession();
    if (!user) return;
    saveFiles(getFiles().filter((x) => x.id !== id));
    if (editFileBox) editFileBox.style.display = "none";
    renderMine(user);
  };

  cancelEditBtn?.addEventListener("click", () => {
    if (editFileBox) editFileBox.style.display = "none";
  });

  editFileForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getSession();
    if (!user) return;
    const id = document.getElementById("editFileId").value;
    const title = document.getElementById("editFileTitle").value.trim();
    const notes = document.getElementById("editFileNotes").value.trim();
    const content = document.getElementById("editFileContent").value.trim();

    saveFiles(getFiles().map((x) => (x.id === id ? { ...x, title, notes, content } : x)));
    showAlert(document.getElementById("editFileMsg"), "تم حفظ التعديلات بنجاح.", true);
    renderMine(user);
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("loginUser").value.trim();
    const p = document.getElementById("loginPass").value;
    const found = getUsers().find((acc) => acc.username === u && acc.password === p);
    if (!found) {
      showAlert(document.getElementById("loginMsg"), "اسم المستخدم أو كلمة المرور غير صحيحة.", false);
      return;
    }
    setSession(found);
    syncUI();
  });

  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const subject = document.getElementById("regSubject").value.trim();
    const username = document.getElementById("regUser").value.trim();
    const password = document.getElementById("regPass").value;
    const checkedGrades = Array.from(document.querySelectorAll('input[name="regGradeOpt"]:checked')).map((el) => el.value);

    const users = getUsers();
    if (users.some((acc) => acc.username === username)) {
      showAlert(document.getElementById("regMsg"), "اسم المستخدم مستخدم مسبقاً.", false);
      return;
    }

    const newUser = {
      username,
      password,
      name,
      subject,
      grades: checkedGrades.length ? checkedGrades : SCHOOL_GRADES
    };
    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    registerForm.reset();
    showAlert(document.getElementById("regMsg"), "تم إنشاء الحساب وتسجيل الدخول بنجاح.", true);
    syncUI();
  });

  uploadForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = getSession();
    if (!user) return;

    const title = document.getElementById("fTitle").value.trim();
    const subject = (document.getElementById("fSubject")?.value || "").trim() || user.subject;
    const grade = document.getElementById("fGrade").value;
    const type = document.getElementById("fType").value;
    const notes = document.getElementById("fNotes").value.trim();
    const content = document.getElementById("fContent").value.trim();
    const file = document.getElementById("fAttachment")?.files?.[0] || null;

    let fileName = null;
    let fileMime = null;
    let fileDataUrl = null;

    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        showAlert(document.getElementById("uploadMsg"), "حجم الملف يتجاوز 4 ميجابايت.", false);
        return;
      }
      fileName = file.name;
      fileMime = file.type || "application/octet-stream";
      fileDataUrl = await readFileAsDataURL(file);
    }

    try {
      const files = getFiles();
      files.unshift({
        id: `f-${Date.now()}`,
        title,
        subject,
        grade,
        type,
        notes,
        content: content || notes || (fileName ? `مرفق: ${fileName}` : title),
        fileName,
        fileMime,
        fileDataUrl,
        teacherName: user.name,
        teacherUsername: user.username
      });
      saveFiles(files);
      uploadForm.reset();
      const subjInput = document.getElementById("fSubject");
      if (subjInput) subjInput.value = subject;
      showAlert(document.getElementById("uploadMsg"), "تم نشر الملف بنجاح.", true);
      renderMine(user);
    } catch (err) {
      showAlert(
        document.getElementById("uploadMsg"),
        "تعذر حفظ الملف؛ جرّب إزالة المرفق الكبير أو تقليل حجمه.",
        false
      );
    }
  });

  logoutBtn?.addEventListener("click", () => {
    clearSession();
    syncUI();
  });

  syncUI();
}

function initNewsPage() {
  const listEl = document.getElementById("newsList");
  if (!listEl) return;

  const searchEl = document.getElementById("newsSearch");
  const catEl = document.getElementById("newsCategory");
  const statusEl = document.getElementById("newsStatusFilter");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const adminLoginBox = document.getElementById("adminLoginBox");
  const adminPanel = document.getElementById("adminNewsPanel");
  const adminLogoutBtn = document.getElementById("adminLogoutBtn");
  const addNewsForm = document.getElementById("addNewsForm");
  const editNewsForm = document.getElementById("editNewsForm");
  const editNewsBox = document.getElementById("editNewsBox");
  const cancelEditNewsBtn = document.getElementById("cancelEditNewsBtn");
  const adminCredsForm = document.getElementById("adminCredsForm");

  function renderNews() {
    const q = (searchEl?.value || "").trim().toLowerCase();
    const cat = catEl?.value || "all";
    const st = statusEl?.value || "active";
    const items = getNews();

    const filtered = items.filter((n) => {
      const expired = isNewsExpired(n);
      if (st === "active" && expired) return false;
      if ((st === "archived" || st === "expired") && !expired) return false;
      const matchCat = cat === "all" || n.category === cat;
      const matchQ =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="panel"><p>لا توجد أخبار أو إعلانات مطابقة.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (n) => `
          <article class="panel ${n.pinned ? "featured-pin" : ""}">
            ${n.pinned ? `<span class="chip gold">${ICONS.pin} مثبت</span>` : ""}
            <span class="chip">${n.category}</span>
            <span class="chip navy">${n.date}</span>
            <h3 style="margin-top:8px;">${n.title}</h3>
            <p>${n.body}</p>
          </article>
        `
      )
      .join("");
  }

  function syncAdmin() {
    const logged = isAdminLoggedIn();
    if (adminLoginBox) adminLoginBox.style.display = logged ? "none" : "block";
    if (adminPanel) adminPanel.style.display = logged ? "block" : "none";
    if (logged && document.getElementById("newAdminUser")) {
      const acc = getAdminAccount();
      document.getElementById("newAdminUser").value = acc.username;
      const phoneInput = document.getElementById("newAdminPhone");
      if (phoneInput) phoneInput.value = acc.phone;
    }
    renderNews();
  }

  adminLoginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminUser")?.value.trim() || "";
    const p = document.getElementById("adminPass")?.value || "";
    const acc = getAdminAccount();
    if (u === acc.username && p === acc.password) {
      localStorage.setItem(ADMIN_SESSION_KEY, "true");
      sessionStorage.setItem(FULL_ADMIN_AUTH_KEY, "true");
      syncAdmin();
    } else {
      showAlert(document.getElementById("adminLoginMsg") || document.getElementById("adminMsg"), "بيانات الدخول غير صحيحة.", false);
    }
  });

  adminLogoutBtn?.addEventListener("click", () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    sessionStorage.removeItem(FULL_ADMIN_AUTH_KEY);
    syncAdmin();
  });

  addNewsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newsTitle")?.value.trim() || "";
    const category = document.getElementById("newsCatInput")?.value || "إعلان رسمي";
    const body = document.getElementById("newsBodyInput")?.value.trim() || "";
    const expiresAt = document.getElementById("newsExpiresInput")?.value || "";
    const pinned = Boolean(document.getElementById("newsPinnedInput")?.checked);
    if (!title || !body) return;

    const list = getNews();
    list.unshift({
      id: `n-${Date.now()}`,
      category,
      date: new Date().toISOString().slice(0, 10),
      expiresAt,
      pinned,
      title,
      body
    });
    saveNews(list);
    addNewsForm.reset();
    renderPinnedBanner();
    initHomePage();
    renderNews();
  });

  cancelEditNewsBtn?.addEventListener("click", () => {
    if (editNewsBox) editNewsBox.style.display = "none";
  });

  editNewsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("editNewsId")?.value;
    const title = document.getElementById("editNewsTitle")?.value.trim() || "";
    const body = document.getElementById("editNewsBody")?.value.trim() || "";
    if (!id || !title || !body) return;
    saveNews(getNews().map((item) => (item.id === id ? { ...item, title, body } : item)));
    if (editNewsBox) editNewsBox.style.display = "none";
    renderPinnedBanner();
    initHomePage();
    renderNews();
  });

  adminCredsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const current = getAdminAccount();
    const username = document.getElementById("newAdminUser")?.value.trim() || current.username;
    const phone = document.getElementById("newAdminPhone")?.value.trim() || current.phone;
    const password = document.getElementById("newAdminPass")?.value || current.password;
    saveAdminAccount({ username, phone, password });
    showAlert(document.getElementById("adminCredsMsg") || document.getElementById("credsMsg"), "تم تحديث بيانات الحساب.", true);
  });

  searchEl?.addEventListener("input", renderNews);
  catEl?.addEventListener("change", renderNews);
  statusEl?.addEventListener("change", renderNews);

  syncAdmin();
}

function initBackToTopAndFooter() {
  const authorText =
    "مدرسة القويسمة الثانوية الشاملة للبنين — إعداد الطالب كرم هاني حسين عبدالله • إعداد الطالب نعيم وسام نعيم غنايم";

  let footerEl = document.querySelector("footer");
  if (!footerEl) {
    footerEl = document.createElement("footer");
    document.body.appendChild(footerEl);
  }
  footerEl.innerHTML = `<div class="container"><p>${authorText}</p></div>`;

  if (!document.getElementById("backToTopBtn")) {
    const btn = document.createElement("button");
    btn.id = "backToTopBtn";
    btn.type = "button";
    btn.className = "back-to-top-btn";
    btn.setAttribute("aria-label", "العودة إلى الأعلى");
    btn.title = "العودة إلى الأعلى";
    btn.innerHTML = "↑";

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.body.appendChild(btn);

    const toggleBtn = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      btn.classList.toggle("show", y > 260);
    };

    window.addEventListener("scroll", toggleBtn, { passive: true });
    toggleBtn();
  }

  if (!document.getElementById("backToTopStyle")) {
    const style = document.createElement("style");
    style.id = "backToTopStyle";
    style.textContent = `
      .back-to-top-btn {
        position: fixed;
        bottom: 22px;
        left: 22px;
        width: 40px;
        height: 40px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        background: var(--navy, #0f2942);
        color: #ffffff;
        font-size: 1.15rem;
        font-weight: 800;
        line-height: 1;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(15, 41, 66, 0.22);
        opacity: 0;
        visibility: hidden;
        transform: translateY(10px);
        transition: opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease, visibility 0.2s ease;
        z-index: 999;
      }
      .back-to-top-btn.show {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }
      .back-to-top-btn:hover {
        background: var(--emerald, #0f766e);
        transform: translateY(-2px);
      }
      @media print {
        .back-to-top-btn { display: none !important; }
      }
    `;
    document.head.appendChild(style);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  renderSharedHeader();
  renderPinnedBanner();
  initShowcaseSlider();
  initHomePage();
  initFilesPage();
  initTeachersPage();
  initNewsPage();
  initBackToTopAndFooter();
});