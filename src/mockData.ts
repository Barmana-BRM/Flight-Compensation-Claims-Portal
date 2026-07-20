import { CMSContent, ClaimData, FAQItem, ArticleItem } from './types';

export const INITIAL_CMS_CONTENT: CMSContent = {
  heroTitle: "حقوق پروازی خود را دریافت کنید",
  heroSubtitle: "آیا پرواز شما با تاخیر، لغو یا ابطال مواجه شده است؟ بر اساس قوانین هوانوردی، شما مستحق دریافت تا سقف ۲۰۰ میلیون ریال خسارت نقدی هستید. ما تمام مراحل حقوقی را برای شما انجام می‌دهیم.",
  heroCtaText: "استعلام سریع خسارت",
  
  stats: [
    { id: "stat-1", value: "۹۸٪", label: "پرونده‌های موفق", iconName: "CheckCircle" },
    { id: "stat-2", value: "۱۴+", label: "ایرلاین تحت پوشش", iconName: "Plane" },
    { id: "stat-3", value: "۴۵ میلیارد", label: "ریال خسارت دریافتی", iconName: "Coins" },
    { id: "stat-4", value: "کمتر از ۵ دقیقه", label: "زمان ثبت درخواست", iconName: "Clock" }
  ],
  
  benefits: [
    {
      id: "benefit-1",
      title: "بدون ریسک مالی (فرمول موفقیت)",
      description: "ما هیچ هزینه اولیه‌ای دریافت نمی‌کنیم. کارمزد ما تنها در صورت موفقیت پرونده و دریافت خسارت از ایرلاین کسر خواهد شد.",
      iconName: "ShieldCheck"
    },
    {
      id: "benefit-2",
      title: "پیگیری کاملاً حقوقی و خودکار",
      description: "تیم حقوقی متخصص ما صفر تا صد مکاتبات، شکایات و پیگیری قضایی را با ایرلاین‌ها به عهده می‌گیرد.",
      iconName: "Scale"
    },
    {
      id: "benefit-3",
      title: "سیستم هوشمند هوش مصنوعی (OCR)",
      description: "تنها با آپلود تصویر بلیت، سیستم هوشمند ما اطلاعات پرواز را استخراج کرده و فرم شما را تکمیل می‌کند.",
      iconName: "Cpu"
    },
    {
      id: "benefit-4",
      title: "پشتیبانی و شفافیت کامل",
      description: "در هر لحظه می‌توانید وضعیت پرونده خود را با کد رهگیری به صورت آنلاین در قالب خط زمان پیشرفت مشاهده کنید.",
      iconName: "MessageSquare"
    }
  ],
  
  steps: [
    { id: "step-1", number: 1, title: "استعلام و ثبت مشخصات", description: "اطلاعات بلیت و مشخصات مسافر را در کمتر از ۵ دقیقه ثبت کنید." },
    { id: "step-2", number: 2, title: "بررسی و پردازش اولیه", description: "کارشناسان حقوقی ما صحت پرواز و میزان تاخیر را با مراجع رسمی مطابقت می‌دهند." },
    { id: "step-3", number: 3, title: "اقدام حقوقی علیه ایرلاین", description: "شکایت رسمی تنظیم شده و پیگیری‌های قانونی با شرکت هواپیمایی آغاز می‌شود." },
    { id: "step-4", number: 4, title: "واریز خسارت به حساب شما", description: "پس از اخذ خسارت، مبلغ به سرعت به شماره شبای ثبت شده شما واریز می‌گردد." }
  ],
  
  reviews: [
    {
      id: "rev-1",
      name: "امیرحسین رضایی",
      flight: "پرواز تهران-مشهد (ماهان)",
      amount: "۱۲,۰۰۰,۰۰۰ ریال",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      comment: "پرواز من ۵ ساعت تاخیر داشت و فکر نمی‌کردم بشه خسارتی گرفت. اما با کمک این سامانه بدون هیچ دردسری خسارت به حسابم واریز شد. کارمزدشون هم خیلی منصفانه بود.",
      rating: 5
    },
    {
      id: "rev-2",
      name: "سارا احمدی",
      flight: "پرواز شیراز-تهران (ایران‌ایر)",
      amount: "۱۸,۵۰۰,۰۰۰ ریال",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
      comment: "پرواز رفت من کلا لغو شد و مجبور شدم بلیت گرون‌تری بخرم. بعد از ثبت مدارک اینجا، کل مابه‌التفاوت و خسارت لغوی رو برام زنده کردن. واقعا ممنونم از تیم خوبتون.",
      rating: 5
    },
    {
      id: "rev-3",
      name: "محمد کریمی",
      flight: "پرواز اصفهان-کیش (کیش‌ایر)",
      amount: "۱۰,۰۰۰,۰۰۰ ریال",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      comment: "سرعت عمل سیستم فوق‌العاده است. آپلود بلیت و خوندن اطلاعات با هوش مصنوعی عالی کار کرد. در کل ۲ ماه طول کشید تا پول واریز بشه ولی ارزشش رو داشت.",
      rating: 4
    }
  ],
  
  faqs: [
    {
      id: "faq-1",
      question: "مبلغ خسارت چقدر است و چگونه محاسبه می‌شود؟",
      answer: "میزان خسارت بر اساس آیین‌نامه حقوق مسافر سازمان هواپیمایی کشوری تعیین می‌شود. برای تاخیرهای بالای ۲ ساعت تا ۵۰٪ ارزش بلیت، و برای تاخیرهای بالای ۴ ساعت یا ابطال پرواز، تا ۱۰۰٪ مبلغ بلیت به همراه جریمه‌های قانونی تعلق می‌گیرد.",
      category: "general"
    },
    {
      id: "faq-2",
      question: "آیا برای ثبت شکایت هزینه‌ای باید پرداخت کنم؟",
      answer: "خیر، ثبت درخواست و بررسی اولیه کاملاً رایگان است. ما بر اساس اصل «پرداخت فقط در صورت موفقیت» کار می‌کنیم؛ یعنی تنها در صورتی که خسارت را بگیریم، کارمزد ما کسر می‌شود. در غیر این صورت هیچ هزینه‌ای پرداخت نمی‌کنید.",
      category: "pricing"
    },
    {
      id: "faq-3",
      question: "پیگیری پرونده چقدر زمان می‌برد؟",
      answer: "معمولاً فرآیند مذاکره با ایرلاین و اخذ تاییدیه پرداخت بین ۳ تا ۸ هفته زمان می‌برد. در موارد خاص که نیاز به ارجاع به کمیسیون‌های هواپیمایی باشد ممکن است بیشتر طول بکشد.",
      category: "process"
    },
    {
      id: "faq-4",
      question: "چه مدارکی برای ثبت درخواست نیاز است؟",
      answer: "تنها تصویر بلیت پرواز (یا فایل PDF آن) به همراه کارت پرواز (در صورت وجود تاخیر پس از گیت) و کارت ملی مسافر کافی است.",
      category: "documents"
    }
  ],
  
  articles: [
    {
      id: "art-1",
      title: "حقوق مسافر در تاخیرهای پروازی؛ هر آنچه که باید بدانید",
      summary: "آشنایی با آیین‌نامه سازمان هواپیمایی کشوری درباره تاخیرهای پروازی و تعهدات شرکت‌های هواپیمایی در قبال مسافران.",
      content: "تاخیرهای پروازی یکی از دغدغه‌های همیشگی مسافران است. طبق قوانین سازمان هواپیمایی کشوری، اگر تاخیر پرواز بیش از ۲ ساعت باشد، شرکت هواپیمایی موظف به پذیرایی مناسب، امکان تماس تلفنی و در صورت تمایل مسافر، استرداد کامل وجه بلیت بدون جریمه است. در تاخیرهای بیش از ۴ ساعت، ایرلاین باید علاوه بر استرداد یا جایگزینی پرواز، خسارت قانونی مصوب را پرداخت نماید. آشنایی با این قوانین به شما کمک می‌کند تا در فرودگاه مطالبه‌گر حقوق خود باشید.",
      category: "قوانین",
      readTime: "۵ دقیقه",
      date: "۱۴۰۵/۰۴/۱۰",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=600",
      author: "علی کریمی (حقوقدان هوانوردی)"
    },
    {
      id: "art-2",
      title: "تفاوت ابطال پرواز با لغو پرواز و نحوه دریافت خسارت مضاعف",
      summary: "چگونه در صورت لغو ناگهانی پرواز قبل از سفر، بلیت جایگزین رایگان یا خسارت نقدی دریافت کنیم؟",
      content: "ابطال پرواز شرایط متفاوتی نسبت به تاخیر دارد. اگر شرکت هواپیمایی کمتر از یک هفته مانده به پرواز آن را باطل کند، موظف به پرداخت خسارت جریمه به مسافر است. این خسارت بسته به زمان اطلاع‌رسانی از ۳۰٪ تا ۱۰۰٪ مبلغ بلیت متغیر است. همچنین مسافر حق دارد بین دریافت کامل وجه بلیت یا دریافت صندلی در اولین پرواز مشابه بدون پرداخت مابه‌التفاوت انتخاب کند. در این مقاله فرمول‌های طلایی شکایت موفق را بررسی می‌کنیم.",
      category: "آموزشی",
      readTime: "۷ دقیقه",
      date: "۱۴۰۵/۰۳/۲۵",
      image: "https://images.unsplash.com/photo-1483450388369-9ed95738483c?auto=format&fit=crop&q=80&w=600",
      author: "زهرا محمدی"
    },
    {
      id: "art-3",
      title: "راهنمای گام به گام دریافت خسارت گم شدن یا آسیب به چمدان",
      summary: "اگر چمدان شما در مقصد تحویل داده نشد یا آسیب دیده بود، چه اقداماتی باید انجام دهید و سقف خسارت چقدر است؟",
      content: "گم شدن یا آسیب‌دیدگی اثاثیه مسافر مشمول معاهده بین‌المللی ورشو یا مونترال است. بلافاصله پس از متوجه شدن عدم وصول چمدان در سالن ترانزیت، باید به دفتر خدمات بار ایرلاین مراجعه کرده و فرم PIR (گزارش عدم تطابق اثاثیه) را پر کنید. عدم تکمیل این فرم در فرودگاه به معنای تحویل سالم چمدان تلقی شده و شکایت بعدی را غیرممکن می‌کند. ایرلاین موظف است تا سقف مشخصی بابت هر کیلوگرم بار گم شده به شما غرامت بپردازد.",
      category: "حقوق مسافر",
      readTime: "۴ دقیقه",
      date: "۱۴۰۵/۰۲/۱۵",
      image: "https://images.unsplash.com/photo-1569074187119-c87815b476da?auto=format&fit=crop&q=80&w=600",
      author: "تیم حقوقی سامانه"
    }
  ],
  
  aboutText: "سامانه هوشمند دریافت خسارت پرواز با بهره‌گیری از تیمی از وکلای مجرب صنعت هوانوردی و کارشناسان فناوری، با هدف احقاق حقوق مسافرین تاسیس شده است. ما بر این باوریم که فرآیند پیگیری حقوق باید ساده، سریع و بدون هزینه‌های گزاف دادرسی باشد. تا امروز توانسته‌ایم بیش از هزاران پرونده موفق را به سرانجام برسانیم.",
  termsText: "استفاده از خدمات این سامانه منوط به پذیرش شرایط زیر است: ۱. اطلاعات ارائه شده باید کاملاً با مدارک هویتی و بلیت منطبق باشد. ۲. کارمزد سامانه معادل ۲۵٪ از کل مبلغ وصول شده خسارت بوده و تنها پس از واریز خسارت توسط ایرلاین کسر می‌شود. ۳. کاربر وکالت پیگیری اداری و حقوقی پرونده مذکور را به این سامانه اعطا می‌نماید.",
  contactEmail: "support@flightclaim.ir",
  contactPhone: "۰۲۱-۹۱۰۱۰۰۰۰",
  contactAddress: "تهران، بلوار فرودگاه مهرآباد، ساختمان خدمات پروازی، طبقه ۳"
};

