import React, { useState } from 'react';
import { AppView } from '../types';
import { 
  Plane, Menu, X, Sun, Moon, Settings, 
  ShieldCheck, HelpCircle, FileText, ChevronDown, Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  cmsTitle: string;
}

export default function Header({ currentView, setView, darkMode, setDarkMode, cmsTitle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const menuItems = [
    { label: "صفحه اصلی", view: "home" as AppView },
    { label: "ثبت درخواست خسارت", view: "wizard" as AppView, badge: "شروع" },
    { label: "اسکن هوشمند بلیت (OCR)", view: "ocr" as AppView, badge: "جدید" },
    { label: "پیگیری پرونده", view: "tracker" as AppView },
    { label: "مقالات و قوانین", view: "articles" as AppView },
    { label: "سوالات متداول", view: "faq" as AppView },
  ];

  const secondaryItems = [
    { label: "درباره ما", view: "about" as AppView },
    { label: "تماس با ما", view: "contact" as AppView },
    { label: "قوانین و مقررات", view: "terms" as AppView },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setView('home')} 
              className="flex items-center gap-3 group focus:outline-none cursor-pointer"
              id="header-logo"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-lg shadow-brand-primary/20 group-hover:scale-105 transition-all duration-300">
                <Plane className="w-5 h-5 sm:w-6 sm:h-6 transform -rotate-45" />
              </div>
              <div className="text-right">
                <span className="block text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  دادپرواز
                </span>
                <span className="block text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">
                  احقاق هوشمند حقوق مسافران
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.view}
                  id={`nav-item-${item.view}`}
                  onClick={() => {
                    setView(item.view);
                    setMegaMenuOpen(false);
                  }}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    currentView === item.view
                      ? 'text-brand-primary bg-brand-primary/5 dark:bg-brand-primary/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {item.label}
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] bg-brand-secondary/15 text-brand-secondary rounded-md animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </span>
                </button>
              ))}

              {/* Mega Menu Toggle */}
              <div className="relative">
                <button
                  id="nav-mega-menu-trigger"
                  onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300 cursor-pointer ${megaMenuOpen ? 'text-brand-primary bg-brand-primary/5' : ''}`}
                >
                  سایر صفحات
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${megaMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Mega Menu Dropdown */}
                {megaMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setMegaMenuOpen(false)}></div>
                    <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-2xl shadow-xl z-20 p-4 animate-in fade-in slide-in-from-top-3 duration-200">
                      <div className="grid grid-cols-1 gap-2">
                        <div className="px-3 py-1.5 text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">
                          دسترسی سریع
                        </div>
                        {secondaryItems.map((sub) => (
                          <button
                            key={sub.view}
                            onClick={() => {
                              setView(sub.view);
                              setMegaMenuOpen(false);
                            }}
                            className={`flex items-center gap-3 w-full text-right px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                              currentView === sub.view
                                ? 'bg-slate-100 dark:bg-slate-700/50 text-slate-900 dark:text-white'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/30 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:bg-white transition-colors duration-200">
                              <ShieldCheck className="w-4 h-4 text-brand-primary" />
                            </div>
                            <span>{sub.label}</span>
                          </button>
                        ))}
                        
                        <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                          <button
                            onClick={() => {
                              setView('admin-dashboard');
                              setMegaMenuOpen(false);
                            }}
                            className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/5 hover:bg-amber-500/10 transition-all duration-200"
                          >
                            <span className="flex items-center gap-2">
                              <Settings className="w-4 h-4" />
                              پنل مدیریت سامانه (CMS)
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-amber-500/10 rounded-md">ادمین</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all duration-300 cursor-pointer"
              aria-label="تغییر پوسته"
            >
              {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />}
            </button>

            {/* Quick Action Button - Hero CTA */}
            <button
              id="header-cta-btn"
              onClick={() => setView('wizard')}
              className="hidden sm:flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/90 text-white px-5 py-2.5 sm:py-3 rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/10 hover:shadow-brand-primary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              ثبت درخواست خسارت
            </button>

            {/* Mobile Menu Trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-300 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 gap-1.5">
            {menuItems.map((item) => (
              <button
                key={item.view}
                onClick={() => {
                  setView(item.view);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-right px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  currentView === item.view
                    ? 'text-brand-primary bg-brand-primary/5 dark:bg-brand-primary/10'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2"></div>
            
            <div className="px-4 py-1 text-xs font-bold text-slate-400 uppercase tracking-wider">
              صفحات متفرقه
            </div>
            
            {secondaryItems.map((sub) => (
              <button
                key={sub.view}
                onClick={() => {
                  setView(sub.view);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  currentView === sub.view
                    ? 'text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30'
                }`}
              >
                {sub.label}
              </button>
            ))}

            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2"></div>

            <button
              onClick={() => {
                setView('admin-dashboard');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 w-full text-right px-4 py-3 rounded-xl text-sm font-bold text-amber-600 dark:text-amber-400 bg-amber-500/5 hover:bg-amber-500/10 transition-all"
            >
              <Settings className="w-4 h-4" />
              پنل مدیریت سامانه (CMS)
            </button>

            <div className="pt-2">
              <button
                onClick={() => {
                  setView('wizard');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center bg-brand-primary text-white py-3 rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/25"
              >
                ثبت درخواست خسارت (کمتر از ۵ دقیقه)
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
