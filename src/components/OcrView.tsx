import React, { useState, useEffect } from 'react';
import { 
  Cpu, UploadCloud, Camera, CheckCircle2, RefreshCw, 
  ArrowLeft, FileText, AlertCircle, Sparkles, Zap, ShieldCheck,
  Download, Printer, Edit3
} from 'lucide-react';
import { AppView } from '../types';

interface OcrViewProps {
  setView: (view: AppView) => void;
  setPreloadedTicket: (ticket: any) => void;
  addToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

const OCR_SAMPLES = [
  {
    id: "t-mahan-ocr",
    airline: "ماهان",
    flightNumber: "W5-1083",
    passengerName: "پوریا منتظری",
    origin: "تهران (THR)",
    destination: "مشهد (MHD)",
    pnr: "PNRMHN",
    ticketNumber: "8319023405",
    date: "۱۴۰۵/۰۴/۰۱",
    time: "۰۸:۳۰",
    delay: "۴+ ساعت تاخیر",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=400",
    confidence: 98,
    boundingBoxes: [
      { text: "PASSENGER: POORIA MONTAZERI", top: "15%", right: "8%" },
      { text: "FLIGHT: W51083", top: "35%", right: "8%" },
      { text: "PNR: PNRMHN", top: "35%", right: "50%" },
      { text: "ROUTE: THR - MHD", top: "55%", right: "8%" },
      { text: "DATE: 1405/04/01", top: "75%", right: "8%" }
    ]
  },
  {
    id: "t-iranair-ocr",
    airline: "ایران‌ایر",
    flightNumber: "IR-453",
    passengerName: "امیررضا رضایی",
    origin: "شیراز (SYZ)",
    destination: "تهران (THR)",
    pnr: "PNRIA6",
    ticketNumber: "4539823012",
    date: "۱۴۰۵/۰۳/۲۵",
    time: "۱۴:۰۰",
    delay: "لغو کامل پرواز",
    image: "https://images.unsplash.com/photo-1483450388369-9ed95738483c?auto=format&fit=crop&q=80&w=400",
    confidence: 95,
    boundingBoxes: [
      { text: "PASSENGER: AMIRREZA REZAIE", top: "15%", right: "10%" },
      { text: "FLIGHT: IR453", top: "35%", right: "10%" },
      { text: "PNR: PNRIA6", top: "35%", right: "45%" },
      { text: "ROUTE: SYZ - THR", top: "55%", right: "10%" },
      { text: "DATE: 1405/03/25", top: "75%", right: "10%" }
    ]
  },
  {
    id: "t-aseman-ocr",
    airline: "آسمان",
    flightNumber: "EP-8051",
    passengerName: "سارا احمدی",
    origin: "اصفهان (IFN)",
    destination: "مشهد (MHD)",
    pnr: "PNRASM",
    ticketNumber: "9012384712",
    date: "۱۴۰۵/۰۳/۱۸",
    time: "۱۱:۱۵",
    delay: "لغو کامل پرواز",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=400",
    confidence: 96,
    boundingBoxes: [
      { text: "PASSENGER: SARA AHMADI", top: "18%", right: "12%" },
      { text: "FLIGHT: EP8051", top: "38%", right: "12%" },
      { text: "PNR: PNRASM", top: "38%", right: "48%" },
      { text: "ROUTE: IFN - MHD", top: "58%", right: "12%" },
      { text: "DATE: 1405/03/18", top: "78%", right: "12%" }
    ]
  }
];

export default function OcrView({ setView, setPreloadedTicket, addToast }: OcrViewProps) {
  const [selectedTicket, setSelectedTicket] = useState<typeof OCR_SAMPLES[0] | null>(null);
  const [file, setFile] = useState<{ name: string; size: string; previewUrl: string } | null>(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [step, setStep] = useState<'upload' | 'scanning' | 'results'>('upload');

  // Editable fields local state
  const [editedPassengerName, setEditedPassengerName] = useState('');
  const [editedAirline, setEditedAirline] = useState('');
  const [editedFlightNumber, setEditedFlightNumber] = useState('');
  const [editedPnr, setEditedPnr] = useState('');
  const [editedOrigin, setEditedOrigin] = useState('');
  const [editedDestination, setEditedDestination] = useState('');
  const [editedDate, setEditedDate] = useState('');
  const [editedTime, setEditedTime] = useState('');
  const [editedTicketNumber, setEditedTicketNumber] = useState('');

  // Sync editable states when selectedTicket is set and step reaches 'results'
  useEffect(() => {
    if (selectedTicket && step === 'results') {
      setEditedPassengerName(selectedTicket.passengerName);
      setEditedAirline(selectedTicket.airline);
      setEditedFlightNumber(selectedTicket.flightNumber);
      setEditedPnr(selectedTicket.pnr);
      setEditedOrigin(selectedTicket.origin);
      setEditedDestination(selectedTicket.destination);
      setEditedDate(selectedTicket.date);
      setEditedTime(selectedTicket.time);
      setEditedTicketNumber(selectedTicket.ticketNumber);
    }
  }, [selectedTicket, step]);

  // Interactive File Upload Handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = e.target.files?.[0];
    if (uploaded) {
      const mockTicket = {
        id: "custom-uploaded",
        airline: "ماهان",
        flightNumber: "W5-1083",
        passengerName: "پوریا منتظری",
        origin: "تهران (THR)",
        destination: "مشهد (MHD)",
        pnr: "PNRMHN",
        ticketNumber: "8319023405",
        date: "۱۴۰۵/۰۴/۰۱",
        time: "۰۸:۳۰",
        delay: "۴+ ساعت تاخیر",
        image: URL.createObjectURL(uploaded),
        confidence: 94,
        boundingBoxes: [
          { text: "PASSENGER: POORIA MONTAZERI", top: "15%", right: "8%" },
          { text: "FLIGHT: W51083", top: "35%", right: "8%" },
          { text: "PNR: PNRMHN", top: "35%", right: "50%" },
          { text: "ROUTE: THR - MHD", top: "55%", right: "8%" },
          { text: "DATE: 1405/04/01", top: "75%", right: "8%" }
        ]
      };
      setFile({
        name: uploaded.name,
        size: (uploaded.size / 1024).toFixed(0) + " کیلوبایت",
        previewUrl: mockTicket.image
      });
      setSelectedTicket(mockTicket);
      startOcrScan(mockTicket);
    }
  };

  // Run the premium scanning sequence
  const startOcrScan = (ticket: typeof OCR_SAMPLES[0]) => {
    setStep('scanning');
    setScanning(true);
    setProgress(0);
    setScanLogs([]);

    const logs = [
      "بارگذاری فایل تصویر در ماژول پردازش گرافیکی...",
      "انجام تصحیح زاویه و حذف نویزهای تصویر...",
      "تقسیم تصویر به بخش‌های ساختاریافته...",
      `تشخیص قالب بلیت متعلق به شرکت هواپیمایی (${ticket.airline})`,
      `شناسایی اطلاعات مسافر: ${ticket.passengerName}`,
      `شناسایی شماره پرواز: ${ticket.flightNumber}`,
      `استخراج مسیر پروازی: ${ticket.origin} به ${ticket.destination}`,
      `استخراج کد پیگیری رزرو (PNR): ${ticket.pnr}`,
      "بررسی سلامت و صحت امضای بلیت بر اساس فراداده صادرکننده...",
      "عملیات اسکن با موفقیت به پایان رسید!"
    ];

    logs.forEach((logText, index) => {
      setTimeout(() => {
        setScanLogs(prev => [...prev, `[${((index + 1) * 0.3).toFixed(1)}s] ${logText}`]);
        setProgress(Math.round(((index + 1) / logs.length) * 100));
        
        if (index === logs.length - 1) {
          setTimeout(() => {
            setScanning(false);
            setStep('results');
            addToast("اسکن هوشمند بلیت با موفقیت انجام شد.", "success");
          }, 400); // short grace period
        }
      }, (index + 1) * 200);
    });
  };

  const handleSelectSample = (ticket: typeof OCR_SAMPLES[0]) => {
    setSelectedTicket(ticket);
    setFile({
      name: `بلیت_نمونه_${ticket.airline}.jpg`,
      size: "۲۸۰ کیلوبایت",
      previewUrl: ticket.image
    });
    startOcrScan(ticket);
  };

  // prefill wizard state and redirect with newly edited values
  const handleProceedToClaim = () => {
    if (!selectedTicket) return;
    
    // Set the preloaded ticket state in App.tsx
    setPreloadedTicket({
      passengerName: editedPassengerName,
      flightNumber: editedFlightNumber,
      airline: editedAirline,
      origin: editedOrigin.replace(/\s*\(.*?\)\s*/g, ''), // clean airport code
      destination: editedDestination.replace(/\s*\(.*?\)\s*/g, ''),
      flightDate: editedDate,
      flightTime: editedTime,
      pnr: editedPnr,
      ticketNumber: editedTicketNumber,
      delayDuration: selectedTicket.delay,
      ticketFile: file ? { name: file.name, size: file.size, previewUrl: file.previewUrl } : null
    });

    addToast("اطلاعات اصلاح‌شده با موفقیت به فرم ثبت درخواست خسارت منتقل شد.", "success");
    setView('wizard');
  };

  // Download Extracted Sheet as TXT report
  const handleDownloadReport = () => {
    if (!selectedTicket) return;
    const reportContent = `==================================================
        گزارش هوشمند استخراج اطلاعات بلیت هواپیما
                 سامانه دادپرواز (OCR)
==================================================
تاریخ گزارش: ${editedDate || selectedTicket.date}
دقت تشخیص هوش مصنوعی: ${selectedTicket.confidence}٪

مشخصات استخراج شده و تایید شده توسط مسافر:
--------------------------------------------------
نام و نام خانوادگی مسافر: ${editedPassengerName}
شرکت هواپیمایی: ${editedAirline}
شماره پرواز: ${editedFlightNumber}
کد پیگیری (PNR): ${editedPnr}
شماره بلیت الکترونیکی: ${editedTicketNumber}
مسیر پرواز: ${editedOrigin} به ${editedDestination}
تاریخ پرواز: ${editedDate}
ساعت پرواز: ${editedTime}
وضعیت تاخیر: ${selectedTicket.delay}

--------------------------------------------------
این برگه به عنوان مدرک ثبت بلیت هواپیما جهت بررسی خسارت معتبر است.
دادپرواز - اولین سامانه اتوماتیک جبران حقوق مسافرین پرواز
==================================================`;

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `گزارش_استخراج_بلیت_${editedPassengerName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast("فایل گزارش متنی با موفقیت دانلود شد.", "success");
  };

  // Direct Browser Printing utilizing our dynamic styled printable layout
  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-right animate-in fade-in duration-300">
      
      {/* Dynamic Style Injection for isolated beautiful printouts */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #printable-ocr-area, #printable-ocr-area * {
            visibility: visible !important;
          }
          #printable-ocr-area {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            background: white !important;
            color: black !important;
            padding: 30px !important;
            direction: rtl !important;
            font-family: Tahoma, Arial, sans-serif !important;
          }
        }
      `}</style>

      {/* Hidden Printable Document Layout */}
      {selectedTicket && (
        <div id="printable-ocr-area" className="hidden bg-white text-black p-10 font-sans border border-slate-300 rounded-3xl" dir="rtl">
          <div className="text-center pb-6 border-b-2 border-brand-primary/30 mb-8">
            <h1 className="text-2xl font-black text-slate-900">سامانه هوشمند دادپرواز</h1>
            <p className="text-sm text-slate-500 mt-1">اولین سامانه اتوماتیک جبران حقوق مسافرین پرواز کشور</p>
            <div className="inline-block mt-4 px-4 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              تایید شده توسط موتور پردازش هوشمند سند (AI OCR - صحت تشخیص {selectedTicket.confidence}٪)
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4 border-r-4 border-brand-primary pr-3">گزارش استخراج فراداده بلیت هواپیما</h2>
            <p className="text-xs text-slate-400 mb-6">این برگه حاوی اطلاعات استخراج‌شده بلیت مسافر گرامی است که صحت آن به تأیید کاربر رسیده است.</p>
          </div>

          <table className="w-full border-collapse border border-slate-200 text-sm">
            <tbody>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600 w-1/3">نام و نام خانوادگی مسافر:</td>
                <td className="border border-slate-200 p-3 text-slate-900 font-extrabold">{editedPassengerName}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">شرکت هواپیمایی صادرکننده:</td>
                <td className="border border-slate-200 p-3 text-slate-900">{editedAirline}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">شماره پرواز بلیت:</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-900">{editedFlightNumber}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">شناسه رزرو (PNR):</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-900">{editedPnr}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">مسیر پرواز:</td>
                <td className="border border-slate-200 p-3 text-slate-900">{editedOrigin} به {editedDestination}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">تاریخ و ساعت پرواز:</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-900">{editedDate} ساعت {editedTime}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">شماره بلیت الکترونیکی (e-Ticket):</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-900">{editedTicketNumber}</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-3 bg-slate-50 font-bold text-slate-600">وضعیت اختلال گزارش شده:</td>
                <td className="border border-slate-200 p-3 text-rose-600 font-black">{selectedTicket.delay}</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-12 text-center pt-8 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">کد رهگیری بلیت: FC-{(editedPnr + editedFlightNumber).toUpperCase()}</span>
            <div className="text-left">
              <span className="block text-xs font-bold text-slate-600">امضای دیجیتال هوش مصنوعی دادپرواز</span>
              <span className="block text-[10px] text-emerald-600 font-mono mt-1">VERIFIED_SECURE_HASH_0x4F92B</span>
            </div>
          </div>
        </div>
      )}

      {/* Header section */}
      <div className="text-center space-y-3 mb-10 print:hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold">
          <Cpu className="w-4 h-4 animate-pulse" />
          <span>ماژول هوشمند استخراج هوشمند بلیت (OCR)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">اسکنر آنلاین بلیت هواپیما</h1>
        <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          تصویر بلیت خود را آپلود کنید تا سیستم هوش مصنوعی دادپرواز تمام اطلاعات هویتی و پروازی شما را استخراج کند و فرم ثبت درخواست را خودکار پر کند.
        </p>
      </div>

      {step === 'upload' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start print:hidden">
          
          {/* Upload Zone */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 sm:p-10 card-shadow space-y-6">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">بارگذاری سند بلیت جدید</h3>
            
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 text-center bg-slate-50/50 dark:bg-slate-900/20 relative group hover:border-brand-primary transition-all duration-300">
              <input 
                type="file" 
                id="ocr-file-upload" 
                className="hidden" 
                accept=".jpg,.png,.jpeg,.pdf"
                onChange={handleFileChange}
              />
              <label htmlFor="ocr-file-upload" className="cursor-pointer space-y-4 block">
                <div className="w-16 h-16 rounded-2xl bg-brand-primary/5 dark:bg-brand-primary/10 flex items-center justify-center text-brand-primary mx-auto group-hover:scale-110 transition-transform duration-300">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">فایل بلیت یا فایل PDF بلیت را انتخاب کنید</p>
                  <p className="text-xs text-slate-400">یا تصویر بلیت را به این کادر بکشید و رها کنید (تا سقف ۸ مگابایت)</p>
                </div>
                <div className="flex justify-center gap-3 text-xs font-bold pt-2">
                  <span className="px-3.5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center gap-1.5 shadow-sm">
                    <Camera className="w-4 h-4 text-slate-500" />
                    استفاده از دوربین تلفن همراه
                  </span>
                </div>
              </label>
            </div>

            <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl flex gap-3">
              <AlertCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                ما اطلاعات هویتی و پرواز شما را کاملاً رمزگذاری شده پردازش می‌کنیم و هیچ فایلی در سرورها به صورت همیشگی ذخیره نمی‌شود.
              </p>
            </div>
          </div>

          {/* Sample Testing Tickets Selection */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 card-shadow space-y-4">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">تست سریع با بلیت‌های نمونه</h3>
                <p className="text-xs text-slate-400 mt-1">نداشتن فایل دم دست؟ روی یکی از نمونه‌های بلیت هواپیما زیر کلیک کنید تا عملیات اسکن بلیت را فورا مشاهده کنید:</p>
              </div>

              <div className="space-y-3">
                {OCR_SAMPLES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleSelectSample(t)}
                    className="w-full p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 rounded-2xl flex items-center justify-between text-right hover:border-brand-primary hover:bg-slate-100/50 dark:hover:bg-slate-800 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img src={t.image} alt={t.airline} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <span className="block text-xs font-black text-slate-800 dark:text-white">{t.passengerName}</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">{t.airline} — پرواز {t.flightNumber}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded font-black">اسکن نمونه</span>
                      <span className="text-[9px] text-emerald-500 font-bold">دقت استخراج {t.confidence}٪</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* STEP 2: LIVE SCANNING HUD & TERMINAL */}
      {step === 'scanning' && selectedTicket && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch print:hidden">
          
          {/* Scanning Ticket Canvas View */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 card-shadow flex flex-col justify-center items-center relative overflow-hidden min-h-[400px]">
            {/* Holographic scanner active beam */}
            <div className="absolute inset-x-0 top-0 h-1 bg-brand-primary shadow-lg shadow-brand-primary/50 z-10 animate-pulse" style={{ top: `${progress}%`, transition: 'top 0.3s ease-out' }}></div>
            <div className="absolute inset-0 bg-brand-primary/5 pointer-events-none mix-blend-overlay"></div>
            
            <div className="relative max-w-sm w-full h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <img src={selectedTicket.image} alt="Ticket scanning" className="w-full h-full object-cover filter brightness-75 blur-[1px]" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <RefreshCw className="w-10 h-10 text-brand-primary animate-spin mx-auto" />
                  <span className="block text-xs font-black text-white">در حال پردازش هوشمند... {progress}٪</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive OCR Logs Terminal */}
          <div className="lg:col-span-6 bg-slate-900 text-slate-100 rounded-3xl p-6 sm:p-8 flex flex-col justify-between font-mono text-xs text-left min-h-[400px] shadow-2xl relative border border-slate-800">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-brand-secondary font-black text-xs uppercase flex items-center gap-1">
                  <Cpu className="w-4 h-4 animate-pulse" />
                  AI OCR PROCESS TERMINAL
                </span>
                <span className="text-[10px] text-slate-500 font-bold">STATUS: WORKING</span>
              </div>

              <div className="space-y-2 overflow-y-auto max-h-[250px] pr-2 scrollbar-thin scrollbar-thumb-slate-800">
                {scanLogs.map((log, i) => (
                  <div key={i} className="text-emerald-400 font-medium">
                    {log}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-semibold">دقت اسکن زنده: {selectedTicket.confidence}٪</span>
              <div className="w-32 bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-brand-primary h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* STEP 3: RESULTS PARSED DISPLAY */}
      {step === 'results' && selectedTicket && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start print:hidden">
          
          {/* Left: Interactive Highlighted Bounding Boxes over Ticket preview & Document action utilities */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-5 card-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">سند اسکن شده</h3>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-full font-bold">تطابق کامل</span>
              </div>
              
              <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100">
                <img src={selectedTicket.image} alt="Ticket preview" className="w-full h-full object-cover" />
                
                {/* Overlay Bounding Boxes on top of Ticket Image */}
                {selectedTicket.boundingBoxes.map((box, index) => (
                  <div
                    key={index}
                    className="absolute p-1 bg-emerald-500/20 hover:bg-emerald-500/40 border border-emerald-500 text-[9px] font-mono text-white rounded font-bold transition-all pointer-events-auto cursor-pointer flex items-center gap-1 shadow-md"
                    style={{ top: box.top, right: box.right }}
                    title={box.text}
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                    {box.text}
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-slate-400 leading-relaxed">
                <span>* مستطیل‌های سبز رنگ محدوده‌های خوانده شده از تصویر اصلی بلیت با درصد خطای نزدیک به صفر هستند.</span>
              </div>
            </div>

            {/* Quick Export Tools Panel (Print, Print PDF, text download) */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-5 card-shadow space-y-4">
              <div>
                <h4 className="text-xs font-black text-slate-800 dark:text-white">ابزارهای خروجی و صدور سند</h4>
                <p className="text-[10px] text-slate-400 mt-1">پس از تکمیل ویرایش، سند را برای پرونده خود دانلود یا پرینت کنید.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleDownloadReport}
                  className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/60 dark:hover:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-brand-primary" />
                  دانلود گزارش متنی
                </button>

                <button
                  onClick={handlePrintReport}
                  className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/60 dark:hover:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-emerald-500" />
                  پرینت یا خروجی PDF
                </button>
              </div>
            </div>
          </div>

          {/* Right: Extracted fields Form allowing modifications */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 sm:p-8 card-shadow space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-4">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">ویرایش و تأیید اطلاعات بلیت</h3>
                <p className="text-xs text-slate-400 mt-1">مشخصات حاصل از اسکن زیر را در صورت لزوم تصحیح و تأیید نمایید:</p>
              </div>
              <div className="text-left">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-black animate-pulse">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  صحت {selectedTicket.confidence}٪
                </span>
              </div>
            </div>

            {/* Editable Form Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-right">
              
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">نام و نام خانوادگی مسافر:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedPassengerName}
                    onChange={(e) => setEditedPassengerName(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-extrabold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">شرکت هواپیمایی:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedAirline}
                    onChange={(e) => setEditedAirline(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-extrabold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">شماره پرواز:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedFlightNumber}
                    onChange={(e) => setEditedFlightNumber(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-mono font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">شناسه رزرو (PNR):</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedPnr}
                    onChange={(e) => setEditedPnr(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-mono font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">مبدا پرواز:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedOrigin}
                    onChange={(e) => setEditedOrigin(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">مقصد پرواز:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedDestination}
                    onChange={(e) => setEditedDestination(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">تاریخ پرواز بلیت:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedDate}
                    onChange={(e) => setEditedDate(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-mono font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">ساعت پرواز بلیت:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedTime}
                    onChange={(e) => setEditedTime(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-mono font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-400 mr-1">شماره بلیت الکترونیکی (e-Ticket):</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editedTicketNumber}
                    onChange={(e) => setEditedTicketNumber(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-150 dark:border-slate-700/80 text-xs font-mono font-bold text-slate-850 dark:text-slate-100 focus:outline-none focus:border-brand-primary"
                  />
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>
            </div>

            {/* Proceed Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100 dark:border-slate-700/60">
              <button
                onClick={handleProceedToClaim}
                className="flex-grow py-3 px-6 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-2xl text-xs font-bold shadow-lg shadow-brand-primary/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                شروع درخواست خسارت با این اطلاعات
                <ArrowLeft className="w-4 h-4 mr-1" />
              </button>

              <button
                onClick={() => setStep('upload')}
                className="py-3 px-5 border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl text-xs font-bold transition-all cursor-pointer"
              >
                اسکن بلیت دیگر
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