// Simulated airline flight schedules for checking
export interface AirlineFlight {
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  scheduledTime: string;
  status: 'delayed' | 'cancelled' | 'on_time';
  delayAmount: string;
  estimatedCompensation: string;
}

export const MOCK_FLIGHTS: AirlineFlight[] = [
  { flightNumber: "W5-1083", airline: "ماهان", origin: "تهران (THR)", destination: "مشهد (MHD)", scheduledTime: "۰۸:۳۰", status: "delayed", delayAmount: "۴ ساعت و ۱۵ دقیقه", estimatedCompensation: "۱۵,۰۰۰,۰۰۰ ریال" },
  { flightNumber: "IR-453", airline: "ایران‌ایر", origin: "شیراز (SYZ)", destination: "تهران (THR)", scheduledTime: "۱۴:۰۰", status: "cancelled", delayAmount: "ابطال کامل پرواز", estimatedCompensation: "۲۲,۰۰۰,۰۰۰ ریال" },
  { flightNumber: "QB-1202", airline: "قشم‌ایر", origin: "تهران (THR)", destination: "کیش (KIH)", scheduledTime: "۱۷:۴۵", status: "delayed", delayAmount: "۳ ساعت و ۳۰ دقیقه", estimatedCompensation: "۱۲,۵۰۰,۰۰۰ ریال" },
  { flightNumber: "EP-8051", airline: "آسمان", origin: "اصفهان (IFN)", destination: "مشهد (MHD)", scheduledTime: "۱۱:۱۵", status: "on_time", delayAmount: "بدون تاخیر (۰ دقیقه)", estimatedCompensation: "۰ ریال (عدم شمول خسارت)" },
  { flightNumber: "Y9-624", airline: "پویا پرواز", origin: "تبریز (TBZ)", destination: "تهران (THR)", scheduledTime: "۱۹:۳۰", status: "delayed", delayAmount: "۵ ساعت", estimatedCompensation: "۱۸,۰۰۰,۰۰۰ ریال" }
];

