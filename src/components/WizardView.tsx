import React, { useState, useEffect } from 'react';
import { AppView, ClaimData } from '../types';
import { AirlineFlight } from '../mockData';
import { 
  Check, ArrowLeft, ArrowRight, UploadCloud, Cpu, Camera, 
  AlertCircle, FileText, CheckCircle2, RefreshCw, Sparkles, HelpCircle, ShieldAlert
} from 'lucide-react';

interface WizardViewProps {
  preloadedFlight: AirlineFlight | null;
  setPreloadedFlight: (val: AirlineFlight | null) => void;
  preloadedTicket: any | null;
  setPreloadedTicket: (val: any | null) => void;
  onSubmitClaim: (claim: ClaimData) => void;
  addToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

// Built-in Sample Tickets for OCR testing
const SAMPLE_TICKETS = [
  {
    id: "t-mahan",
    airline: "ماهان",
    flightNumber: "W5-1083",
    passengerName: "پوریا منتظری",
    origin: "تهران (THR)",
    destination: "مشهد (MHD)",
    pnr: "PNRMHN",
    ticketNumber: "8319023405",
    date: "۱۴۰۵/۰۴/۰۱",
    time: "۰۸:۳۰",
    delay: "۴ ساعت",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "t-iranair",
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
    image: "https://images.unsplash.com/photo-1483450388369-9ed95738483c?auto=format&fit=crop&q=80&w=300"
  }
];

export default function WizardView({ 
  preloadedFlight, setPreloadedFlight, preloadedTicket, setPreloadedTicket, onSubmitClaim, addToast 
}: WizardViewProps) {
  const [step, setStep] = useState(1);

  // Form State
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Step 2: Identity Info
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [iban, setIban] = useState('IR');

  // Step 3: Flight Info
  const [flightNumber, setFlightNumber] = useState('');
  const [airline, setAirline] = useState('ماهان');
  const [flightDate, setFlightDate] = useState('');
  const [flightTime, setFlightTime] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [pnr, setPnr] = useState('');
  const [ticketNumber, setTicketNumber] = useState('');
  const [delayDuration, setDelayDuration] = useState('۳ ساعت');

  // Step 4: Upload & OCR State
  const [uploadedFile, setUploadedFile] = useState<{name: string, size: string, previewUrl?: string} | null>(null);
  const [ocrScanning, setOcrScanning] = useState(false);
  const [ocrCompleted, setOcrCompleted] = useState(false);
  const [ocrLog, setOcrLog] = useState<string[]>([]);
  const [ocrScore, setOcrScore] = useState(0);

  // Field validation helper state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // If a flight was preloaded from the homepage status checker, fill the fields!
  useEffect(() => {
    if (preloadedFlight) {
      setFlightNumber(preloadedFlight.flightNumber);
      setAirline(preloadedFlight.airline);
      setOrigin(preloadedFlight.origin);
      setDestination(preloadedFlight.destination);
      setFlightTime(preloadedFlight.scheduledTime);
      setDelayDuration(preloadedFlight.delayAmount);
      addToast(`اطلاعات پرواز ${preloadedFlight.flightNumber} با موفقیت بارگذاری شد.`, 'info');
    }
  }, [preloadedFlight]);

  // If a ticket was preloaded from the OCR scanner, fill ALL the fields and proceed to step 2!
  useEffect(() => {
    if (preloadedTicket) {
      const nameParts = preloadedTicket.passengerName.split(' ');
      setFirstName(nameParts[0] || '');
      setLastName(nameParts.slice(1).join(' ') || '');
      setFlightNumber(preloadedTicket.flightNumber);
      setAirline(preloadedTicket.airline);
      setOrigin(preloadedTicket.origin);
      setDestination(preloadedTicket.destination);
      setFlightDate(preloadedTicket.flightDate);
      setFlightTime(preloadedTicket.flightTime);
      setPnr(preloadedTicket.pnr);
      setTicketNumber(preloadedTicket.ticketNumber);
      setDelayDuration(preloadedTicket.delayDuration || '۳ ساعت تاخیر');
      setAgreedToTerms(true); // Auto-agree to terms since they filled via smart scanning
      
      if (preloadedTicket.ticketFile) {
        setUploadedFile(preloadedTicket.ticketFile);
        setOcrCompleted(true);
        setOcrScore(97);
      }
      
      setStep(2); // Go to travelers info step
      setPreloadedTicket(null); // Clear preload
      addToast("اطلاعات حاصل از اسکن هوشمند بلیت بارگذاری شد. لطفا مشخصات هویتی خود را بررسی کنید.", "success");
    }
  }, [preloadedTicket]);

  // Form Field Validation
  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!agreedToTerms) {
        newErrors.terms = "جهت ادامه باید قوانین سامانه را مطالعه و تایید کنید.";
      }
    }

    if (currentStep === 2) {
      if (!firstName.trim()) newErrors.firstName = "وارد کردن نام الزامی است.";
      if (!lastName.trim()) newErrors.lastName = "وارد کردن نام خانوادگی الزامی است.";
      
      const nationalIdRegex = /^[0-9]{10}$/;
      if (!nationalIdRegex.test(nationalId)) {
        newErrors.nationalId = "کد ملی باید دقیقا ۱۰ رقم عددی باشد.";
      }
      
      const mobileRegex = /^09[0-9]{9}$/;
      if (!mobileRegex.test(mobile)) {
        newErrors.mobile = "شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد.";
      }

      if (email.trim() && !email.includes('@')) {
        newErrors.email = "آدرس ایمیل معتبر نیست.";
      }

      const ibanRegex = /^IR[0-9]{24}$/i;
      if (!ibanRegex.test(iban.replace(/\s/g, ''))) {
        newErrors.iban = "شماره شبا نامعتبر است. شبا باید با IR و ۲۴ رقم عددی باشد.";
      }
    }

    if (currentStep === 3) {
      if (!flightNumber.trim()) newErrors.flightNumber = "شماره پرواز الزامی است.";
      if (!origin.trim()) newErrors.origin = "فرودگاه مبدا را وارد کنید.";
      if (!destination.trim()) newErrors.destination = "فرودگاه مقصد را وارد کنید.";
      if (!flightDate.trim()) newErrors.flightDate = "تاریخ پرواز الزامی است.";
      if (pnr.trim() && pnr.length < 5) {
        newErrors.pnr = "کد رزرو (PNR) معمولاً ۵ یا ۶ حرفی است.";
      }
    }

    if (currentStep === 4) {
      if (!uploadedFile) {
        newErrors.file = "لطفاً بلیت یا مدرک پرواز خود را بارگذاری یا اسکن کنید.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    } else {
      addToast("لطفاً خطاهای فرم را برطرف نمایید.", "error");
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  // OCR Processing Simulation
  const runOCRSimulation = (ticketType: typeof SAMPLE_TICKETS[0]) => {
    setOcrScanning(true);
    setOcrCompleted(false);
    setOcrLog([]);
    setOcrScore(0);

    const logs = [
      "شروع به تحلیل ساختار فایل...",
      "در حال اسکن فراداده و حاشیه‌های سند...",
      "شناسایی الگوی بلیت شرکت " + ticketType.airline + "...",
      "استخراج فیلد نام مسافر: " + ticketType.passengerName,
      "شناسایی کد پرواز: " + ticketType.flightNumber,
      "مبدأ: " + ticketType.origin + " | مقصد: " + ticketType.destination,
      "کد پیگیری رزرو (PNR): " + ticketType.pnr,
      "اسکن با موفقیت به پایان رسید."
    ];

    logs.forEach((logText, idx) => {
      setTimeout(() => {
        setOcrLog(prev => [...prev, logText]);
        if (idx === logs.length - 1) {
          setOcrScanning(false);
          setOcrCompleted(true);
          setOcrScore(96);
          setUploadedFile({
            name: `بلیت_اسکن_شده_${ticketType.id}.jpg`,
            size: "۳۱۰ کیلوبایت",
            previewUrl: ticketType.image
          });

          // Autofill extracted fields
          const nameParts = ticketType.passengerName.split(' ');
          setFirstName(nameParts[0] || '');
          setLastName(nameParts.slice(1).join(' ') || '');
          setFlightNumber(ticketType.flightNumber);
          setAirline(ticketType.airline);
          setOrigin(ticketType.origin);
          setDestination(ticketType.destination);
          setFlightTime(ticketType.time);
          setFlightDate(ticketType.date);
          setPnr(ticketType.pnr);
          setTicketNumber(ticketType.ticketNumber);
          setDelayDuration(ticketType.delay);

          addToast("اطلاعات بلیت با استفاده از اسکنر هوشمند استخراج و تکمیل گردید.", "success");
        }
      }, (idx + 1) * 600);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(0) + " کیلوبایت",
        previewUrl: URL.createObjectURL(file)
      });
      addToast("فایل بلیت شما با موفقیت پیوست شد.", "success");
    }
  };

  const handleFinalSubmit = () => {
    // Generate code
    const trackingCode = "FC-" + Math.floor(100000 + Math.random() * 90000);
    const newClaim: ClaimData = {
      trackingCode,
      status: "submitted",
      createdAt: "۱۴۰۵/۰۴/۰۳",
      firstName,
      lastName,
      nationalId,
      mobile,
      email,
      iban,
      flightNumber,
      airline,
      flightDate,
      flightTime,
      origin,
      destination,
      delayDuration,
      ticketNumber,
      ticketFile: uploadedFile,
      ocrExtracted: ocrCompleted,
      ocrScore
    };

    onSubmitClaim(newClaim);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 animate-in fade-in duration-300" id="wizard-container">
      
      {/* Title Header */}
      <div className="text-center space-y-3 mb-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">ثبت هوشمند پرونده دریافت غرامت</h1>
        <p className="text-xs sm:text-sm text-slate-500">پیمودن ۵ مرحله ساده و کمتر از ۵ دقیقه تا تشکیل کارتابل حقوقی شما</p>
      </div>

      {/* Progress indicators bar */}
      <div className="mb-10 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-2xl p-5 card-shadow">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-3">
          <span>درصد تکمیل: {Math.round((step / 5) * 100)}٪</span>
          <span className="text-brand-primary font-black">مرحله {step} از ۵</span>
        </div>
        <div className="progress-line rounded-full overflow-hidden">
          <div 
            className="progress-fill rounded-full"
            style={{ width: `${(step / 5) * 100}%` }}
          ></div>
        </div>

        {/* Step circles */}
        <div className="grid grid-cols-5 gap-1 mt-5 text-[10px] sm:text-xs text-center font-bold">
          {[
            "قوانین سامانه",
            "اطلاعات هویتی",
            "مشخصات پرواز",
            "آپلود بلیت",
            "مرور و ثبت نهایی"
          ].map((title, index) => {
            const stepNum = index + 1;
            const isCompleted = step > stepNum;
            const isActive = step === stepNum;
            return (
              <div key={stepNum} className="space-y-1.5 flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-extrabold transition-all duration-300 ${
                  isCompleted ? 'bg-brand-success text-white' :
                  isActive ? 'bg-brand-primary text-white scale-110' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'
                }`}>
                  {isCompleted ? <Check className="w-3 h-3" /> : stepNum}
                </div>
                <span className={`hidden sm:block ${isActive ? 'text-brand-primary' : isCompleted ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400'}`}>{title}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* WIZARD CARD CONTENT */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 rounded-3xl p-6 sm:p-8 card-shadow">
        
        {/* STEP 1: RULES & CONDITIONS */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-brand-primary" />
              قوانین و شرایط استفاده از خدمات حقوقی دادپرواز
            </h2>
            <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 p-4 sm:p-5 rounded-2xl h-64 overflow-y-auto text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-4 font-medium">
              <p className="font-extrabold text-slate-900 dark:text-white">لطفاً پیش از ثبت درخواست، مفاد تفاهم‌نامه زیر را با دقت مطالعه فرمایید:</p>
              <p>۱. سامانه دادپرواز به عنوان وکیل و نماینده قانونی شما، فرآیند پیگیری، مذاکره، و ثبت دادخواست رسمی در مراجع نظارتی و قضایی را تا زمان اخذ خسارت بر عهده می‌گیرد.</p>
              <p>۲. ثبت‌نام، کارشناسی اولیه پرونده، و تخمین خسارت کاملاً رایگان است. هیچ‌گونه پیش‌پرداخت یا هزینه‌ای بابت مشاوره اخذ نمی‌گردد.</p>
              <p>۳. کارمزد سامانه معادل ۲۵٪ (بیست و پنج درصد) از مبلغ خالص خسارت وصول شده از شرکت هواپیمایی است. این مبلغ به صورت خودکار و تنها پس از واریز پول کسر می‌شود. در صورت عدم وصول خسارت، هیچ کارمزدی تعلق نمی‌گیرد و مسافر تعهد مالی ندارد.</p>
              <p>۴. کاربر موظف است اطلاعات هویتی و مشخصات بلیت را کاملاً دقیق و منطبق با واقعیت درج کند. ارائه بلیت مجعول یا اطلاعات غلط علاوه بر رد پرونده، مسئولیت حقوقی برای متقاضی به همراه دارد.</p>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="agree-checkbox"
                checked={agreedToTerms}
                onChange={(e) => {
                  setAgreedToTerms(e.target.checked);
                  if (errors.terms) setErrors(prev => ({...prev, terms: ''}));
                }}
                className="w-5 h-5 accent-brand-primary text-white border-slate-300 rounded cursor-pointer mt-0.5"
              />
              <label htmlFor="agree-checkbox" className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-bold cursor-pointer select-none">
                مفاد تفاهم‌نامه فوق را با دقت مطالعه نموده و به سامانه دادپرواز جهت پیگیری پرونده وکالت تام می‌دهم.
              </label>
            </div>
            {errors.terms && (
              <p className="text-xs font-bold text-brand-danger flex items-center gap-1 mt-1">
                <AlertCircle className="w-4 h-4" />
                {errors.terms}
              </p>
            )}
          </div>
        )}

        {/* STEP 2: IDENTITY INFO */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">۱. اطلاعات شناسایی و بانکی مسافر (ذینفع)</h2>
            <p className="text-xs text-slate-400">اطلاعات باید دقیقا مطابق با کارت ملی شما باشد تا مراجع قضایی آن را تایید کنند.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">نام</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="مثال: پوریا"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.firstName && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.firstName}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">نام خانوادگی</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="مثال: منتظری"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.lastName && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.lastName}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">کد ملی (۱۰ رقم بدون خط تیره)</label>
                <input
                  type="text"
                  maxLength={10}
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value.replace(/\D/g, ''))}
                  placeholder="مثال: ۰۰۱۲۳۴۵۶۷۸"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.nationalId && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.nationalId}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">شماره موبایل (جهت اطلاع‌رسانی پیامکی)</label>
                <input
                  type="text"
                  maxLength={11}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.mobile && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.mobile}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">آدرس ایمیل (اختیاری)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.email && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.email}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">شماره شبا حساب (بنام مسافر جهت واریز غرامت)</label>
                <input
                  type="text"
                  value={iban}
                  onChange={(e) => setIban(e.target.value.toUpperCase())}
                  placeholder="IR..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.iban && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.iban}</span>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: FLIGHT INFO */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">۲. جزئیات پرواز و ایرلاین مربوطه</h2>
            <p className="text-xs text-slate-400">مشخصات دقیق پرواز خود را که دچار مشکل شده است درج کنید.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">شماره پرواز</label>
                <input
                  type="text"
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
                  placeholder="مثال: W5-1083"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.flightNumber && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.flightNumber}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">شرکت هواپیمایی (ایرلاین)</label>
                <select
                  value={airline}
                  onChange={(e) => setAirline(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                >
                  <option value="ماهان">هواپیمایی ماهان</option>
                  <option value="ایران‌ایر">ایران‌ایر (هما)</option>
                  <option value="آسمان">هواپیمایی آسمان</option>
                  <option value="قشم‌ایر">قشم‌ایر</option>
                  <option value="کیش‌ایر">کیش‌ایر</option>
                  <option value="معراج">هواپیمایی معراج</option>
                  <option value="خارجی">ایرلاین خارجی (امارات، قطر و...)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">فرودگاه مبدأ</label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="مثال: تهران (مهرآباد)"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.origin && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.origin}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">فرودگاه مقصد</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="مثال: مشهد (شهید هاشمی‌نژاد)"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.destination && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.destination}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">تاریخ پرواز بلیت</label>
                <input
                  type="text"
                  value={flightDate}
                  onChange={(e) => setFlightDate(e.target.value)}
                  placeholder="مثال: ۱۴۰۵/۰۴/۰۱"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.flightDate && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.flightDate}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">ساعت رسمی پرواز</label>
                <input
                  type="text"
                  value={flightTime}
                  onChange={(e) => setFlightTime(e.target.value)}
                  placeholder="مثال: ۰۸:۳۰"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">شناسه رزرو (PNR) - ۶ حرفی</label>
                <input
                  type="text"
                  maxLength={6}
                  value={pnr}
                  onChange={(e) => setPnr(e.target.value.toUpperCase())}
                  placeholder="مثال: ASDFGH"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-left focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
                {errors.pnr && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.pnr}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">مدت زمان تاخیر یا لغو</label>
                <select
                  value={delayDuration}
                  onChange={(e) => setDelayDuration(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-primary focus:outline-none"
                >
                  <option value="۲ ساعت تاخیر">۲ تا ۳ ساعت تاخیر</option>
                  <option value="۳ ساعت تاخیر">۳ تا ۴ ساعت تاخیر</option>
                  <option value="۴+ ساعت تاخیر">بیش از ۴ ساعت تاخیر</option>
                  <option value="لغو کامل پرواز">لغو کامل پرواز (ابطال)</option>
                  <option value="جا ماندن به دلیل اضافه رزرو">جلوگیری از سوار شدن (Overbook)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: FILE UPLOAD & AI OCR SIMULATION */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-brand-secondary" />
              بارگذاری بلیت و استخراج اطلاعات هوشمند (AI OCR)
            </h2>
            <p className="text-xs text-slate-400">می‌توانید فایل بلیت خود را آپلود کنید یا دکمه‌های زیر را جهت شبیه‌سازی اسکن بلیت با هوش مصنوعی بفشارید:</p>

            {/* Simulated Live OCR Trigger Panels */}
            <div className="grid grid-cols-2 gap-4">
              {SAMPLE_TICKETS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => runOCRSimulation(t)}
                  disabled={ocrScanning}
                  className="p-3 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl text-right transition-all group flex flex-col justify-between cursor-pointer disabled:opacity-50"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-brand-primary uppercase">شبیه‌سازی اسکن OCR بلیت</span>
                    <h4 className="text-xs font-black text-slate-800 dark:text-white">{t.passengerName}</h4>
                    <span className="block text-[10px] text-slate-400">{t.airline} - پرواز {t.flightNumber}</span>
                  </div>
                  <div className="mt-3 text-[10px] font-semibold text-brand-primary group-hover:underline flex items-center gap-1">
                    اسکن هوشمند این بلیت نمونه
                    <ArrowLeft className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>

            {/* Interactive Drag and Drop Container */}
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700/60 rounded-3xl p-6 sm:p-10 text-center bg-slate-50/50 dark:bg-slate-900/30 relative overflow-hidden">
              <input
                type="file"
                id="ticket-file-input"
                className="hidden"
                accept=".pdf,.jpg,.png,.jpeg"
                onChange={handleFileUpload}
              />
              <label htmlFor="ticket-file-input" className="cursor-pointer space-y-4 block">
                <div className="w-16 h-16 rounded-full bg-brand-primary/5 dark:bg-brand-primary/10 flex items-center justify-center text-brand-primary mx-auto">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">فایل بلیت را اینجا رها کنید یا کلیک نمایید</p>
                  <p className="text-xs text-slate-400">فرمت‌های قابل قبول: PDF, JPG, PNG (حداکثر ۵ مگابایت)</p>
                </div>
                
                <div className="flex items-center justify-center gap-3 pt-2 text-xs font-bold">
                  <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 transition-all flex items-center gap-1">
                    <Camera className="w-4 h-4" />
                    استفاده از دوربین گوشی
                  </span>
                </div>
              </label>

              {/* Laser OCR holographic effect when scanning */}
              {ocrScanning && (
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-center text-white space-y-4 p-5">
                  <div className="absolute top-0 left-0 w-full h-1 bg-brand-secondary animate-bounce shadow-lg"></div>
                  <RefreshCw className="w-8 h-8 text-brand-secondary animate-spin" />
                  <div className="text-center space-y-1.5 max-w-xs">
                    <p className="text-xs font-bold text-brand-secondary">سامانه در حال بازخوانی اطلاعات بلیت...</p>
                    <div className="bg-black/40 text-[10px] font-mono rounded-lg p-2.5 h-16 overflow-y-auto text-left flex flex-col justify-end text-emerald-400">
                      {ocrLog.map((log, i) => (
                        <span key={i} className="block">{log}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Displaying Uploaded File Details & OCR Matching Confidence Score */}
            {uploadedFile && (
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-10 h-10 text-brand-primary" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{uploadedFile.name}</h4>
                    <span className="text-[10px] text-slate-400">سایز فایل: {uploadedFile.size}</span>
                  </div>
                </div>
                
                {ocrCompleted && (
                  <div className="text-left">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-brand-success text-[10px] font-black">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      اسکن هوشمند: موفقیت‌آمیز
                    </span>
                    <span className="block text-[9px] text-slate-400 mt-1">تطابق اطلاعات: {ocrScore}٪</span>
                  </div>
                )}
              </div>
            )}
            
            {errors.file && <span className="text-[10px] text-brand-danger font-bold mt-1 block">{errors.file}</span>}
          </div>
        )}

        {/* STEP 5: OVERVIEW & CONFIRMATION */}
        {step === 5 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">۳. بررسی صحت اطلاعات و تایید نهایی</h2>
            <p className="text-xs text-slate-400">لطفاً موارد زیر را قبل از تشکیل پرونده حقوقی نهایی بررسی نمایید.</p>

            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">اطلاعات هویتی متقاضی</h3>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">نام و نام خانوادگی:</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{firstName} {lastName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">کد ملی مسافر:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{nationalId}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">شماره موبایل:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{mobile}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">شماره شبا واریز:</span>
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">{iban}</span>
                </div>
              </div>

              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pt-2 pb-2">مشخصات بلیت و پرواز</h3>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">شرکت هواپیمایی:</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{airline} (پرواز {flightNumber})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">مسیر سفر:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{origin} ← {destination}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">تاریخ و ساعت مقرر:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{flightDate} ساعت {flightTime}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] mb-0.5">نوع مشکل پروازی:</span>
                  <span className="font-bold text-brand-danger">{delayDuration}</span>
                </div>
              </div>

              {uploadedFile && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">بلیت پیوست شده:</span>
                  <span className="text-brand-primary font-bold">{uploadedFile.name}</span>
                </div>
              )}
            </div>

            <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-semibold">
                با ارسال نهایی، پرونده شما وارد فاز کارشناسی حقوقی می‌گردد. پس از بررسی، یک پیامک شامل کد رهگیری و لینک کارتابل برای شما ارسال خواهد شد.
              </p>
            </div>
          </div>
        )}

        {/* CONTROLS BUTTONS PANEL */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-100 dark:border-slate-700/60">
          {step > 1 ? (
            <button
              onClick={handlePrevStep}
              className="px-6 py-3 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 ml-1" />
              مرحله قبل
            </button>
          ) : (
            <div></div> // Placeholder to keep submit on left side
          )}

          {step < 5 ? (
            <button
              onClick={handleNextStep}
              className="px-8 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/10 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              مرحله بعد
              <ArrowLeft className="w-4 h-4 mr-1" />
            </button>
          ) : (
            <button
              onClick={handleFinalSubmit}
              className="px-8 py-3 bg-brand-success hover:bg-brand-success/95 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-success/15 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              تایید نهایی و تشکیل پرونده
              <Check className="w-4 h-4 mr-1" />
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
