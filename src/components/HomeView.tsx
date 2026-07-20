import React, { useState } from 'react';
import { AppView, CMSContent } from '../types';
import { MOCK_FLIGHTS, AirlineFlight } from '../mockData';
import { 
  Plane, ArrowLeft, ShieldCheck, Scale, Cpu, 
  MessageSquare, Clock, Coins, CheckCircle, ChevronDown, 
  Search, Sparkles, BookOpen, UserCheck, Star, HelpCircle, HelpCircle as FaqIcon
} from 'lucide-react';

interface HomeViewProps {
  cms: CMSContent;
  setView: (view: AppView) => void;
  setPreloadedFlight: (flight: AirlineFlight | null) => void;
  setSelectedArticle: (id: string) => void;
}

export default function HomeView({ cms, setView, setPreloadedFlight, setSelectedArticle }: HomeViewProps) {
  // Flight Status Checker State
  const [flightSearchQuery, setFlightSearchQuery] = useState('');
  const [checkedFlight, setCheckedFlight] = useState<AirlineFlight | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Compensation Calculator State
  const [calcAirline, setCalcAirline] = useState('ماهان');
  const [calcDelay, setCalcDelay] = useState('3-4'); // hours
  const [ticketPrice, setTicketPrice] = useState(15000000); // 15 million IRR
  const [calculatedComp, setCalculatedComp] = useState<number | null>(null);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const handleFlightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!flightSearchQuery.trim()) return;

    const query = flightSearchQuery.trim().toUpperCase();
    const flight = MOCK_FLIGHTS.find(f => 
      f.flightNumber.toUpperCase().includes(query) || 
      f.airline.includes(query)
    );

    setCheckedFlight(flight || null);
    setHasSearched(true);
  };

  const calculateCompensation = (e: React.FormEvent) => {
    e.preventDefault();
    let factor = 0;
    if (calcDelay === '2-3') factor = 0.30;
    else if (calcDelay === '3-4') factor = 0.50;
    else if (calcDelay === '4+') factor = 1.00; // full price
    else if (calcDelay === 'cancelled') factor = 1.00; // full compensation + penalty

    const baseComp = ticketPrice * factor;
    // Add flat penalty rate if canceled or long delay
    const extraPenalty = (calcDelay === '4+' || calcDelay === 'cancelled') ? 5000000 : 0;
    
    setCalculatedComp(baseComp + extraPenalty);
  };

  const handleClaimPreloadedFlight = (flight: AirlineFlight) => {
    setPreloadedFlight(flight);
    setView('wizard');
  };

  return (
    <div className="space-y-20 pb-20 animate-in fade-in duration-300" id="home-view-container">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-primary/5 via-transparent to-transparent pt-12 sm:pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero text copy */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>اولین سامانه اتوماتیک جبران حقوق مسافرین پرواز</span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white leading-[1.15] tracking-tight" id="hero-heading">
                {cms.heroTitle}
              </h1>
              <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {cms.heroSubtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  id="hero-cta-btn-main"
                  onClick={() => setView('wizard')}
                  className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-4 rounded-2xl text-base font-bold shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  ثبت پرونده جدید (رایگان)
                  <ArrowLeft className="w-5 h-5 mr-1" />
                </button>
                <button
                  id="hero-tracker-btn"
                  onClick={() => setView('tracker')}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 px-8 py-4 rounded-2xl text-base font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  پیگیری پرونده‌های موجود
                </button>
              </div>

              {/* Fast Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">سازگار با قوانین:</span>
                <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  <CheckCircle className="w-4 h-4 text-brand-success" />
                  سازمان هواپیمایی کشوری
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  <CheckCircle className="w-4 h-4 text-brand-success" />
                  کنوانسیون بین‌المللی مونترال
                </div>
              </div>
            </div>

            {/* Hero Form Console (Status Checker & Compensation Calculator) */}
            <div className="lg:col-span-5">
              <div className="bg-white/80 dark:bg-slate-800/90 rounded-3xl border border-slate-200/50 dark:border-slate-700/60 card-shadow glass p-5 sm:p-7 space-y-6">
                
                {/* Tabs */}
                <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <h3 className="text-center text-xs font-bold text-slate-700 dark:text-slate-300 py-2 bg-white dark:bg-slate-800 shadow-sm rounded-xl">استعلام آنلاین پرواز</h3>
                  <h3 className="text-center text-xs font-bold text-slate-500 dark:text-slate-400 py-2 rounded-xl">تخمین‌گر خسارت</h3>
                </div>

                {/* 1. Fast flight status check */}
                <div className="space-y-4">
                  <form onSubmit={handleFlightSearch} className="space-y-3">
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400">جستجوی هوشمند شماره پرواز</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="مثال: W5-1083 یا ماهان"
                        value={flightSearchQuery}
                        onChange={(e) => setFlightSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 text-right border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        id="flight-search-input"
                      />
                      <button
                        type="submit"
                        className="absolute left-2.5 top-2 w-9 h-9 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-lg flex items-center justify-center transition-all cursor-pointer"
                        title="جستجو"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </div>
                  </form>

                  {/* Flight Status Search results */}
                  {hasSearched && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-300">
                      {checkedFlight ? (
                        <div className="space-y-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500">تاخیر ثبت‌شده</span>
                              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">پرواز {checkedFlight.flightNumber} ({checkedFlight.airline})</h4>
                            </div>
                            <span className="text-xs font-bold text-slate-500">{checkedFlight.origin} ← {checkedFlight.destination}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-xs font-semibold py-2 border-y border-slate-100 dark:border-slate-800">
                            <div>
                              <span className="block text-slate-400">ساعت مقرر:</span>
                              <span className="text-slate-700 dark:text-slate-300">{checkedFlight.scheduledTime}</span>
                            </div>
                            <div>
                              <span className="block text-slate-400">مقدار تاخیر:</span>
                              <span className="text-brand-danger font-bold">{checkedFlight.delayAmount}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <span className="block text-[10px] text-slate-400">خسارت تقریبی:</span>
                              <span className="text-xs font-bold text-brand-success">{checkedFlight.estimatedCompensation}</span>
                            </div>
                            <button
                              onClick={() => handleClaimPreloadedFlight(checkedFlight)}
                              className="px-4 py-2 bg-brand-success hover:bg-brand-success/90 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              ثبت خسارت این پرواز
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-2">
                          <p className="text-xs font-bold text-brand-danger">پروازی با این مشخصات در سیستم یافت نشد.</p>
                          <p className="text-[11px] text-slate-400 mt-1">با این حال، می‌توانید ثبت درخواست را ادامه دهید تا به صورت دستی بررسی شود.</p>
                          <button
                            onClick={() => setView('wizard')}
                            className="mt-3 px-4 py-2 bg-brand-primary text-white rounded-xl text-xs font-bold hover:bg-brand-primary/95 transition-all inline-flex items-center gap-1"
                          >
                            ثبت درخواست دستی
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {!hasSearched && (
                    <div className="space-y-2">
                      <span className="block text-[11px] font-bold text-slate-400">پروازهای پرتأخیر امروز (بررسی سریع):</span>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        {MOCK_FLIGHTS.slice(0, 4).map((f) => (
                          <button
                            key={f.flightNumber}
                            onClick={() => {
                              setFlightSearchQuery(f.flightNumber);
                              setCheckedFlight(f);
                              setHasSearched(true);
                            }}
                            className="p-2 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-right border border-slate-100 dark:border-slate-800 transition-all cursor-pointer"
                          >
                            <span className="block font-bold text-slate-800 dark:text-slate-200">{f.flightNumber}</span>
                            <span className="block text-[10px] text-slate-400 mt-0.5">{f.airline} - {f.status === 'cancelled' ? 'ابطال' : 'تاخیر'}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Interactive Quick Compensation Calculator Form */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5">
                    <Coins className="w-4 h-4 text-brand-secondary" />
                    محاسبه‌گر میزان غرامت طبق قوانین
                  </h4>
                  <form onSubmit={calculateCompensation} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">نوع تاخیر</label>
                        <select
                          value={calcDelay}
                          onChange={(e) => setCalcDelay(e.target.value)}
                          className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none"
                        >
                          <option value="2-3">۲ تا ۳ ساعت تاخیر</option>
                          <option value="3-4">۳ تا ۴ ساعت تاخیر</option>
                          <option value="4+">بیش از ۴ ساعت تاخیر</option>
                          <option value="cancelled">ابطال کامل پرواز</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 mb-1">قیمت بلیت (تومان)</label>
                        <input
                          type="number"
                          value={ticketPrice / 10} // Display in Tomans for clarity to Iranian users
                          onChange={(e) => setTicketPrice(Number(e.target.value) * 10)}
                          placeholder="مثال: ۱,۵۰۰,۰۰۰"
                          className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-left focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                    >
                      محاسبه غرامت قانونی من
                    </button>
                  </form>

                  {calculatedComp !== null && (
                    <div className="mt-3 p-3 rounded-xl bg-brand-primary/5 dark:bg-brand-primary/10 border border-brand-primary/10 flex justify-between items-center animate-in fade-in duration-200">
                      <div>
                        <span className="block text-[10px] text-slate-400">مبلغ غرامت تخمینی:</span>
                        <span className="text-sm font-extrabold text-brand-primary">
                          {(calculatedComp / 10).toLocaleString('fa-IR')} تومان
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-brand-success bg-brand-success/10 px-2 py-0.5 rounded-md">
                        تا {(calculatedComp / ticketPrice * 100).toFixed(0)}٪ ارزش بلیت
                      </span>
                    </div>
                  )}
                </div>

                {/* AI OCR Promo Callout */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between bg-brand-primary/5 dark:bg-brand-primary/10 rounded-2xl p-3 border border-brand-primary/10">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-black text-slate-800 dark:text-white leading-tight">اسکن هوشمند بلیت (AI OCR)</span>
                      <span className="block text-[9px] text-slate-500">خودکار پر کردن فرم با اسکن بلیت</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setView('ocr')}
                    className="px-2.5 py-1.5 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1"
                  >
                    شروع اسکن
                    <ArrowLeft className="w-3 h-3" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Stats Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 rounded-full filter blur-3xl opacity-30 animate-pulse-slow"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {cms.stats.map((stat) => (
              <div key={stat.id} className="text-center space-y-2">
                <span className="block text-2xl sm:text-4xl font-black text-brand-primary">{stat.value}</span>
                <span className="block text-xs sm:text-sm text-slate-400 font-bold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Benefits / Services Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/5 px-3 py-1.5 rounded-full">چرا دادپرواز؟</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">ساده‌ترین راه برای زنده کردن حقوق پروازی شما</h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">تعهد ما شفافیت، پیگیری مستمر و کارآیی بالا است تا در کمترین زمان ممکن خسارت مسافران را اخذ کنیم.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cms.benefits.map((b) => (
            <div key={b.id} className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 card-shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/5 dark:bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  {b.iconName === 'ShieldCheck' && <ShieldCheck className="w-6 h-6" />}
                  {b.iconName === 'Scale' && <Scale className="w-6 h-6" />}
                  {b.iconName === 'Cpu' && <Cpu className="w-6 h-6" />}
                  {b.iconName === 'MessageSquare' && <MessageSquare className="w-6 h-6" />}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{b.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Timeline Step Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-slate-50 dark:bg-slate-800/20 rounded-3xl border border-slate-100 dark:border-slate-800/60">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">مراحل گام به گام تا دریافت خسارت</h2>
          <p className="text-xs sm:text-sm text-slate-500">مراحل ما شفاف است و در هر لحظه پیشرفت پرونده خود را خواهید دید.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Decorative connector line on desktop */}
          <div className="hidden md:block absolute top-10 left-16 right-16 h-0.5 bg-slate-200 dark:bg-slate-700 z-0"></div>
          
          {cms.steps.map((step, idx) => (
            <div key={step.id} className="text-center space-y-4 relative z-10 group">
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-extrabold mx-auto shadow-lg shadow-brand-primary/20 group-hover:scale-110 transition-transform duration-300">
                {step.number}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{step.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-4">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. User Reviews & Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-brand-secondary bg-brand-secondary/10 px-3 py-1.5 rounded-full">نظرات مسافران</span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">مسافرانی که غرامت خود را دریافت کردند</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cms.reviews.map((rev) => (
            <div key={rev.id} className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 card-shadow flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic">« {rev.comment} »</p>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-50 dark:border-slate-700/40">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div className="text-right">
                  <span className="block text-xs font-bold text-slate-900 dark:text-white">{rev.name}</span>
                  <span className="block text-[10px] text-slate-400 font-medium mt-0.5">{rev.flight}</span>
                  <span className="inline-block text-[9px] font-bold text-brand-success bg-brand-success/5 px-1.5 py-0.5 rounded mt-1">مبلغ دریافتی: {rev.amount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Dynamic FAQ list accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-10">
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">پاسخ به سوالات متداول مسافران</h2>
          <p className="text-xs text-slate-500">اگر سوالی در ذهن دارید، احتمالاً پاسخ آن را در زیر پیدا خواهید کرد.</p>
        </div>

        <div className="space-y-3.5" id="homepage-faq-list">
          {cms.faqs.slice(0, 4).map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/50 dark:border-slate-700/60 card-shadow overflow-hidden transition-all duration-300 hover:border-brand-primary/30">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between p-5 text-right font-bold text-slate-800 dark:text-white text-sm focus:outline-none cursor-pointer"
                  id={`faq-btn-${faq.id}`}
                >
                  <span className="flex items-center gap-3">
                    <FaqIcon className="w-4 h-4 text-brand-primary shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="p-5 pt-0 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-700/50 animate-in slide-in-from-top-2 duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-6">
          <button
            onClick={() => setView('faq')}
            className="text-xs font-bold text-brand-primary hover:underline"
          >
            مشاهده تمام سوالات متداول ←
          </button>
        </div>
      </section>

      {/* 7. Articles & News List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div className="text-right space-y-2">
            <span className="text-xs font-bold text-brand-primary bg-brand-primary/5 px-3 py-1.5 rounded-full">آموزش و آگاهی</span>
            <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">دانشنامه حقوق مسافرین و اخبار پروازی</h2>
          </div>
          <button
            onClick={() => setView('articles')}
            className="text-xs font-bold text-brand-primary hover:underline hidden sm:block"
          >
            مشاهده همه مقالات ←
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cms.articles.map((art) => (
            <div key={art.id} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/50 dark:border-slate-700/60 card-shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded bg-black/55 text-white backdrop-blur-sm">{art.category}</span>
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug line-clamp-2">{art.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed font-medium">{art.summary}</p>
                </div>
              </div>
              <div className="p-5 pt-0 flex items-center justify-between text-[11px] font-semibold text-slate-400 border-t border-slate-50 dark:border-slate-700/40 mt-4">
                <span>{art.date}</span>
                <button
                  onClick={() => {
                    setSelectedArticle(art.id);
                    setView('article-detail');
                  }}
                  className="text-brand-primary hover:underline font-bold"
                >
                  ادامه مطلب ←
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Elegant CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-primary to-blue-600 rounded-3xl p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold">پروازی داشته‌اید که دچار تاخیر یا لغو شده است؟</h2>
            <p className="text-sm text-blue-100 leading-relaxed font-medium">پرونده شما در کمتر از ۵ دقیقه ثبت می‌شود و در تمامی مراحل وکلای ما عهده‌دار کار خواهند بود. بدون پیش‌پرداخت، پرداخت حق‌الوکاله تنها پس از اخذ خسارت.</p>
            <div className="pt-2">
              <button
                onClick={() => setView('wizard')}
                className="px-8 py-4 bg-white text-brand-primary hover:bg-slate-50 rounded-2xl text-base font-bold shadow-xl shadow-brand-primary/20 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
              >
                شروع فوری ثبت خسارت
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
