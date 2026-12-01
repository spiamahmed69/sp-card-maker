// SP Card Maker — single source of truth.
// Routes + SEO + catalogue data. Used by the router, the sitemap generator
// and the prerender script, so a route cannot ship without unique SEO.
// All content here is OWN content written for this site. Nothing is copied
// from the reference site — no copied candidate names, creator names,
// phone numbers, emails or images. Sample items are labelled নমুনা.
export const SITE_URL = 'https://sp-card-maker.vercel.app'
export const SITE_NAME = 'SP Card Maker'

export const CATEGORIES = [
  { id: 'all', label: 'সব ফ্রেম' },
  { id: 'election', label: 'নির্বাচন' },
  { id: 'political', label: 'রাজনৈতিক' },
  { id: 'festival', label: 'উৎসব' },
  { id: 'islamic', label: 'ইসলামিক' },
  { id: 'birthday', label: 'জন্মদিন' },
  { id: 'other', label: 'বিবিধ' },
]

// 20 own photo-frame designs (10 photo frames + 10 text frames). Each design is drawn with SVG/CSS in the
// preview and with canvas in the editor — no copied images.
export const FRAMES = [
  { id: 1, slug: 'eid-mubarak-frame', title: 'ঈদ মোবারক ফ্রেম', category: 'festival', pattern: 'arch', bg1: '#0a6c2e', bg2: '#166534', accent: '#f5c542', accent2: '#fff7d6', ink: '#ffffff', photo: 'circle', headline: 'ঈদ মোবারক', sub: 'ঈদুল ফিতরের শুভেচ্ছা', isText: false },
  { id: 2, slug: 'happy-birthday-frame', title: 'শুভ জন্মদিন ফ্রেম', category: 'birthday', pattern: 'confetti', bg1: '#7c3aed', bg2: '#db2777', accent: '#fde68a', accent2: '#ffffff', ink: '#ffffff', photo: 'circle', headline: 'শুভ জন্মদিন', sub: 'জন্মদিনের অনেক অনেক শুভেচ্ছা', isText: false },
  { id: 3, slug: 'member-candidate-frame', title: 'মেম্বার পদপ্রার্থী ফ্রেম', category: 'election', pattern: 'ribbon', bg1: '#14532d', bg2: '#0a6c2e', accent: '#f5c542', accent2: '#e8f5e9', ink: '#ffffff', photo: 'rect', headline: 'মেম্বার পদপ্রার্থী', sub: 'আপনার ভোট, আপনার ভবিষ্যৎ', isText: true },
  { id: 4, slug: 'mahfil-frame', title: 'মাহফিল শুভেচ্ছা ফ্রেম', category: 'islamic', pattern: 'arch', bg1: '#0f766e', bg2: '#134e4a', accent: '#fbbf24', accent2: '#fef3c7', ink: '#ffffff', photo: 'circle', headline: 'মাহফিল', sub: 'ওয়াজ মাহফিলের শুভেচ্ছা', isText: false },
  { id: 5, slug: 'student-reception-frame', title: 'কৃতি শিক্ষার্থী সংবর্ধনা ফ্রেম', category: 'other', pattern: 'geometric', bg1: '#1e3a5f', bg2: '#1e40af', accent: '#f5c542', accent2: '#dbeafe', ink: '#ffffff', photo: 'rect', headline: 'কৃতি শিক্ষার্থী সংবর্ধনা', sub: 'সাফল্যের জন্য অভিনন্দন', isText: true },
  { id: 6, slug: 'eid-reunion-frame', title: 'ঈদ পুনর্মিলনী ফ্রেম', category: 'festival', pattern: 'floral', bg1: '#065f46', bg2: '#047857', accent: '#fde68a', accent2: '#ecfdf5', ink: '#ffffff', photo: 'circle', headline: 'ঈদ পুনর্মিলনী', sub: 'সবাই মিলে ঈদের আনন্দ', isText: false },
  { id: 7, slug: 'chairman-candidate-frame', title: 'চেয়ারম্যান পদপ্রার্থী ফ্রেম', category: 'election', pattern: 'ribbon', bg1: '#052e16', bg2: '#166534', accent: '#f5c542', accent2: '#dcfce7', ink: '#ffffff', photo: 'rect', headline: 'চেয়ারম্যান পদপ্রার্থী', sub: 'উন্নয়নের অঙ্গীকার', isText: true },
  { id: 8, slug: 'ramadan-mubarak-frame', title: 'রমজান মোবারক ফ্রেম', category: 'islamic', pattern: 'arch', bg1: '#1b4332', bg2: '#2d6a4f', accent: '#fbbf24', accent2: '#fef9c3', ink: '#ffffff', photo: 'circle', headline: 'রমজান মোবারক', sub: 'পবিত্র মাহে রমজানের শুভেচ্ছা', isText: true },
  { id: 9, slug: 'victory-day-frame', title: 'বিজয় দিবস ফ্রেম', category: 'political', pattern: 'geometric', bg1: '#b91c1c', bg2: '#166534', accent: '#ffffff', accent2: '#fee2e2', ink: '#ffffff', photo: 'circle', headline: 'বিজয় দিবস', sub: 'মহান বিজয় দিবসের শুভেচ্ছা', isText: false },
  { id: 10, slug: 'newborn-wish-frame', title: 'নবজাতকের শুভেচ্ছা ফ্রেম', category: 'birthday', pattern: 'confetti', bg1: '#0369a1', bg2: '#0ea5e9', accent: '#fde68a', accent2: '#e0f2fe', ink: '#ffffff', photo: 'circle', headline: 'নবজাতকের শুভেচ্ছা', sub: 'নতুন অতিথিকে স্বাগতম', isText: true },
  { id: 11, slug: 'pohela-boishakh-frame', title: 'পহেলা বৈশাখ ফ্রেম', category: 'festival', pattern: 'floral', bg1: '#dc2626', bg2: '#991b1b', accent: '#ffffff', accent2: '#fee2e2', ink: '#ffffff', photo: 'circle', headline: 'শুভ নববর্ষ', sub: 'পহেলা বৈশাখের শুভেচ্ছা', isText: false },
  { id: 12, slug: 'shuvo-bibaho-frame', title: 'শুভ বিবাহ ফ্রেম', category: 'other', pattern: 'arch', bg1: '#9d174d', bg2: '#be185d', accent: '#fbcfe8', accent2: '#fdf2f8', ink: '#ffffff', photo: 'circle', headline: 'শুভ বিবাহ', sub: 'নবদম্পতিকে শুভেচ্ছা', isText: false },
  { id: 13, slug: 'independence-day-frame', title: 'স্বাধীনতা দিবস ফ্রেম', category: 'political', pattern: 'geometric', bg1: '#166534', bg2: '#14532d', accent: '#ffffff', accent2: '#dcfce7', ink: '#ffffff', photo: 'circle', headline: 'স্বাধীনতা দিবস', sub: 'মহান স্বাধীনতা দিবসের শুভেচ্ছা', isText: false },
  { id: 14, slug: 'eid-ul-adha-frame', title: 'ঈদুল আজহা ফ্রেম', category: 'festival', pattern: 'confetti', bg1: '#0e7490', bg2: '#155e75', accent: '#fde68a', accent2: '#ecfeff', ink: '#ffffff', photo: 'circle', headline: 'ঈদুল আজহা মোবারক', sub: 'ত্যাগের ঈদের শুভেচ্ছা', isText: false },
  { id: 15, slug: 'teachers-day-frame', title: 'শিক্ষক দিবস ফ্রেম', category: 'other', pattern: 'ribbon', bg1: '#6d28d9', bg2: '#7c3aed', accent: '#fde68a', accent2: '#ede9fe', ink: '#ffffff', photo: 'circle', headline: 'শিক্ষক দিবস', sub: 'শিক্ষকের প্রতি শ্রদ্ধা ও ভালোবাসা', isText: false },
  { id: 16, slug: 'councilor-candidate-frame', title: 'কাউন্সিলর পদপ্রার্থী ফ্রেম', category: 'election', pattern: 'ribbon', bg1: '#1e3a5f', bg2: '#1e40af', accent: '#f5c542', accent2: '#dbeafe', ink: '#ffffff', photo: 'rect', headline: 'কাউন্সিলর পদপ্রার্থী', sub: 'আপনার ভোট, আপনার ভবিষ্যৎ', isText: true },
  { id: 17, slug: 'teacher-reception-frame', title: 'শিক্ষক সংবর্ধনা ফ্রেম', category: 'other', pattern: 'geometric', bg1: '#065f46', bg2: '#047857', accent: '#fde68a', accent2: '#ecfdf5', ink: '#ffffff', photo: 'rect', headline: 'শিক্ষক সংবর্ধনা', sub: 'শিক্ষকের প্রতি কৃতজ্ঞতা', isText: true },
  { id: 18, slug: 'bibaho-shuvechha-frame', title: 'বিবাহ শুভেচ্ছা ফ্রেম', category: 'other', pattern: 'floral', bg1: '#9d174d', bg2: '#831843', accent: '#fbcfe8', accent2: '#fdf2f8', ink: '#ffffff', photo: 'rect', headline: 'বিবাহ শুভেচ্ছা', sub: 'নবদম্পতির সুখী জীবনের শুভকামনা', isText: true },
  { id: 19, slug: 'mahfil-chief-guest-frame', title: 'ওয়াজ মাহফিল প্রধান অতিথি ফ্রেম', category: 'islamic', pattern: 'arch', bg1: '#134e4a', bg2: '#0f766e', accent: '#fbbf24', accent2: '#fef3c7', ink: '#ffffff', photo: 'rect', headline: 'প্রধান অতিথি', sub: 'ওয়াজ মাহফিলের প্রধান অতিথি', isText: true },
  { id: 20, slug: 'upazila-chairman-candidate-frame', title: 'উপজেলা চেয়ারম্যান পদপ্রার্থী ফ্রেম', category: 'election', pattern: 'ribbon', bg1: '#052e16', bg2: '#14532d', accent: '#f5c542', accent2: '#dcfce7', ink: '#ffffff', photo: 'rect', headline: 'উপজেলা চেয়ারম্যান পদপ্রার্থী', sub: 'উন্নয়নের অঙ্গীকার', isText: true },
]

