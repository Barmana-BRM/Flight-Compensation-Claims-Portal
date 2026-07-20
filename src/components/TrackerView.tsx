import React, { useState } from 'react';
import { ClaimData } from '../types';
import { getStoredClaims } from '../mockData';
import { 
  Search, ShieldCheck, Clock, FileText, CheckCircle2, 
  ChevronRight, ArrowLeft, Printer, RefreshCw, AlertCircle, Calendar, Sparkles
} from 'lucide-react';

interface TrackerViewProps {
  claims: ClaimData[];
  addToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function TrackerView({ claims, addToast }: TrackerViewProps) {
  const [trackingCode, setTrackingCode] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [activeClaim, setActiveClaim] = useState<ClaimData | null>(null);
  const [searched, setSearched] = useState(false);

  // One-click demo credentials loader
  const loadDemoClaim = () => {
    setTrackingCode('FC-984310');
    setNationalId('۰۰۱۲۳۴۵۶۷۸');
    addToast("مشخصات پرونده نمونه با موفقیت وارد شد. دکمه جستجو را کلیک کنید.", "info");
  };

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim() || !nationalId.trim()) {
      addToast("لطفاً هم کد رهگیری و هم کد ملی را وارد نمایید.", "error");
      return;
    }

    const cleanedCode = trackingCode.trim().toUpperCase();
    const cleanedId = nationalId.trim().replace(/\D/g, ''); // strip spaces and persians

    // Query in state claims
    const claim = claims.find(c => 
      c.trackingCode?.toUpperCase() === cleanedCode && 
      c.nationalId.replace(/\D/g, '') === cleanedId
    );

