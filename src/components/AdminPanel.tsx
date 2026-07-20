import React, { useState } from 'react';
import { ClaimData, CMSContent, FAQItem, ArticleItem } from '../types';
import { 
  Users, Sliders, Settings, Edit3, Trash2, Plus, Save, Check, X,
  AlertTriangle, FileSpreadsheet, BookOpen, MessageSquare, RefreshCw
} from 'lucide-react';

interface AdminPanelProps {
  claims: ClaimData[];
  setClaims: (val: ClaimData[]) => void;
  cms: CMSContent;
  setCms: (val: CMSContent) => void;
  addToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function AdminPanel({ claims, setClaims, cms, setCms, addToast }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'claims' | 'cms' | 'faqs' | 'articles'>('claims');

  // Confirmation Modal State for Claim Update
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingClaimIndex, setPendingClaimIndex] = useState<number | null>(null);
  const [pendingClaimStatus, setPendingClaimStatus] = useState<ClaimData['status']>('submitted');

  // CMS state values
  const [heroTitle, setHeroTitle] = useState(cms.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(cms.heroSubtitle);
  const [contactEmail, setContactEmail] = useState(cms.contactEmail);
  const [contactPhone, setContactPhone] = useState(cms.contactPhone);
  const [contactAddress, setContactAddress] = useState(cms.contactAddress);

  // New FAQ form state
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [newFaqCategory, setNewFaqCategory] = useState('general');

  // New Article form state
  const [newArtTitle, setNewArtTitle] = useState('');
  const [newArtSummary, setNewArtSummary] = useState('');
  const [newArtContent, setNewArtContent] = useState('');
  const [newArtCategory, setNewArtCategory] = useState('قوانین');

  // Claim actions
  const triggerStatusChange = (claimIndex: number, newStatus: ClaimData['status']) => {
    setPendingClaimIndex(claimIndex);
    setPendingClaimStatus(newStatus);
    setShowConfirmModal(true);
  };

  const confirmStatusChange = () => {
    if (pendingClaimIndex !== null) {
      const updated = [...claims];
      updated[pendingClaimIndex].status = pendingClaimStatus;
      setClaims(updated);
      addToast(`وضعیت پرونده به «${pendingClaimStatus}» با موفقیت تغییر یافت.`, "success");
    }
    setShowConfirmModal(false);
    setPendingClaimIndex(null);
  };

  const deleteClaim = (idx: number) => {
    const updated = [...claims];
    updated.splice(idx, 1);
    setClaims(updated);
    addToast("پرونده مورد نظر حذف گردید.", "info");
  };

  // CMS saving
  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: CMSContent = {
      ...cms,
      heroTitle,
      heroSubtitle,
      contactEmail,
      contactPhone,
      contactAddress
    };
    setCms(updated);
    addToast("تنظیمات کلی صفحات سایت با موفقیت بروزرسانی شد.", "success");
  };

  // FAQ management
  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;

    const newFaq: FAQItem = {
      id: "faq-" + Date.now(),
      question: newFaqQuestion,
      answer: newFaqAnswer,
      category: newFaqCategory
    };

    setCms({
      ...cms,
      faqs: [newFaq, ...cms.faqs]
    });

