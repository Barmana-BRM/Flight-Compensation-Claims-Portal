import React from 'react';
import { AppView, CMSContent } from '../types';
import { 
  Plane, Mail, Phone, MapPin, ExternalLink, 
  ShieldCheck, HelpCircle, Heart, Star, Sliders, Settings 
} from 'lucide-react';

interface FooterProps {
  setView: (view: AppView) => void;
  cms: CMSContent;
}

export default function Footer({ setView, cms }: FooterProps) {
  const currentYear = 1405; // Set to the current year matching local time

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 transition-colors duration-300" id="main-footer">
      {/* Top Banner with Trust */}
      <div className="border-b border-slate-800 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center gap-4 text-right">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">۱۰۰٪ قانونی و معتبر</h4>
                <p className="text-xs text-slate-400 mt-1">تیم وکلای هوانوردی پایه یک دادگستری برای احقاق حق شما</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-right">
              <div className="w-12 h-12 rounded-xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary shrink-0">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">رضایت بالای ۹۸ درصدی</h4>
                <p className="text-xs text-slate-400 mt-1">بیش از ۵,۰۰۰ پرونده موفق تاخیر و لغو پرواز</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-right">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                <Sliders className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">فاقد هرگونه ریسک مالی</h4>
                <p className="text-xs text-slate-400 mt-1">عدم دریافت کارمزد در صورت عدم موفقیت پرونده</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-primary flex items-center justify-center text-white">
                <Plane className="w-4 h-4 transform -rotate-45" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight">دادپرواز</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              سامانه هوشمند دادپرواز اولین پلتفرم تخصصی حقوقی در ایران است که به مسافران هوایی کمک می‌کند بدون درگیری با بروکراسی‌های پیچیده، خسارت قانونی خود را از شرکت‌های هواپیمایی دریافت کنند.
            </p>
            <div className="flex gap-2.5 pt-2">
              <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                <span className="text-xs font-bold font-mono">En</span>
              </div>
              <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                <span className="text-xs font-bold font-mono">Ar</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold text-white tracking-wider mb-5">دسترسی سریع</h4>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={() => setView('home')} className="hover:text-white hover:underline transition-all cursor-pointer">صفحه اصلی</button>
              </li>
              <li>
                <button onClick={() => setView('wizard')} className="hover:text-white hover:underline transition-all cursor-pointer">ثبت مشخصات بلیت</button>
              </li>
              <li>
                <button onClick={() => setView('tracker')} className="hover:text-white hover:underline transition-all cursor-pointer">پیگیری آنلاین پرونده</button>
              </li>
              <li>
                <button onClick={() => setView('articles')} className="hover:text-white hover:underline transition-all cursor-pointer">آخرین اخبار و قوانین</button>
              </li>
              <li>
                <button onClick={() => setView('faq')} className="hover:text-white hover:underline transition-all cursor-pointer">سوالات متداول (FAQ)</button>
              </li>
            </ul>
          </div>

          {/* Utility / CMS Portal */}
          <div>
            <h4 className="text-sm font-bold text-white tracking-wider mb-5">بخش‌های اداری و فنی</h4>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={() => setView('about')} className="hover:text-white hover:underline transition-all cursor-pointer">درباره ما</button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-white hover:underline transition-all cursor-pointer">تماس با ما و شعب</button>
              </li>
              <li>
                <button onClick={() => setView('terms')} className="hover:text-white hover:underline transition-all cursor-pointer">قوانین و حریم خصوصی</button>
              </li>
              <li className="pt-2">
                <button 
                  onClick={() => setView('design-system')} 
                  className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md font-semibold hover:text-white transition-all cursor-pointer"
                >
                  <Sliders className="w-3 h-3 text-brand-secondary" />
                  سیستم طراحی (Design System)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setView('admin-dashboard')} 
                  className="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 rounded-md font-semibold transition-all cursor-pointer"
                >
                  <Settings className="w-3 h-3" />
                  پنل مدیریت محتوا (CMS)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Us info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider">اطلاعات تماس</h4>
            <div className="space-y-3.5 text-xs text-slate-400">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span className="font-semibold text-slate-300">{cms.contactPhone}</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span className="hover:text-white transition-colors">{cms.contactEmail}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{cms.contactAddress}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} تمامی حقوق مادی و معنوی این سامانه متعلق به دادپرواز است.</p>
          <p className="flex items-center gap-1">
            طراحی شده با
            <Heart className="w-3.5 h-3.5 text-brand-danger fill-brand-danger inline animate-pulse" />
            توسط متخصصین طراحی حقوقی بر اساس استانداردهای بین‌المللی
          </p>
        </div>
      </div>
    </footer>
  );
}