export const TEXT_FRAME_IDS = [3, 5, 7, 8, 10, 16, 17, 18, 19, 20]

export const NEWS_TEMPLATES = [
  { id: 1, slug: 'standard-news', name: 'স্ট্যান্ডার্ড নিউজ', style: 'standard', accent: '#0a6c2e', bg: '#ffffff', desc: 'সাধারণ সংবাদের জন্য পরিষ্কার ও পেশাদার ডিজাইন।' },
  { id: 2, slug: 'classic-news', name: 'ক্লাসিক নিউজ', style: 'classic', accent: '#1e3a5f', bg: '#f8fafc', desc: 'সংবাদপত্রের ধাঁচে ক্লাসিক লেআউট।' },
  { id: 3, slug: 'breaking-news', name: 'ব্রেকিং নিউজ', style: 'breaking', accent: '#b91c1c', bg: '#ffffff', desc: 'জরুরি ও ব্রেকিং খবরের জন্য লাল ব্যানার ডিজাইন।' },
  { id: 4, slug: 'sports-news', name: 'স্পোর্টস নিউজ', style: 'sports', accent: '#166534', bg: '#f0fdf4', desc: 'খেলাধুলার খবরের জন্য প্রাণবন্ত ডিজাইন।' },
  { id: 5, slug: 'politics-news', name: 'পলিটিক্স নিউজ', style: 'politics', accent: '#7c2d12', bg: '#fff7ed', desc: 'রাজনৈতিক সংবাদের জন্য গম্ভীর ডিজাইন।' },
  { id: 6, slug: 'education-news', name: 'এডুকেশন নিউজ', style: 'education', accent: '#1e40af', bg: '#eff6ff', desc: 'শিক্ষা ও পরীক্ষার খবরের জন্য নীল ডিজাইন।' },
  { id: 7, slug: 'business-news', name: 'বিজনেস নিউজ', style: 'business', accent: '#92400e', bg: '#fffbeb', desc: 'ব্যবসা ও অর্থনীতির খবরের জন্য ডিজাইন।' },
  { id: 8, slug: 'health-news', name: 'হেলথ নিউজ', style: 'health', accent: '#0f766e', bg: '#f0fdfa', desc: 'স্বাস্থ্য সংবাদের জন্য শান্ত রঙের ডিজাইন।' },
  { id: 9, slug: 'entertainment-news', name: 'এন্টারটেইনমেন্ট নিউজ', style: 'entertainment', accent: '#a21caf', bg: '#fdf4ff', desc: 'বিনোদনের খবরের জন্য রঙিন ডিজাইন।' },
  { id: 10, slug: 'minimal-news', name: 'মিনিমাল নিউজ', style: 'minimal', accent: '#334155', bg: '#ffffff', desc: 'ছবি ছাড়া শুধু শিরোনামের মিনিমাল ডিজাইন।' },
]