    if (claim) {
      setActiveClaim(claim);
      addToast("پرونده مورد نظر با موفقیت یافت شد.", "success");
    } else {
      setActiveClaim(null);
      addToast("پرونده‌ای با این مشخصات یافت نشد. صحت کد رهگیری و کد ملی را بررسی کنید.", "error");
    }
    setSearched(true);
  };

  // Helper to determine status order
  const getStatusStage = (status: ClaimData['status']) => {
    switch (status) {
      case 'submitted': return 1;
      case 'reviewing': return 2;
      case 'legal_process': return 3;
      case 'approved': return 4;
      case 'paid': return 5;
      case 'rejected': return 0;
      default: return 1;
    }
  };

  const stages = [
    { title: "ثبت اولیه پرونده", desc: "اطلاعات پرواز و مدارک بلیت در سامانه ثبت گردیده است." },
    { title: "بررسی کارشناسی مدارک", desc: "کارشناسان حقوقی صحت تاخیر پرواز و تطابق مدارک را بررسی می‌کنند." },
    { title: "اقدام حقوقی و مذاکرات", desc: "تیم وکلا لوایح قانونی را به هواپیمایی و مراجع قضایی تقدیم نموده‌اند." },
    { title: "تأیید خسارت توسط ایرلاین", desc: "ایرلاین پرداخت خسارت را تایید کرده و مبلغ در صف تسویه مالی قرار دارد." },
    { title: "واریز غرامت به حساب مسافر", desc: "خسارت دریافتی پس از کسر کارمزد به شماره شبای مسافر واریز گردید." }
  ];

  const currentStageNum = activeClaim ? getStatusStage(activeClaim.status) : 1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 animate-in fade-in duration-300" id="tracker-view-container">
      
      {/* Title */}
      <div className="text-center space-y-3 mb-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">پیگیری وضعیت و روند رسیدگی پرونده</h1>
        <p className="text-xs sm:text-sm text-slate-500">کد رهگیری و کد ملی ثبت‌نام شده را جهت رهگیری آنلاین پرونده حقوقی وارد کنید.</p>
      </div>

      {!activeClaim ? (
        /* Tracker search panel */
        <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 sm:p-8 card-shadow max-w-xl mx-auto space-y-6">
          <form onSubmit={handleTrackSearch} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">کد رهگیری پرونده (مانند FC-XXXXXX)</label>
              <input
                type="text"
                placeholder="FC-984310"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none uppercase"
                id="tracker-code-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">کد ملی مسافر</label>
              <input
                type="text"
                placeholder="۰۰۱۲۳۴۵۶۷۸"
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                id="tracker-id-input"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/15 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              جستجوی پرونده
            </button>
          </form>

          {/* Quick Demo Assist */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 text-center space-y-2">
            <span className="text-[11px] font-bold text-slate-400 block">بررسی سریع و صحت‌سنجی کارکرد پیگیری:</span>
            <button
              onClick={loadDemoClaim}
              className="px-4 py-2 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold border border-slate-100 dark:border-slate-800 inline-flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-secondary" />
              لود پرونده نمونه (ساکن شیراز-تهران)
            </button>
          </div>

          {searched && !activeClaim && (
            <div className="p-3 bg-brand-danger/5 rounded-xl border border-brand-danger/10 text-center text-xs font-bold text-brand-danger flex items-center gap-2 justify-center">
              <AlertCircle className="w-4 h-4" />
              پرونده‌ای یافت نشد. اطلاعات وارد شده نادرست است.
            </div>
          )}
        </div>
      ) : (
        /* CASE TIMELINE VIEW */
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Case Quick Details Header Card */}
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-3xl p-6 shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-[10px] font-bold text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-full uppercase">پرونده فعال</span>
              <h2 className="text-lg font-black text-slate-900 dark:text-white mt-2">
                کد رهگیری: {activeClaim.trackingCode}
              </h2>
              <p className="text-xs text-slate-400 mt-1">خواهان: {activeClaim.firstName} {activeClaim.lastName} | پرواز {activeClaim.flightNumber} ({activeClaim.airline})</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="p-2.5 sm:px-4 sm:py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span className="hidden sm:inline">چاپ رسید پرونده</span>
              </button>
              <button
                onClick={() => {
                  setActiveClaim(null);
                  setSearched(false);
                }}
                className="p-2.5 sm:px-4 sm:py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2 cursor-pointer"
              >
                پیگیری پرونده دیگر
                <ArrowLeft className="w-4 h-4 mr-1" />
              </button>
            </div>
          </div>

          {/* Core Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column: Visual timeline stages */}
            <div className="md:col-span-8 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 sm:p-8 card-shadow">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-6">روند پیشرفت مراحل حقوقی</h3>
              
              <div className="space-y-8 relative">
                {/* Visual vertical connector line */}
                <div className="absolute right-4.5 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-700 z-0"></div>

                {stages.map((st, i) => {
                  const stageIdx = i + 1;
                  const isCompleted = currentStageNum >= stageIdx;
                  const isCurrent = currentStageNum === stageIdx;
                  const isUpcoming = currentStageNum < stageIdx;

                  return (
                    <div key={i} className="flex gap-4 relative z-10 text-right group">
                      {/* Node Icon */}
                      <div className={`w-9.5 h-9.5 rounded-full flex items-center justify-center shrink-0 border-4 transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-brand-success text-white border-brand-success/20' 
                          : isCurrent 
                            ? 'bg-brand-primary text-white border-brand-primary/20 scale-110 animate-pulse' 
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-300 border-slate-100 dark:border-slate-800'
                      }`}>
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      </div>

                      {/* Content details */}
                      <div className="space-y-1 pt-0.5">
                        <h4 className={`text-sm font-extrabold transition-colors ${
                          isCompleted ? 'text-slate-900 dark:text-white' : isCurrent ? 'text-brand-primary font-black' : 'text-slate-400'
                        }`}>
                          {st.title}
                        </h4>
                        <p className={`text-xs leading-relaxed ${isUpcoming ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400 font-medium'}`}>
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Information logs and support contacts */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Status details panel */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">خلاصه وضعیت فعلی</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">تاریخ ثبت پرونده:</span>
                    <span className="font-bold">{activeClaim.createdAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">آخرین بروزرسانی:</span>
                    <span className="font-bold text-brand-secondary">۱ ساعت پیش</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">وضعیت پرونده:</span>
                    <span className="font-bold text-brand-success bg-brand-success/15 px-2 py-0.5 rounded-md">
                      {activeClaim.status === 'submitted' && 'ثبت اولیه'}
                      {activeClaim.status === 'reviewing' && 'در حال کارشناسی'}
                      {activeClaim.status === 'legal_process' && 'پیگیری رسمی و وکالت'}
                      {activeClaim.status === 'approved' && 'تأیید خسارت'}
                      {activeClaim.status === 'paid' && 'واریز نهایی'}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <span className="text-[10px] text-slate-400 block font-bold">توضیحات تیم حقوقی دادپرواز:</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-medium bg-slate-950 p-3 rounded-xl border border-slate-800">
                    {activeClaim.status === 'submitted' && "پرونده شما در سیستم با موفقیت ثبت شد. در انتظار بررسی مدارک و انطباق با گزارش تاخیر پروازهای سازمان هواپیمایی کشوری هستیم."}
                    {activeClaim.status === 'reviewing' && "کارشناس پرونده، مدارک بلیت و کارت پرواز شما را تایید کرده است. لایحه شکایت رسمی علیه شرکت هواپیمایی ماهان تنظیم شده و در نوبت ارسال به مراجع قانونی است."}
                  </p>
                </div>
              </div>

              {/* Assistance Card */}
              <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 text-right space-y-3 text-xs">
                <h4 className="font-bold text-slate-800 dark:text-white">نیاز به راهنمایی بیشتری دارید؟</h4>
                <p className="text-slate-500 leading-relaxed font-medium">اگر سوالی در مورد درصد موفقیت یا روند دریافت غرامت خود دارید، با کارشناس پرونده تماس بگیرید.</p>
                <div className="pt-2 flex justify-between items-center border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  <span>پشتیبانی پرونده:</span>
                  <span className="text-brand-primary">۰۲۱-۹۱۰۱۰۰۰۰ (داخلی ۱۰۳)</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
