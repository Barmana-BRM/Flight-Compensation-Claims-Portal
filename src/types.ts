/**
 * Types & Interfaces for Flight Compensation System
 */

export type AppView = 
  | 'home' 
  | 'wizard' 
  | 'tracker' 
  | 'ocr'
  | 'articles' 
  | 'article-detail' 
  | 'about' 
  | 'terms' 
  | 'faq' 
  | 'contact'
  | 'admin-dashboard'
  | 'design-system';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StepItem {
  id: string;
  number: number;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  flight: string;
  amount: string;
  avatar: string;
  comment: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  author: string;
}

// Editable CMS Content Structure
export interface CMSContent {
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  stats: StatItem[];
  benefits: BenefitItem[];
  steps: StepItem[];
  reviews: ReviewItem[];
  faqs: FAQItem[];
  articles: ArticleItem[];
  aboutText: string;
  termsText: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
}

// Wizard Claim Data Structure
export interface ClaimData {
  id?: string;
  trackingCode?: string;
  status: 'submitted' | 'reviewing' | 'legal_process' | 'approved' | 'paid' | 'rejected';
  createdAt: string;
  
  // Step 1: Personal Info
  firstName: string;
  lastName: string;
  nationalId: string;
  mobile: string;
  email: string;
  iban: string; // Shaba number for payout
  
  // Step 2: Flight Info
  flightNumber: string;
  airline: string;
  flightDate: string;
  flightTime: string;
  origin: string;
  destination: string;
  delayDuration: string; // e.g., "3+ hours", "Cancelled", "Overbooked"
  ticketNumber: string;
  
  // Step 3: Ticket Document & OCR
  ticketFile: {
    name: string;
    size: string;
    previewUrl?: string;
  } | null;
  ocrExtracted: boolean;
  ocrScore: number; // match certainty percentage
}

// Tracker State
export interface TrackingStage {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'current' | 'upcoming';
}