export const NEWS_PLANS = [
  { name: 'ফ্রি', monthly: 0, quarterly: 0, yearly: 0, features: ['রেজিস্ট্রেশন', '৫টি ওয়াটারমার্কসহ কার্ড', 'সাধারণ টেমপ্লেট', 'স্ট্যান্ডার্ড ডাউনলোড'], note: 'শুরু করার জন্য যথেষ্ট' },
  { name: 'বেসিক', monthly: 299, quarterly: 999, yearly: 2399, features: ['ওয়াটারমার্ক ছাড়া কার্ড', 'সব টেমপ্লেট', 'HD ডাউনলোড', 'নিজের লোগো', 'QR কোড ও ব্যানার', 'প্রায়োরিটি সাপোর্ট'], note: 'সবচেয়ে জনপ্রিয়' },
  { name: 'প্রো', monthly: 599, quarterly: 1799, yearly: 3999, features: ['বেসিকের সবকিছু', 'ভিডিও কার্ড', 'রিল ডিজাইন', 'বাল্ক কার্ড তৈরি', 'কাস্টম ফন্ট', 'API সুবিধা'], note: 'পেশাদারদের জন্য' },
  { name: 'বিজনেস', monthly: 999, quarterly: 2999, yearly: 6999, features: ['প্রোর সবকিছু', 'টিম অ্যাকাউন্ট', 'নিউজ অটোমেশন', 'হোয়াইট লেবেল', 'ডেডিকেটেড ম্যানেজার'], note: 'নিউজ পোর্টালের জন্য' },
]

export const RESOURCES = [
  { id: 1, title: 'ঈদ মোবারক কার্ড ডিজাইন', type: 'PSD টেমপ্লেট', price: 30, free: false, downloads: 'নমুনা' },
  { id: 2, title: 'শুভ জন্মদিন ব্যানার', type: 'PNG', price: 25, free: false, downloads: 'নমুনা' },
  { id: 3, title: 'সবুজ পোর্ট্রেট ফ্রেম', type: 'PSD টেমপ্লেট', price: 40, free: false, downloads: 'নমুনা' },
  { id: 4, title: 'রমজান মোবারক কার্ড', type: 'PSD টেমপ্লেট', price: 35, free: false, downloads: 'নমুনা' },
  { id: 5, title: 'বিজয় দিবস পোস্টার', type: 'ভেক্টর', price: 20, free: false, downloads: 'নমুনা' },
  { id: 6, title: 'নিউজ কার্ড টেমপ্লেট সেট', type: 'PSD টেমপ্লেট', price: 50, free: false, downloads: 'নমুনা' },
  { id: 7, title: 'শুভেচ্ছা বার্তা কার্ড', type: 'PNG', price: 0, free: true, downloads: 'নমুনা' },
  { id: 8, title: 'মাহফিল পোস্টার ডিজাইন', type: 'PSD টেমপ্লেট', price: 45, free: false, downloads: 'নমুনা' },
  { id: 9, title: 'নববর্ষ শুভেচ্ছা কার্ড', type: 'ভেক্টর', price: 30, free: false, downloads: 'নমুনা' },
  { id: 10, title: 'জন্মদিন ফ্রেম প্যাক', type: 'PSD টেমপ্লেট', price: 50, free: false, downloads: 'নমুনা' },
  { id: 11, title: 'সোশ্যাল মিডিয়া পোস্ট প্যাক', type: 'PNG', price: 40, free: false, downloads: 'নমুনা' },
  { id: 12, title: 'অভিনন্দন বার্তা কার্ড', type: 'PNG', price: 0, free: true, downloads: 'নমুনা' },
]