// Helper functions for state storage
export function getStoredCMS(): CMSContent {
  const data = localStorage.getItem('flight_compensation_cms');
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      return INITIAL_CMS_CONTENT;
    }
  }
  return INITIAL_CMS_CONTENT;
}

export function saveStoredCMS(cms: CMSContent): void {
  localStorage.setItem('flight_compensation_cms', JSON.stringify(cms));
}

export function getStoredClaims(): ClaimData[] {
  const data = localStorage.getItem('flight_compensation_claims');
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  }
  
  // Seed with 1 mock claim for tracking showcase
  const defaultClaims: ClaimData[] = [
    {
      id: "claim-test",
      trackingCode: "FC-984310",
      status: "reviewing",
      createdAt: "۱۴۰۵/۰۴/۰۲",
      firstName: "پوریا",
      lastName: "منتظری",
      nationalId: "۰۰۱۲۳۴۵۶۷۸",
      mobile: "۰۹۱۲۳۴۵۶۷۸۹",
      email: "pooria@example.com",
      iban: "IR120120000000001234567890",
      flightNumber: "W5-1083",
      airline: "ماهان",
      flightDate: "۱۴۰۵/۰۴/۰۱",
      flightTime: "۰۸:۳۰",
      origin: "تهران",
      destination: "مشهد",
      delayDuration: "۴ ساعت",
      ticketNumber: "8319023405",
      ticketFile: { name: "ticket_mahan_thr_mhd.jpg", size: "۲۴۰ کیلوبایت" },
      ocrExtracted: true,
      ocrScore: 95
    }
  ];
  localStorage.setItem('flight_compensation_claims', JSON.stringify(defaultClaims));
  return defaultClaims;
}

export function saveStoredClaims(claims: ClaimData[]): void {
  localStorage.setItem('flight_compensation_claims', JSON.stringify(claims));
}
