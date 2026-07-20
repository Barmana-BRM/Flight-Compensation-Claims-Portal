import React from 'react';
import { 
  Plane, Palette, Type, Layers, LayoutGrid, CheckCircle2, 
  HelpCircle, Sliders, Bell, Sparkles, User, FileText, ChevronLeft
} from 'lucide-react';

export default function DesignSystem() {
  const colors = [
    { name: "Primary (برند اصلی)", hex: "#0B63F6", desc: "رنگ دکمه‌های اصلی و برندینج هوایی", bgClass: "bg-brand-primary" },
    { name: "Secondary (فرعی)", hex: "#14B8A6", desc: "اکسنت‌ها و آیکون‌های کمکی", bgClass: "bg-brand-secondary" },
    { name: "Success (موفقیت)", hex: "#22C55E", desc: "واریز غرامت و تاییدیه مدارک", bgClass: "bg-brand-success" },
    { name: "Warning (هشدار)", hex: "#F59E0B", desc: "تاخیر و ارجاع کارشناسی پرونده", bgClass: "bg-brand-warning" },
    { name: "Danger (خطا/مردود)", hex: "#EF4444", desc: "مردود شدن پرونده یا ابطال", bgClass: "bg-brand-danger" },
    { name: "Background (پس‌زمینه)", hex: "#F8FAFC", desc: "کف بستر اپلیکیشن و وب‌سایت", bgClass: "bg-brand-bg border border-slate-200" },
    { name: "Surface (کارتی)", hex: "#FFFFFF", desc: "بخش رویی کارت‌ها و ماژول‌ها", bgClass: "bg-brand-surface border border-slate-200" },
    { name: "Text (متن اصلی)", hex: "#0F172A", desc: "هدینگ‌ها و متون سنگین فارسی", bgClass: "bg-brand-text" },
  ];

  const typography = [
    { scale: "Heading 1", size: "36px - 48px", weight: "Black (900)", usage: "عنوان اصلی هیروی خانه", class: "text-3xl sm:text-4xl font-black text-slate-900 dark:text-white" },
    { scale: "Heading 2", size: "24px - 32px", weight: "ExtraBold (800)", usage: "هدینگ بخش‌های خدماتی", class: "text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white" },
    { scale: "Heading 3", size: "18px - 20px", weight: "Bold (700)", usage: "عنوان کارتها و آکوردئون‌ها", class: "text-base sm:text-lg font-bold text-slate-900 dark:text-white" },
    { scale: "Body Text", size: "14px - 16px", weight: "Medium / Regular", usage: "توضیحات متنی و مقالات وبلاگ", class: "text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed" },
    { scale: "Caption & Mini", size: "11px - 12px", weight: "Bold / SemiBold", usage: "بزج‌های وضعیت و جزئیات بلیت", class: "text-[10px] sm:text-xs text-slate-400 font-bold" },
  ];

  const shadows = [
    { name: "Shadow Light (هم‌سطح)", class: "shadow-sm border border-slate-100 dark:border-slate-800", desc: "استفاده در آکوردئون‌ها و منوها" },
    { name: "Shadow Medium (کارت اصلی)", class: "shadow-md border border-slate-100 dark:border-slate-800", desc: "استفاده در کارتهای ویژگی‌ها و مقالات" },
    { name: "Shadow Large (شناور/ویزارد)", class: "shadow-xl border border-slate-100 dark:border-slate-700/60", desc: "فرم ویزارد ثبت اطلاعات و مداک" },
    { name: "Shadow Glowing (اکتیو)", class: "shadow-lg shadow-brand-primary/15 border border-brand-primary/20", desc: "دکمه‌های CTA متحرک و بارز" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-in fade-in duration-300" id="design-system-container">
      
      {/* Design System Header */}
      <div className="text-right space-y-3 mb-12 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs font-bold rounded-full">
          <Palette className="w-3.5 h-3.5" />
          <span>مستندات طراح محصول دادپرواز</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">سیستم طراحی محصول (Design System)</h1>
        <p className="text-sm text-slate-500">مجموعه توکن‌های یکپارچه و قوانین استایل‌دهی جهت توسعه رابط‌های کاربری هماهنگ، واکنش‌گرا و مدرن.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT BAR: Index / Intro */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 p-5 shadow-sm space-y-4 text-right">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">فهرست توکن‌ها</h3>
            <ul className="space-y-3 text-xs font-bold text-slate-600 dark:text-slate-300">
              <li className="text-brand-primary">۱. رنگ‌بندی (Color Tokens)</li>
              <li>۲. تایپوگرافی (Typography Scale)</li>
              <li>۳. سایه‌ها (Elevation & Shadow)</li>
              <li>۴. گوشه‌ها (Border Radius)</li>
              <li>۵. فواصل و گرید (Spacing System)</li>
              <li>۶. دکمه‌ها و عناصر تعاملی</li>
            </ul>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm text-right space-y-3 text-xs">
            <h4 className="font-extrabold text-brand-secondary flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              تطبیق با وب فارسی (RTL)
            </h4>
            <p className="text-slate-400 leading-relaxed font-medium">تمامی فواصل و چینش‌ها بر اساس جهت نوشتاری راست‌به‌چپ (RTL) و با تکیه بر فونت استاندارد Vazirmatn پیاده‌سازی شده‌اند.</p>
          </div>
        </div>

        {/* RIGHT BAR: Visual Showcase of tokens */}
        <div className="lg:col-span-9 space-y-12">
          
          {/* 1. Color Palette Showcase */}
          <section className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-brand-primary flex items-center justify-center text-white text-xs">۱</span>
              توکن‌های رنگی (Color Tokens)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {colors.map((c, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 p-4 shadow-sm flex flex-col justify-between h-36">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${c.bgClass}`}></div>
                    <div className="text-right">
                      <span className="block text-xs font-extrabold text-slate-900 dark:text-white">{c.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{c.hex}</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium mt-4">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Typography showcase */}
          <section className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-brand-primary flex items-center justify-center text-white text-xs">۲</span>
              سیستم تایپوگرافی (Typography Scale)
            </h3>
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-6 shadow-sm space-y-6 text-right">
              {typography.map((t, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3 border-b border-slate-100 dark:border-slate-700/30 last:border-0">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 block font-bold">{t.scale} — {t.size} ({t.weight})</span>
                    <span className="block text-[11px] text-slate-500 font-medium">{t.usage}</span>
                  </div>
                  <div className={`${t.class} max-w-sm overflow-hidden text-ellipsis whitespace-nowrap`}>
                    سامانه هوشمند دریافت خسارت پرواز
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Shadow system */}
          <section className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-brand-primary flex items-center justify-center text-white text-xs">۳</span>
              سایه و سطوح (Shadow & Elevation)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {shadows.map((sh, idx) => (
                <div key={idx} className={`bg-white dark:bg-slate-800 rounded-2xl p-4 flex flex-col justify-between h-32 ${sh.class}`}>
                  <span className="text-xs font-extrabold text-slate-800 dark:text-white">{sh.name}</span>
                  <p className="text-[10px] text-slate-400 font-medium leading-normal">{sh.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Interactive Components Kit Showcase */}
          <section className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-brand-primary flex items-center justify-center text-white text-xs">۴</span>
              دکمه‌ها و تعاملات (Buttons Kit)
            </h3>
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-6 shadow-sm space-y-6">
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer">
                  دکمه اصلی (Primary)
                </button>
                <button className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer">
                  دکمه خاکستری (Neutral)
                </button>
                <button className="px-4 py-2.5 bg-brand-success hover:bg-brand-success/90 text-white rounded-xl text-xs font-bold transition-all cursor-pointer">
                  موفقیت (Success)
                </button>
                <button className="px-4 py-2.5 bg-brand-danger hover:bg-brand-danger/90 text-white rounded-xl text-xs font-bold transition-all cursor-pointer">
                  خطا (Danger)
                </button>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs text-slate-500 font-semibold">
                <span>سازگاری دکمه‌ها با هاور و حالت غیرفعال (Disabled)</span>
                <button disabled className="px-4 py-2.5 bg-slate-200 text-slate-400 rounded-xl text-xs font-bold cursor-not-allowed">
                  دکمه غیرفعال
                </button>
              </div>

            </div>
          </section>

        </div>

      </div>

    </div>
  );
}