// Sample creators — own invented sample names, labelled নমুনা. NOT real people.
export const CREATORS = [
  { rank: 1, name: 'আরিফুল ইসলাম', frames: 24, points: 1240, sample: true },
  { rank: 2, name: 'তানিয়া আক্তার', frames: 19, points: 980, sample: true },
  { rank: 3, name: 'সাকিল আহমেদ', frames: 17, points: 860, sample: true },
  { rank: 4, name: 'নুসরাত জাহান', frames: 15, points: 740, sample: true },
  { rank: 5, name: 'রবিউল হাসান', frames: 12, points: 610, sample: true },
  { rank: 6, name: 'ফারহানা রহমান', frames: 11, points: 540, sample: true },
  { rank: 7, name: 'মেহেদী হাসান', frames: 9, points: 430, sample: true },
  { rank: 8, name: 'সুমাইয়া খাতুন', frames: 8, points: 390, sample: true },
  { rank: 9, name: 'জাকির হোসেন', frames: 7, points: 320, sample: true },
  { rank: 10, name: 'আয়েশা সিদ্দিকা', frames: 6, points: 280, sample: true },
]

export const CAMPAIGNS = [
  { id: 1, q: 'আপনার প্রিয় ফ্রেম ক্যাটাগরি কোনটি?', options: [{ t: 'ঈদ মোবারক', v: 42 }, { t: 'জন্মদিন', v: 28 }, { t: 'নির্বাচন', v: 18 }, { t: 'ইসলামিক', v: 12 }], sample: true },
  { id: 2, q: 'নিউজ কার্ডে কোন সাইজ বেশি দরকার?', options: [{ t: '১০৮০×১৩৫০', v: 55 }, { t: '১০৮০×১০৮০', v: 33 }, { t: '১০৮০×১৯২০', v: 12 }], sample: true },
  { id: 3, q: 'পরের টিউটোরিয়াল কোন বিষয়ে চান?', options: [{ t: 'টেক্সট ফ্রেম', v: 38 }, { t: 'নিউজ কার্ড', v: 35 }, { t: 'ভিডিও কার্ড', v: 27 }], sample: true },
  { id: 4, q: 'ফ্রেমে কোন রঙ বেশি পছন্দ করেন?', options: [{ t: 'সবুজ', v: 48 }, { t: 'লাল', v: 22 }, { t: 'নীল', v: 18 }, { t: 'সোনালি', v: 12 }], sample: true },
  { id: 5, q: 'নিউজ কার্ডে লোগো কোথায় থাকা উচিত?', options: [{ t: 'উপরে ডানে', v: 52 }, { t: 'নিচে', v: 30 }, { t: 'উপরে বামে', v: 18 }], sample: true },
  { id: 6, q: 'কোন উৎসবের ফ্রেম বেশি দরকার?', options: [{ t: 'ঈদ', v: 61 }, { t: 'পূজা', v: 15 }, { t: 'নববর্ষ', v: 14 }, { t: 'বিজয় দিবস', v: 10 }], sample: true },
  { id: 7, q: 'অ্যাপে কোন ফিচার আগে চান?', options: [{ t: 'অফলাইন ফ্রেম', v: 44 }, { t: 'ভিডিও কার্ড', v: 33 }, { t: 'স্টিকার', v: 23 }], sample: true },
  { id: 8, q: 'ফ্রেম ডাউনলোডের জন্য কোন ফরম্যাট ভালো?', options: [{ t: 'PNG', v: 58 }, { t: 'JPG', v: 27 }, { t: 'PDF', v: 15 }], sample: true },
  { id: 9, q: 'নিউজ কার্ডে কোন ফন্ট বেশি পড়তে সুবিধা?', options: [{ t: 'হিন্দ শিলিগুড়ি', v: 47 }, { t: 'নিকোশ', v: 29 }, { t: 'সোলাইমানলিপি', v: 24 }], sample: true },
  { id: 10, q: 'পরের ক্যাম্পেইন কোন বিষয়ে চান?', options: [{ t: 'ক্রিকেট', v: 41 }, { t: 'শিক্ষা', v: 35 }, { t: 'স্বাস্থ্য', v: 24 }], sample: true },
]

