import React, { useState, useEffect } from 'react';
import { AppView, ClaimData, CMSContent } from './types';
import { 
  getStoredCMS, saveStoredCMS, getStoredClaims, saveStoredClaims, 
  MOCK_FLIGHTS, AirlineFlight 
} from './mockData';

// Custom Modular Components
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import WizardView from './components/WizardView';
import TrackerView from './components/TrackerView';
import AdminPanel from './components/AdminPanel';
import DesignSystem from './components/DesignSystem';
import OcrView from './components/OcrView';

// Icons
import { 
  Sparkles, CheckCircle, Mail, Phone, MapPin, 
  ChevronDown, HelpCircle, Star, Scale, ShieldCheck, 
  AlertCircle, CheckCircle2, Heart, Clock, Send, Plane
} from 'lucide-react';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export default function App() {
  const [currentView, setView] = useState<AppView>('home');
  const [cms, setCms] = useState<CMSContent>(getStoredCMS());
  const [claims, setClaims] = useState<ClaimData[]>(getStoredClaims());
  
  // App Helpers
  const [preloadedFlight, setPreloadedFlight] = useState<AirlineFlight | null>(null);
  const [preloadedTicket, setPreloadedTicket] = useState<any | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string>('');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Contact Us Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Sync CMS to LocalStorage
  useEffect(() => {
    saveStoredCMS(cms);
  }, [cms]);

  // Sync Claims to LocalStorage
  useEffect(() => {
    saveStoredClaims(claims);
  }, [claims]);

  // Handle Dark Mode Toggle on root
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Toast Notification Manager
  const addToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Submit new claims from Wizard
  const handleClaimSubmit = (claim: ClaimData) => {
    const updated = [claim, ...claims];
    setClaims(updated);
    addToast("پرونده با موفقیت ثبت شد و کد رهگیری ایجاد گردید.", "success");
    setPreloadedFlight(null); // Reset preload state
    
    // Automatically redirect user to dynamic Success State!
    // We can simulate success page by preloading claim in TrackerView instantly!
    setView('tracker');
    addToast(`خوش آمدید! در حال رهگیری پرونده جدید شما با کد ${claim.trackingCode}.`, "info");
  };

  // Contact Us submission handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) {
      addToast("لطفاً فیلدهای الزامی را تکمیل کنید.", "error");
      return;
    }
    addToast("پیام شما دریافت گردید. کارشناسان ما به زودی با شما تماس خواهند گرفت.", "success");
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  // Fetching the currently selected article
  const currentArticle = cms.articles.find(a => a.id === selectedArticleId) || cms.articles[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col justify-between transition-colors duration-300">
      
      {/* Dynamic Toast Container */}
      <div className="fixed top-5 left-5 z-50 space-y-2 pointer-events-none max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-lg flex items-center justify-between gap-3 text-xs font-bold text-white transform translate-x-0 animate-in slide-in-from-left-5 duration-300 pointer-events-auto ${
              toast.type === 'success' ? 'bg-brand-success' :
              toast.type === 'error' ? 'bg-brand-danger' : 'bg-brand-primary'
            }`}
          >
            <span>{toast.message}</span>
            <button 
              onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} 
              className="font-bold opacity-75 hover:opacity-100"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Sticky Header */}
      <Header 
        currentView={currentView} 
        setView={setView} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        cmsTitle={cms.heroTitle}
      />

      {/* Primary View Router Layout */}
      <main className="flex-grow">
        
        {/* HOMEPAGE VIEW */}
        {currentView === 'home' && (
          <HomeView 
            cms={cms} 
            setView={setView} 
            setPreloadedFlight={setPreloadedFlight}
            setSelectedArticle={(id) => {
              setSelectedArticleId(id);
              setView('article-detail');
            }}
          />
        )}

        {/* WIZARD FLOW VIEW */}
        {currentView === 'wizard' && (
          <WizardView 
            preloadedFlight={preloadedFlight} 
            setPreloadedFlight={setPreloadedFlight}
            preloadedTicket={preloadedTicket}
            setPreloadedTicket={setPreloadedTicket}
            onSubmitClaim={handleClaimSubmit}
            addToast={addToast}
          />
        )}

        {/* OCR VIEW */}
        {currentView === 'ocr' && (
          <OcrView 
            setView={setView} 
            setPreloadedTicket={setPreloadedTicket}
            addToast={addToast}
          />
        )}

        {/* TRACKER / CLAIM STATS VIEW */}
        {currentView === 'tracker' && (
          <TrackerView 
            claims={claims} 
            addToast={addToast}
          />
        )}

        {/* ADMINISTRATIVE CMS DASHBOARD */}
        {currentView === 'admin-dashboard' && (
          <AdminPanel 
            claims={claims} 
            setClaims={setClaims} 
            cms={cms} 
            setCms={setCms}
            addToast={addToast}
          />
        )}

        {/* DESIGN SYSTEM SPECIFICATION TAB */}
        {currentView === 'design-system' && (
          <DesignSystem />
        )}

        {/* ABOUT US PAGE */}
        {currentView === 'about' && (
          <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-right animate-in fade-in duration-300">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">درباره سامانه دادپرواز</h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {cms.aboutText}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-2">ماموریت ما</h3>
                <p className="text-xs text-slate-500 leading-relaxed">تسهیل دسترسی مسافران هوایی به حقوق قانونی خود از طریق فرآیندهای شفاف حقوقی و اتوماسیون بر پایه وب.</p>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-2">شورای مشورتی وکلا</h3>
                <p className="text-xs text-slate-500 leading-relaxed">همکاری با مجرب‌ترین کارشناسان حقوق هوانوردی و مراجع حل اختلاف سازمان هواپیمایی کشوری.</p>
              </div>
            </div>
          </div>
        )}

        {/* TERMS & LEGAL RULES PAGE */}
        {currentView === 'terms' && (
          <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-right animate-in fade-in duration-300">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">قوانین و شرایط استفاده از دادپرواز</h1>
            <p className="text-xs text-slate-400">آخرین تاریخ بروزرسانی: تیرماه ۱۴۰۵</p>
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-6 font-medium shadow-sm">
              <p>{cms.termsText}</p>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-50 dark:border-slate-700/40">سیاست حفظ حریم خصوصی</h3>
              <p>دادپرواز متعهد است که اطلاعات شناسنامه، کارت ملی، شماره تماس و اسکن بلیت مسافران را صرفاً جهت اهداف حقوقی مرتبط با پرونده خسارت بکار گرفته و از هرگونه استفاده غیرمرتبط خودداری کند.</p>
            </div>
          </div>
        )}

        {/* HELP CENTER / FAQ ARCHIVE */}
        {currentView === 'faq' && (
          <div className="max-w-4xl mx-auto px-4 py-16 space-y-10 text-right animate-in fade-in duration-300">
            <div className="text-center space-y-3">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">مرکز پشتیبانی و سوالات متداول مسافران</h1>
              <p className="text-xs sm:text-sm text-slate-500">پاسخ سریع به تمامی ابهامات شما پیرامون نحوه دریافت غرامت و وکالت به سامانه</p>
            </div>

            <div className="space-y-4">
              {cms.faqs.map((faq) => (
                <div key={faq.id} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-2xl p-5 shadow-sm space-y-3">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-brand-primary" />
                    {faq.question}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium border-t border-slate-50 dark:border-slate-700/40 pt-3">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT US FORM PAGE */}
        {currentView === 'contact' && (
          <div className="max-w-5xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 text-right animate-in fade-in duration-300">
            
            {/* Contact Details side panel */}
            <div className="lg:col-span-5 space-y-6">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">ارتباط با دادپرواز</h1>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">پشتیبانان ما در کلیه روزهای کاری از ساعت ۸ صبح الی ۱۷ آماده راهنمایی و مشاوره تلفنی رایگان به شما مسافران گرامی هستند.</p>

              <div className="space-y-4 pt-4 text-xs sm:text-sm">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/5 dark:bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400">تلفن پشتیبانی اداری:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{cms.contactPhone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/5 dark:bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400">ایمیل دبیرخانه رسمی:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{cms.contactEmail}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/5 dark:bg-brand-primary/10 flex items-center justify-center text-brand-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400">نشانی دفتر مرکزی:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200 leading-relaxed">{cms.contactAddress}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Form Panel */}
            <form onSubmit={handleContactSubmit} className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">ارسال پیام یا طرح پرسش حقوقی</h3>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">نام و نام خانوادگی شما *</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="مثال: امیرحسین کریمی"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">آدرس ایمیل یا شماره تماس *</label>
                <input
                  type="text"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@example.com یا ۰۹۱۲..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-left focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">شرح پرسش یا مشکل پرونده *</label>
                <textarea
                  rows={4}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="متن خود را اینجا بنویسید..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl text-xs font-bold shadow-lg shadow-brand-primary/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                ارسال پرسش به دبیرخانه
              </button>
            </form>

          </div>
        )}

        {/* ARTICLES & BLOG ARCHIVE */}
        {currentView === 'articles' && (
          <div className="max-w-7xl mx-auto px-4 py-16 space-y-12 text-right animate-in fade-in duration-300">
            <div className="text-center space-y-3">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">وبلاگ حقوقی و قوانین هوانوردی</h1>
              <p className="text-xs sm:text-sm text-slate-500">آخرین بخشنامه‌های سازمان هواپیمایی، تعهدات ایرلاین‌ها و آموزش‌های حقوقی گام به گام</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {cms.articles.map((art) => (
                <div key={art.id} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-md hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between">
                  <div>
                    <img src={art.image} alt={art.title} className="w-full h-48 object-cover" />
                    <div className="p-5 space-y-3">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-500/10 text-amber-500 uppercase">{art.category}</span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white line-clamp-2 leading-snug">{art.title}</h3>
                      <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed font-medium">{art.summary}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-0 border-t border-slate-50 dark:border-slate-700/40 mt-4 flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span>{art.date}</span>
                    <button
                      onClick={() => {
                        setSelectedArticleId(art.id);
                        setView('article-detail');
                      }}
                      className="text-brand-primary hover:underline font-bold cursor-pointer"
                    >
                      ادامه مطلب ←
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DETAILED BLOG READING PAGE */}
        {currentView === 'article-detail' && (
          <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-right animate-in fade-in duration-300">
            <button
              onClick={() => setView('articles')}
              className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1"
            >
              ← بازگشت به لیست مقالات
            </button>
            
            <img src={currentArticle.image} alt={currentArticle.title} className="w-full h-80 object-cover rounded-3xl shadow-md" />
            
            <div className="space-y-4">
              <span className="inline-block text-xs font-bold px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full">{currentArticle.category}</span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">{currentArticle.title}</h1>
              
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
                <span>تاریخ انتشار: {currentArticle.date}</span>
                <span>•</span>
                <span>نویسنده: {currentArticle.author}</span>
                <span>•</span>
                <span>زمان مطالعه: {currentArticle.readTime}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed space-y-6 font-medium shadow-sm">
              <p>{currentArticle.content}</p>
              <p>یکی از مهم‌ترین تفاوت‌های اساسی در فرآیند پیگیری ما، تسلط بر آیین‌نامه‌ها و قوانین حقوقی فرودگاهی است که مانع از بهانه‌تراشی شرکت‌های هواپیمایی بابت شرایط فورس ماژور جوی می‌شود.</p>
            </div>
          </div>
        )}

      </main>

      {/* Comprehensive structured Footer */}
      <Footer setView={setView} cms={cms} />

    </div>
  );
}