    setNewFaqQuestion('');
    setNewFaqAnswer('');
    addToast("سوال متداول جدید افزوده شد.", "success");
  };

  const deleteFaq = (id: string) => {
    setCms({
      ...cms,
      faqs: cms.faqs.filter(f => f.id !== id)
    });
    addToast("سوال متداول حذف شد.", "info");
  };

  // Article management
  const handleAddArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArtTitle.trim() || !newArtContent.trim()) return;

    const newArt: ArticleItem = {
      id: "art-" + Date.now(),
      title: newArtTitle,
      summary: newArtSummary || newArtContent.slice(0, 100) + "...",
      content: newArtContent,
      category: newArtCategory,
      readTime: "۵ دقیقه",
      date: "۱۴۰۵/۰۴/۰۳",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=600",
      author: "کارشناس دادپرواز"
    };

    setCms({
      ...cms,
      articles: [newArt, ...cms.articles]
    });

    setNewArtTitle('');
    setNewArtSummary('');
    setNewArtContent('');
    addToast("مقاله جدید با موفقیت منتشر گردید.", "success");
  };

  const deleteArticle = (id: string) => {
    setCms({
      ...cms,
      articles: cms.articles.filter(a => a.id !== id)
    });
    addToast("مقاله حذف شد.", "info");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-in fade-in duration-300" id="admin-dashboard-container">
      
      {/* Admin Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="text-right">
          <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full uppercase">پنل مدیریت محتوا و کارتابل اداری</span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-2">کنترل پنل جامع دادپرواز (CMS)</h1>
        </div>
        
        {/* Tab navigation triggers */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'claims', label: 'مدیریت پرونده‌ها', icon: Users },
            { id: 'cms', label: 'تنظیمات کلی سایت', icon: Settings },
            { id: 'faqs', label: 'سوالات متداول', icon: MessageSquare },
            { id: 'articles', label: 'مدیریت مقالات', icon: BookOpen }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer transition-all ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/15'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CLAIMS CARDS & LIST MANAGEMENT */}
      {activeTab === 'claims' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-100 dark:border-slate-700/60 shadow-sm">
            <span className="text-xs font-bold text-slate-500">لیست کل درخواست‌های خسارت ثبت‌شده مسافران: {claims.length} پرونده</span>
            <span className="text-xs font-semibold text-emerald-500 flex items-center gap-1">
              <Check className="w-4 h-4" />
              اتصال زنده به سیستم شبیه‌ساز بانک اطلاعاتی
            </span>
          </div>

          {claims.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
              <p className="text-sm font-bold text-slate-400">هیچ پرونده‌ای در دیتابیس ثبت نشده است.</p>
              <p className="text-xs text-slate-400 mt-1">با پر کردن فرم ثبت درخواست، اولین پرونده در این بخش نمایان خواهد شد.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {claims.map((claim, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-3xl p-6 shadow-md flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500 font-mono">
                          {claim.trackingCode || `FC-${idx}`}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1.5">{claim.firstName} {claim.lastName}</h3>
                        <span className="block text-[10px] text-slate-400 mt-1">کد ملی: {claim.nationalId} | موبایل: {claim.mobile}</span>
                      </div>
                      
                      {/* Interactive Status Selector Dropdown */}
                      <div>
                        <label className="block text-[9px] text-slate-400 font-bold mb-1">تغییر وضعیت روند حقوقی:</label>
                        <select
                          value={claim.status}
                          onChange={(e) => triggerStatusChange(idx, e.target.value as any)}
                          className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
                        >
                          <option value="submitted">ثبت اولیه</option>
                          <option value="reviewing">بررسی مدارک</option>
                          <option value="legal_process">بررسی حقوقی</option>
                          <option value="approved">تأیید غرامت</option>
                          <option value="paid">واریز نهایی</option>
                          <option value="rejected">مردود</option>
                        </select>
                      </div>
                    </div>

                    {/* Flight Details Summary Grid */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 dark:border-slate-700/40 text-[11px] font-medium text-slate-500">
                      <div>
                        <span className="block text-slate-400">ایرلاین و پرواز:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{claim.airline} ({claim.flightNumber})</span>
                      </div>
                      <div>
                        <span className="block text-slate-400">مبدأ - مقصد:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{claim.origin} ✈ {claim.destination}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400">نوع خسارت:</span>
                        <span className="font-bold text-brand-danger">{claim.delayDuration}</span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-400 flex items-center justify-between">
                      <span>ثبت شده در: {claim.createdAt}</span>
                      {claim.ticketFile && (
                        <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono">
                          فایل بلیت: {claim.ticketFile.name}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/40 flex justify-between items-center">
                    <span className="text-[11px] font-bold text-slate-400 font-mono">شبا: {claim.iban}</span>
                    <button
                      onClick={() => deleteClaim(idx)}
                      className="text-xs text-brand-danger hover:underline flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <Trash2 className="w-4 h-4" />
                      حذف پرونده
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: GENERAL SITE CONTENT / CMS EDITOR */}
      {activeTab === 'cms' && (
        <form onSubmit={handleSaveCMS} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-6 sm:p-8 shadow-md space-y-6">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700/60 pb-3">ویرایشگر محتوای پویای صفحات سایت</h2>
          <p className="text-xs text-slate-400">تمام فیلدهای زیر در دیتابیس سامانه ذخیره شده و فورا ظاهر بصری صفحات را دگرگون می‌کنند.</p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">عنوان بزرگ بالای هیرو (Hero Title)</label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">توضیحات کوتاه هیرو (Hero Subtitle)</label>
              <textarea
                rows={3}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">ایمیل ارتباطی پشتیبانی</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">تلفن پشتیبانی اداری</label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">آدرس دفتر مرکزی مراجع و شعبه تهران</label>
              <input
                type="text"
                value={contactAddress}
                onChange={(e) => setContactAddress(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            ذخیره تغییرات و برقراری روی سایت
          </button>
        </form>
      )}

      {/* TAB 3: FAQS EDITOR */}
      {activeTab === 'faqs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Add FAQ form */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-5 shadow-md">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">افزودن سوال متداول جدید</h3>
            <form onSubmit={handleAddFaq} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">متن سوال مسافر</label>
                <input
                  type="text"
                  placeholder="مثال: کارمزد سامانه چقدر است؟"
                  value={newFaqQuestion}
                  onChange={(e) => setNewFaqQuestion(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">پاسخ تشریحی حقوقی</label>
                <textarea
                  rows={4}
                  placeholder="توضیحات پاسخ تفصیلی را اینجا وارد کنید..."
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">دسته‌بندی موضوعی</label>
                <select
                  value={newFaqCategory}
                  onChange={(e) => setNewFaqCategory(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none"
                >
                  <option value="general">سوالات عمومی</option>
                  <option value="pricing">هزینه و کارمزد</option>
                  <option value="process">روند پیگیری حقوقی</option>
                  <option value="documents">مدارک و پرونده</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                ثبت و نمایش در بخش سوالات
              </button>
            </form>
          </div>

          {/* FAQ List manager */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-6 shadow-md space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white border-b border-slate-100 pb-2">فهرست کل سوالات ثبت‌شده فعال</h3>
            
            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
              {cms.faqs.map((f) => (
                <div key={f.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 mb-1">{f.category}</span>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{f.question}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium line-clamp-2">{f.answer}</p>
                  </div>
                  
                  <button
                    onClick={() => deleteFaq(f.id)}
                    className="p-1.5 text-brand-danger hover:bg-brand-danger/5 rounded-lg shrink-0 transition-colors cursor-pointer"
                    title="حذف سوال"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: ARTICLES EDITOR */}
      {activeTab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Add Article Form */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-5 shadow-md">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">نگارش مقاله جدید</h3>
            <form onSubmit={handleAddArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">عنوان مقاله</label>
                <input
                  type="text"
                  placeholder="مثال: نحوه دریافت خسارت گم‌شدن چمدان"
                  value={newArtTitle}
                  onChange={(e) => setNewArtTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">خلاصه توضیحات کوتاه</label>
                <input
                  type="text"
                  placeholder="خلاصه در دو خط..."
                  value={newArtSummary}
                  onChange={(e) => setNewArtSummary(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">متن کامل مقاله</label>
                <textarea
                  rows={5}
                  placeholder="متن تفصیلی و حقوقی مقاله آموزشی را بنویسید..."
                  value={newArtContent}
                  onChange={(e) => setNewArtContent(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">دسته‌بندی موضوعی</label>
                <select
                  value={newArtCategory}
                  onChange={(e) => setNewArtCategory(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none"
                >
                  <option value="قوانین">قوانین و مصوبات</option>
                  <option value="آموزشی">آموزشی</option>
                  <option value="حقوق مسافر">حقوق مسافران</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                انتشار رسمی در وبلاگ
              </button>
            </form>
          </div>

          {/* Article List Manager */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-6 shadow-md space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white border-b border-slate-100 pb-2">لیست مقالات منتشر شده</h3>
            
            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
              {cms.articles.map((art) => (
                <div key={art.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex justify-between items-start gap-4">
                  <div className="flex gap-3">
                    <img src={art.image} alt={art.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    <div className="space-y-1">
                      <span className="inline-block text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded mb-1">{art.category}</span>
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{art.title}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">{art.date} | نویسنده: {art.author}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteArticle(art.id)}
                    className="p-1.5 text-brand-danger hover:bg-brand-danger/5 rounded-lg shrink-0 transition-colors cursor-pointer"
                    title="حذف مقاله"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* CONFIRMATION SAFETY MODAL (FOR CHANGE CLAIM STATUS) */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-3xl p-6 shadow-2xl max-w-sm w-full space-y-4 text-center animate-in scale-in duration-200">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">آیا از تغییر وضعیت پرونده مطمئن هستید؟</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">این وضعیت جدید روی کارتابل عمومی پیگیری پرونده کاربر اعمال شده و به صورت زنده نمایش داده خواهد شد.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={confirmStatusChange}
                className="py-2.5 bg-brand-success hover:bg-brand-success/90 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-success/10 transition-all cursor-pointer"
              >
                بله، تغییر بده
              </button>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setPendingClaimIndex(null);
                }}
                className="py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                انصراف و بازگشت
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