export const DIVISIONS = [
  { name: 'ঢাকা', districts: ['ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'নরসিংদী', 'টাঙ্গাইল', 'কিশোরগঞ্জ', 'মানিকগঞ্জ', 'মুন্সিগঞ্জ', 'ফরিদপুর', 'গোপালগঞ্জ', 'মাদারীপুর', 'রাজবাড়ী', 'শরীয়তপুর'] },
  { name: 'চট্টগ্রাম', districts: ['চট্টগ্রাম', 'কক্সবাজার', 'কুমিল্লা', 'ব্রাহ্মণবাড়িয়া', 'চাঁদপুর', 'ফেনী', 'খাগড়াছড়ি', 'লক্ষ্মীপুর', 'নোয়াখালী', 'রাঙ্গামাটি', 'বান্দরবান'] },
  { name: 'রাজশাহী', districts: ['রাজশাহী', 'বগুড়া', 'পাবনা', 'সিরাজগঞ্জ', 'নওগাঁ', 'নাটোর', 'চাঁপাইনবাবগঞ্জ', 'জয়পুরহাট'] },
  { name: 'খুলনা', districts: ['খুলনা', 'যশোর', 'কুষ্টিয়া', 'সাতক্ষীরা', 'বাগেরহাট', 'চুয়াডাঙ্গা', 'ঝিনাইদহ', 'মাগুরা', 'মেহেরপুর', 'নড়াইল'] },
  { name: 'বরিশাল', districts: ['বরিশাল', 'পটুয়াখালী', 'পিরোজপুর', 'ভোলা', 'ঝালকাঠি', 'বরগুনা'] },
  { name: 'সিলেট', districts: ['সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ'] },
  { name: 'রংপুর', districts: ['রংপুর', 'দিনাজপুর', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়', 'ঠাকুরগাঁও'] },
  { name: 'ময়মনসিংহ', districts: ['ময়মনসিংহ', 'জামালপুর', 'নেত্রকোনা', 'শেরপুর'] },
]
export const ALL_DISTRICTS = DIVISIONS.flatMap((d) => d.districts.map((name) => ({ name, division: d.name })))

// Approximate namaz times (Dhaka base, minutes offset per division).
// Labelled আনুমানিক everywhere they are shown.
export const NAMAZ_BASE = { ফজর: '৫:০৪', যোহর: '১২:০৩', আসর: '৪:০২', মাগরিব: '৫:৩২', এশা: '৬:৫০' }
export const NAMAZ_OFFSET = { ঢাকা: 0, চট্টগ্রাম: -8, রাজশাহী: 6, খুলনা: 4, বরিশাল: -2, সিলেট: -6, রংপুর: 8, ময়মনসিংহ: 2 }

export const MUSIC_TRACKS = [
  { id: 1, title: 'সকালের সুর', mood: 'শান্ত', duration: '২:৩৪' },
  { id: 2, title: 'সবুজ মাঠের গান', mood: 'প্রাণবন্ত', duration: '৩:১২' },
  { id: 3, title: 'নদীর ঢেউ', mood: 'শান্ত', duration: '২:৫৮' },
  { id: 4, title: 'উৎসবের বাজনা', mood: 'উৎসব', duration: '৩:৪৫' },
  { id: 5, title: 'ভোরের আলো', mood: 'শান্ত', duration: '২:২০' },
  { id: 6, title: 'গ্রামের পথ', mood: 'স্মৃতিময়', duration: '৩:০৫' },
  { id: 7, title: 'বৃষ্টির শব্দ', mood: 'শান্ত', duration: '২:৪১' },
  { id: 8, title: 'ঈদের সকাল', mood: 'উৎসব', duration: '৩:২২' },
  { id: 9, title: 'পাহাড়ি সুর', mood: 'প্রাণবন্ত', duration: '২:৫৫' },
  { id: 10, title: 'সন্ধ্যার তারা', mood: 'শান্ত', duration: '৩:০৮' },
  { id: 11, title: 'জয়ের গান', mood: 'প্রাণবন্ত', duration: '২:৪৯' },
  { id: 12, title: 'মনের জানালা', mood: 'স্মৃতিময়', duration: '৩:১৬' },
]

export const TUTORIALS = [
  { id: 1, title: 'ফটো ফ্রেম কীভাবে বানাবেন', desc: 'ছবি আপলোড থেকে ডাউনলোড পর্যন্ত পুরো ধাপ দেখুন।', minutes: '৫ মিনিট' },
  { id: 2, title: 'টেক্সট ফ্রেমে নাম-পদবি কীভাবে বসাবেন', desc: 'নিজের নাম ও পদবি লিখে টেক্সট ফ্রেম তৈরি করুন।', minutes: '৪ মিনিট' },
  { id: 3, title: 'নিউজ কার্ড কীভাবে ডিজাইন করবেন', desc: 'শিরোনাম, ছবি আর লোগো দিয়ে নিউজ কার্ড বানান।', minutes: '৬ মিনিট' },
  { id: 4, title: 'ফ্রেমে নিজের লোগো কীভাবে যোগ করবেন', desc: 'নিজের সংগঠন বা পেজের লোগো ফ্রেমে বসান।', minutes: '৫ মিনিট' },
  { id: 5, title: 'নিউজ লিংক দিয়ে অটো কার্ড কীভাবে বানাবেন', desc: 'খবরের লিংক দিলেই শিরোনাম ও ছবি নিজে থেকে বসবে।', minutes: '৭ মিনিট' },
  { id: 6, title: 'ডেইলি কার্ড কীভাবে তৈরি করবেন', desc: 'প্রতিদিনের তারিখ ও নামাজের সময়সহ ডেইলি কার্ড বানান।', minutes: '৪ মিনিট' },
  { id: 7, title: 'ফ্রেম জমা দিয়ে ক্রিয়েটর কীভাবে হবেন', desc: 'নিজের ডিজাইন জমা দিয়ে ক্রিয়েটর র‍্যাংকিংয়ে উঠুন।', minutes: '৬ মিনিট' },
  { id: 8, title: 'টেক্সট ফ্রেমের রঙ ও ফন্ট কীভাবে বদলাবেন', desc: 'টেক্সট ফ্রেমের রঙ, ফন্ট ও লেআউট নিজের মতো সাজান।', minutes: '৫ মিনিট' },
  { id: 9, title: 'মোবাইল দিয়ে ফ্রেম বানানোর সহজ উপায়', desc: 'ফোন থেকেই ছবি আপলোড করে ফ্রেম বানিয়ে ডাউনলোড করুন।', minutes: '৫ মিনিট' },
  { id: 10, title: 'নিউজ কার্ড ফেসবুকে শেয়ার করার নিয়ম', desc: 'বানানো নিউজ কার্ড ফেসবুক পেজে শেয়ার করার ধাপগুলো দেখুন।', minutes: '৩ মিনিট' },
]

export const TOOLS = [
  { slug: 'age-calculator', name: 'বয়স ক্যালকুলেটর', desc: 'জন্মতারিখ দিয়ে সঠিক বয়স বের করুন।' },
  { slug: 'money-in-words', name: 'টাকার অঙ্ক কথায়', desc: 'টাকার সংখ্যাকে বাংলায় কথায় লিখুন।' },
  { slug: 'land-calculator', name: 'জমির পরিমাপ', desc: 'শতক, কাঠা, বিঘা ও একর রূপান্তর করুন।' },
  { slug: 'gpa-calculator', name: 'জিপিএ ক্যালকুলেটর', desc: 'বিষয়ের গ্রেড দিয়ে জিপিএ হিসাব করুন।' },
  { slug: 'zakat-calculator', name: 'যাকাত ক্যালকুলেটর', desc: 'সম্পদের উপর যাকাতের পরিমাণ বের করুন।' },
  { slug: 'festivals-countdown', name: 'উৎসবের কাউন্টডাউন', desc: 'ঈদ, বিজয় দিবসসহ আসন্ন উৎসবের দিন গুনুন।' },
  { slug: 'bangla-calendar', name: 'বাংলা ক্যালেন্ডার', desc: 'ইংরেজি তারিখ থেকে আনুমানিক বাংলা তারিখ দেখুন।' },
  { slug: 'govt-holidays', name: 'সরকারি ছুটির তালিকা', desc: '২০২৬ সালের সরকারি ছুটির নমুনা তালিকা।' },
  { slug: 'ramadan-calendar', name: 'রমজানের সময়সূচি', desc: 'রমজানের সেহরি ও ইফতারের আনুমানিক সময়।' },
  { slug: 'exam-routine', name: 'পরীক্ষার রুটিন', desc: 'পরীক্ষার নমুনা রুটিন ও প্রস্তুতির তালিকা।' },
]

export const GOVT_HOLIDAYS_2026 = [
  { date: '১ জানুয়ারি', day: 'বৃহস্পতিবার', name: 'ইংরেজি নববর্ষ' },
  { date: '২১ ফেব্রুয়ারি', day: 'শনিবার', name: 'শহিদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস' },
  { date: '২৬ মার্চ', day: 'বৃহস্পতিবার', name: 'স্বাধীনতা দিবস' },
  { date: '১৪ এপ্রিল', day: 'মঙ্গলবার', name: 'বাংলা নববর্ষ' },
  { date: '১ মে', day: 'শুক্রবার', name: 'মে দিবস' },
  { date: '১৬ ডিসেম্বর', day: 'বুধবার', name: 'বিজয় দিবস' },
  { date: '২৫ ডিসেম্বর', day: 'শুক্রবার', name: 'বড়দিন' },
  { date: '২০ মার্চ', day: 'শুক্রবার', name: 'ঈদুল ফিতর', note: 'আনুমানিক' },
  { date: '২৭ মে', day: 'বুধবার', name: 'ঈদুল আজহা', note: 'আনুমানিক' },
  { date: '২০ অক্টোবর', day: 'মঙ্গলবার', name: 'দুর্গাপূজা (বিজয়া দশমী)', note: 'আনুমানিক' },
]

export const PORTAL_THEMES = [
  { name: 'ক্লাসিক', style: 'ক্লাসিক', desc: 'সংবাদপত্রের ধাঁচে সাদা-কালো ক্লাসিক থিম।' },
  { name: 'ক্লাসিক প্রিমিয়াম', style: 'ক্লাসিক', desc: 'ক্লাসিকের প্রিমিয়াম সংস্করণ।' },
  { name: 'ডেইলি', style: 'ক্লাসিক', desc: 'দৈনিক সংবাদের জন্য সহজ থিম।' },
  { name: 'স্টার', style: 'ম্যাগাজিন', desc: 'তারকা খবরের জন্য বড় ছবির থিম।' },
  { name: 'বোল্ড', style: 'ম্যাগাজিন', desc: 'সাহসী রঙের বড় শিরোনামের থিম।' },
  { name: 'টিভি', style: 'টিভি/ভিডিও', desc: 'ভিডিও সংবাদের জন্য টিভি ধাঁচের থিম।' },
  { name: 'নাইট', style: 'মিনিমাল', desc: 'গাঢ় রঙের নাইট মোড থিম।' },
  { name: 'প্রিমিয়াম ম্যাগাজিন', style: 'ম্যাগাজিন', desc: 'ম্যাগাজিন ধাঁচের প্রিমিয়াম থিম।' },
  { name: 'মিনিমাল', style: 'মিনিমাল', desc: 'সবচেয়ে হালকা ও পরিষ্কার থিম।' },
  { name: 'লোকাল', style: 'ক্লাসিক', desc: 'স্থানীয় সংবাদের জন্য সহজ থিম।' },
]

// ---- SEO: one unique title + description per route. No duplicates. ----
const S = (title, description) => ({ title, description })
export const STATIC_SEO = {
  '/': S('SP Card Maker — ফ্রি ফটো ফ্রেম ও নিউজ কার্ড মেকার', 'SP Card Maker-এ নিজের ছবি দিয়ে ফটো ফ্রেম বানান, নাম-পদবি লিখে টেক্সট ফ্রেম তৈরি করুন, আর নিউজ কার্ড ডিজাইন করুন — সম্পূর্ণ বিনামূল্যে।'),
  '/popular-frames': S('জনপ্রিয় ফ্রেম | SP Card Maker', 'সবচেয়ে বেশি ব্যবহৃত জনপ্রিয় ফটো ফ্রেমগুলো দেখুন ও নিজের ছবি দিয়ে এখনই বানান — ঈদ, জন্মদিন, নির্বাচন ও ইসলামিক ফ্রেম।'),
  '/all-frames': S('সকল ফটো ফ্রেম | SP Card Maker', 'SP Card Maker-এর সব ফটো ফ্রেম এক জায়গায় — নির্বাচন, রাজনৈতিক, উৎসব, ইসলামিক, জন্মদিন ও বিবিধ ক্যাটাগরিতে খুঁজুন।'),
  '/all_text_frames': S('টেক্সট ফ্রেম গ্যালারি | SP Card Maker', 'নাম ও পদবি লিখে বানানোর টেক্সট ফ্রেম গ্যালারি — মেম্বার, চেয়ারম্যান, সংবর্ধনা ও শুভেচ্ছা ফ্রেম।'),
  '/news-card': S('নিউজ কার্ড মেকার | SP Card Maker', 'ফ্রি বাংলা নিউজ কার্ড মেকার — শিরোনাম লিখে সুন্দর নিউজ কার্ড বানান, নিজের লোগো ও QR কোড যোগ করুন।'),
  '/news-card/editor': S('প্রো নিউজ কার্ড এডিটর | SP Card Maker', 'পেশাদার নিউজ কার্ড এডিটর — ১০টি প্রো টেমপ্লেট, ছবির ফিল্টার ও ক্রপ, লেয়ার নিয়ন্ত্রণ, ১০৮০×১৩৫০ / ১০৮০×১০৮০ / ১৯২০×১০৮০ সাইজে PNG/JPG ডাউনলোড।'),
  '/news-card/templates': S('নিউজ কার্ড টেমপ্লেট | SP Card Maker', '১০টি নিজস্ব ডিজাইনের নিউজ কার্ড টেমপ্লেট — স্ট্যান্ডার্ড, ক্লাসিক, ব্রেকিং, স্পোর্টস, রাজনীতি, শিক্ষাসহ আরও অনেক।'),
  '/news-card/pricing': S('নিউজ কার্ড প্যাকেজ ও দাম | SP Card Maker', 'নিউজ কার্ড মেকারের প্যাকেজ ও দাম — ফ্রি ৳০ থেকে শুরু, বেসিক ৳২৯৯, প্রো ৳৫৯৯, বিজনেস ৳৯৯৯ প্রতি মাসে।'),
  '/news-card/automation': S('নিউজ অটোমেশন — নিউজ পাইলট | SP Card Maker', 'নিউজ পাইলট অটোমেশন — পোর্টালের খবর থেকে নিজে নিজে নিউজ কার্ড বানিয়ে ফেসবুক পেজে পোস্ট করুন।'),
  '/news-portal': S('নিউজ পোর্টাল থিম | SP Card Maker', 'নিউজ পোর্টালের ১০টি থিম — ক্লাসিক, ম্যাগাজিন, টিভি ও মিনিমাল ধাঁচের নিজস্ব ডিজাইন।'),
  '/daily-card': S('ডেইলি কার্ড | SP Card Maker', 'প্রতিদিনের রেডি কার্ড — নামাজের সময় ও তারিখসহ আজকের ডেইলি কার্ড বানান।'),
  '/design-resources': S('ডিজাইন রিসোর্স হাব | SP Card Maker', 'প্রিমিয়াম ডিজাইন রিসোর্স — PSD, PNG ও ভেক্টর টেমপ্লেট ৳২০ থেকে ৳৫০-এ আনলক করুন।'),
  '/creators': S('শীর্ষ ক্রিয়েটর র‍্যাংকিং | SP Card Maker', 'SP Card Maker-এর শীর্ষ ক্রিয়েটরদের র‍্যাংকিং দেখুন ও নিজের ফ্রেম জমা দিয়ে ক্রিয়েটর হোন।'),
  '/campaigns': S('ক্যাম্পেইন ও পোলিং | SP Card Maker', 'চলমান ক্যাম্পেইন ও পোলে ভোট দিন — ফ্রেম, নিউজ কার্ড ও নতুন ফিচার নিয়ে আপনার মতামত জানান।'),
  '/tools': S('ফ্রি টুলস | SP Card Maker', 'SP Card Maker-এর সব ফ্রি টুলস — বয়স, জিপিএ, যাকাত, জমির পরিমাপ ক্যালকুলেটরসহ আরও অনেক।'),
  '/tools/age-calculator': S('বয়স ক্যালকুলেটর | SP Card Maker', 'জন্মতারিখ দিয়ে বছর, মাস ও দিনে সঠিক বয়স বের করুন — ফ্রি বাংলা বয়স ক্যালকুলেটর।'),
  '/tools/money-in-words': S('টাকার অঙ্ক কথায় | SP Card Maker', 'টাকার সংখ্যাকে বাংলায় কথায় লিখুন — চেক ও দলিলের জন্য সঠিক বানান।'),
  '/tools/land-calculator': S('জমির পরিমাপ ক্যালকুলেটর | SP Card Maker', 'শতক, কাঠা, বিঘা, একর ও বর্গফুটের মধ্যে জমির পরিমাপ রূপান্তর করুন।'),
  '/tools/gpa-calculator': S('জিপিএ ক্যালকুলেটর | SP Card Maker', 'বিষয়ের গ্রেড ও ক্রেডিট দিয়ে জিপিএ হিসাব করুন — SSC, HSC ও বিশ্ববিদ্যালয়ের জন্য।'),
  '/tools/zakat-calculator': S('যাকাত ক্যালকুলেটর | SP Card Maker', 'নগদ টাকা, সোনা ও রুপার উপর যাকাতের পরিমাণ বের করুন — ২.৫% হারে।'),
  '/tools/festivals-countdown': S('উৎসবের কাউন্টডাউন | SP Card Maker', 'ঈদ, বিজয় দিবস ও স্বাধীনতা দিবসসহ আসন্ন উৎসবের আর কত দিন বাকি দেখুন।'),
  '/tools/bangla-calendar': S('বাংলা ক্যালেন্ডার | SP Card Maker', 'ইংরেজি তারিখ থেকে আনুমানিক বাংলা তারিখ দেখুন — বাংলা মাস ও তারিখের হিসাব।'),
  '/tools/govt-holidays': S('সরকারি ছুটির তালিকা ২০২৬ | SP Card Maker', '২০২৬ সালের সরকারি ছুটির তালিকা — জাতীয় দিবস ও উৎসবের ছুটি এক জায়গায়।'),
  '/tools/ramadan-calendar': S('রমজানের সময়সূচি | SP Card Maker', 'রমজানের সেহরি ও ইফতারের আনুমানিক সময়সূচি — ঢাকাসহ সব বিভাগের জন্য।'),
  '/tools/exam-routine': S('পরীক্ষার রুটিন | SP Card Maker', 'পরীক্ষার নমুনা রুটিন ও প্রস্তুতির চেকলিস্ট — নিজের পড়ার পরিকল্পনা সাজান।'),
  '/namaz-time': S('নামাজের সময়সূচি | SP Card Maker', 'বাংলাদেশের ৬৪ জেলার নামাজের আনুমানিক সময়সূচি — ফজর, যোহর, আসর, মাগরিব ও এশা।'),
  '/tour': S('৬৪ জেলার ট্যুর গাইড | SP Card Maker', 'বাংলাদেশের ৮ বিভাগের ৬৪ জেলার ট্যুর তালিকা — কোথায় ঘুরতে যাবেন দেখে নিন।'),
  '/photo-card-bd-app': S('SP Card Maker অ্যাপ | SP Card Maker', 'SP Card Maker অ্যান্ড্রয়েড অ্যাপ — ফোনেই ফটো ফ্রেম ও নিউজ কার্ড বানান।'),
  '/music-license': S('মিউজিক লাইসেন্স | SP Card Maker', 'SP Card Maker-এর লাইসেন্সকৃত মিউজিক ট্র্যাকের তালিকা — ভিডিও কার্ডে ব্যবহারের জন্য।'),
  '/user-login': S('লগইন | SP Card Maker', 'SP Card Maker অ্যাকাউন্টে লগইন করুন — নিজের ফ্রেম সংরক্ষণ ও ক্রিয়েটর প্রোফাইল ব্যবহার করুন।'),
  '/user-register': S('রেজিস্টার | SP Card Maker', 'SP Card Maker-এ ফ্রি অ্যাকাউন্ট খুলুন — নিজের ফ্রেম জমা দিন ও ক্রিয়েটর হোন।'),
  '/designer_guidelines': S('ডিজাইনার গাইডলাইন | SP Card Maker', 'SP Card Maker-এ ফ্রেম জমা দেওয়ার নিয়ম — ডিজাইনের মান, অনুমোদন প্রক্রিয়া ও টেক্সট ফ্রেমের নিয়ম।'),
  '/terms': S('ব্যবহার শর্তাবলী | SP Card Maker', 'SP Card Maker ব্যবহারের শর্তাবলী — সাইট ব্যবহারের নিয়ম ও দায়িত্ব সম্পর্কে জানুন।'),
  '/privacy_policy': S('গোপনীয়তা নীতি | SP Card Maker', 'SP Card Maker-এর গোপনীয়তা নীতি — আপনার তথ্য কীভাবে ব্যবহৃত হয় তা জানুন।'),
}

export function frameSeo(frame) {
  return {
    title: `${frame.title} — ফ্রি ফটো ফ্রেম | SP Card Maker`,
    description: `${frame.title} দিয়ে নিজের ছবি বসিয়ে ফ্রি ফটো ফ্রেম বানান — ছবি আপলোড করুন, ড্র্যাগ করে সাজান, আর PNG ডাউনলোড করুন।`,
  }
}
export function textFrameSeo(frame) {
  return {
    title: `${frame.title} — টেক্সট ফ্রেম | SP Card Maker`,
    description: `${frame.title}-এ নিজের নাম ও পদবি লিখে টেক্সট ফ্রেম বানান — ছবি আপলোড করুন, নাম বসান, আর ডাউনলোড করুন।`,
  }
}

export const ROUTES = [
  ...Object.entries(STATIC_SEO).map(([path, seo]) => ({ path, ...seo })),
  ...FRAMES.map((f) => ({ path: `/frame/${f.id}/${f.slug}`, ...frameSeo(f) })),
  ...TEXT_FRAME_IDS.map((id) => {
    const f = FRAMES.find((x) => x.id === id)
    return { path: `/text-frame/${f.id}/${f.slug}`, ...textFrameSeo(f) }
  }),
]
