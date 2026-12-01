// Pro News Card templates — 120 genuinely different professional designs.
// Each builder lays out a Fabric scene from the same content state, so
// switching templates or export sizes keeps headline, body, photo, logo
// and branding. All content here is OWN content — nothing is copied from
// the reference site (no copied template names, text, logo or branding).
// Sizes are derived from the canvas W/H (s = min(W/1080, H/1350)), so the
// same builder renders the 1080x1350, 1080x1080 and 1920x1080 formats
// and the small picker thumbnails.

export const PRO_TEMPLATES = [
  { id: 1, slug: 'dark-professional', name: 'ডার্ক প্রফেশনাল', desc: 'ছবির উপর গাঢ় গ্রেডিয়েন্ট, নিচে বড় সাদা শিরোনাম।', tag: 'ডার্ক' },
  { id: 2, slug: 'red-breaking', name: 'রেড ব্রেকিং', desc: 'লাল ব্রেকিং ব্যান্ড, ছবি, সাদা পটে গাঢ় শিরোনাম।', tag: 'ব্রেকিং' },
  { id: 3, slug: 'white-newspaper', name: 'সাদা পত্রিকা', desc: 'সংবাদপত্রের ধাঁচ — মাস্টহেড, সেরিফ শিরোনাম, নিয়ম।', tag: 'পত্রিকা' },
  { id: 4, slug: 'cream-editorial', name: 'ক্রিম এডিটোরিয়াল', desc: 'ক্রিম পটে সোনালি ফ্রেম, মাঝখানে সেরিফ শিরোনাম।', tag: 'এডিটোরিয়াল' },
  { id: 5, slug: 'blue-modern', name: 'নীল মডার্ন', desc: 'নীল গ্রেডিয়েন্ট হেডার, ছবির কার্ড, নীল শিরোনাম।', tag: 'মডার্ন' },
  { id: 6, slug: 'black-cinematic', name: 'ব্ল্যাক সিনেমাটিক', desc: 'কালো সিনেমাটিক — বড় ছবি, নিচে বিশাল শিরোনাম।', tag: 'সিনেমাটিক' },
  { id: 7, slug: 'minimal', name: 'মিনিমাল', desc: 'সাদা জায়গা, ছোট ছবি, পরিষ্কার টাইপোগ্রাফি।', tag: 'মিনিমাল' },
  { id: 8, slug: 'premium-magazine', name: 'প্রিমিয়াম ম্যাগাজিন', desc: 'ম্যাগাজিন মাস্টহেড, ছবির উপর শিরোনামের স্ট্রিপ।', tag: 'ম্যাগাজিন' },
  { id: 9, slug: 'sports', name: 'স্পোর্টস', desc: 'গাঢ় সবুজ, কোণাকুনি হলুদ অ্যাকসেন্ট, বড় শিরোনাম।', tag: 'স্পোর্টস' },
  { id: 10, slug: 'international', name: 'আন্তর্জাতিক', desc: 'নেভি ব্লু, সোনালি ফ্রেম, মার্জিত সেরিফ শিরোনাম।', tag: 'আন্তর্জাতিক' },
  { id: 11, slug: 'center-badge', name: 'কেন্দ্রীয় ব্যাজ', desc: 'পুরো ছবির উপর নিচে কালো ছায়া, মাঝখানে ব্যাজ ও সাদা শিরোনাম।', tag: 'কেন্দ্রীয়' },
  { id: 12, slug: 'red-shadow', name: 'লাল ছায়া', desc: 'নিচ থেকে ওঠা লালচে ছায়া, মাঝখানে সাদা শিরোনাম।', tag: 'লাল' },
  { id: 13, slug: 'stadium-navy', name: 'স্টেডিয়াম নীল', desc: 'স্টেডিয়ামের ছবি, নিচে নেভি গ্রেডিয়েন্ট, মাঝখানে সাদা শিরোনাম।', tag: 'স্টেডিয়াম' },
  { id: 14, slug: 'sports-field', name: 'খেলার মাঠ', desc: 'স্টেডিয়াম নীল, খেলার আইকনের জলছাপ, মাঝখানে শিরোনাম।', tag: 'খেলা' },
  { id: 15, slug: 'center-breaking', name: 'কেন্দ্রীয় ব্রেকিং', desc: 'লালচে ছায়ার উপর বজ্রচিহ্ন ব্রেকিং ব্যাজ, মাঝখানে সাদা শিরোনাম।', tag: 'ব্রেকিং' },
  { id: 16, slug: 'white-paper', name: 'সাদা পাতা', desc: 'সাদা পেপার, লাল ঢেউ রেখা, মাঝখানে কালো শিরোনাম।', tag: 'পত্রিকা' },
  { id: 17, slug: 'editorial-river', name: 'সম্পাদকীয়', desc: 'নদীর ছবি থেকে ক্রিম গ্রেডিয়েন্ট, বামে কালো শিরোনাম।', tag: 'সম্পাদকীয়' },
  { id: 18, slug: 'cinematic-gold', name: 'সিনেমাটিক সোনালি', desc: 'অন্ধকার ছবি, সোনালি উল্লম্ব বার, বামে সাদা শিরোনাম।', tag: 'সিনেমাটিক' },
  { id: 19, slug: 'gold-frame-green', name: 'সোনালি ফ্রেম', desc: 'গাঢ় সবুজ পট, সোনালি ফ্রেমে ছবি, মাঝখানে শিরোনাম।', tag: 'ফ্রেম' },
  { id: 20, slug: 'floating-card', name: 'ভাসমান কার্ড', desc: 'গোলাপি পটে সাদা ভাসমান কার্ড, ভেতরে ছবি ও শিরোনাম।', tag: 'কার্ড' },
  { id: 21, slug: 'purple-glow', name: 'বেগুনি আভা', desc: 'নেভি থেকে বেগুনি গ্রেডিয়েন্ট, গোল কোণার ছবি, বামে সাদা শিরোনাম।', tag: 'আভা' },
  { id: 22, slug: 'river-seal', name: 'নদীর সিল', desc: 'নদীর ছবি, নিচে সাদা প্যানেল, হলুদ সিল ব্যাজ।', tag: 'নদী' },
  { id: 23, slug: 'golden-quote', name: 'সোনালি উক্তি', desc: 'গাঢ় নেভি, সোনালি রিংয়ে ছায়ামূর্তি, বড় উদ্ধৃতিচিহ্ন।', tag: 'উক্তি' },
  { id: 24, slug: 'ticker-breaking', name: 'টিকার ব্রেকিং', desc: 'ছবির নিচে ব্রেকিং ব্যান্ড, নেভি পটে শিরোনাম, হলুদ টিকার।', tag: 'টিকার' },
  { id: 25, slug: 'green-numeral', name: 'সবুজ সংখ্যা', desc: 'অফ-হোয়াইট, বড় সবুজ ০৯, সবুজ ফ্রেমে ছবি।', tag: 'সংখ্যা' },
  { id: 26, slug: 'torn-paper', name: 'ছেঁড়া কাগজ', desc: 'নদীর ছবি, ছেঁড়া কাগজের ধার, বামে কালো শিরোনাম।', tag: 'কাগজ' },
  { id: 27, slug: 'round-spotlight', name: 'গোল স্পটলাইট', desc: 'গাঢ় মেরুন পট, গোল স্পটলাইটে ভোটের ছায়ামূর্তি।', tag: 'স্পটলাইট' },
  { id: 28, slug: 'sports-speed', name: 'খেলার গতি', desc: 'স্টেডিয়ামের ছবি, কোণাকুনি সবুজ ব্যান্ডে শিরোনাম।', tag: 'গতি' },
  { id: 29, slug: 'classic-paper', name: 'ক্লাসিক পেপার', desc: 'লাল বর্ডার, মাঝখানে কালো শিরোনাম, নিচে লাল লোগো।', tag: 'ক্লাসিক' },
  { id: 30, slug: 'notch-light', name: 'নচ লাইট', desc: 'ছবির উপর সাদা লোগো পিল, মাঝখানে লাল শিরোনাম।', tag: 'নচ' },
  { id: 31, slug: 'navy-band', name: 'নেভি ব্যান্ড', desc: 'ছবির নিচে নেভি ব্যান্ড, মাঝখানে সাদা শিরোনাম ও সোনালি নাম।', tag: 'নেভি' },
  { id: 32, slug: 'red-quote-band', name: 'লাল উক্তি ব্যান্ড', desc: 'ছবির নিচে লাল ব্যান্ড, উদ্ধৃতিচিহ্নসহ সাদা শিরোনাম।', tag: 'উক্তি' },
  { id: 33, slug: 'red-side-panel', name: 'লাল পাশের প্যানেল', desc: 'বামে লাল প্যানেল, ডানে ছবি — উক্তি কার্ড।', tag: 'প্যানেল' },
  { id: 34, slug: 'red-portrait-band', name: 'লাল প্রতিকৃতি ব্যান্ড', desc: 'ছবির নিচে লাল ব্যান্ড, উদ্ধৃতিচিহ্নসহ বামে সাদা শিরোনাম।', tag: 'প্রতিকৃতি' },
  { id: 35, slug: 'red-interview-band', name: 'লাল সাক্ষাৎকার', desc: 'ছবির নিচে লাল ব্যান্ড, মাঝখানে সাদা শিরোনাম ও সোনালি নাম।', tag: 'সাক্ষাৎকার' },
  { id: 36, slug: 'entertainment-band', name: 'বিনোদন ব্যান্ড', desc: 'উপরে ছবি, নিচে মেরুন ব্যান্ডে মাঝখানে সাদা শিরোনাম।', tag: 'বিনোদন' },
  { id: 37, slug: 'white-headline', name: 'সাদা শিরোনাম', desc: 'উপরে সাদা পটে বড় কালো শিরোনাম, নিচে ছবি।', tag: 'সাদা' },
  { id: 38, slug: 'dark-quote', name: 'অন্ধকার উক্তি', desc: 'অন্ধকার পট, বামে ছবি, ডানে বড় উক্তি।', tag: 'উক্তি' },
  { id: 39, slug: 'world-band', name: 'বিশ্ব ব্যান্ড', desc: 'ছবির নিচে ধূসর ব্যান্ড, হলুদ চিপ, হলুদ ছোঁয়ার শিরোনাম।', tag: 'বিশ্ব' },
  { id: 40, slug: 'navy-side-panel', name: 'নেভি পাশের প্যানেল', desc: 'বামে ছবি, ডানে নেভি প্যানেল — উক্তি কার্ড।', tag: 'প্যানেল' },
  { id: 41, slug: 'collage-paper', name: 'কোলাজ পেপার', desc: 'তিনটি ছবির স্ট্রিপ, নিচে সাদা পটে মাঝখানে কালো শিরোনাম।', tag: 'কোলাজ' },
  { id: 42, slug: 'green-glow', name: 'সবুজ আভা', desc: 'আকাশের ছবি থেকে গাঢ় সবুজ, নিচে সোনালি শিরোনাম।', tag: 'আভা' },
  { id: 43, slug: 'blue-box', name: 'নীল বাক্স', desc: 'ছবির নিচে নীল বাক্সে সাদা শিরোনাম, নিচে সাদা ব্যাজ।', tag: 'বাক্স' },
  { id: 44, slug: 'night-duo', name: 'রাতের জোড়া', desc: 'নেভি পট, সাদা ফ্রেমে পাশাপাশি দুই ছবি, সোনালি শিরোনাম।', tag: 'জোড়া' },
  { id: 45, slug: 'navy-slant', name: 'নেভি স্ল্যান্ট', desc: 'ছবির নিচে কোণাকুনি নেভি ব্যান্ডে সাদা শিরোনাম।', tag: 'স্ল্যান্ট' },
  { id: 46, slug: 'yellow-marker', name: 'হলুদ মার্কার', desc: 'হলুদ ফ্রেমে ছবি, নিচে কালো শিরোনাম ও হলুদ হাইলাইট।', tag: 'মার্কার' },
  { id: 47, slug: 'night-flash', name: 'রাতের ফ্ল্যাশ', desc: 'রাতের ছবি, লাল ব্রেকিং ট্যাব, নিচে লাল ব্যান্ডে শিরোনাম।', tag: 'ফ্ল্যাশ' },
  { id: 48, slug: 'green-split', name: 'সবুজ স্প্লিট', desc: 'বামে ছবি, ডানে সবুজ প্যানেলে সাদা-হলুদ শিরোনাম।', tag: 'স্প্লিট' },
  { id: 49, slug: 'quote-portrait', name: 'উক্তি প্রতিকৃতি', desc: 'নেভি ব্যান্ড, ক্রিম পট, গোল প্রতিকৃতি ও কমলা উদ্ধৃতিচিহ্ন।', tag: 'উক্তি' },
  { id: 50, slug: 'frosted-panel', name: 'ফ্রস্টেড প্যানেল', desc: 'ছবির উপর স্বচ্ছ নীল প্যানেল, ভেতরে সাদা শিরোনাম।', tag: 'ফ্রস্টেড' },
  { id: 51, slug: 'navy-top', name: 'নেভি শীর্ষ', desc: 'উপরে নেভি ব্লকে শিরোনাম, নিচে ছবি ও সাদা ফুটার।', tag: 'নেভি' },
  { id: 52, slug: 'mourning-message', name: 'শোক বার্তা', desc: 'কালো পট, সোনালি ডিম্বাকৃতি প্রতিকৃতি, মাঝখানে শিরোনাম।', tag: 'শোক' },
  { id: 53, slug: 'scoreboard', name: 'স্কোরবোর্ড', desc: 'স্টেডিয়ামের ছবি, স্কোরবোর্ড বার, নিচে সাদা শিরোনাম।', tag: 'স্কোর' },
  { id: 54, slug: 'vote-result', name: 'ভোটের ফল', desc: 'সবুজ ব্যানার, ব্যালট বাক্স, সবুজ-লাল ফলাফল বার।', tag: 'ফল' },
  { id: 55, slug: 'frame-light', name: 'ফ্রেম আলো', desc: 'সাদা পট, ফ্রেমে ছবি, লাল ব্যাজ, মাঝখানে শিরোনাম।', tag: 'ফ্রেম' },
  { id: 56, slug: 'pink-blue', name: 'গোলাপি-নীল', desc: 'গোলাপি ব্যান্ড, লাল ফ্রেমে ছবি, নীল ব্লকে হলুদ শিরোনাম।', tag: 'স্প্লিট' },
  { id: 57, slug: 'dark-headline', name: 'কালো শিরোনাম', desc: 'উপরে কালো পটে হলুদ শিরোনাম, নিচে রাতের ছবি।', tag: 'ডার্ক' },
  { id: 58, slug: 'navy-clean', name: 'নেভি ক্লিন', desc: 'নদীর ছবি, নিচে নেভি ব্লকে বামে সাদা শিরোনাম।', tag: 'নেভি' },
  { id: 59, slug: 'red-corner', name: 'লাল কোণা', desc: 'সাদা পট, লাল কোণার ছবি, মাঝখানে লাল শিরোনাম।', tag: 'কোণা' },
  { id: 60, slug: 'crimson-block', name: 'ক্রিমসন ব্লক', desc: 'উপরে ছবি, নিচে ক্রিমসন ব্লকে সাদা শিরোনাম।', tag: 'ক্রিমসন' },
  { id: 61, slug: 'orange-quote', name: 'কমলা উক্তি', desc: 'চারকোল পট, ছায়া প্রতিকৃতি, কমলা উদ্ধৃতিচিহ্ন।', tag: 'উক্তি' },
  { id: 62, slug: 'green-quote', name: 'সবুজ উক্তি', desc: 'গাঢ় সবুজ, হলুদ ব্যান্ড, উদ্ধৃতির জলছাপ।', tag: 'উক্তি' },
  { id: 63, slug: 'quote-paper', name: 'উক্তি পেপার', desc: 'উপরে ছায়া প্রতিকৃতি, নিচে সাদা কাগজে উক্তি।', tag: 'পেপার' },
  { id: 64, slug: 'dark-fade', name: 'ডার্ক ফেড', desc: 'ছবি থেকে অন্ধকারে ফেড, মাঝখানে সাদা শিরোনাম।', tag: 'ফেড' },
  { id: 65, slug: 'black-divider', name: 'কালো ডিভাইডার', desc: 'কালো ব্যান্ডে সাদা শিরোনাম, ধূসর স্ট্রিপে তারিখ ও সাইট।', tag: 'ডিভাইডার' },
  { id: 66, slug: 'blue-gradient', name: 'নীল গ্রেডিয়েন্ট', desc: 'নীল গ্রেডিয়েন্ট, মাঝখানে শিরোনাম, বেগুনি পিল ও সোশ্যাল স্ট্রিপ।', tag: 'গ্রেডিয়েন্ট' },
  { id: 67, slug: 'red-panel', name: 'লাল প্যানেল', desc: 'প্রায় পুরো লাল প্যানেল, মাঝখানে সাদা-হলুদ শিরোনাম।', tag: 'লাল' },
  { id: 68, slug: 'skyline-strip', name: 'স্কাইলাইন স্ট্রিপ', desc: 'উপরে শহরের ছবির স্ট্রিপ, নিচে সাদা পটে শিরোনাম।', tag: 'স্ট্রিপ' },
  { id: 69, slug: 'beige-paper', name: 'বেইজ পেপার', desc: 'রাতের ছবি, নিচে বেইজ কাগজে কালো-লাল শিরোনাম।', tag: 'পেপার' },
  { id: 70, slug: 'green-silhouette', name: 'সবুজ ছায়া', desc: 'সবুজ ফেডে ছায়ামূর্তি, নিচে সাদা শিরোনাম ও নীল ব্যাজ।', tag: 'ছায়া' },
  { id: 71, slug: 'poll-vote', name: 'পোল ভোট', desc: 'স্টেডিয়ামের ছবি, হ্যাঁ/না বোতাম ও প্রতিক্রিয়া।', tag: 'পোল' },
  { id: 72, slug: 'reaction-panels', name: 'প্রতিক্রিয়া প্যানেল', desc: 'নেভি পটে তিনটি ছায়া প্যানেল, প্রতিটিতে প্রতিক্রিয়া।', tag: 'প্রতিক্রিয়া' },
  { id: 73, slug: 'gold-portrait', name: 'সোনালি প্রতিকৃতি', desc: 'ছবির উপর সোনালি রিংয়ে প্রতিকৃতি, উদ্ধৃতিচিহ্নে সাদা শিরোনাম।', tag: 'উক্তি' },
  { id: 74, slug: 'gold-reactions', name: 'সোনালি প্রতিক্রিয়া', desc: 'কালো পটে সোনালি আভা, চারটি ছায়া প্যানেলে প্রতিক্রিয়া।', tag: 'প্রতিক্রিয়া' },
  { id: 75, slug: 'green-reactions', name: 'সবুজ প্রতিক্রিয়া', desc: 'সবুজ পটে দুইটি বড় ছায়া প্যানেল, নিচে প্রতিক্রিয়া ব্যাজ।', tag: 'প্রতিক্রিয়া' },
  { id: 76, slug: 'green-pinstripe', name: 'সবুজ ডোরা', desc: 'গাঢ় সবুজ ডোরা পট, সবুজ ফ্রেমে ছবি, ব্যান্ডে সাদা শিরোনাম।', tag: 'ডোরা' },
  { id: 77, slug: 'duo-blurred', name: 'জোড়া ঝাপসা', desc: 'ঝাপসা ছবির পটে পাশাপাশি দুই ছবি, বামে সাদা শিরোনাম।', tag: 'জোড়া' },
  { id: 78, slug: 'navy-news', name: 'নেভি সংবাদ', desc: 'উপরে রাতের ছবি, নিচে নেভি প্যানেলে সাদা শিরোনাম, লাল স্ট্রিপ।', tag: 'নেভি' },
  { id: 79, slug: 'red-news', name: 'লাল সংবাদ', desc: 'উপরে ছবি, নিচে লাল প্যানেলে সাদা শিরোনাম, সাদা লোগো ব্যাজ।', tag: 'লাল' },
  { id: 80, slug: 'blue-shadow', name: 'নীল ছায়া', desc: 'নীল-ধূসর গ্রেডিয়েন্ট, বড় ছায়ামূর্তি, বামে সাদা-নীল শিরোনাম।', tag: 'ছায়া' },
  { id: 81, slug: 'gold-frame-mourning', name: 'সোনালি শোক ফ্রেম', desc: 'কালো পট, সোনালি ডবল ফ্রেম, গোল প্রতিকৃতি, মাঝখানে শিরোনাম।', tag: 'শোক' },
  { id: 82, slug: 'white-mourning-banner', name: 'সাদা শোক ব্যানার', desc: 'ক্রিম পট, কালো ব্যানার, মাঝখানে কালো শিরোনাম।', tag: 'শোক' },
  { id: 83, slug: 'mourning-split', name: 'শোক স্প্লিট', desc: 'বামে ছবির প্যানেল, ডানে কালো প্যানেলে সাদা শিরোনাম।', tag: 'শোক' },
  { id: 84, slug: 'star-night-tribute', name: 'তারার রাত', desc: 'তারাভরা রাত, খিলান প্রতিকৃতি, দুই পাশে মোমবাতি।', tag: 'শ্রদ্ধা' },
  { id: 85, slug: 'gold-divider-tribute', name: 'সোনালি শ্রদ্ধা', desc: 'কালো পট, সোনালি ডিভাইডার, উদ্ধৃতিতে সাদা শিরোনাম।', tag: 'শ্রদ্ধা' },
  { id: 86, slug: 'oval-candle-tribute', name: 'ডিম্বাকৃতি শ্রদ্ধা', desc: 'কালো পট, সোনালি ডিম্বাকৃতি প্রতিকৃতি, মোমবাতি।', tag: 'শ্রদ্ধা' },
  { id: 87, slug: 'red-quote-frame', name: 'লাল উক্তি ফ্রেম', desc: 'সাদা পট, লাল উক্তি বাক্স, নিচে লাল ফুটার।', tag: 'উক্তি' },
  { id: 88, slug: 'red-glow-frame', name: 'লাল আভা ফ্রেম', desc: 'গাঢ় লাল, আভা, ছবি, সাদা শিরোনাম ও সাদা বোতাম।', tag: 'লাল' },
  { id: 89, slug: 'birthday-purple', name: 'বেগুনি উৎসব', desc: 'বেগুনি পট, কনফেত্তি ও বেলুন, সোনালি শিরোনাম ও গোল প্রতিকৃতি।', tag: 'উৎসব' },
  { id: 90, slug: 'green-honour', name: 'সবুজ সম্মান', desc: 'গাঢ় সবুজ-কালো, সোনালি ফ্রেম, ডানে ছায়ামূর্তি, বামে সাদা লেখা।', tag: 'সম্মান' },
  { id: 91, slug: 'star-wish', name: 'তারকা শুভেচ্ছা', desc: 'মভ-কালো গ্রেডিয়েন্ট, ডিম্বাকৃতি প্রতিকৃতি, সোনালি শিরোনাম।', tag: 'শুভেচ্ছা' },
  { id: 92, slug: 'vintage-wish', name: 'ভিনটেজ শুভেচ্ছা', desc: 'ক্রিম ভিনটেজ কাগজ, মেরুন বর্ডার, সোনালি প্রতিকৃতি।', tag: 'ভিনটেজ' },
  { id: 93, slug: 'sunburst-greet', name: 'সূর্য অভিনন্দন', desc: 'সবুজ সানবার্স্ট, সোনালি শিরোনাম, গোল প্রতিকৃতি ও সোনালি পাতা।', tag: 'অভিনন্দন' },
  { id: 94, slug: 'ribbon-greet', name: 'ফিতা অভিনন্দন', desc: 'সাদা পটে গোলাপি ডোরা, লাল ফিতায় শিরোনাম, নিচে ছবি ও নাম।', tag: 'ফিতা' },
  { id: 95, slug: 'search-notice', name: 'সন্ধান বিজ্ঞপ্তি', desc: 'ক্রিম পট, লাল ব্যানার, বিপদ-ডোরা, ফোন পিল।', tag: 'বিজ্ঞপ্তি' },
  { id: 96, slug: 'blood-donate', name: 'রক্তদান', desc: 'সাদা পট, লাল ব্যানার, রক্তের ফোঁটা ও ফোন পিল।', tag: 'রক্তদান' },
  { id: 97, slug: 'hazard-announce', name: 'হলুদ সতর্ক', desc: 'কালো পট, হলুদ-কালো বিপদ-ডোরা, মেগাফোন ও সাদা প্যানেল।', tag: 'ঘোষণা' },
  { id: 98, slug: 'milestone-blue', name: 'মাইলফলক নীল', desc: 'রাজকীয় নীল, কনফেত্তি, বড় সোনালি সংখ্যা।', tag: 'মাইলফলক' },
  { id: 99, slug: 'cyan-numbers', name: 'সায়ান সংখ্যা', desc: 'গাঢ় নেভি, বিশাল সায়ান শিরোনাম, নিচে সাদা বাক্য।', tag: 'সংখ্যা' },
  { id: 100, slug: 'before-after', name: 'আগে-পরে', desc: 'দুই ছবির স্প্লিট, মাঝখানে কমলা তীর, নিচে কালো প্যানেল।', tag: 'তুলনা' },
  { id: 101, slug: 'navy-breaking-strip', name: 'নেভি ব্রেকিং', desc: 'ছবির স্ট্রিপ, নেভি-কালো ব্যান্ড, তিন আইকন, লাল ফুটার।', tag: 'ব্রেকিং' },
  { id: 102, slug: 'navy-tab-panel', name: 'নেভি ট্যাব', desc: 'নেভি গোল প্যানেল, সাদা লোগো ট্যাব, নিচে সাদা স্ট্রিপ।', tag: 'ট্যাব' },
  { id: 103, slug: 'cream-paper-fade', name: 'ক্রিম পেপার', desc: 'ক্রিম কাগজ, হালকা ছবির ছায়া, মাঝখানে লাল-কালো শিরোনাম।', tag: 'পেপার' },
  { id: 104, slug: 'red-fade-quote', name: 'লাল ফেড উক্তি', desc: 'পুরো ছবি, বামে লাল গ্রেডিয়েন্ট, সাদা শিরোনাম।', tag: 'ফেড' },
  { id: 105, slug: 'faceoff-duel', name: 'মুখোমুখি ডুয়েল', desc: 'কোণাকুনি হলুদ ভাগে দুই ছবি, হলুদ VS ব্যাজ, ক্রিমসন-নীল বার।', tag: 'মুখোমুখি' },
  { id: 106, slug: 'inset-breaking', name: 'ইনসেট ব্রেকিং', desc: 'উপরে ছবি, ডানে ইনসেট ছায়া বাক্স, নিচে ক্রিমসন প্যানেল।', tag: 'ব্রেকিং' },
  { id: 107, slug: 'talkshow-trio', name: 'টকশো ত্রয়ী', desc: 'নেভি-বেগুনি গ্রেডিয়েন্ট, হলুদ চিপ, পাশাপাশি তিন অতিথি।', tag: 'টকশো' },
  { id: 108, slug: 'face-to-face-talk', name: 'মুখোমুখি আলাপ', desc: 'মেরুন গ্রেডিয়েন্ট, হালকা অক্ষর, পাশাপাশি দুই ছায়ামূর্তি।', tag: 'আলাপ' },
  { id: 109, slug: 'red-navy-frame', name: 'লাল-নীল ফ্রেম', desc: 'সাদা হেডার, মাঝখানে শহরের ছবি, নিচে নেভি শিরোনাম।', tag: 'ফ্রেম' },
  { id: 110, slug: 'red-tilt', name: 'লাল টিল্ট', desc: 'লাল গ্রেডিয়েন্ট, হালকা কাত ফ্রেমে ছবি, নিচে ডট ও পিল।', tag: 'টিল্ট' },
  { id: 111, slug: 'green-congrats', name: 'সবুজ অভিনন্দন', desc: 'সবুজ রশ্মি, লাল কোণা, সোনালি শিরোনাম ও বর্গ প্রতিকৃতি।', tag: 'অভিনন্দন' },
  { id: 112, slug: 'committee-trio', name: 'কমিটি ত্রয়ী', desc: 'গাঢ় নেভি, কোণাকুনি আলো, পাশাপাশি তিন লম্বা প্যানেল।', tag: 'কমিটি' },
  { id: 113, slug: 'torn-poster', name: 'ছেঁড়া পোস্টার', desc: 'ক্রিম-লাল ছেঁড়া ধার, লাল ড্যাশ ব্যানারে শিরোনাম, সময় ও স্থান।', tag: 'পোস্টার' },
  { id: 114, slug: 'note-quote', name: 'নোট উক্তি', desc: 'সবুজ পটে সাদা নোট কাগজ, সোনালি উদ্ধৃতিচিহ্ন, ছায়ামূর্তি।', tag: 'উক্তি' },
  { id: 115, slug: 'sun-tribute', name: 'সূর্য শ্রদ্ধা', desc: 'মিন্ট পটে সোনালি ডাবল ফ্রেম, সূর্যকিরণ বৃত্ত প্রতিকৃতি।', tag: 'শ্রদ্ধা' },
  { id: 116, slug: 'tape-protest', name: 'টেপ প্রতিবাদ', desc: 'লাল-ক্রিম ছেঁড়া ধার, কাত টেপ বাক্সে ছায়ামূর্তি।', tag: 'প্রতিবাদ' },
  { id: 117, slug: 'green-quote-panel', name: 'সবুজ উক্তি প্যানেল', desc: 'হালকা পটে সবুজ গোল প্যানেল, সোনালি উদ্ধৃতিচিহ্ন।', tag: 'উক্তি' },
  { id: 118, slug: 'rally-red', name: 'লাল সমাবেশ', desc: 'বিশাল লাল আউটলাইন শিরোনাম, সবুজ-লাল পিল বার।', tag: 'সমাবেশ' },
  { id: 119, slug: 'marble-comment', name: 'মার্বেল মন্তব্য', desc: 'মার্বেল পট, উপরে ছবি, লাল পিল, নীল শিরোনাম।', tag: 'মার্বেল' },
  { id: 120, slug: 'red-breaking-plain', name: 'লাল ব্রেকিং কার্ড', desc: 'ছবি ছাড়া লাল গ্রেডিয়েন্ট, স্তর ব্যাজ, বড় শিরোনাম।', tag: 'ব্রেকিং' },
]

export const DEFAULT_PRO_CONTENT = {
  headline: 'ঢাকায় নতুন ফটো ফ্রেম উৎসব শুরু',
  subtitle: 'নিজের ছবি দিয়ে ফ্রেম বানান সম্পূর্ণ বিনামূল্যে',
  body: 'আজ থেকে শুরু হলো দেশের সবচেয়ে বড় ফটো ফ্রেম উৎসব — নিজের ছবি দিয়ে ফ্রেম বানান সম্পূর্ণ বিনামূল্যে।',
  category: 'জাতীয়',
  breaking: false,
  logoText: 'SP Card Maker',
  siteName: 'SP Card Maker',
  siteUrl: 'sp-card-maker.vercel.app',
  dateText: '',
  showDate: true,
  watermark: 'SP Card Maker',
  showWatermark: false,
  photoUrl: null,
  logoUrl: null,
  font: 'Hind Siliguri',
}

export function bnToday() {
  try {
    return new Date().toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  } catch {
    return ''
  }
}

// ---------- small helpers ----------

let mctx = null
function measureText(text, fontStr) {
  if (typeof document === 'undefined') return text.length * 16
  if (!mctx) mctx = document.createElement('canvas').getContext('2d')
  mctx.font = fontStr
  return mctx.measureText(text).width
}

function T(f, text, o = {}) {
  return new f.Textbox(text ?? '', {
    left: o.x ?? 0, top: o.y ?? 0, width: o.w ?? 400,
    fontFamily: o.font || 'Hind Siliguri', fontSize: o.size || 40, fontWeight: o.weight || 700,
    fill: o.color || '#0f172a', textAlign: o.align || 'left', lineHeight: o.lh || 1.25,
    charSpacing: o.cs ?? 0, splitByGrapheme: true,
    shadow: o.shadow || null, stroke: o.stroke || null, strokeWidth: o.strokeWidth || 0,
    backgroundColor: o.bg || null, opacity: o.opacity ?? 1, angle: o.angle || 0,
    name: o.name || 'text',
  })
}

function R(f, o = {}) {
  return new f.Rect({
    left: o.x ?? 0, top: o.y ?? 0, width: o.w ?? 100, height: o.h ?? 100,
    fill: o.fill || '#000000', rx: o.rx || 0, ry: o.rx || 0,
    stroke: o.stroke || null, strokeWidth: o.sw || 0,
    opacity: o.opacity ?? 1, angle: o.angle || 0, name: o.name || 'rect',
  })
}

function gradRect(f, o = {}) {
  const g = new f.Gradient({
    type: o.radial ? 'radial' : 'linear',
    coords: o.radial
      ? { x1: o.w / 2, y1: o.h / 2, r1: 0, x2: o.w / 2, y2: o.h / 2, r2: Math.max(o.w, o.h) / 1.3 }
      : { x1: 0, y1: 0, x2: o.horizontal ? o.w : 0, y2: o.horizontal ? 0 : o.h },
    colorStops: (o.stops || [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.85)']]).map(([off, color]) => ({ offset: off, color })),
  })
  return new f.Rect({
    left: o.x ?? 0, top: o.y ?? 0, width: o.w ?? 100, height: o.h ?? 100,
    fill: g, opacity: o.opacity ?? 1, name: o.name || 'gradient',
  })
}

// Category / breaking chip: rounded rect + text, built as a Group so it
// moves as one object. spec is stored on the group for in-place rebuilds.
export function buildBadge(f, text, spec) {
  const font = spec.font || 'Hind Siliguri'
  const size = spec.size || 28
  const h = spec.h || 56
  const padX = spec.padX || 22
  const w = Math.ceil(measureText(text, `${spec.weight || 700} ${size}px ${font}`)) + padX * 2
  const rect = new f.Rect({ left: 0, top: 0, width: w, height: h, fill: spec.bg || '#dc2626', rx: h / 2, ry: h / 2 })
  const txt = new f.Textbox(text, {
    left: 0, top: (h - size * 1.15) / 2, width: w,
    fontFamily: font, fontSize: size, fontWeight: spec.weight || 700,
    fill: spec.fg || '#ffffff', textAlign: 'center', splitByGrapheme: true,
  })
  const g = new f.Group([rect, txt], { left: spec.x ?? 0, top: spec.y ?? 0, name: spec.name || 'categoryBadge' })
  g.set('badgeSpec', { ...spec, baseBg: spec.bg || '#dc2626' })
  return g
}

function badgeText(c) { return c.breaking ? 'ব্রেকিং নিউজ' : (c.category || 'জাতীয়') }
function badgeBg(c, fallback) { return c.breaking ? '#dc2626' : fallback }

// Photo (or placeholder) cover-fitted into an area. The clip rect stays
// fixed while the image drags/zooms inside it — that is the repositioning.
export async function photoObjects(f, c, area) {
  if (!c.photoUrl) {
    return [
      gradRect(f, { x: area.x, y: area.y, w: area.w, h: area.h, stops: [[0, '#475569'], [1, '#0f172a']], name: 'photo-placeholder' }),
      T(f, 'ছবি আপলোড করুন', { x: area.x, y: area.y + area.h / 2 - 26, w: area.w, size: 32, weight: 600, color: '#e2e8f0', align: 'center', name: 'photo-label' }),
    ]
  }
  const img = await f.Image.fromURL(c.photoUrl)
  const scale = Math.max(area.w / img.width, area.h / img.height)
  img.set({
    left: area.x + area.w / 2, top: area.y + area.h / 2,
    originX: 'center', originY: 'center', scaleX: scale, scaleY: scale, name: 'photo',
  })
  img.set('photoArea', { ...area })
  img.set('baseScale', scale)
  img.clipPath = new f.Rect({ left: area.x, top: area.y, width: area.w, height: area.h, absolutePositioned: true })
  return [img]
}

// Logo image (fitted) or logo text. Returns [object].
export async function logoObjects(f, c, o) {
  const maxW = o.maxW || 260
  const maxH = o.maxH || 90
  if (c.logoUrl) {
    const img = await f.Image.fromURL(c.logoUrl)
    const scale = Math.min(maxW / img.width, maxH / img.height, 1)
    img.set({
      left: o.center ? o.x + (maxW - img.width * scale) / 2 : o.x, top: o.y, scaleX: scale, scaleY: scale, name: 'logoImg',
    })
    img.set('logoArea', { x: o.x, y: o.y, maxW, maxH })
    img.set('baseScale', scale)
    return [img]
  }
  return [T(f, c.logoText || 'SP Card Maker', {
    x: o.x, y: o.y, w: maxW, size: o.size || 36, weight: 800,
    color: o.color || '#ffffff', font: o.font || 'Hind Siliguri', name: 'logoText',
  })]
}

// ---------- the 112 template builders ----------
// Each returns objects in z-order (background first). s = font scale.

async function tplDark(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0b1220', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(0,0,0,0)'], [0.42, 'rgba(0,0,0,0.15)'], [1, 'rgba(0,0,0,0.9)']], name: 'overlay' }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: pad, bg: badgeBg(c, '#dc2626'), size: 28 * s, h: 56 * s }))
  objs.push(...await logoObjects(f, c, { x: W - 320 * (W / 1080), y: pad + 4, maxW: 280 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  const hy = H - 430 * s
  objs.push(R(f, { x: pad, y: hy - 26 * s, w: 120 * s, h: 10 * s, fill: '#dc2626', name: 'accent-bar' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 500, color: '#e2e8f0', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.55, size: 26 * s, weight: 600, color: '#cbd5e1', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.45, y: H - 92 * s, w: W * 0.55 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplBreaking(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const bandH = 150 * s
  const photoH = H * 0.46
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(R(f, { x: 0, y: 0, w: W, h: bandH, fill: '#b91c1c', name: 'breaking-band' }))
  objs.push(T(f, c.breaking ? '● ব্রেকিং নিউজ' : `● ${c.category || 'জাতীয়'}`, { x: pad, y: bandH / 2 - 34 * s, w: W * 0.62, size: 54 * s, weight: 800, color: '#ffffff', font: c.font, name: 'bandText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.62, y: bandH / 2 - 20 * s, w: W * 0.38 - pad, size: 26 * s, weight: 600, color: '#fecaca', align: 'right', font: c.font, name: 'dateText' }))
  objs.push(...await photoObjects(f, c, { x: 0, y: bandH, w: W, h: photoH }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: bandH + photoH - 34 * s, bg: badgeBg(c, '#b91c1c'), size: 28 * s, h: 56 * s }))
  const hy = bandH + photoH + 56 * s
  objs.push(R(f, { x: pad, y: hy + 6 * s, w: 12 * s, h: 150 * s, fill: '#b91c1c', name: 'accent-bar' }))
  objs.push(T(f, c.headline, { x: pad + 30 * s, y: hy, w: W - pad * 2 - 30 * s, size: 58 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#475569', font: c.font, lh: 1.4, name: 'body' }))
  objs.push(R(f, { x: pad, y: H - 110 * s, w: W - pad * 2, h: 2, fill: '#e2e8f0', name: 'rule' }))
  objs.push(T(f, c.siteName, { x: pad, y: H - 88 * s, w: W * 0.5, size: 28 * s, weight: 800, color: '#b91c1c', font: c.font, name: 'siteText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 88 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#64748b', align: 'right', font: c.font, name: 'siteUrlText' }))
  return objs
}

async function tplNewspaper(f, c, W, H, s) {
  const pad = 64 * (W / 1080)
  const serif = 'Noto Serif Bengali'
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await logoObjects(f, c, { x: 0, y: 56 * s, maxW: W, maxH: 110 * s, color: '#111827', size: 72 * s, font: serif, center: true }))
  // masthead text is centred via the logo textbox width = W; align centre
  const mast = objs[objs.length - 1]
  if (mast.type === 'textbox') mast.set({ textAlign: 'center' })
  objs.push(R(f, { x: pad, y: 176 * s, w: W - pad * 2, h: 4, fill: '#111827', name: 'rule' }))
  objs.push(R(f, { x: pad, y: 186 * s, w: W - pad * 2, h: 2, fill: '#111827', name: 'rule2' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 206 * s, w: W * 0.55, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(buildBadge(f, badgeText(c), { x: W - pad - 230 * s, y: 196 * s, bg: badgeBg(c, '#b91c1c'), size: 26 * s, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 290 * s, w: W - pad * 2, size: 62 * s, weight: 900, color: '#111827', font: serif, lh: 1.3, align: 'center', name: 'headline' }))
  const photoY = 290 * s + 210 * s
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.36 }))
  objs.push(T(f, c.body, { x: pad, y: photoY + H * 0.36 + 36 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#334155', font: c.font, lh: 1.45, name: 'body' }))
  objs.push(R(f, { x: pad, y: H - 110 * s, w: W - pad * 2, h: 2, fill: '#111827', name: 'rule' }))
  objs.push(T(f, `সূত্র: ${c.siteUrl}`, { x: pad, y: H - 88 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#64748b', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplCream(f, c, W, H, s) {
  const pad = 96 * (W / 1080)
  const serif = 'Noto Serif Bengali'
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#fbf3df', name: 'bg' })]
  objs.push(R(f, { x: 32, y: 32, w: W - 64, h: H - 64, fill: 'rgba(0,0,0,0)', stroke: '#b45309', sw: 3, name: 'gold-frame' }))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: 96 * s, w: W - pad * 2, size: 30 * s, weight: 700, color: '#b45309', align: 'center', cs: 6, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: 160 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#292524', font: serif, lh: 1.3, align: 'center', name: 'headline' }))
  objs.push(R(f, { x: W / 2 - 90 * s, y: 380 * s, w: 180 * s, h: 3, fill: '#b45309', name: 'ornament' }))
  objs.push(R(f, { x: W / 2 - 8 * s, y: 372 * s, w: 16 * s, h: 16 * s, fill: '#b45309', angle: 45, name: 'ornament-dot' }))
  const photoY = 430 * s
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.34 }))
  objs.push(R(f, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.34, fill: 'rgba(0,0,0,0)', stroke: '#b45309', sw: 2, name: 'photo-frame' }))
  objs.push(T(f, c.body, { x: pad, y: photoY + H * 0.34 + 40 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#57534e', font: c.font, lh: 1.45, align: 'center', name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 130 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#78716c', align: 'center', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteName, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 28 * s, weight: 800, color: '#92400e', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplBlue(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const headerH = H * 0.34
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: headerH, stops: [[0, '#1d4ed8'], [1, '#0ea5e9']], name: 'header-grad' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 64 * s, color: '#ffffff', size: 38 * s }))
  objs.push(buildBadge(f, badgeText(c), { x: W - pad - 240 * s, y: pad, bg: '#ffffff', fg: '#1d4ed8', size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: pad + 110 * s, w: W - pad * 2, size: 32 * s, weight: 500, color: '#dbeafe', font: c.font, lh: 1.35, name: 'subtitle' }))
  const photoY = headerH - 60 * s
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.4 }))
  const hy = photoY + H * 0.4 + 40 * s
  objs.push(R(f, { x: pad, y: hy, w: 90 * s, h: 10 * s, fill: '#2563eb', name: 'accent-bar' }))
  objs.push(T(f, c.headline, { x: pad, y: hy + 28 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#1e3a8a', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.body, { x: pad, y: hy + 220 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#475569', font: c.font, lh: 1.4, name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.55, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.45, y: H - 92 * s, w: W * 0.55 - pad, size: 26 * s, weight: 700, color: '#2563eb', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplCinema(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.68
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#000000', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: photoH, stops: [[0, 'rgba(0,0,0,0.55)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.92)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 380 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: photoH - 330 * s, w: W - pad * 2, size: 30 * s, weight: 700, color: '#f87171', cs: 5, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: photoH - 280 * s, w: W - pad * 2, size: 68 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.2, name: 'headline' }))
  objs.push(R(f, { x: pad, y: H - 150 * s, w: W - pad * 2, h: 2, fill: 'rgba(255,255,255,0.35)', name: 'rule' }))
  objs.push(T(f, c.body, { x: pad, y: H - 128 * s, w: W - pad * 2, size: 28 * s, weight: 400, color: '#d1d5db', font: c.font, lh: 1.35, name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 84 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 84 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplMinimal(f, c, W, H, s) {
  const pad = 64 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: 90 * s, w: W - pad * 2, size: 28 * s, weight: 600, color: '#9ca3af', cs: 8, font: c.font, name: 'categoryText' }))
  objs.push(R(f, { x: pad, y: 150 * s, w: 80 * s, h: 6 * s, fill: '#111827', name: 'accent-bar' }))
  objs.push(T(f, c.headline, { x: pad, y: 190 * s, w: W - pad * 2, size: 64 * s, weight: 700, color: '#111827', font: c.font, lh: 1.35, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 190 * s + 230 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#6b7280', font: c.font, lh: 1.45, name: 'subtitle' }))
  const photoY = H * 0.56
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.26 }))
  objs.push(R(f, { x: pad, y: H - 110 * s, w: W - pad * 2, h: 2, fill: '#e5e7eb', name: 'rule' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 88 * s, w: W * 0.55, size: 26 * s, weight: 500, color: '#9ca3af', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteName, { x: W * 0.45, y: H - 88 * s, w: W * 0.55 - pad, size: 26 * s, weight: 700, color: '#111827', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplMagazine(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const serif = 'Noto Serif Bengali'
  const mastH = 170 * s
  const photoY = mastH
  const photoH = H * 0.52
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await logoObjects(f, c, { x: 0, y: 44 * s, maxW: W, maxH: 100 * s, color: '#111827', size: 64 * s, font: serif, center: true }))
  const mast = objs[objs.length - 1]
  if (mast.type === 'textbox') mast.set({ textAlign: 'center' })
  objs.push(R(f, { x: W / 2 - 60 * s, y: mastH - 22 * s, w: 120 * s, h: 8 * s, fill: '#dc2626', name: 'accent-bar' }))
  objs.push(...await photoObjects(f, c, { x: 0, y: photoY, w: W, h: photoH }))
  const stripY = photoY + photoH - 150 * s
  objs.push(R(f, { x: 0, y: stripY, w: W, h: 150 * s, fill: '#000000', opacity: 0.78, name: 'headline-strip' }))
  objs.push(T(f, c.headline, { x: pad, y: stripY + 16 * s, w: W - pad * 2, size: 52 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.2, name: 'headline' }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: photoY + 32 * s, bg: badgeBg(c, '#dc2626'), size: 28 * s, h: 56 * s }))
  const by = stripY + 150 * s + 36 * s
  objs.push(T(f, c.body, { x: pad, y: by, w: W - pad * 2, size: 30 * s, weight: 400, color: '#374151', font: c.font, lh: 1.4, name: 'body' }))
  objs.push(R(f, { x: pad, y: H - 110 * s, w: W - pad * 2, h: 2, fill: '#e5e7eb', name: 'rule' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 88 * s, w: W * 0.55, size: 26 * s, weight: 600, color: '#6b7280', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.45, y: H - 88 * s, w: W * 0.55 - pad, size: 26 * s, weight: 700, color: '#111827', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplSports(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#052e16', name: 'bg' })]
  objs.push(R(f, { x: -W * 0.2, y: -40 * s, w: W * 1.4, h: 130 * s, fill: '#f59e0b', angle: -4, name: 'angle-accent' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 110 * s, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  objs.push(buildBadge(f, 'খেলাধুলা', { x: W - pad - 250 * s, y: 110 * s, bg: '#f59e0b', fg: '#052e16', size: 28 * s, h: 56 * s }))
  const photoY = 210 * s
  objs.push(...await photoObjects(f, c, { x: 0, y: photoY, w: W, h: H * 0.46 }))
  objs.push(gradRect(f, { x: 0, y: photoY, w: W, h: H * 0.46, stops: [[0, 'rgba(5,46,22,0)'], [1, 'rgba(5,46,22,0.85)']], name: 'overlay' }))
  const hy = photoY + H * 0.46 + 36 * s
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 66 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.2, name: 'headline' }))
  objs.push(T(f, c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#bbf7d0', font: c.font, lh: 1.4, name: 'body' }))
  objs.push(R(f, { x: pad, y: H - 110 * s, w: W - pad * 2, h: 2, fill: 'rgba(255,255,255,0.2)', name: 'rule' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 88 * s, w: W * 0.55, size: 26 * s, weight: 600, color: '#86efac', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.45, y: H - 88 * s, w: W * 0.55 - pad, size: 26 * s, weight: 700, color: '#fbbf24', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplInternational(f, c, W, H, s) {
  const pad = 64 * (W / 1080)
  const serif = 'Noto Serif Bengali'
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f2a4a', name: 'bg' })]
  objs.push(R(f, { x: 28, y: 28, w: W - 56, h: H - 56, fill: 'rgba(0,0,0,0)', stroke: '#c9a227', sw: 3, name: 'gold-frame' }))
  objs.push(buildBadge(f, badgeText(c), { x: W / 2 - 130 * s, y: 76 * s, bg: '#c9a227', fg: '#0f2a4a', size: 28 * s, h: 56 * s }))
  const photoY = 170 * s
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.42 }))
  objs.push(R(f, { x: pad, y: photoY, w: W - pad * 2, h: H * 0.42, fill: 'rgba(0,0,0,0)', stroke: '#c9a227', sw: 2, name: 'photo-frame' }))
  const hy = photoY + H * 0.42 + 44 * s
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 58 * s, weight: 800, color: '#ffffff', font: serif, lh: 1.3, align: 'center', name: 'headline' }))
  objs.push(R(f, { x: W / 2 - 70 * s, y: hy + 200 * s, w: 140 * s, h: 3, fill: '#c9a227', name: 'ornament' }))
  objs.push(T(f, c.body, { x: pad, y: hy + 230 * s, w: W - pad * 2, size: 30 * s, weight: 400, color: '#dbeafe', font: c.font, lh: 1.45, align: 'center', name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 130 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#93c5fd', align: 'center', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#c9a227', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplDarkHeadline(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoY = H * 0.52
  const pillW = 320 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#000000', name: 'bg' })]
  // dark night-street photo fills the lower section to the bottom edge
  objs.push(...await photoObjects(f, c, { x: 0, y: photoY, w: W, h: H - photoY }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 44 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // large centred headline in the black TOP area — yellow, white second line
  objs.push(T(f, c.headline, { x: pad, y: 250 * s, w: W - pad * 2, size: 66 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 460 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#ffffff', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // small white pill overlapping the bottom-centre of the photo
  objs.push(R(f, { x: (W - pillW) / 2, y: H - 130 * s, w: pillW, h: 56 * s, rx: 28 * s, fill: '#ffffff', name: 'photo-pill' }))
  objs.push(T(f, c.category || 'জাতীয়', { x: (W - pillW) / 2, y: H - 120 * s, w: pillW, size: 26 * s, weight: 700, color: '#111827', font: c.font, align: 'center', name: 'pill-text' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.3, size: 26 * s, weight: 600, color: '#cbd5e1', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.7, y: H - 92 * s, w: W * 0.3 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplNavyClean(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const lx = pad * 1.9
  const hy = H * 0.5 + 90 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a1e3f', name: 'bg' })]
  // river photo fills the top half, straight edge to the navy block
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H * 0.5 }))
  objs.push(T(f, c.headline, { x: lx, y: hy, w: W - lx - pad, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'left', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: lx, y: hy + 200 * s, w: W - lx - pad, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'left', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: lx, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#e2e8f0', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedCorner(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoX = pad
  const photoY = 120 * s
  const photoW = W - pad * 2
  const photoH = H * 0.4
  const hy = photoY + photoH + 56 * s
  const tabW = 420 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await logoObjects(f, c, { x: pad, y: 36 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#dc2626', size: 34 * s }))
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  // small red corner brackets (L-shaped marks) at the photo's four corners
  const bl = 54 * s
  const bs = { stroke: '#dc2626', strokeWidth: 6 * s }
  const corners = [
    [photoX, photoY, photoX + bl, photoY], [photoX, photoY, photoX, photoY + bl],
    [photoX + photoW - bl, photoY, photoX + photoW, photoY], [photoX + photoW, photoY, photoX + photoW, photoY + bl],
    [photoX, photoY + photoH, photoX + bl, photoY + photoH], [photoX, photoY + photoH, photoX, photoY + photoH - bl],
    [photoX + photoW - bl, photoY + photoH, photoX + photoW, photoY + photoH], [photoX + photoW, photoY + photoH, photoX + photoW, photoY + photoH - bl],
  ]
  corners.forEach(([x1, y1, x2, y2], i) => {
    objs.push(new f.Line([x1, y1, x2, y2], { ...bs, name: `corner-${i}` }))
  })
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#dc2626', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#111827', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(R(f, { x: W / 2 - 60 * s, y: hy + 300 * s, w: 120 * s, h: 6 * s, fill: '#dc2626', name: 'red-rule' }))
  // red banner/tab shape centred at the bottom edge
  objs.push(R(f, { x: (W - tabW) / 2, y: H - 190 * s, w: tabW, h: 84 * s, fill: '#dc2626', name: 'bottom-tab' }))
  objs.push(T(f, badgeText(c), { x: (W - tabW) / 2, y: H - 168 * s, w: tabW, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'tab-text' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#475569', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplCrimson(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.5
  const hy = photoH + 80 * s
  const divY = hy + 330 * s
  const label = badgeText(c)
  const bW = centerBadgeWidth(label, 22 * s)
  const dateW = centerBadgeWidth(c.dateText || '', 24 * s)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#7f1d1d', name: 'bg' })]
  // framed city photo fills the top half
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(R(f, { x: 6 * s, y: 6 * s, w: W - 12 * s, h: photoH - 12 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.6)', sw: 3 * s, name: 'photo-frame' }))
  // small red date pill centred on the photo's top edge (own name — not a category badge)
  objs.push(R(f, { x: (W - dateW) / 2, y: 18 * s, w: dateW, h: 48 * s, rx: 24 * s, fill: '#dc2626', name: 'date-pill' }))
  objs.push(T(f, c.dateText, { x: (W - dateW) / 2, y: 28 * s, w: dateW, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'dateText' }))
  // faint large background graphic behind the headline
  objs.push(new f.Circle({ left: W / 2 - 300 * s, top: photoH + 30 * s, radius: 300 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.10)', strokeWidth: 2 * s, name: 'bg-graphic' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // thin white divider line with small dots at its left
  objs.push(R(f, { x: W / 2 - 200 * s, y: divY, w: 400 * s, h: 2, fill: 'rgba(255,255,255,0.7)', name: 'divider' }))
  ;[40, 28, 16].forEach((dx, i) => {
    objs.push(new f.Circle({ left: W / 2 - 200 * s - dx * s, top: divY - 5 * s, radius: 5 * s, fill: '#ffffff', name: `divider-dot-${i}` }))
  })
  // footer row: website left, small red pill centre, outlet label right
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W * 0.35, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: H - 116 * s, bg: badgeBg(c, '#dc2626'), size: 22 * s, h: 44 * s, name: 'footer-pill' }))
  objs.push(T(f, c.siteName, { x: W * 0.65, y: H - 92 * s, w: W * 0.35 - pad, size: 26 * s, weight: 700, color: '#fecaca', font: c.font, align: 'right', name: 'outletText' }))
  return objs
}

async function tplOrangeQuote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#1f2937', name: 'bg' })]
  // large dark silhouette portrait cropped along the right side, top to bottom
  objs.push(new f.Circle({ left: W - 330 * s, top: 180 * s, radius: 130 * s, fill: '#0b1220', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: W - 420 * s, top: 480 * s, rx: 300 * s, ry: 520 * s, fill: '#0b1220', name: 'silhouette-body' }))
  // large orange quotation mark top-left, above the headline
  objs.push(T(f, '“', { x: pad, y: 40 * s, w: 300 * s, size: 220 * s, weight: 800, color: '#f97316', font: c.font, name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad, y: 340 * s, w: W * 0.58, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'left', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 680 * s, w: W * 0.58, size: 30 * s, weight: 600, color: '#fb923c', font: c.font, lh: 1.35, align: 'left', name: 'subtitle' }))
  // short orange divider line + small label below the headline
  objs.push(R(f, { x: pad, y: 770 * s, w: 120 * s, h: 8 * s, fill: '#f97316', name: 'orange-divider' }))
  objs.push(T(f, c.category || 'জাতীয়', { x: pad, y: 800 * s, w: 300 * s, size: 26 * s, weight: 700, color: '#fb923c', font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#d1d5db', font: c.font, name: 'siteText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#9ca3af', font: c.font, align: 'right', name: 'dateText' }))
  return objs
}

async function tplGreenQuote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const bandY = H - 140 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#14532d', name: 'bg' })]
  // bright yellow horizontal band across the bottom
  objs.push(R(f, { x: 0, y: bandY, w: W, h: 140 * s, fill: '#facc15', name: 'yellow-band' }))
  // small square portrait (white border) at top-left — drawn silhouette
  objs.push(R(f, { x: pad, y: 60 * s, w: 180 * s, h: 180 * s, fill: '#0f2a1a', stroke: '#ffffff', sw: 6 * s, name: 'portrait-frame' }))
  objs.push(new f.Circle({ left: pad + 56 * s, top: 88 * s, radius: 34 * s, fill: '#052e16', name: 'portrait-head' }))
  objs.push(new f.Ellipse({ left: pad + 20 * s, top: 158 * s, rx: 70 * s, ry: 46 * s, fill: '#052e16', name: 'portrait-body' }))
  // small yellow quotation mark + small yellow pill to its right
  objs.push(T(f, '“', { x: pad + 210 * s, y: 30 * s, w: 160 * s, size: 120 * s, weight: 800, color: '#facc15', font: c.font, name: 'quote-mark' }))
  objs.push(buildBadge(f, badgeText(c), { x: pad + 400 * s, y: 110 * s, bg: '#facc15', fg: '#14532d', size: 24 * s, h: 48 * s, name: 'quote-pill' }))
  // faint large quotation watermark behind the headline (semi-transparent)
  objs.push(T(f, '“', { x: W * 0.35, y: 340 * s, w: 500 * s, size: 520 * s, weight: 800, color: '#ffffff', font: c.font, opacity: 0.06, name: 'watermark-quote' }))
  objs.push(T(f, c.headline, { x: pad, y: 380 * s, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'left', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 580 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'left', name: 'subtitle' }))
  // yellow band carries website left, date right in dark small text
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 100 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#14532d', font: c.font, name: 'siteText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.5, y: H - 100 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#14532d', font: c.font, align: 'right', name: 'dateText' }))
  return objs
}

async function tplQuotePaper(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const paperY = H * 0.42
  const paperH = H * 0.58 - 48 * s
  const objs = []
  // light grey-blue gradient field at the top
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#cbd5e1'], [1, '#94a3b8']], name: 'bg-gradient' }))
  // large dark oval silhouette portrait centred, cropped at the top edge
  objs.push(new f.Ellipse({ left: W / 2 - 280 * s, top: -260 * s, rx: 280 * s, ry: 340 * s, fill: '#334155', name: 'oval-portrait' }))
  objs.push(new f.Circle({ left: W / 2 - 75 * s, top: 30 * s, radius: 75 * s, fill: '#0f172a', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: W / 2 - 190 * s, top: 220 * s, rx: 190 * s, ry: 80 * s, fill: '#0f172a', name: 'silhouette-body' }))
  // soft shadow under the paper sheet (offset translucent rect)
  objs.push(R(f, { x: pad + 12 * s, y: paperY + 14 * s, w: W - pad * 2, h: paperH, fill: 'rgba(15,23,42,0.22)', name: 'paper-shadow' }))
  // white rectangular paper sheet with a thin red top border
  objs.push(R(f, { x: pad, y: paperY, w: W - pad * 2, h: paperH, fill: '#ffffff', name: 'paper' }))
  objs.push(R(f, { x: pad, y: paperY, w: W - pad * 2, h: 8 * s, fill: '#dc2626', name: 'paper-border' }))
  // red quotation mark at top-left inside the paper, above the headline
  objs.push(T(f, '“', { x: pad + 36 * s, y: paperY + 24 * s, w: 200 * s, size: 120 * s, weight: 800, color: '#dc2626', font: c.font, name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad + 36 * s, y: paperY + 170 * s, w: W - pad * 2 - 72 * s, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'left', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad + 36 * s, y: paperY + 360 * s, w: W - pad * 2 - 72 * s, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'left', name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad + 36 * s, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#475569', font: c.font, name: 'siteText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad - 36 * s, size: 26 * s, weight: 600, color: '#64748b', font: c.font, align: 'right', name: 'dateText' }))
  return objs
}

async function tplDarkFade(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#160709', name: 'bg' })]
  // aerial photo fills the top half
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H * 0.55 }))
  // very dark maroon-black lower half
  objs.push(R(f, { x: 0, y: H * 0.5, w: W, h: H * 0.5, fill: '#160709', name: 'dark-block' }))
  // smooth gradient fade from the photo into the dark lower half
  objs.push(gradRect(f, { x: 0, y: H * 0.28, w: W, h: H * 0.42, stops: [[0, 'rgba(22,7,9,0)'], [1, 'rgba(22,7,9,1)']], name: 'fade' }))
  // small centred date line above the headline, in the fade zone
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H * 0.56, w: W - pad * 2, size: 26 * s, weight: 600, color: '#d1d5db', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.headline, { x: pad, y: H * 0.64, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: H * 0.64 + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // small label bottom-left of the dark area, website centred near the bottom
  objs.push(T(f, c.category || 'জাতীয়', { x: pad, y: H - 150 * s, w: 300 * s, size: 24 * s, weight: 700, color: '#9ca3af', font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#e5e7eb', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

// ---------- Batch 9: reference #45–52 ----------
// Small drawn reaction icons (plain shapes — no copied emoji art).
function heartShape(f, cx, cy, size, fill) {
  // heart path in a 24x26 box, scaled to `size` wide, centred on (cx, cy)
  const sc = size / 24
  return new f.Path('M 0 8 C 0 2 6 -3 12 1 C 18 -3 24 2 24 8 C 24 18 12 26 12 26 C 12 26 0 18 0 8 Z', {
    left: cx - 12 * sc, top: cy - 13 * sc, scaleX: sc, scaleY: sc, fill, name: 'heart-icon',
  })
}
function starShape(f, cx, cy, rOuter, fill) {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rOuter * 0.45
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return new f.Polygon(pts, { fill, name: 'star-icon' })
}
function surpriseFace(f, cx, cy, r) {
  return [
    new f.Circle({ left: cx - r, top: cy - r, radius: r, fill: '#facc15', name: 'surprise-face' }),
    new f.Circle({ left: cx - r * 0.42, top: cy - r * 0.35, radius: r * 0.11, fill: '#111827', name: 'surprise-eye-l' }),
    new f.Circle({ left: cx + r * 0.31, top: cy - r * 0.35, radius: r * 0.11, fill: '#111827', name: 'surprise-eye-r' }),
    new f.Circle({ left: cx - r * 0.16, top: cy + r * 0.18, radius: r * 0.22, fill: '#111827', name: 'surprise-mouth' }),
  ]
}

async function tplBlackDivider(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const stripY = H * 0.60
  const stripH = 72 * s
  const label = badgeText(c)
  const bSize = 26 * s
  const bW = centerBadgeWidth(label, bSize)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // centred logo at the very top of the black band
  objs.push(...await logoObjects(f, c, { x: W / 2 - 210 * (W / 1080), y: 40 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // small centred red badge above the headline
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: 150 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 240 * s, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 440 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // grey divider strip across the card carrying date (left) and website (right)
  objs.push(R(f, { x: 0, y: stripY, w: W, h: stripH, fill: '#374151', name: 'divider-strip' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: stripY + 18 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#e5e7eb', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: stripY + 18 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  // photo fills the area below the divider strip to the bottom edge
  objs.push(...await photoObjects(f, c, { x: 0, y: stripY + stripH, w: W, h: H - stripY - stripH }))
  return objs
}

async function tplBlueGradient(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const stripY = H - 110 * s
  const label = badgeText(c)
  const bSize = 26 * s
  const bW = centerBadgeWidth(label, bSize)
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#1e3a8a'], [0.55, '#2563eb'], [1, '#3b82f6']], name: 'bg' })]
  // two faint translucent circles for depth (fully inside the canvas)
  objs.push(new f.Circle({ left: 0, top: 0, radius: 260 * s, fill: 'rgba(255,255,255,0.08)', name: 'bg-circle-1' }))
  objs.push(new f.Circle({ left: W - 480 * s, top: H - 480 * s, radius: 240 * s, fill: 'rgba(255,255,255,0.06)', name: 'bg-circle-2' }))
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: 180 * s, bg: badgeBg(c, '#7c3aed'), size: bSize, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 280 * s, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 490 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dbeafe', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // small purple divider pill centred below the subtitle
  objs.push(R(f, { x: (W - 180 * s) / 2, y: 620 * s, w: 180 * s, h: 14 * s, rx: 7 * s, fill: '#a855f7', name: 'divider-pill' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 200 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#bfdbfe', font: c.font, align: 'center', name: 'dateText' }))
  // dark social-handle strip along the bottom
  objs.push(R(f, { x: 0, y: stripY, w: W, h: 110 * s, fill: '#172554', name: 'social-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: stripY + 36 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  objs.push(T(f, 'ফেসবুক • ইউটিউব • এক্স', { x: W * 0.5, y: stripY + 36 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#93c5fd', align: 'right', font: c.font, name: 'socialText' }))
  return objs
}

async function tplRedPanel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const stripY = H - 110 * s
  const label = badgeText(c)
  const bSize = 26 * s
  const bW = centerBadgeWidth(label, bSize)
  // solid red panel fills almost the whole card
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#dc2626', name: 'bg' })]
  // faint darker red circle watermark at the top-right (fully inside)
  objs.push(new f.Circle({ left: W - 440 * s, top: 0, radius: 220 * s, fill: 'rgba(127,29,29,0.35)', name: 'bg-circle' }))
  objs.push(...await logoObjects(f, c, { x: W / 2 - 210 * (W / 1080), y: 44 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // white pill badge with red text, centred above the headline
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: 170 * s, bg: badgeBg(c, '#ffffff'), fg: '#dc2626', size: bSize, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 270 * s, w: W - pad * 2, size: 66 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 480 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#fde68a', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // thin white divider line centred below the subtitle
  objs.push(R(f, { x: (W - 200 * s) / 2, y: 610 * s, w: 200 * s, h: 4, fill: 'rgba(255,255,255,0.7)', name: 'white-divider' }))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: 650 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', cs: 6, font: c.font, align: 'center', name: 'categoryText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 200 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#fee2e2', font: c.font, align: 'center', name: 'dateText' }))
  // darker red social-handle strip along the bottom
  objs.push(R(f, { x: 0, y: stripY, w: W, h: 110 * s, fill: '#7f1d1d', name: 'social-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: stripY + 36 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: W * 0.5, y: stripY + 36 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#fecaca', align: 'right', font: c.font, name: 'socialText' }))
  return objs
}

async function tplSkylineStrip(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.28
  const hy = photoH + 70 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // city-skyline photo as a SHORT strip across the top (not a half photo)
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(R(f, { x: 0, y: photoH, w: W, h: 6 * s, fill: '#dc2626', name: 'red-rule' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(R(f, { x: W / 2 - 100 * s, y: hy + 320 * s, w: 200 * s, h: 2, fill: '#e5e7eb', name: 'grey-rule' }))
  // footer: date bottom-left, website centred, logo bottom-right
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 96 * s, w: W * 0.3, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.25, y: H - 96 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#475569', font: c.font, align: 'center', name: 'siteText' }))
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: H - 100 * s, maxW: 320 * (W / 1080), maxH: 52 * s, color: '#111827', size: 32 * s }))
  return objs
}

async function tplBeigePaper(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.5
  const hy = photoH + 90 * s
  const label = badgeText(c)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#f7f0dd', name: 'bg' })]
  // night street photo across the top half
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // small red badge overlapping the photo's bottom-left corner
  objs.push(buildBadge(f, label, { x: pad, y: photoH - 26 * s, bg: badgeBg(c, '#dc2626'), size: 24 * s, h: 48 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#1c1917', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 150 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#78716c', font: c.font, align: 'center', name: 'dateText' }))
  // footer: website bottom-left, logo bottom-right
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 96 * s, w: W * 0.4, size: 26 * s, weight: 700, color: '#57534e', font: c.font, name: 'siteText' }))
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: H - 100 * s, maxW: 320 * (W / 1080), maxH: 52 * s, color: '#1c1917', size: 32 * s }))
  return objs
}

async function tplGreenSilhouette(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const ocx = W / 2
  const label = badgeText(c)
  const bSize = 26 * s
  const bW = centerBadgeWidth(label, bSize)
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#166534'], [0.6, '#15803d'], [1, '#14532d']], name: 'bg' })]
  // dark head-and-shoulders silhouette centred on the green fade
  objs.push(new f.Circle({ left: ocx - 80 * s, top: 220 * s, radius: 80 * s, fill: '#052e16', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: ocx - 200 * s, top: 400 * s, rx: 200 * s, ry: 120 * s, fill: '#052e16', name: 'silhouette-body' }))
  // small blue badge above the headline
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: 680 * s, bg: badgeBg(c, '#2563eb'), size: bSize, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 770 * s, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 970 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 150 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#bbf7d0', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplPollVote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const stripY = H - 110 * s
  const label = badgeText(c)
  const bSize = 24 * s
  const bW = centerBadgeWidth(label, bSize)
  const btnY = 1050 * s
  const btnH = 84 * s
  const btnW = (W - pad * 2) * 0.48
  const reactY = 960 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f172a', name: 'bg' })]
  // stadium photo full-bleed with a dark gradient rising from the bottom
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: H * 0.35, w: W, h: H * 0.65, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.88)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 44 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(buildBadge(f, label, { x: W - pad - bW, y: 44 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 48 * s }))
  objs.push(T(f, c.headline, { x: pad, y: H * 0.52, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: H * 0.52 + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // three drawn reaction icons in white circles above the poll buttons
  const reactCx = [W / 2 - 110 * s, W / 2, W / 2 + 110 * s]
  reactCx.forEach((cx) => {
    objs.push(new f.Circle({ left: cx - 34 * s, top: reactY - 34 * s, radius: 34 * s, fill: '#ffffff', name: 'reaction-circle' }))
  })
  objs.push(heartShape(f, reactCx[0], reactY, 34 * s, '#dc2626'))
  objs.push(starShape(f, reactCx[1], reactY, 20 * s, '#f59e0b'))
  objs.push(...surpriseFace(f, reactCx[2], reactY, 20 * s))
  // green "হ্যাঁ" and red "না" poll buttons (decorative parts of the scene)
  const yesX = pad
  const noX = W - pad - btnW
  objs.push(R(f, { x: yesX, y: btnY, w: btnW, h: btnH, rx: btnH / 2, fill: '#16a34a', name: 'poll-yes-btn' }))
  objs.push(R(f, { x: noX, y: btnY, w: btnW, h: btnH, rx: btnH / 2, fill: '#dc2626', name: 'poll-no-btn' }))
  // drawn check mark inside the green button
  objs.push(new f.Line([yesX + 44 * s, btnY + 42 * s, yesX + 64 * s, btnY + 60 * s], { stroke: '#ffffff', strokeWidth: 6 * s, name: 'check-1' }))
  objs.push(new f.Line([yesX + 64 * s, btnY + 60 * s, yesX + 100 * s, btnY + 22 * s], { stroke: '#ffffff', strokeWidth: 6 * s, name: 'check-2' }))
  // drawn cross inside the red button
  objs.push(new f.Line([noX + 44 * s, btnY + 24 * s, noX + 80 * s, btnY + 60 * s], { stroke: '#ffffff', strokeWidth: 6 * s, name: 'cross-1' }))
  objs.push(new f.Line([noX + 80 * s, btnY + 24 * s, noX + 44 * s, btnY + 60 * s], { stroke: '#ffffff', strokeWidth: 6 * s, name: 'cross-2' }))
  objs.push(T(f, 'হ্যাঁ', { x: yesX + 120 * s, y: btnY + 20 * s, w: btnW - 140 * s, size: 34 * s, weight: 800, color: '#ffffff', font: c.font, align: 'center', name: 'poll-yes-text' }))
  objs.push(T(f, 'না', { x: noX + 100 * s, y: btnY + 20 * s, w: btnW - 120 * s, size: 34 * s, weight: 800, color: '#ffffff', font: c.font, align: 'center', name: 'poll-no-text' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 190 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#e2e8f0', font: c.font, align: 'center', name: 'dateText' }))
  // dark social strip along the bottom
  objs.push(R(f, { x: 0, y: stripY, w: W, h: 110 * s, fill: '#020617', opacity: 0.85, name: 'social-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: stripY + 36 * s, w: W * 0.5, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: W * 0.5, y: stripY + 36 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#cbd5e1', align: 'right', font: c.font, name: 'socialText' }))
  return objs
}

async function tplReactionPanels(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const gap = 32 * s
  const panelW = (W - pad * 2 - gap * 2) / 3
  const panelY = 480 * s
  const panelH = H - panelY - 140 * s
  const panelFills = ['#1e293b', '#172554', '#312e81']
  const panelLabels = ['আলিঙ্গন', 'ভালোবাসা', 'অবাক']
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0b1220', name: 'bg' })]
  // centred logo at the top
  objs.push(...await logoObjects(f, c, { x: W / 2 - 210 * (W / 1080), y: 40 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 160 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 340 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 430 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#64748b', font: c.font, align: 'center', name: 'dateText' }))
  // three vertical silhouette panels, each with a drawn reaction at the bottom
  for (let i = 0; i < 3; i++) {
    const px = pad + i * (panelW + gap)
    const pcx = px + panelW / 2
    objs.push(R(f, { x: px, y: panelY, w: panelW, h: panelH, rx: 20 * s, fill: panelFills[i], name: `panel-${i}` }))
    // dark silhouette head-and-shoulders inside the panel
    objs.push(new f.Circle({ left: pcx - 52 * s, top: panelY + 70 * s, radius: 52 * s, fill: '#0f172a', name: `panel-head-${i}` }))
    objs.push(new f.Ellipse({ left: pcx - 105 * s, top: panelY + 220 * s, rx: 105 * s, ry: 68 * s, fill: '#0f172a', name: `panel-body-${i}` }))
    // drawn reaction icon near the panel's bottom
    const ry = panelY + panelH - 150 * s
    if (i === 0) {
      // hug: two interlocked rings
      objs.push(new f.Circle({ left: pcx - 48 * s, top: ry - 30 * s, radius: 30 * s, fill: 'rgba(0,0,0,0)', stroke: '#f472b6', strokeWidth: 5 * s, name: 'hug-ring-l' }))
      objs.push(new f.Circle({ left: pcx - 12 * s, top: ry - 30 * s, radius: 30 * s, fill: 'rgba(0,0,0,0)', stroke: '#f472b6', strokeWidth: 5 * s, name: 'hug-ring-r' }))
    } else if (i === 1) {
      objs.push(heartShape(f, pcx, ry, 62 * s, '#f43f5e'))
    } else {
      objs.push(...surpriseFace(f, pcx, ry, 34 * s))
    }
    objs.push(T(f, panelLabels[i], { x: px, y: panelY + panelH - 80 * s, w: panelW, size: 24 * s, weight: 700, color: '#cbd5e1', font: c.font, align: 'center', name: `panel-label-${i}` }))
  }
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#94a3b8', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

const BUILDERS = {
  1: tplDark, 2: tplBreaking, 3: tplNewspaper, 4: tplCream, 5: tplBlue,
  6: tplCinema, 7: tplMinimal, 8: tplMagazine, 9: tplSports, 10: tplInternational,
  11: tplCenterBadge, 12: tplRedShadow,
  13: tplStadiumNavy, 14: tplSportsField, 15: tplCenterBreaking,
  16: tplWhitePaper, 17: tplEditorial, 18: tplCinemaGold, 19: tplGoldFrame, 20: tplFloatingCard,
  21: tplPurpleGlow, 22: tplRiverSeal, 23: tplGoldenQuote, 24: tplTickerBreaking, 25: tplGreenNumeral,
  26: tplTornPaper, 27: tplSpotlight, 28: tplSportsSpeed, 29: tplClassicPaper, 30: tplNotchLight,
  31: tplNavyBand, 32: tplRedQuoteBand, 33: tplRedSidePanel, 34: tplRedPortraitBand, 35: tplRedInterviewBand,
  36: tplEntertainmentBand, 37: tplWhiteHeadline, 38: tplDarkQuote, 39: tplWorldBand, 40: tplNavySidePanel,
  41: tplCollagePaper, 42: tplGreenGlow, 43: tplBlueBox, 44: tplNightDuo,
  45: tplNavySlant, 46: tplYellowMarker, 47: tplNightFlash, 48: tplGreenSplit,
  49: tplQuotePortrait, 50: tplGlassPanel, 51: tplTopHeadline, 52: tplMourning,
  53: tplScoreBoard, 54: tplResultBars, 55: tplFramedSpotlight, 56: tplRedBlueSplit,
  57: tplDarkHeadline, 58: tplNavyClean, 59: tplRedCorner, 60: tplCrimson,
  61: tplOrangeQuote, 62: tplGreenQuote, 63: tplQuotePaper, 64: tplDarkFade,
  65: tplBlackDivider, 66: tplBlueGradient, 67: tplRedPanel, 68: tplSkylineStrip,
  69: tplBeigePaper, 70: tplGreenSilhouette, 71: tplPollVote, 72: tplReactionPanels,
  73: tplGoldPortrait, 74: tplGoldReactions, 75: tplGreenReactions, 76: tplGreenPinstripe,
  77: tplDuoBlur, 78: tplNavyBroadcast, 79: tplRedNews, 80: tplBlueImpact,
  81: tplGoldFrameMourning, 82: tplWhiteMourning, 83: tplMourningSplit, 84: tplStarNight,
  85: tplGoldDivider, 86: tplOvalCandle, 87: tplRedQuoteFrame, 88: tplRedGlow,
  89: tplBirthdayPurple, 90: tplGreenHonour, 91: tplStarWish, 92: tplVintageWish,
  93: tplSunburstGreet, 94: tplRibbonGreet, 95: tplSearchNotice, 96: tplBloodDonate,
  97: tplHazardAnnounce, 98: tplMilestoneBlue, 99: tplCyanNumbers, 100: tplBeforeAfter,
  101: tplNavyBreakingStrip, 102: tplNavyTabPanel, 103: tplCreamPaperFade, 104: tplRedFadeQuote,
  105: tplFaceoffDuel, 106: tplInsetBreaking, 107: tplTalkshowTrio, 108: tplFaceToFaceTalk,
  109: tplRedNavyFrame, 110: tplRedTilt, 111: tplGreenCongrats, 112: tplCommitteeTrio,
  113: tplTornPoster, 114: tplNoteQuote, 115: tplSunTribute, 116: tplTapeProtest,
  117: tplGreenQuotePanel, 118: tplRallyRed, 119: tplMarbleComment, 120: tplRedBreakingPlain,
}

// ---------- Batch 1: the reference "সেন্টার" series (catalog #1–2) ----------
// Shared centred layout: full-bleed photo, gradient rising from the bottom,
// red badge + thin divider centred above a centred white headline, gold
// subtitle as the second line, website centred at the very bottom.
// The two builders differ only in background + overlay palette, like the
// reference cards themselves. Own names/sample content; no copied titles,
// text, logo or branding.
function centerBadgeWidth(label, size) {
  return Math.ceil(measureText(label, `700 ${size}px Hind Siliguri`)) + 44
}

function centerLayout(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const label = badgeText(c)
  const bSize = 28 * s
  const bX = (W - centerBadgeWidth(label, bSize)) / 2
  const hy = H - 400 * s
  return { pad, label, bSize, bX, hy }
}

async function tplCenterBadge(f, c, W, H, s) {
  const { pad, label, bSize, bX, hy } = centerLayout(f, c, W, H, s)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f172a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(0,0,0,0)'], [0.45, 'rgba(0,0,0,0.10)'], [1, 'rgba(0,0,0,0.88)']], name: 'overlay' }))
  objs.push(buildBadge(f, label, { x: bX, y: hy - 110 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(R(f, { x: W / 2 - 60 * s, y: hy - 40 * s, w: 120 * s, h: 6 * s, fill: '#dc2626', name: 'divider' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#cbd5e1', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplRedShadow(f, c, W, H, s) {
  const { pad, label, bSize, bX, hy } = centerLayout(f, c, W, H, s)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#170404', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(0,0,0,0)'], [0.45, 'rgba(90,10,10,0)'], [0.7, 'rgba(120,15,15,0.55)'], [1, 'rgba(140,18,18,0.92)']], name: 'overlay' }))
  objs.push(buildBadge(f, label, { x: bX, y: hy - 110 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(R(f, { x: W / 2 - 60 * s, y: hy - 40 * s, w: 120 * s, h: 6 * s, fill: '#dc2626', name: 'divider' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#fecaca', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

// ---------- Batch 2: reference catalog #3–5 ----------
// #3/#4 share the stadium base: photo across the top, navy gradient
// filling the lower area, logo top-left, centred headline with a gold
// second line, website centred at the bottom. #3 has faint circular
// watermark rings in the bottom corners; #4 (sports) has target / ball /
// bat motifs instead, a taller photo and a slightly larger headline.
// #5 reuses the centre-series composition (full-bleed photo, red-maroon
// gradient, centred badge + headline) with a lightning-mark breaking badge.

function ring(f, cx, cy, r, s) {
  return new f.Circle({
    left: cx - r, top: cy - r, radius: r, fill: 'rgba(0,0,0,0)',
    stroke: 'rgba(255,255,255,0.16)', strokeWidth: 3 * s, name: 'watermark-ring',
  })
}

async function tplStadiumNavy(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.55
  const hy = H - 400 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a1628', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(10,22,40,0)'], [0.38, 'rgba(10,22,40,0.15)'], [0.55, 'rgba(10,22,40,0.75)'], [1, 'rgba(10,22,40,1)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 64 * s, color: '#ffffff', size: 38 * s }))
  // faint circular watermark rings in the bottom corners
  const cy = H - 110 * s
  const lx = 90 * (W / 1080), rx = W - 90 * (W / 1080)
  objs.push(ring(f, lx, cy, 90 * s, s), ring(f, lx, cy, 55 * s, s), ring(f, rx, cy, 90 * s, s), ring(f, rx, cy, 55 * s, s))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: hy - 64 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#f5c542', align: 'center', cs: 6, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 170 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplSportsField(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.60
  const hy = H - 380 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a1628', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(10,22,40,0)'], [0.38, 'rgba(10,22,40,0.15)'], [0.55, 'rgba(10,22,40,0.75)'], [1, 'rgba(10,22,40,1)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 64 * s, color: '#ffffff', size: 38 * s }))
  // sports watermarks: target bottom-left, ball + bat bottom-right
  const cy = H - 140 * s
  const tx = 110 * (W / 1080)
  objs.push(
    new f.Circle({ left: tx - 62 * s, top: cy - 62 * s, radius: 62 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.22)', strokeWidth: 3 * s, name: 'motif-target' }),
    new f.Circle({ left: tx - 42 * s, top: cy - 42 * s, radius: 42 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.22)', strokeWidth: 3 * s, name: 'motif-target' }),
    new f.Circle({ left: tx - 22 * s, top: cy - 22 * s, radius: 22 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.22)', strokeWidth: 3 * s, name: 'motif-target' }),
    new f.Circle({ left: tx - 8 * s, top: cy - 8 * s, radius: 8 * s, fill: 'rgba(255,255,255,0.22)', name: 'motif-target-dot' }),
  )
  const bx = W - 110 * (W / 1080)
  objs.push(
    new f.Circle({ left: bx - 48 * s, top: cy - 48 * s, radius: 48 * s, fill: 'rgba(255,255,255,0.10)', stroke: 'rgba(255,255,255,0.25)', strokeWidth: 3 * s, name: 'motif-ball' }),
    new f.Line([0, 44 * s, 68 * s, 0], { left: bx - 34 * s, top: cy - 22 * s, stroke: 'rgba(255,255,255,0.25)', strokeWidth: 3 * s, name: 'motif-seam' }),
    R(f, { x: W - 330 * (W / 1080), y: H - 320 * s, w: 24 * s, h: 120 * s, rx: 10 * s, fill: 'rgba(255,255,255,0.12)', stroke: 'rgba(255,255,255,0.25)', sw: 3, angle: -35, name: 'motif-bat' }),
  )
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: hy - 64 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#f5c542', align: 'center', cs: 6, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 180 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplCenterBreaking(f, c, W, H, s) {
  const { pad, hy } = centerLayout(f, c, W, H, s)
  const label = '⚡ ' + badgeText(c)
  const bSize = 28 * s
  const bW = Math.ceil(measureText(label, `700 ${bSize}px Hind Siliguri`)) + 44
  const bX = (W - bW) / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#160505', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(0,0,0,0)'], [0.45, 'rgba(90,10,10,0)'], [0.7, 'rgba(120,15,15,0.55)'], [1, 'rgba(140,18,18,0.92)']], name: 'overlay' }))
  objs.push(buildBadge(f, label, { x: bX, y: hy - 110 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(R(f, { x: W / 2 - 60 * s, y: hy - 40 * s, w: 120 * s, h: 6 * s, fill: '#dc2626', name: 'divider' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#fecaca', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

// ---------- Batch 3: reference catalog #6–10 ----------
// #6 সাদা পাতা: white paper, photo on top, red curved wave line, centred
// black headline with a red second line, red badge above, faint red rings
// at the bottom, grey website centred. No logo object (like tplMinimal) —
// the paper stays clean; a user-uploaded logo falls back to the top-left.
// #7 সম্পাদকীয়: aerial photo top two-thirds fading through a cream
// gradient into the pale paper area; left-aligned black headline, maroon
// second line, category label at the left, gold dot bottom-right.
// #8 সিনেমাটিক সোনালি: full-bleed dark photo, radial vignette + bottom
// gradient, logo top-left, left headline with a thin vertical gold bar
// before it, gold second line, date bottom-left / site bottom-right.
// Distinct from tplCinema (id 6): no category line, no body, no rule —
// vignette + gold bar carry the look.
// #9 সোনালি ফ্রেম: dark-green background, thin gold frame around the
// photo inset upper-middle, centred headline below, red badge above it,
// logo top-left, gold website centred at the bottom. Clearly different
// from #6 (white paper + wave) and from tplInternational (navy + full
// gold frame).
// #10 ভাসমান কার্ড: dusty-rose background, a white rounded card with a
// real drop shadow floating centrally — photo clipped in its upper part,
// headline inside its lower part, red badge straddling the photo's bottom
// edge, white logo pill top-left of the whole canvas.

async function tplWhitePaper(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.44
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const badgeY = photoH + 44 * s
  const hy = badgeY + 56 * s + 44 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // red curved wave line separating the photo from the paper area
  const wave = new f.Path(`M 0 20 Q ${W * 0.125} -14 ${W * 0.25} 20 T ${W * 0.5} 20 T ${W * 0.75} 20 T ${W} 20`, {
    left: 0, top: photoH - 20, fill: 'rgba(0,0,0,0)', stroke: '#dc2626', strokeWidth: 6 * s, name: 'wave',
  })
  objs.push(wave)
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: badgeY, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // faint red concentric circles watermark at the very bottom
  const cy = H - 30 * s
  ;[170 * s, 120 * s, 70 * s].forEach((r) => {
    objs.push(new f.Circle({ left: W / 2 - r, top: cy - r, radius: r, fill: 'rgba(0,0,0,0)', stroke: 'rgba(220,38,38,0.13)', strokeWidth: 3 * s, name: 'watermark-ring' }))
  })
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#64748b', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplEditorial(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.62
  const hy = photoH + 96 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf6ec', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // cream fade over the bottom of the photo into the pale paper area
  objs.push(gradRect(f, { x: 0, y: photoH - 220 * s, w: W, h: 220 * s, stops: [[0, 'rgba(250,246,236,0)'], [1, 'rgba(250,246,236,1)']], name: 'fade' }))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: photoH + 36 * s, w: W - pad * 2, size: 28 * s, weight: 700, color: '#991b1b', cs: 5, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#991b1b', font: c.font, lh: 1.35, name: 'subtitle' }))
  // small gold dot at the bottom-right
  objs.push(new f.Circle({ left: W - pad - 12 * s, top: H - 104 * s, radius: 10 * s, fill: '#d4a017', name: 'gold-dot' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#78716c', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W * 0.6, size: 26 * s, weight: 700, color: '#57534e', font: c.font, name: 'siteText' }))
  return objs
}

async function tplCinemaGold(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const hy = H - 430 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#000000', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  // radial vignette: dark edges, clear centre
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, radial: true, stops: [[0, 'rgba(0,0,0,0)'], [0.55, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.88)']], name: 'vignette' }))
  // bottom gradient so the headline stays legible
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(0,0,0,0)'], [0.55, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.85)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  // thin vertical gold bar preceding the headline
  objs.push(R(f, { x: pad, y: hy, w: 10 * s, h: 160 * s, fill: '#f5c542', name: 'gold-bar' }))
  objs.push(T(f, c.headline, { x: pad + 30 * s, y: hy, w: W - pad * 2 - 30 * s, size: 66 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.2, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad + 30 * s, y: hy + 190 * s, w: W - pad * 2 - 30 * s, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplGoldFrame(f, c, W, H, s) {
  const pad = 64 * (W / 1080)
  const photoY = 160 * s
  const photoH = H * 0.36
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const badgeY = photoY + photoH + 44 * s
  const hy = badgeY + 56 * s + 40 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#14532d', name: 'bg' })]
  objs.push(...await logoObjects(f, c, { x: pad, y: 52 * s, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 34 * s }))
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: photoH }))
  objs.push(R(f, { x: pad, y: photoY, w: W - pad * 2, h: photoH, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 3, name: 'gold-frame' }))
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: badgeY, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#86efac', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#d4a017', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplFloatingCard(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cardX = 64 * (W / 1080)
  const cardY = 150 * s
  const cardW = W - cardX * 2
  const cardH = H - cardY - 90 * s
  const photoX = cardX + 24 * s
  const photoY = cardY + 24 * s
  const photoW = cardW - 48 * s
  const photoH = cardH * 0.44
  const badgeY = photoY + photoH - 28 * s
  const hy = photoY + photoH + 44 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#bd7f83', name: 'bg' })]
  // white logo pill top-left of the whole canvas
  objs.push(R(f, { x: pad, y: 44 * s, w: 340 * s, h: 64 * s, rx: 32 * s, fill: '#ffffff', name: 'logo-pill' }))
  objs.push(...await logoObjects(f, c, { x: pad + 16 * s, y: 52 * s, maxW: 310 * s, maxH: 48 * s, color: '#14532d', size: 32 * s }))
  // floating white card with a real drop shadow
  const card = R(f, { x: cardX, y: cardY, w: cardW, h: cardH, rx: 28 * s, fill: '#ffffff', name: 'card' })
  card.set('shadow', { color: 'rgba(0,0,0,0.28)', blur: 30 * s, offsetX: 0, offsetY: 14 * s })
  objs.push(card)
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  objs.push(buildBadge(f, badgeText(c), { x: photoX, y: badgeY, bg: badgeBg(c, '#dc2626'), size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: photoX, y: hy, w: photoW, size: 56 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: photoX, y: hy + 180 * s, w: photoW, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: photoX, y: cardY + cardH - 88 * s, w: photoW * 0.55, size: 26 * s, weight: 600, color: '#78716c', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: photoX + photoW * 0.45, y: cardY + cardH - 88 * s, w: photoW * 0.55, size: 26 * s, weight: 700, color: '#57534e', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch 4: reference catalog #11–15 ----------
// #11 বেগুনি আভা: deep navy-to-purple/magenta gradient background, city
// photo in a rounded-frame inset in the upper half, left-aligned white
// headline below it with a pink/magenta second line, small maroon badge
// above the headline, logo top-left, date bottom-left / site bottom-right.
// #12 নদীর সিল: river photo fills the background, a large white panel
// occupies the bottom with a green bottom edge; headline inside the panel
// (black + green second line), green badge above it, a yellow circular
// seal with a star overlapping the panel's top-right edge, white logo pill
// top-left, website at the panel's bottom-left.
// #13 সোনালি উক্তি: solid deep-navy background, a large thin gold ring
// upper-right holding a dark silhouette bust on a lighter disc, a large
// gold quotation mark mid-left, left-aligned white headline lower-left
// with a gold second line, logo top-left, date bottom-left / site
// bottom-right.
// #14 টিকার ব্রেকিং: night photo across the top ~55% with a breaking band
// (red block + white strip) along the photo's bottom edge, solid navy band
// below it carrying a left-aligned white headline with a yellow second
// line, and a yellow ticker strip with dark text along the very bottom.
// The band text is named 'bandText' so the editor's category/breaking
// refresh updates it (refreshBadge no-ops — there is no categoryBadge).
// #15 সবুজ সংখ্যা: off-white background, a large green "০৯" numeral
// top-left, small vertical text (rotated -90) along the left edge below
// it, photo inset upper-right with a thick green right-and-bottom border
// frame (green rect offset behind the photo), left-aligned black headline
// in the lower area with a green second line, website bottom-left / source
// bottom-right. The headline starts clear of the vertical strip.

async function tplPurpleGlow(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoY = 150 * s
  const photoH = H * 0.42
  const badgeY = photoY + photoH + 56 * s
  const hy = badgeY + 56 * s + 40 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0b1e3f', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#0b1e3f'], [0.5, '#2a1a5e'], [0.8, '#7e22ce'], [1, '#a21caf']], name: 'bg-grad' }))
  // magenta glow rising from the bottom
  objs.push(gradRect(f, { x: 0, y: H * 0.55, w: W, h: H * 0.45, radial: true, stops: [[0, 'rgba(192,38,211,0.35)'], [1, 'rgba(192,38,211,0)']], opacity: 0.7, name: 'glow' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 64 * s, color: '#ffffff', size: 38 * s }))
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: photoH }))
  // rounded-corner frame hint over the photo
  objs.push(R(f, { x: pad, y: photoY, w: W - pad * 2, h: photoH, rx: 24 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.35)', sw: 2, name: 'photo-frame' }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: badgeY, bg: badgeBg(c, '#7f1d1d'), size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f0abfc', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#c4b5fd', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRiverSeal(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const panelY = H * 0.52
  const badgeY = panelY + 44 * s
  const hy = badgeY + 56 * s + 40 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#64748b', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  // white panel over the bottom, with a green bottom edge
  objs.push(R(f, { x: 0, y: panelY, w: W, h: H - panelY, fill: '#ffffff', name: 'panel' }))
  objs.push(R(f, { x: 0, y: H - 24 * s, w: W, h: 24 * s, fill: '#16a34a', name: 'panel-edge' }))
  // yellow seal badge overlapping the panel's top-right edge
  const scx = W - 150 * (W / 1080), scy = panelY - 10 * s
  const starPts = []
  for (let i = 0; i < 10; i++) {
    const a = (-Math.PI / 2) + (i * Math.PI) / 5
    const r = (i % 2 === 0 ? 40 : 17) * s
    starPts.push({ x: scx + Math.cos(a) * r, y: scy + Math.sin(a) * r })
  }
  objs.push(new f.Circle({ left: scx - 72 * s, top: scy - 72 * s, radius: 72 * s, fill: '#facc15', stroke: '#ca8a04', strokeWidth: 3 * s, name: 'seal' }))
  objs.push(new f.Polygon(starPts, { fill: '#854d0e', name: 'seal-star' }))
  // white logo pill top-left
  objs.push(R(f, { x: pad, y: 44 * s, w: 340 * s, h: 64 * s, rx: 32 * s, fill: '#ffffff', name: 'logo-pill' }))
  objs.push(...await logoObjects(f, c, { x: pad + 16 * s, y: 52 * s, maxW: 310 * s, maxH: 48 * s, color: '#14532d', size: 32 * s }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: badgeY, bg: badgeBg(c, '#16a34a'), size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 58 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 180 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#15803d', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 600, color: '#64748b', align: 'right', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W * 0.55, size: 26 * s, weight: 700, color: '#14532d', font: c.font, name: 'siteText' }))
  return objs
}

async function tplGoldenQuote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const hy = H - 470 * s
  const rcx = W - 260 * (W / 1080), rcy = 330 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a1628', name: 'bg' })]
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  // gold ring with a lighter disc + dark silhouette bust inside
  objs.push(new f.Circle({ left: rcx - 186 * s, top: rcy - 186 * s, radius: 186 * s, fill: '#16283f', name: 'ring-disc' }))
  objs.push(new f.Circle({ left: rcx - 186 * s, top: rcy - 186 * s, radius: 186 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 4 * s, name: 'ring' }))
  objs.push(new f.Circle({ left: rcx - 62 * s, top: rcy - 110 * s, radius: 62 * s, fill: '#020617', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: rcx - 125 * s, top: rcy + 10 * s, rx: 125 * s, ry: 78 * s, fill: '#020617', name: 'silhouette-body' }))
  // large gold quotation mark mid-left
  objs.push(T(f, '“', { x: pad, y: 560 * s, w: 160 * s, size: 220 * s, weight: 900, color: '#d4a017', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#d4a017', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#d4a017', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplTickerBreaking(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.55
  const bandH = 72 * s
  const bandY = photoH - bandH
  const navyY = photoH
  const tickerH = 64 * s
  const navyH = H - photoH - tickerH
  const hy = navyY + 64 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f2a4a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // red breaking band along the photo's bottom edge: white strip + red block
  objs.push(R(f, { x: 0, y: bandY, w: W, h: bandH, fill: '#ffffff', name: 'breaking-band' }))
  objs.push(R(f, { x: 0, y: bandY, w: 420 * s, h: bandH, fill: '#dc2626', name: 'breaking-block' }))
  objs.push(T(f, c.breaking ? '● ব্রেকিং নিউজ' : `● ${c.category || 'জাতীয়'}`, { x: 24 * s, y: bandY + 16 * s, w: 380 * s, size: 34 * s, weight: 800, color: '#ffffff', font: c.font, name: 'bandText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: 440 * s, y: bandY + 20 * s, w: W - 440 * s - pad, size: 26 * s, weight: 600, color: '#475569', align: 'right', font: c.font, name: 'dateText' }))
  // navy band with the headline
  objs.push(R(f, { x: 0, y: navyY, w: W, h: navyH, fill: '#0f2a4a', name: 'navy-band' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, name: 'subtitle' }))
  // yellow ticker strip along the very bottom
  objs.push(R(f, { x: 0, y: H - tickerH, w: W, h: tickerH, fill: '#facc15', name: 'ticker-strip' }))
  objs.push(T(f, `সর্বশেষ: ${c.subtitle || c.body}`, { x: pad, y: H - tickerH + 14 * s, w: W - pad * 2, size: 28 * s, weight: 700, color: '#111827', font: c.font, name: 'tickerText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - tickerH - 56 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#93c5fd', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplGreenNumeral(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoX = 340 * (W / 1080)
  const photoY = 48 * s
  const photoW = W - photoX - pad
  const photoH = 480 * s
  const hy = 680 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf9f4', name: 'bg' })]
  // large green numeral top-left
  objs.push(T(f, '০৯', { x: pad, y: 36 * s, w: 300 * (W / 1080), size: 150 * s, weight: 900, color: '#15803d', font: c.font, name: 'numeral' }))
  // small vertical text along the left edge (rotated -90, reads bottom to
  // top). Fabric rotates around the object's left/top origin, so left/top
  // are the pivot: after a -90 turn the box spans x [left, left+h] and
  // y [top-w, top] — set them so the strip lands at x ~52..88, y 350..650.
  const vcx = 70 * (W / 1080), vcy = 500 * s
  objs.push(T(f, 'স্পেশাল প্রতিবেদন', { x: vcx - 18 * s, y: vcy + 150 * s, w: 300 * s, size: 26 * s, weight: 700, color: '#15803d', font: c.font, angle: -90, name: 'vertical-text' }))
  // photo upper-right with a thick green right-and-bottom border frame
  objs.push(R(f, { x: photoX + 16 * s, y: photoY + 16 * s, w: photoW, h: photoH, fill: '#15803d', name: 'photo-frame' }))
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  objs.push(T(f, c.headline, { x: 140 * (W / 1080), y: hy, w: W - 140 * (W / 1080) - pad, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: 140 * (W / 1080), y: hy + 190 * s, w: W - 140 * (W / 1080) - pad, size: 30 * s, weight: 600, color: '#15803d', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#78716c', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#15803d', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch 5: reference catalog #16–20 ----------
// #16 ছেঁড়া কাগজ: aerial river photo across the top half, ending in a
// jagged torn-paper edge (a cream zigzag polygon overlapping the photo's
// bottom) into a cream lower area; left-aligned black headline with a
// magenta-pink second line; small yellow category badge on the photo's
// lower-left; logo bottom-left, website bottom-right.
// #17 গোল স্পটলাইট: dark maroon-brown gradient background; a large
// circular spotlight mask upper-centre (pale disc) holding a dark
// silhouette — ballot box + paper being inserted + hand + forearm, all
// drawn shapes; left-aligned white headline lower third with a gold
// second line; small yellow badge at the left above the headline; logo
// top-left; date bottom-left / site bottom-right.
// #18 খেলার গতি: stadium photo across the top ~60%; an angled green
// diagonal band (rotated -4°) crossing the middle-lower area carries the
// headline, rotated to the same angle; large white headline + pale-gold
// second line; small yellow badge on the photo's right edge; dark logo
// pill top-left; website bottom-left on the green band. Fabric rotates
// around the object's left/top origin, so the headline sits low enough
// that its tilted bounding box stays inside the band in all 3 formats.
// #19 ক্লাসিক পেপার: aerial river photo across the top half, thin red
// border framing the whole card; headline centred in the white paper
// area below, large black + red second line; small red pill badge centred
// on the photo's bottom edge; logo text in red centred below the
// headline; small grey date line at the very bottom centre. No siteText
// object (the red logo text carries the branding; the editor's sync
// guards a missing siteText).
// #20 নচ লাইট: aerial river photo filling the top ~55% full-bleed;
// headline centred in the white area below, large bold red + black
// second line; thin grey info bar along the very bottom — category and
// date on the left, website with a drawn globe mark on the right; small
// white logo pill centred on the photo's bottom edge.

async function tplTornPaper(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.5
  const hy = photoH + 80 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf6ec', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // torn-paper edge: cream polygon whose zigzag top edge overlaps the
  // photo's bottom, so the boundary reads as torn paper, not a straight cut
  const teeth = 12
  const pts = [{ x: 0, y: photoH - 14 * s }]
  for (let i = 1; i <= teeth; i++) {
    pts.push({ x: (W * i) / teeth, y: photoH + ((i % 2 === 0) ? -34 : -6) * s })
  }
  pts.push({ x: W, y: H }, { x: 0, y: H })
  objs.push(new f.Polygon(pts, { fill: '#faf6ec', name: 'torn-edge' }))
  // small yellow badge on the photo's lower-left, clear of the torn edge
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: photoH - 110 * s, bg: badgeBg(c, '#eab308'), fg: '#1c0505', size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#db2777', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: H - 92 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#111827', size: 32 * s }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#64748b', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplSpotlight(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const ccx = W / 2, ccy = 420 * s, cr = 300 * s
  const hy = H - 430 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#2b0f0f', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#450a0a'], [0.6, '#2b0f0f'], [1, '#160505']], name: 'bg-grad' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  // circular spotlight mask: pale disc on the dark background
  objs.push(new f.Circle({ left: ccx - cr, top: ccy - cr, radius: cr, fill: '#fef3c7', name: 'spotlight' }))
  objs.push(new f.Circle({ left: ccx - cr, top: ccy - cr, radius: cr, fill: 'rgba(0,0,0,0)', stroke: 'rgba(251,191,36,0.4)', strokeWidth: 3 * s, name: 'spotlight-ring' }))
  // dark silhouette inside the spotlight: ballot box, slot, paper, hand, forearm
  const dk = '#1c0505'
  objs.push(R(f, { x: ccx - 100 * s, y: ccy + 120 * s, w: 200 * s, h: 110 * s, fill: dk, name: 'silhouette-box' }))
  objs.push(R(f, { x: ccx - 60 * s, y: ccy + 112 * s, w: 120 * s, h: 10 * s, fill: '#fef3c7', name: 'silhouette-slot' }))
  objs.push(R(f, { x: ccx - 45 * s, y: ccy - 30 * s, w: 90 * s, h: 150 * s, fill: '#ffffff', angle: -12, name: 'silhouette-paper' }))
  objs.push(new f.Circle({ left: ccx + 10 * s - 36 * s, top: ccy - 90 * s - 36 * s, radius: 36 * s, fill: dk, name: 'silhouette-hand' }))
  ;[0, 1, 2].forEach((i) => {
    objs.push(R(f, { x: ccx - 30 * s + i * 24 * s, y: ccy - 70 * s, w: 16 * s, h: 50 * s, fill: dk, angle: -12, name: 'silhouette-finger' }))
  })
  objs.push(R(f, { x: ccx + 70 * s, y: ccy - 240 * s, w: 44 * s, h: 160 * s, fill: dk, angle: -28, name: 'silhouette-arm' }))
  // small yellow badge at the left above the headline
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: hy - 100 * s, bg: badgeBg(c, '#eab308'), fg: '#1c0505', size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#d6a3a3', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplSportsSpeed(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.6
  const bandY = H * 0.6
  const bandH = H - bandY + 40 * s // extra 40s so the rotated band reaches the bottom edge
  const angle = -4
  const label = badgeText(c)
  const bW = Math.ceil(measureText(label, `700 ${28 * s}px Hind Siliguri`)) + 44
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // angled green diagonal band across the middle-lower area
  objs.push(R(f, { x: -W * 0.1, y: bandY, w: W * 1.2, h: bandH, fill: '#15803d', angle, name: 'speed-band' }))
  // dark logo pill top-left, on the photo
  objs.push(R(f, { x: pad, y: 44 * s, w: 340 * s, h: 64 * s, rx: 32 * s, fill: '#052e16', name: 'logo-pill' }))
  objs.push(...await logoObjects(f, c, { x: pad + 16 * s, y: 52 * s, maxW: 310 * s, maxH: 48 * s, color: '#ffffff', size: 32 * s }))
  // small yellow badge on the photo's right edge, straddling the diagonal
  objs.push(buildBadge(f, label, { x: W - pad - bW, y: photoH - 90 * s, bg: badgeBg(c, '#facc15'), fg: '#111827', size: 28 * s, h: 56 * s }))
  // headline + second line ride the band, rotated to the same angle
  objs.push(T(f, c.headline, { x: pad, y: bandY + 170 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.2, angle, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: bandY + 340 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#fde68a', font: c.font, lh: 1.35, angle, name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W * 0.55, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  return objs
}

async function tplClassicPaper(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.5
  const badgeY = photoH - 28 * s
  const hy = photoH + 90 * s
  const label = badgeText(c)
  const bW = centerBadgeWidth(label, 28 * s)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // thin red border framing the whole card
  objs.push(R(f, { x: 3, y: 3, w: W - 6, h: H - 6, fill: 'rgba(0,0,0,0)', stroke: '#dc2626', sw: 6, name: 'red-border' }))
  // small red pill badge centred on the photo's bottom edge
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: badgeY, bg: badgeBg(c, '#dc2626'), size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // red logo text centred below the headline
  objs.push(...await logoObjects(f, c, { x: 0, y: hy + 290 * s, maxW: W, maxH: 60 * s, color: '#dc2626', size: 34 * s, center: true }))
  const logo = objs[objs.length - 1]
  if (logo.type === 'textbox') logo.set({ textAlign: 'center' })
  objs.push(R(f, { x: pad, y: H - 132 * s, w: W - pad * 2, h: 2, fill: '#e5e7eb', name: 'rule' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, align: 'center', name: 'dateText' }))
  return objs
}

async function tplNotchLight(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.55
  const barH = 64 * s
  const barY = H - barH
  const hy = photoH + 60 * s
  const pillW = 340 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // white logo pill centred on the photo's bottom edge
  objs.push(R(f, { x: (W - pillW) / 2, y: photoH - 32 * s, w: pillW, h: 64 * s, rx: 32 * s, fill: '#ffffff', name: 'logo-pill' }))
  objs.push(...await logoObjects(f, c, { x: (W - pillW) / 2 + 16 * s, y: photoH - 24 * s, maxW: pillW - 32 * s, maxH: 48 * s, color: '#0f172a', size: 32 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#dc2626', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#111827', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // thin grey info bar along the very bottom
  objs.push(R(f, { x: 0, y: barY, w: W, h: barH, fill: '#f1f5f9', name: 'info-bar' }))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: barY + 16 * s, w: 240 * s, size: 24 * s, weight: 700, color: '#475569', font: c.font, name: 'categoryText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad + 260 * s, y: barY + 16 * s, w: 380 * s, size: 24 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  // drawn globe mark before the website on the right
  const gx = W - pad - 380 * s - 44 * s
  objs.push(new f.Circle({ left: gx, top: barY + 16 * s, radius: 15 * s, fill: 'rgba(0,0,0,0)', stroke: '#64748b', strokeWidth: 2.5 * s, name: 'globe' }))
  objs.push(new f.Ellipse({ left: gx + 7 * s, top: barY + 16 * s, rx: 7 * s, ry: 15 * s, fill: 'rgba(0,0,0,0)', stroke: '#64748b', strokeWidth: 2 * s, name: 'globe-meridian' }))
  objs.push(new f.Line([0, 15 * s, 30 * s, 15 * s], { left: gx, top: barY + 16 * s, stroke: '#64748b', strokeWidth: 2 * s, name: 'globe-equator' }))
  objs.push(T(f, c.siteUrl, { x: W - pad - 380 * s, y: barY + 16 * s, w: 380 * s, size: 24 * s, weight: 700, color: '#334155', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch 6: user's 10 priority news cards (U1–U10) ----------
// Layout/composition/colours only — own names and sample content, SP Card
// Maker branding only. No copied headlines, quotes, outlet logos, outlet
// names/URLs, or real photos; template photos are placeholders.
// U1 নেভি ব্যান্ড: photo top ~55%, small red pill badge centred on the
// photo's bottom edge, solid dark-navy lower band, centred white headline
// with a gold second line, date bottom-left / site bottom-right, logo
// top-right on the photo.
// U2 লাল উক্তি ব্যান্ড: photo top ~60%, solid red lower band, big quote
// mark at the left edge, left-aligned white headline + gold second line,
// logo top-left and date top-right of the band, thin pale strip at the
// very bottom carrying the site text and a small generic mark.
// U3 লাল পাশের প্যানেল: vertical split — left ~55% solid red panel with
// a big quote mark, the headline as quote text and the body below it, the
// second line and site at the bottom; right ~45% photo.
// U4 লাল প্রতিকৃতি ব্যান্ড: photo top ~60%, solid red lower band,
// left-aligned white headline with a quote mark, no gold second line,
// dark bottom bar with the site name and site url.
// U5 লাল সাক্ষাৎকার: photo top ~55%, solid red lower band, white badge
// centred above a centred white headline + gold second line, logo
// bottom-left of the band, thin pale strip at the very bottom.
// U6 বিনোদন ব্যান্ড: full-bleed photo top ~70% with a circular ring
// inset top-left, dark maroon lower band, red category badge at the
// band's top, centred white headline, site bottom-right, logo top-right.
// U7 সাদা শিরোনাম: INVERTED — white top ~45% with a large black
// left-aligned headline and a small grey source line, photo bottom ~55%.
// The source line is named 'siteText' and SITE_TEXT_FIELD[37] is
// 'source', like the newspaper template (id 3).
// U8 অন্ধকার উক্তি: dark teal-grey background, photo left-centre, large
// white quote text on the right with a big quote mark, second line with
// a short red bar at bottom-right, site bottom-left, generic square mark
// bottom-right.
// U9 বিশ্ব ব্যান্ড: photo top ~50%, dark grey lower band, yellow category
// chip centred at the band's top overlapping the photo edge, left-aligned
// white headline with a yellow second line, site + date bottom-left,
// generic square mark bottom-right.
// U10 নেভি পাশের প্যানেল: vertical split — left ~45% photo, right ~55%
// dark navy panel with a big quote mark, the headline as quote text and
// the body below it, gold second line at the bottom, logo top-right.

async function tplNavyBand(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.55
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const hy = photoH + 90 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f1e3a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(...await logoObjects(f, c, { x: W - 320 * (W / 1080), y: pad, maxW: 280 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // small red pill badge centred on the photo's bottom edge
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: photoH - 28 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#d4a017', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedQuoteBand(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.60
  const stripH = 56 * s
  const hy = photoH + 110 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#c8102e', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // thin pale strip along the very bottom (plain, generic mark at right)
  objs.push(R(f, { x: 0, y: H - stripH, w: W, h: stripH, fill: '#dbeafe', name: 'bottom-strip' }))
  objs.push(R(f, { x: W - pad - 90 * s, y: H - stripH + 14 * s, w: 90 * s, h: 28 * s, rx: 14 * s, fill: '#1d4ed8', name: 'strip-mark' }))
  objs.push(T(f, 'SP', { x: W - pad - 90 * s, y: H - stripH + 16 * s, w: 90 * s, size: 20 * s, weight: 800, color: '#ffffff', align: 'center', font: c.font, name: 'strip-mark-text' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - stripH + 15 * s, w: W * 0.55, size: 24 * s, weight: 700, color: '#1d4ed8', font: c.font, name: 'siteText' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: photoH + 24 * s, maxW: 360 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.55, y: photoH + 32 * s, w: W * 0.45 - pad, size: 26 * s, weight: 600, color: '#fecaca', align: 'right', font: c.font, name: 'dateText' }))
  // big quotation mark at the left edge of the headline
  objs.push(T(f, '“', { x: pad, y: hy - 34 * s, w: 110 * s, size: 130 * s, weight: 900, color: '#ffffff', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad + 110 * s, y: hy, w: W - pad * 2 - 110 * s, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad + 110 * s, y: hy + 200 * s, w: W - pad * 2 - 110 * s, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, name: 'subtitle' }))
  return objs
}

async function tplRedSidePanel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const panelW = W * 0.55
  const photoX = panelW
  const textW = panelW - pad * 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#c8102e', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: photoX, y: 0, w: W - photoX, h: H }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 380 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, '“', { x: pad, y: 140 * s, w: 160 * s, size: 150 * s, weight: 900, color: '#ffffff', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad, y: 370 * s, w: textW, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.3, name: 'headline' }))
  objs.push(T(f, c.body, { x: pad, y: 600 * s, w: textW, size: 32 * s, weight: 500, color: '#fecaca', font: c.font, lh: 1.45, name: 'body' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: H - 190 * s, w: textW, size: 32 * s, weight: 700, color: '#ffffff', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: textW, size: 26 * s, weight: 700, color: '#fecaca', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedPortraitBand(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.60
  const barH = 64 * s
  const hy = photoH + 130 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#a3121f', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // dark bottom bar with the site name and site url
  objs.push(R(f, { x: 0, y: H - barH, w: W, h: barH, fill: '#7f1d1d', name: 'bottom-bar' }))
  objs.push(T(f, c.siteName, { x: pad, y: H - barH + 16 * s, w: W * 0.45, size: 26 * s, weight: 800, color: '#ffffff', font: c.font, name: 'siteText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.55, y: H - barH + 16 * s, w: W * 0.45 - pad, size: 26 * s, weight: 600, color: '#fecaca', align: 'right', font: c.font, name: 'siteUrlText' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: photoH + 24 * s, maxW: 360 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.55, y: photoH + 32 * s, w: W * 0.45 - pad, size: 26 * s, weight: 600, color: '#fecaca', align: 'right', font: c.font, name: 'dateText' }))
  objs.push(T(f, '“', { x: pad, y: hy - 34 * s, w: 110 * s, size: 130 * s, weight: 900, color: '#ffffff', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad + 110 * s, y: hy, w: W - pad * 2 - 110 * s, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  return objs
}

async function tplRedInterviewBand(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.55
  const stripH = 56 * s
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const hy = photoH + 150 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#c8102e', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // thin pale strip along the very bottom (plain, generic mark at right)
  objs.push(R(f, { x: 0, y: H - stripH, w: W, h: stripH, fill: '#dbeafe', name: 'bottom-strip' }))
  objs.push(R(f, { x: W - pad - 90 * s, y: H - stripH + 14 * s, w: 90 * s, h: 28 * s, rx: 14 * s, fill: '#1d4ed8', name: 'strip-mark' }))
  objs.push(T(f, 'SP', { x: W - pad - 90 * s, y: H - stripH + 16 * s, w: 90 * s, size: 20 * s, weight: 800, color: '#ffffff', align: 'center', font: c.font, name: 'strip-mark-text' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - stripH + 15 * s, w: W * 0.55, size: 24 * s, weight: 700, color: '#1d4ed8', font: c.font, name: 'siteText' }))
  // white badge centred above the headline
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: photoH + 44 * s, bg: '#ffffff', fg: '#c8102e', size: bSize, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#f5c542', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: H - stripH - 76 * s, maxW: 360 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  return objs
}

async function tplEntertainmentBand(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.70
  const bandY = photoH
  const hy = bandY + 120 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#2a0a0a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // circular ring inset top-left on the photo
  const icx = pad + 100 * s, icy = 170 * s
  objs.push(new f.Circle({ left: icx - 95 * s, top: icy - 95 * s, radius: 95 * s, fill: '#f8fafc', stroke: '#ffffff', strokeWidth: 4 * s, name: 'inset-ring' }))
  objs.push(new f.Circle({ left: icx - 55 * s, top: icy - 55 * s, radius: 55 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 6 * s, name: 'inset-ring-inner' }))
  objs.push(new f.Circle({ left: icx - 12 * s, top: icy - 12 * s, radius: 12 * s, fill: '#d4a017', name: 'inset-ring-dot' }))
  objs.push(...await logoObjects(f, c, { x: W - 320 * (W / 1080), y: pad, maxW: 280 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: bandY + 36 * s, bg: badgeBg(c, '#dc2626'), size: 28 * s, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#fca5a5', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplWhiteHeadline(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoY = H * 0.45
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: photoY, w: W, h: H - photoY }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#111827', size: 36 * s }))
  // small generic mark top-right
  const mx = W - pad - 44 * s, my = pad + 8 * s
  objs.push(new f.Circle({ left: mx, top: my, radius: 22 * s, fill: 'rgba(0,0,0,0)', stroke: '#dc2626', strokeWidth: 4 * s, name: 'top-mark' }))
  objs.push(new f.Circle({ left: mx + 14 * s, top: my + 14 * s, radius: 8 * s, fill: '#dc2626', name: 'top-mark-dot' }))
  objs.push(T(f, c.headline, { x: pad, y: 170 * s, w: W - pad * 2, size: 72 * s, weight: 900, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, `সূত্র: ${c.siteUrl}`, { x: pad, y: 400 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'siteText' }))
  return objs
}

async function tplDarkQuote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoX = pad
  const photoY = 200 * s
  const photoW = W * 0.38
  const photoH = H * 0.52
  const textX = photoX + photoW + 48 * (W / 1080)
  const textW = W - textX - pad
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#1e2a2a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 380 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, '“', { x: textX, y: 120 * s, w: 160 * s, size: 150 * s, weight: 900, color: '#ffffff', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: textX, y: 340 * s, w: textW, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.3, name: 'headline' }))
  objs.push(T(f, c.body, { x: textX, y: 560 * s, w: textW, size: 30 * s, weight: 500, color: '#cbd5e1', font: c.font, lh: 1.45, name: 'body' }))
  // attribution at bottom-right: short red bar + second line + date
  objs.push(R(f, { x: textX, y: H - 230 * s, w: 10 * s, h: 100 * s, fill: '#dc2626', name: 'accent-bar' }))
  objs.push(T(f, c.subtitle || c.body, { x: textX + 28 * s, y: H - 232 * s, w: textW - 28 * s, size: 32 * s, weight: 700, color: '#ffffff', font: c.font, lh: 1.3, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: textX + 28 * s, y: H - 168 * s, w: textW - 28 * s, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W * 0.45, size: 26 * s, weight: 700, color: '#94a3b8', font: c.font, name: 'siteText' }))
  // generic square mark bottom-right
  const qx = W - pad - 56 * s, qy = H - 104 * s
  objs.push(R(f, { x: qx, y: qy, w: 56 * s, h: 56 * s, fill: 'rgba(0,0,0,0)', stroke: '#e5e7eb', sw: 3, name: 'square-mark' }))
  objs.push(R(f, { x: qx + 10 * s, y: qy + 10 * s, w: 12 * s, h: 12 * s, fill: '#e5e7eb', name: 'square-mark-dot' }))
  objs.push(R(f, { x: qx + 34 * s, y: qy + 10 * s, w: 12 * s, h: 12 * s, fill: '#e5e7eb', name: 'square-mark-dot2' }))
  objs.push(R(f, { x: qx + 10 * s, y: qy + 34 * s, w: 12 * s, h: 12 * s, fill: '#e5e7eb', name: 'square-mark-dot3' }))
  return objs
}

async function tplWorldBand(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.50
  const bandY = photoH
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const hy = bandY + 110 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#1f2937', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 360 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // yellow category chip centred at the band's top, overlapping the photo edge
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: bandY - 28 * s, bg: '#facc15', fg: '#111827', size: bSize, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: 400 * s, size: 26 * s, weight: 700, color: '#e5e7eb', font: c.font, name: 'siteText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad + 420 * s, y: H - 92 * s, w: 400 * s, size: 26 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  // generic square mark bottom-right
  const qx = W - pad - 56 * s, qy = H - 104 * s
  objs.push(R(f, { x: qx, y: qy, w: 56 * s, h: 56 * s, fill: 'rgba(0,0,0,0)', stroke: '#e5e7eb', sw: 3, name: 'square-mark' }))
  objs.push(R(f, { x: qx + 10 * s, y: qy + 10 * s, w: 12 * s, h: 12 * s, fill: '#e5e7eb', name: 'square-mark-dot' }))
  objs.push(R(f, { x: qx + 34 * s, y: qy + 10 * s, w: 12 * s, h: 12 * s, fill: '#e5e7eb', name: 'square-mark-dot2' }))
  objs.push(R(f, { x: qx + 10 * s, y: qy + 34 * s, w: 12 * s, h: 12 * s, fill: '#e5e7eb', name: 'square-mark-dot3' }))
  return objs
}

async function tplNavySidePanel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const panelX = W * 0.45
  const textX = panelX + pad
  const textW = W - textX - pad
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f1e3a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: panelX, h: H }))
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: pad, maxW: 320 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, '“', { x: textX, y: 140 * s, w: 160 * s, size: 150 * s, weight: 900, color: '#ffffff', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: textX, y: 370 * s, w: textW, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.3, name: 'headline' }))
  objs.push(T(f, c.body, { x: textX, y: 600 * s, w: textW, size: 32 * s, weight: 500, color: '#cbd5e1', font: c.font, lh: 1.45, name: 'body' }))
  objs.push(T(f, c.subtitle || c.body, { x: textX, y: H - 190 * s, w: textW, size: 32 * s, weight: 700, color: '#d4a017', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: textX, y: H - 92 * s, w: textW, size: 26 * s, weight: 700, color: '#94a3b8', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch 7: reference catalog #21–28 ----------
// #21 কোলাজ পেপার: three vertical photo strips (collage) across the top
// with thin white gaps, white area below; black/red centred headline,
// thin red border framing the whole card, small red pill centred on the
// collage's bottom edge. Three separate photoObjects calls — the editor's
// replacePhoto uses the first photo's area (known limitation, fixed
// centrally later).
// #22 সবুজ আভা: sky/cloud photo full-bleed fading through a dark-green
// gradient at the bottom; large gold/yellow centred headline in the lower
// green area; a darker social-handle strip along the very bottom carrying
// the site text.
// #23 নীল বাক্স: aerial city photo on top; a solid royal-blue box below
// carrying a white/yellow headline; small white badge centred at the
// bottom of the box; date bottom-left / site bottom-right in the white
// footer band below the box.
// #24 রাতের জোড়া: dark-navy background; two photos side-by-side inside a
// white-bordered rectangle in the upper half; gold centred headline
// below; small date line above the headline; website centred at the
// bottom. Two separate photoObjects calls.
// #25 নেভি স্ল্যান্ট: city photo on top; a navy-blue slanted band
// (rotated -4°, same geometry as tplSportsSpeed's band) across the
// bottom with a white headline rotated to the same angle; a blue logo
// pill centred on the band, straddling its top edge; date bottom-left /
// site bottom-right on the band.
// #26 হলুদ মার্কার: city photo with a thick yellow right-and-bottom
// border frame on a white background (yellow rect offset behind the
// photo, like tplGreenNumeral's green frame); black headline below the
// photo with a yellow-highlighted second line (subtitle textbox with a
// yellow background); date bottom-left / site bottom-right.
// #27 রাতের ফ্ল্যাশ: dark night photo on top; a red breaking tab
// top-left (slanted-edge polygon + bandText so the editor's
// category/breaking refresh updates it); a solid red band across the
// bottom with a white/yellow headline; logo top-right on the photo;
// date bottom-left / site bottom-right.
// #28 সবুজ স্প্লিট: vertical split — river photo left (~55%), solid
// dark-green panel right with a stacked white/yellow headline (white
// headline, gold second line); small gold badge at the top of the panel;
// logo top-left on the photo; date + site at the panel's bottom.

async function tplCollagePaper(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const collageH = H * 0.42
  const gap = 8 * s
  const stripW = (W - gap * 2) / 3
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const badgeY = collageH - 28 * s
  const hy = collageH + 100 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  for (let i = 0; i < 3; i++) {
    objs.push(...await photoObjects(f, c, { x: i * (stripW + gap), y: 0, w: stripW, h: collageH }))
  }
  objs.push(R(f, { x: 6, y: 6, w: W - 12, h: H - 12, fill: 'rgba(0,0,0,0)', stroke: '#dc2626', sw: 6, name: 'red-border' }))
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: badgeY, bg: badgeBg(c, '#dc2626'), size: bSize, h: 56 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#94a3b8', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#64748b', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGreenGlow(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const stripH = 64 * s
  const hy = H - 430 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#052e16', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(5,46,22,0)'], [0.4, 'rgba(5,46,22,0.1)'], [0.7, 'rgba(5,46,22,0.75)'], [1, 'rgba(5,46,22,0.98)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 68 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#bbf7d0', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 160 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#86efac', font: c.font, align: 'center', name: 'dateText' }))
  // social-handle strip along the very bottom
  objs.push(R(f, { x: 0, y: H - stripH, w: W, h: stripH, fill: '#022c22', name: 'handle-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - stripH + 15 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplBlueBox(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.48
  const boxY = photoH
  const boxH = H - photoH - 110 * s
  const label = badgeText(c)
  const bSize = 28 * s
  const bW = centerBadgeWidth(label, bSize)
  const hy = boxY + 80 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  objs.push(R(f, { x: 0, y: boxY, w: W, h: boxH, fill: '#1d4ed8', name: 'blue-box' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // small white badge centred at the bottom of the blue box
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: boxY + boxH - 76 * s, bg: '#ffffff', fg: '#1d4ed8', size: bSize, h: 56 * s }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#1d4ed8', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplNightDuo(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const frameX = pad
  const frameY = 120 * s
  const frameW = W - pad * 2
  const frameH = H * 0.42
  const inner = 12 * s
  const gap = 12 * s
  const photoW = (frameW - inner * 2 - gap) / 2
  const photoH = frameH - inner * 2
  const dateY = frameY + frameH + 44 * s
  const hy = dateY + 60 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a1628', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: frameX + inner, y: frameY + inner, w: photoW, h: photoH }))
  objs.push(...await photoObjects(f, c, { x: frameX + inner + photoW + gap, y: frameY + inner, w: photoW, h: photoH }))
  // white border framing the two photos
  objs.push(R(f, { x: frameX, y: frameY, w: frameW, h: frameH, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', sw: 4, name: 'white-frame' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: dateY, w: W - pad * 2, size: 26 * s, weight: 600, color: '#f5c542', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#f5c542', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#ffffff', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#94a3b8', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplNavySlant(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.55
  const bandY = photoH
  const bandH = H - bandY + 40 * s
  const angle = -4
  const pillW = 340 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // navy-blue slanted band across the bottom
  objs.push(R(f, { x: -W * 0.1, y: bandY, w: W * 1.2, h: bandH, fill: '#1e3a8a', angle, name: 'slant-band' }))
  // blue logo pill centred on the band, straddling its top edge
  objs.push(R(f, { x: (W - pillW) / 2, y: bandY - 32 * s, w: pillW, h: 64 * s, rx: 32 * s, fill: '#1d4ed8', name: 'logo-pill' }))
  objs.push(...await logoObjects(f, c, { x: (W - pillW) / 2 + 16 * s, y: bandY - 24 * s, maxW: pillW - 32 * s, maxH: 48 * s, color: '#ffffff', size: 32 * s }))
  objs.push(T(f, c.headline, { x: pad, y: bandY + 170 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.2, angle, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: bandY + 340 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#bfdbfe', font: c.font, lh: 1.35, angle, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#93c5fd', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplYellowMarker(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoX = pad
  const photoY = 48 * s
  const photoW = W - pad * 2
  const photoH = H * 0.52
  const hy = photoY + photoH + 60 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // thick yellow right-and-bottom border frame behind the photo
  objs.push(R(f, { x: photoX + 16 * s, y: photoY + 16 * s, w: photoW, h: photoH, fill: '#facc15', name: 'photo-frame' }))
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, name: 'headline' }))
  // yellow-highlighted second line: black text on a yellow background
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#111827', bg: '#facc15', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#111827', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplNightFlash(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.62
  const bandY = photoH
  const hy = bandY + 80 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#7f1d1d', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // solid red band across the bottom
  objs.push(R(f, { x: 0, y: bandY, w: W, h: H - bandY, fill: '#b91c1c', name: 'red-band' }))
  // red breaking tab top-left with a slanted right edge
  const tabW = 380 * s, tabH = 64 * s
  objs.push(new f.Polygon([
    { x: 0, y: 0 }, { x: tabW, y: 0 }, { x: tabW - 36 * s, y: tabH }, { x: 0, y: tabH },
  ], { left: 0, top: 48 * s, fill: '#dc2626', name: 'breaking-tab' }))
  objs.push(T(f, c.breaking ? '● ব্রেকিং নিউজ' : `● ${c.category || 'জাতীয়'}`, { x: 28 * s, y: 48 * s + 14 * s, w: tabW - 60 * s, size: 32 * s, weight: 800, color: '#ffffff', font: c.font, name: 'bandText' }))
  objs.push(...await logoObjects(f, c, { x: W - 320 * (W / 1080), y: pad, maxW: 280 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#fecaca', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplGreenSplit(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const panelX = W * 0.55
  const textX = panelX + pad
  const textW = W - textX - pad
  const label = badgeText(c)
  const bSize = 26 * s
  const hy = 300 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#14532d', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: panelX, h: H }))
  objs.push(...await logoObjects(f, c, { x: pad, y: pad, maxW: 380 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // small gold badge at the top of the green panel
  objs.push(buildBadge(f, label, { x: textX, y: 140 * s, bg: badgeBg(c, '#d4a017'), fg: '#14532d', size: bSize, h: 56 * s }))
  // stacked headline: white first line, yellow second line
  objs.push(T(f, c.headline, { x: textX, y: hy, w: textW, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.3, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: textX, y: hy + 320 * s, w: textW, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: textX, y: H - 170 * s, w: textW, size: 26 * s, weight: 600, color: '#86efac', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: textX, y: H - 92 * s, w: textW, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch 8: reference catalog #29–36 ----------
// #29 উক্তি প্রতিকৃতি: deep navy band across the top quarter, off-white/
// cream field below; a medium circular portrait placeholder (grey fill,
// dark silhouette, thin gold ring) centred on the boundary between the
// two fields; centred dark-navy headline in the cream area beneath a
// large orange quotation mark at the left; small centred website line at
// the very bottom. No photoObjects call — the portrait is a drawn
// placeholder the user replaces with their own photo.
// #30 ফ্রস্টেড প্যানেল: full-bleed pale photo background; a translucent
// frosted slate-blue rounded panel (opacity 0.72, so the photo shows
// through slightly) inset in the lower half, holding a LEFT-aligned white
// headline with a yellow second line; small yellow pill at the panel's
// top-left, small date line at its top-right; logo + website along the
// panel's bottom corners.
// #31 নেভি শীর্ষ: deep navy top block, night-street photo lower half,
// separated by a thin orange horizontal rule; large LEFT-aligned white
// headline in the navy top area beneath a small orange category label at
// top-left, orange second line; small orange pill overlapping the photo's
// bottom-right; white footer strip below the photo with date left,
// website right.
// #32 শোক বার্তা: near-black background, subtle radial vignette, thin
// diagonal gold lines top-right; a large vertical oval portrait (thin
// gold border, dark silhouette inside) centred upper-middle, below a
// centred heading flanked by thin gold rules; centred headline below the
// portrait, white with a gold second line, small centred date/website
// lines at the bottom.
// #33 স্কোরবোর্ড: stadium photo top half, very dark navy-black field
// bottom half; a dark rounded scoreboard bar straddles the boundary
// (white team labels at either side, bright green pill with a sample
// score in the centre); centred headline white with a yellow second line
// in the dark lower field; date bottom-left, website bottom-right.
// #34 ভোটের ফল: white/off-white background, deep green horizontal banner
// across the top; a large black ballot-box silhouette centred on white
// below the banner (no photo); centred headline below it, dark text with
// a red second line, then two horizontal result bars — long green bar +
// shorter red bar — with small labels and counts; small date/website line
// along the bottom.
// #35 ফ্রেম আলো: white background, rounded-corner thin-bordered photo
// inset with margins across the top; small red pill badge overlapping the
// bottom-centre edge of the photo frame; centred headline below, black
// with a red second line; thin footer line at the bottom with date left,
// small red pill centre, website right. The footer pill is named
// 'footer-pill' so it never collides with the categoryBadge above it.
// #36 গোলাপি-নীল: pale pink-red band across the top, framed city photo
// in the middle with narrow red vertical strips at its sides, solid
// royal-blue block at the bottom; centred headline in the blue lower
// block, yellow with a white second line; footer row inside the blue
// block — short label left, small red pill centre, website right; logo
// mark top-right of the pink band.

async function tplQuotePortrait(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const bandH = H * 0.25
  const ccx = W / 2, ccy = bandH, cr = 120 * s
  const qy = bandH + cr + 40 * s
  const hy = qy + 110 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf6ec', name: 'bg' })]
  objs.push(R(f, { x: 0, y: 0, w: W, h: bandH, fill: '#0f1e3a', name: 'navy-band' }))
  // circular portrait placeholder centred on the band boundary
  objs.push(new f.Circle({ left: ccx - cr, top: ccy - cr, radius: cr, fill: '#94a3b8', name: 'portrait' }))
  objs.push(new f.Circle({ left: ccx - cr, top: ccy - cr, radius: cr, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 4 * s, name: 'portrait-ring' }))
  objs.push(new f.Circle({ left: ccx - 42 * s, top: ccy - 62 * s, radius: 42 * s, fill: '#1e293b', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: ccx - 78 * s, top: ccy + 6 * s, rx: 78 * s, ry: 52 * s, fill: '#1e293b', name: 'silhouette-body' }))
  // large orange quotation mark at the left, above the headline
  objs.push(T(f, '“', { x: pad, y: qy, w: 160 * s, size: 160 * s, weight: 900, color: '#ea580c', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#0f1e3a', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#57534e', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#78716c', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#0f1e3a', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGlassPanel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const panelX = pad
  const panelY = H * 0.50
  const panelW = W - pad * 2
  const panelH = H * 0.44
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#94a3b8', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  // translucent frosted slate-blue rounded panel in the lower half
  objs.push(R(f, { x: panelX, y: panelY, w: panelW, h: panelH, rx: 24 * s, fill: '#475569', opacity: 0.72, name: 'frosted-panel' }))
  // small yellow pill at the panel's top-left
  objs.push(buildBadge(f, badgeText(c), { x: panelX + 32 * s, y: panelY + 28 * s, bg: badgeBg(c, '#facc15'), fg: '#111827', size: 26 * s, h: 52 * s }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: panelX + panelW - 360 * s, y: panelY + 36 * s, w: 328 * s, size: 26 * s, weight: 600, color: '#e2e8f0', align: 'right', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.headline, { x: panelX + 32 * s, y: panelY + 110 * s, w: panelW - 64 * s, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: panelX + 32 * s, y: panelY + 300 * s, w: panelW - 64 * s, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, name: 'subtitle' }))
  // logo + website along the panel's bottom corners
  objs.push(...await logoObjects(f, c, { x: panelX + 32 * s, y: panelY + panelH - 76 * s, maxW: 380 * (W / 1080), maxH: 52 * s, color: '#ffffff', size: 32 * s }))
  objs.push(T(f, c.siteUrl, { x: panelX + panelW * 0.45, y: panelY + panelH - 68 * s, w: panelW * 0.55 - 32 * s, size: 26 * s, weight: 700, color: '#e2e8f0', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplTopHeadline(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const navyH = H * 0.42
  const ruleY = navyH
  const stripH = 64 * s
  const stripY = H - stripH
  const photoY = ruleY + 6 * s
  const photoH = stripY - photoY
  const label = badgeText(c)
  const bSize = 26 * s
  const bW = centerBadgeWidth(label, bSize)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f1e3a', name: 'bg' })]
  // small orange category label at top-left of the navy block
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: pad, w: W - pad * 2, size: 28 * s, weight: 700, color: '#fb923c', cs: 5, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: pad + 80 * s, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: pad + 80 * s + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#fdba74', font: c.font, lh: 1.35, name: 'subtitle' }))
  // thin orange horizontal rule between the navy block and the photo
  objs.push(R(f, { x: 0, y: ruleY, w: W, h: 6 * s, fill: '#f97316', name: 'orange-rule' }))
  objs.push(...await photoObjects(f, c, { x: 0, y: photoY, w: W, h: photoH }))
  // small orange pill overlapping the photo's bottom-right
  objs.push(buildBadge(f, label, { x: W - pad - bW, y: stripY - 28 * s, bg: badgeBg(c, '#f97316'), size: bSize, h: 52 * s }))
  // white footer strip below the photo
  objs.push(R(f, { x: 0, y: stripY, w: W, h: stripH, fill: '#ffffff', name: 'footer-strip' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: stripY + 16 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: stripY + 16 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#0f1e3a', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplMourning(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const ocx = W / 2, ocy = 430 * s, orx = 200 * s, ory = 280 * s
  const hy = ocy + ory + 70 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // subtle vignette
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, radial: true, stops: [[0, 'rgba(0,0,0,0)'], [0.55, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.85)']], name: 'vignette' }))
  // thin diagonal gold lines top-right
  const gl = { stroke: 'rgba(212,160,23,0.55)', strokeWidth: 2 * s }
  objs.push(new f.Line([W * 0.74, 40 * s, W * 0.98, 170 * s], { ...gl, name: 'gold-line' }))
  objs.push(new f.Line([W * 0.78, 20 * s, W * 0.99, 130 * s], { ...gl, name: 'gold-line2' }))
  objs.push(new f.Line([W * 0.70, 70 * s, W * 0.96, 200 * s], { ...gl, name: 'gold-line3' }))
  // centred heading flanked by thin gold rules
  const heading = (c.category || 'জাতীয়').toUpperCase()
  const hSize = 30 * s
  const hW = Math.ceil(measureText(heading, `700 ${hSize}px Hind Siliguri`)) + 8
  objs.push(T(f, heading, { x: (W - hW) / 2, y: 96 * s, w: hW, size: hSize, weight: 700, color: '#d4a017', cs: 6, align: 'center', font: c.font, name: 'categoryText' }))
  objs.push(R(f, { x: W / 2 - hW / 2 - 200 * s, y: 112 * s, w: 160 * s, h: 2, fill: '#d4a017', name: 'gold-rule-left' }))
  objs.push(R(f, { x: W / 2 + hW / 2 + 40 * s, y: 112 * s, w: 160 * s, h: 2, fill: '#d4a017', name: 'gold-rule-right' }))
  // large vertical oval portrait with thin gold border + dark silhouette
  objs.push(new f.Ellipse({ left: ocx - orx, top: ocy - ory, rx: orx, ry: ory, fill: '#1f2937', name: 'portrait' }))
  objs.push(new f.Ellipse({ left: ocx - orx, top: ocy - ory, rx: orx, ry: ory, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 3 * s, name: 'portrait-ring' }))
  objs.push(new f.Circle({ left: ocx - 58 * s, top: ocy - 130 * s, radius: 58 * s, fill: '#020617', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: ocx - 120 * s, top: ocy + 30 * s, rx: 120 * s, ry: 90 * s, fill: '#020617', name: 'silhouette-body' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#d4a017', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#9ca3af', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#d4a017', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplScoreBoard(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.5
  const barW = W * 0.72
  const barX = (W - barW) / 2
  const barY = photoH - 40 * s
  const barH = 84 * s
  const hy = photoH + 110 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#050b18', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // dark rounded scoreboard bar straddling the boundary
  objs.push(R(f, { x: barX, y: barY, w: barW, h: barH, rx: barH / 2, fill: '#111827', stroke: 'rgba(255,255,255,0.25)', sw: 2, name: 'scoreboard' }))
  objs.push(T(f, 'দল এ', { x: barX + 40 * s, y: barY + 22 * s, w: 260 * s, size: 34 * s, weight: 800, color: '#ffffff', font: c.font, name: 'team-left' }))
  objs.push(T(f, 'দল বি', { x: barX + barW - 300 * s, y: barY + 22 * s, w: 260 * s, size: 34 * s, weight: 800, color: '#ffffff', align: 'right', font: c.font, name: 'team-right' }))
  // bright green pill with the score in the centre
  const pillW = 190 * s
  objs.push(R(f, { x: (W - pillW) / 2, y: barY + 14 * s, w: pillW, h: barH - 28 * s, rx: (barH - 28 * s) / 2, fill: '#22c55e', name: 'score-pill' }))
  objs.push(T(f, '২ - ১', { x: (W - pillW) / 2, y: barY + 20 * s, w: pillW, size: 32 * s, weight: 800, color: '#ffffff', align: 'center', font: c.font, name: 'score-text' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 200 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplResultBars(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const bannerH = 120 * s
  const boxX = W / 2 - 120 * s
  const boxY = 200 * s
  const boxW = 240 * s
  const boxH = 180 * s
  const hy = 460 * s
  const row1Y = 760 * s
  const row2Y = 900 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf9f4', name: 'bg' })]
  // deep green horizontal banner across the top
  objs.push(R(f, { x: 0, y: 0, w: W, h: bannerH, fill: '#14532d', name: 'green-banner' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 30 * s, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 36 * s }))
  // large black ballot-box silhouette centred below the banner
  objs.push(R(f, { x: boxX + 30 * s, y: boxY - 60 * s, w: 70 * s, h: 100 * s, fill: '#ffffff', angle: -12, name: 'ballot-paper' }))
  objs.push(R(f, { x: boxX, y: boxY, w: boxW, h: boxH, fill: '#111827', name: 'ballot-box' }))
  objs.push(R(f, { x: boxX + 60 * s, y: boxY - 6 * s, w: boxW - 120 * s, h: 10 * s, fill: '#faf9f4', name: 'ballot-slot' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // result bars: long green bar + shorter red bar, labels + counts
  objs.push(T(f, 'দল এ', { x: pad, y: row1Y, w: 300 * s, size: 28 * s, weight: 700, color: '#111827', font: c.font, name: 'result-label-1' }))
  objs.push(T(f, '১২,৪৫০', { x: W - pad - 300 * s, y: row1Y, w: 300 * s, size: 28 * s, weight: 700, color: '#15803d', align: 'right', font: c.font, name: 'result-count-1' }))
  objs.push(R(f, { x: pad, y: row1Y + 44 * s, w: W - pad * 2, h: 48 * s, fill: '#16a34a', name: 'result-bar-green' }))
  objs.push(T(f, 'দল বি', { x: pad, y: row2Y, w: 300 * s, size: 28 * s, weight: 700, color: '#111827', font: c.font, name: 'result-label-2' }))
  objs.push(T(f, '৭,৮২০', { x: W - pad - 300 * s, y: row2Y, w: 300 * s, size: 28 * s, weight: 700, color: '#dc2626', align: 'right', font: c.font, name: 'result-count-2' }))
  objs.push(R(f, { x: pad, y: row2Y + 44 * s, w: (W - pad * 2) * 0.6, h: 48 * s, fill: '#dc2626', name: 'result-bar-red' }))
  objs.push(R(f, { x: pad, y: H - 160 * s, w: W - pad * 2, h: 2, fill: '#e5e7eb', name: 'rule' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 140 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#78716c', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 140 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#14532d', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplFramedSpotlight(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoX = pad
  const photoY = 48 * s
  const photoW = W - pad * 2
  const photoH = H * 0.46
  const label = badgeText(c)
  const bSize = 26 * s
  const bW = centerBadgeWidth(label, bSize)
  const badgeY = photoY + photoH - 26 * s
  const hy = photoY + photoH + 90 * s
  const ruleY = H - 132 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  // rounded-corner thin border framing the photo
  objs.push(R(f, { x: photoX, y: photoY, w: photoW, h: photoH, rx: 16 * s, fill: 'rgba(0,0,0,0)', stroke: '#d1d5db', sw: 2, name: 'photo-frame' }))
  // small red pill badge centred on the photo's bottom edge
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: badgeY, bg: badgeBg(c, '#dc2626'), size: bSize, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // thin footer line: date left, small red pill centre, website right
  objs.push(R(f, { x: pad, y: ruleY, w: W - pad * 2, h: 2, fill: '#e5e7eb', name: 'rule' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.4, size: 26 * s, weight: 600, color: '#64748b', font: c.font, name: 'dateText' }))
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: H - 116 * s, bg: badgeBg(c, '#dc2626'), size: 22 * s, h: 44 * s, name: 'footer-pill' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.6, y: H - 92 * s, w: W * 0.4 - pad, size: 26 * s, weight: 700, color: '#111827', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedBlueSplit(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const bandH = 150 * s
  const photoY = bandH
  const photoH = H * 0.55 - bandH
  const photoX = 96 * (W / 1080)
  const photoW = W - photoX * 2
  const blueY = H * 0.55
  const hy = blueY + 70 * s
  const label = badgeText(c)
  const bSize = 22 * s
  const bW = centerBadgeWidth(label, bSize)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#fda4af', name: 'bg' })]
  // logo mark top-right of the pink band
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: 44 * s, maxW: 320 * (W / 1080), maxH: 56 * s, color: '#9f1239', size: 34 * s }))
  // framed city photo in the middle with narrow red strips at its sides
  objs.push(R(f, { x: 64 * (W / 1080), y: photoY, w: 24 * s, h: photoH, fill: '#dc2626', name: 'side-strip-left' }))
  objs.push(R(f, { x: W - 88 * (W / 1080), y: photoY, w: 24 * s, h: photoH, fill: '#dc2626', name: 'side-strip-right' }))
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  objs.push(R(f, { x: photoX, y: photoY, w: photoW, h: photoH, fill: 'rgba(0,0,0,0)', stroke: '#dc2626', sw: 2, name: 'photo-frame' }))
  // solid royal-blue block at the bottom
  objs.push(R(f, { x: 0, y: blueY, w: W, h: H - blueY, fill: '#1d4ed8', name: 'blue-block' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#ffffff', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // footer row inside the blue block: label left, red pill centre, site right
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: H - 116 * s, w: 300 * s, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, name: 'categoryText' }))
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: H - 132 * s, bg: badgeBg(c, '#dc2626'), size: bSize, h: 44 * s, name: 'footer-pill' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.6, y: H - 116 * s, w: W * 0.4 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch 12: reference #53–60 ----------
// 53: full-bleed photo, gold-ring portrait inset, centred headline between
// quote marks. 54: gold glow, gold headline, four silhouette panels with
// reaction badges. 55: green glow, two large gradient silhouette panels
// with reaction badges. 56: dark-green pinstripes, green-framed photo,
// headline on a dark band over the photo's lower edge. 57: blurred-photo
// backdrop, two sharp photos side by side, left headline. 58: photo over
// navy panel, red divider + red bottom strip. 59: photo over deep-red
// panel, white logo badge straddling the seam. 60: slate gradient, large
// silhouette behind a left headline, dark chip above it. Own names/sample
// content; no copied titles, text, logo or branding.

async function tplGoldPortrait(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const rcx = W / 2, rcy = 470 * s, ringR = 150 * s
  const hy = 700 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#050b18', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, 'rgba(0,0,0,0)'], [0.35, 'rgba(0,0,0,0.2)'], [1, 'rgba(0,0,0,0.92)']], name: 'overlay' }))
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: 44 * s, maxW: 320 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // large circular portrait inset: dark disc, thick gold ring, silhouette inside
  objs.push(new f.Circle({ left: rcx - ringR, top: rcy - ringR, radius: ringR, fill: '#16283f', name: 'portrait-disc' }))
  objs.push(new f.Circle({ left: rcx - ringR, top: rcy - ringR, radius: ringR, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 10 * s, name: 'portrait-ring' }))
  objs.push(new f.Circle({ left: rcx - 55 * s, top: rcy - 145 * s, radius: 55 * s, fill: '#020617', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: rcx - 105 * s, top: rcy - 10 * s, rx: 105 * s, ry: 65 * s, fill: '#020617', name: 'silhouette-body' }))
  // large gold quotation marks flanking the centred headline
  objs.push(T(f, '“', { x: pad, y: hy - 40 * s, w: 110 * s, size: 110 * s, weight: 900, color: '#d4a017', font: 'Noto Serif Bengali', name: 'quote-left' }))
  objs.push(T(f, '”', { x: W - pad - 110 * s, y: hy - 40 * s, w: 110 * s, size: 110 * s, weight: 900, color: '#d4a017', font: 'Noto Serif Bengali', name: 'quote-right' }))
  objs.push(T(f, c.headline, { x: pad + 110 * s, y: hy, w: W - pad * 2 - 220 * s, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad + 110 * s, y: hy + 190 * s, w: W - pad * 2 - 220 * s, size: 30 * s, weight: 600, color: '#d4a017', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#e5e7eb', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGoldReactions(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const gap = 24 * s
  const panelW = (W - pad * 2 - gap * 3) / 4
  const panelY = 460 * s
  const panelH = H - panelY - 140 * s
  const panelFills = ['#1c1917', '#292524', '#221c12', '#1e293b']
  const panelLabels = ['ভালোবাসা', 'দারুণ', 'অবাক', 'আলিঙ্গন']
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // warm gold glow at the top and bottom edges
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: 260 * s, stops: [[0, 'rgba(245,158,11,0.35)'], [1, 'rgba(245,158,11,0)']], name: 'glow-top' }))
  objs.push(gradRect(f, { x: 0, y: H - 260 * s, w: W, h: 260 * s, stops: [[0, 'rgba(245,158,11,0)'], [1, 'rgba(245,158,11,0.35)']], name: 'glow-bottom' }))
  objs.push(...await logoObjects(f, c, { x: W / 2 - 210 * (W / 1080), y: 40 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 150 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 340 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#fef3c7', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // four equal vertical silhouette panels, each with a reaction badge near its base
  for (let i = 0; i < 4; i++) {
    const px = pad + i * (panelW + gap)
    const pcx = px + panelW / 2
    objs.push(R(f, { x: px, y: panelY, w: panelW, h: panelH, rx: 16 * s, fill: panelFills[i], name: `panel-${i}` }))
    objs.push(new f.Circle({ left: pcx - 40 * s, top: panelY + 40 * s, radius: 40 * s, fill: '#0f172a', name: `panel-head-${i}` }))
    objs.push(new f.Ellipse({ left: pcx - 80 * s, top: panelY + 155 * s, rx: 80 * s, ry: 55 * s, fill: '#0f172a', name: `panel-body-${i}` }))
    const ry = panelY + panelH - 150 * s
    if (i === 0) {
      objs.push(new f.Circle({ left: pcx - 32 * s, top: ry - 32 * s, radius: 32 * s, fill: '#ef4444', name: 'reaction-badge-0' }))
      objs.push(heartShape(f, pcx, ry, 36 * s, '#ffffff'))
    } else if (i === 1) {
      objs.push(new f.Circle({ left: pcx - 32 * s, top: ry - 32 * s, radius: 32 * s, fill: '#f59e0b', name: 'reaction-badge-1' }))
      objs.push(starShape(f, pcx, ry, 20 * s, '#ffffff'))
    } else if (i === 2) {
      // surprise face drawn in the badge's own colours
      objs.push(new f.Circle({ left: pcx - 32 * s, top: ry - 32 * s, radius: 32 * s, fill: '#facc15', name: 'reaction-badge-2' }))
      objs.push(new f.Circle({ left: pcx - 13 * s, top: ry - 11 * s, radius: 4 * s, fill: '#111827', name: 'surprise-eye-l' }))
      objs.push(new f.Circle({ left: pcx + 5 * s, top: ry - 11 * s, radius: 4 * s, fill: '#111827', name: 'surprise-eye-r' }))
      objs.push(new f.Circle({ left: pcx - 7 * s, top: ry + 6 * s, radius: 8 * s, fill: '#111827', name: 'surprise-mouth' }))
    } else {
      // hug: two interlocked rings
      objs.push(new f.Circle({ left: pcx - 32 * s, top: ry - 32 * s, radius: 32 * s, fill: '#f472b6', name: 'reaction-badge-3' }))
      objs.push(new f.Circle({ left: pcx - 22 * s, top: ry - 14 * s, radius: 14 * s, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', strokeWidth: 4 * s, name: 'hug-ring-l' }))
      objs.push(new f.Circle({ left: pcx - 6 * s, top: ry - 14 * s, radius: 14 * s, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', strokeWidth: 4 * s, name: 'hug-ring-r' }))
    }
    objs.push(T(f, panelLabels[i], { x: px, y: panelY + panelH - 90 * s, w: panelW, size: 22 * s, weight: 700, color: '#d6d3d1', font: c.font, align: 'center', name: `panel-label-${i}` }))
  }
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#a8a29e', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGreenReactions(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const gap = 32 * s
  const panelW = (W - pad * 2 - gap) / 2
  const panelY = 470 * s
  const panelH = H - panelY - 140 * s
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#14532d'], [0.5, '#166534'], [1, '#052e16']], name: 'bg' })]
  // soft lighter green glow from the top
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: 300 * s, stops: [[0, 'rgba(134,239,172,0.30)'], [1, 'rgba(134,239,172,0)']], name: 'glow-top' }))
  objs.push(...await logoObjects(f, c, { x: W / 2 - 210 * (W / 1080), y: 40 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 150 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 340 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // two large vertical rounded panels, grey-to-dark-green gradient
  const panelLabels = ['ভালোবাসা', 'দারুণ']
  for (let i = 0; i < 2; i++) {
    const px = pad + i * (panelW + gap)
    const pcx = px + panelW / 2
    const pg = new f.Gradient({
      type: 'linear', coords: { x1: 0, y1: 0, x2: 0, y2: panelH },
      colorStops: [{ offset: 0, color: '#6b7280' }, { offset: 1, color: '#052e16' }],
    })
    objs.push(R(f, { x: px, y: panelY, w: panelW, h: panelH, rx: 24 * s, fill: pg, name: `panel-${i}` }))
    objs.push(new f.Circle({ left: pcx - 70 * s, top: panelY + 40 * s, radius: 70 * s, fill: '#052e16', name: `panel-head-${i}` }))
    objs.push(new f.Ellipse({ left: pcx - 180 * s, top: panelY + 190 * s, rx: 180 * s, ry: 110 * s, fill: '#052e16', name: `panel-body-${i}` }))
    const ry = panelY + panelH - 120 * s
    if (i === 0) {
      objs.push(new f.Circle({ left: pcx - 42 * s, top: ry - 42 * s, radius: 42 * s, fill: '#dc2626', name: 'reaction-badge-0' }))
      objs.push(heartShape(f, pcx, ry, 48 * s, '#ffffff'))
    } else {
      objs.push(new f.Circle({ left: pcx - 42 * s, top: ry - 42 * s, radius: 42 * s, fill: '#f59e0b', name: 'reaction-badge-1' }))
      objs.push(starShape(f, pcx, ry, 26 * s, '#ffffff'))
    }
    objs.push(T(f, panelLabels[i], { x: px, y: panelY + panelH - 64 * s, w: panelW, size: 24 * s, weight: 700, color: '#e5e7eb', font: c.font, align: 'center', name: `panel-label-${i}` }))
  }
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGreenPinstripe(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoX = pad, photoY = 150 * s, photoW = W - pad * 2, photoH = H * 0.44
  const bandY = photoY + photoH - 60 * s, bandH = 260 * s
  const hy = bandY + 20 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#052e16', name: 'bg' })]
  // fine vertical pinstripes across the dark-green background
  const stripeStep = 48 * (W / 1080)
  for (let x = 24 * (W / 1080); x < W; x += stripeStep) {
    objs.push(R(f, { x, y: 0, w: 2, h: H, fill: 'rgba(255,255,255,0.045)', name: 'pinstripe' }))
  }
  // thin bright-green inset border around the whole card
  objs.push(R(f, { x: 24 * (W / 1080), y: 24 * s, w: W - 48 * (W / 1080), h: H - 48 * s, fill: 'rgba(0,0,0,0)', stroke: '#22c55e', sw: 3, name: 'inset-border' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.55, y: 52 * s, w: W * 0.45 - pad, size: 26 * s, weight: 600, color: '#bbf7d0', align: 'right', font: c.font, name: 'dateText' }))
  // large rounded-rectangle city photo with a bright green outline
  objs.push(...await photoObjects(f, c, { x: photoX, y: photoY, w: photoW, h: photoH }))
  objs.push(R(f, { x: photoX, y: photoY, w: photoW, h: photoH, rx: 20 * s, fill: 'rgba(0,0,0,0)', stroke: '#22c55e', sw: 4, name: 'photo-frame' }))
  // dark green band over the photo's lower edge, carrying the headline
  objs.push(R(f, { x: photoX, y: bandY, w: photoW, h: bandH, fill: '#052e16', name: 'headline-band' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', stroke: '#16a34a', strokeWidth: 2 * s, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 175 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#bbf7d0', font: c.font, name: 'siteText' }))
  return objs
}

async function tplDuoBlur(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const gap = 24 * s
  const photoW = (W - pad * 2 - gap) / 2
  const photoH = H * 0.32
  const photoY = 120 * s
  const hy = photoY + photoH + 50 * s
  const objs = []
  // soft "blurred" backdrop: the same photo, dimmed under a navy tint + fade
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  objs.push(R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f172a', opacity: 0.55, name: 'blur-tint' }))
  objs.push(gradRect(f, { x: 0, y: H * 0.4, w: W, h: H * 0.6, stops: [[0, 'rgba(15,23,42,0)'], [1, 'rgba(15,23,42,0.9)']], name: 'blur-fade' }))
  // two equal sharp photos side by side in the upper half
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: photoW, h: photoH }))
  objs.push(R(f, { x: pad, y: photoY, w: photoW, h: photoH, rx: 16 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.6)', sw: 2, name: 'photo-frame-left' }))
  objs.push(...await photoObjects(f, c, { x: pad + photoW + gap, y: photoY, w: photoW, h: photoH }))
  objs.push(R(f, { x: pad + photoW + gap, y: photoY, w: photoW, h: photoH, rx: 16 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.6)', sw: 2, name: 'photo-frame-right' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#fb7185', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#cbd5e1', font: c.font, name: 'dateText' }))
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: H - 100 * s, maxW: 320 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  return objs
}

async function tplNavyBroadcast(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.5
  const stripH = 90 * s
  const hy = photoH + 110 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0f1e3a', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // solid navy panel below the photo, separated by a thin red divider
  objs.push(R(f, { x: 0, y: photoH, w: W, h: H - photoH, fill: '#0f1e3a', name: 'navy-panel' }))
  objs.push(R(f, { x: 0, y: photoH - 3 * s, w: W, h: 6 * s, fill: '#dc2626', name: 'divider' }))
  objs.push(...await logoObjects(f, c, { x: W - 368 * (W / 1080), y: 44 * s, maxW: 320 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // thin red strip along the very bottom: date left, social centre, site right
  objs.push(R(f, { x: 0, y: H - stripH, w: W, h: stripH, fill: '#dc2626', name: 'bottom-strip' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - stripH + 30 * s, w: W * 0.4, size: 26 * s, weight: 600, color: '#ffffff', font: c.font, name: 'dateText' }))
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: W * 0.4, y: H - stripH + 30 * s, w: W * 0.2, size: 26 * s, weight: 600, color: '#ffffff', align: 'center', font: c.font, name: 'socialText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.6, y: H - stripH + 30 * s, w: W * 0.4 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedNews(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = H * 0.52
  const hy = photoH + 130 * s
  const label = c.logoText || 'SP Card Maker'
  const bW = centerBadgeWidth(label, 30 * s)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#991b1b', name: 'bg' })]
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // solid deep-red panel below the photo
  objs.push(R(f, { x: 0, y: photoH, w: W, h: H - photoH, fill: '#991b1b', name: 'red-panel' }))
  // small white logo badge straddling the seam, centred
  objs.push(buildBadge(f, label, { x: (W - bW) / 2, y: photoH - 40 * s, bg: '#ffffff', fg: '#991b1b', size: 30 * s, h: 80 * s, name: 'logoBadge' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // bottom edge of the red panel: date left, social centre, site right
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 92 * s, w: W * 0.4, size: 26 * s, weight: 600, color: '#ffffff', font: c.font, name: 'dateText' }))
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: W * 0.4, y: H - 92 * s, w: W * 0.2, size: 26 * s, weight: 600, color: '#fecaca', align: 'center', font: c.font, name: 'socialText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.6, y: H - 92 * s, w: W * 0.4 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplBlueImpact(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const hy = 980 * s
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#64748b'], [0.45, '#334155'], [1, '#000000']], name: 'bg' })]
  // logo top-left, separated by a thin vertical white divider from two small stacked lines
  objs.push(...await logoObjects(f, c, { x: pad, y: 44 * s, maxW: 320 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  const logoW = c.logoUrl ? 320 * (W / 1080) : Math.ceil(measureText(c.logoText || 'SP Card Maker', `800 ${34 * s}px Hind Siliguri`)) + 20
  const divX = pad + logoW + 24 * (W / 1080)
  objs.push(R(f, { x: divX, y: 48 * s, w: 3, h: 52 * s, fill: '#ffffff', opacity: 0.8, name: 'header-divider' }))
  objs.push(T(f, c.category || 'জাতীয়', { x: divX + 24 * s, y: 46 * s, w: 320 * s, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, name: 'categoryText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: divX + 24 * s, y: 80 * s, w: 320 * s, size: 22 * s, weight: 600, color: '#cbd5e1', font: c.font, name: 'dateText' }))
  // large dark silhouette filling the centre, extending behind the lower text
  objs.push(new f.Circle({ left: W / 2 - 105 * s, top: 480 * s - 105 * s, radius: 105 * s, fill: '#0f172a', opacity: 0.92, name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: W / 2 - 270 * s, top: 730 * s - 230 * s, rx: 270 * s, ry: 230 * s, fill: '#0f172a', opacity: 0.92, name: 'silhouette-body' }))
  // small dark chip with white outline just above the headline
  const chipLabel = badgeText(c)
  const chipW = centerBadgeWidth(chipLabel, 24 * s)
  objs.push(R(f, { x: pad, y: hy - 96 * s, w: chipW, h: 52 * s, rx: 26 * s, fill: '#0f172a', stroke: '#ffffff', sw: 2, name: 'chip' }))
  objs.push(T(f, chipLabel, { x: pad, y: hy - 96 * s + 12 * s, w: chipW, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'chipText' }))
  objs.push(T(f, c.headline, { x: pad, y: hy, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: hy + 190 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#38bdf8', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 92 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#e2e8f0', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// Build a full scene for a template. Adds the watermark on top when enabled.
// ---------- Batch: catalog #61–68 (mourning, tribute, quote, red-glow) ----------
// Shared bits: dark silhouette bust, small black mourning ribbon, lit candle,
// gold divider with a centre diamond, arched portrait outline (f.Path —
// verified in Node: Path renders at absolute coordinates).
// All portraits are drawn silhouettes (no real faces); own names/sample
// content; no copied titles, text, logo or branding.
function mourningBust(f, cx, cy, hr, fill) {
  return [
    new f.Circle({ left: cx - hr, top: cy - hr, radius: hr, fill, name: 'silhouette-head' }),
    new f.Ellipse({ left: cx - hr * 2.02, top: cy + hr * 1.94, rx: hr * 2.02, ry: hr * 1.26, fill, name: 'silhouette-body' }),
  ]
}

function mourningRibbon(f, x, y, s, angle = 0) {
  const loop = (dx, a) => new f.Rect({
    left: x + dx, top: y, originX: 'center', originY: 'center',
    width: 34 * s, height: 16 * s, fill: '#000000',
    stroke: '#9ca3af', strokeWidth: 1.5 * s, angle: a, name: 'ribbon-loop',
  })
  return [
    loop(-14 * s, -32 + angle),
    loop(14 * s, 32 + angle),
    new f.Circle({ left: x - 7 * s, top: y - 7 * s, radius: 7 * s, fill: '#000000', stroke: '#9ca3af', strokeWidth: 1.5 * s, name: 'ribbon-knot' }),
  ]
}

function litCandle(f, cx, baseY, s) {
  return [
    new f.Circle({ left: cx - 44 * s, top: baseY - 172 * s, radius: 44 * s, fill: 'rgba(250,204,21,0.16)', name: 'candle-halo' }),
    R(f, { x: cx - 13 * s, y: baseY - 100 * s, w: 26 * s, h: 100 * s, fill: '#f8fafc', stroke: '#cbd5e1', sw: 1.5 * s, name: 'candle' }),
    R(f, { x: cx - 2 * s, y: baseY - 112 * s, w: 4 * s, h: 12 * s, fill: '#334155', name: 'candle-wick' }),
    new f.Ellipse({ left: cx - 9 * s, top: baseY - 142 * s, rx: 9 * s, ry: 14 * s, fill: '#facc15', name: 'candle-flame' }),
    new f.Ellipse({ left: cx - 4.5 * s, top: baseY - 136 * s, rx: 4.5 * s, ry: 7 * s, fill: '#ffffff', name: 'candle-flame-core' }),
  ]
}

function goldDividerDiamond(f, cx, y, w, s) {
  return [
    R(f, { x: cx - w / 2, y, w, h: 3 * s, fill: '#d4a017', name: 'gold-divider' }),
    R(f, { x: cx - 7 * s, y: y - 5.5 * s, w: 14 * s, h: 14 * s, fill: '#d4a017', angle: 45, name: 'gold-diamond' }),
  ]
}

function archOutline(f, cx, topY, rw, archH, s) {
  const by = topY + archH
  return new f.Path(
    `M ${cx - rw} ${by} L ${cx - rw} ${topY} A ${rw} ${rw} 0 0 1 ${cx + rw} ${topY} L ${cx + rw} ${by}`,
    { fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 3 * s, name: 'arch-border' }
  )
}

async function tplGoldFrameMourning(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // thin double gold frame with small diamonds at the corners
  objs.push(R(f, { x: 24 * s, y: 24 * s, w: W - 48 * s, h: H - 48 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 3 * s, name: 'gold-frame' }))
  objs.push(R(f, { x: 40 * s, y: 40 * s, w: W - 80 * s, h: H - 80 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 1.5 * s, name: 'gold-frame-inner' }))
  const corners = [[24 * s, 24 * s], [W - 24 * s, 24 * s], [24 * s, H - 24 * s], [W - 24 * s, H - 24 * s]]
  for (const [dx, dy] of corners) objs.push(R(f, { x: dx - 7 * s, y: dy - 7 * s, w: 14 * s, h: 14 * s, fill: '#d4a017', angle: 45, name: 'corner-diamond' }))
  // small gold kicker + centred white headline + gold divider with diamond
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: 108 * s, w: W - pad * 2, size: 28 * s, weight: 700, color: '#d4a017', cs: 6, align: 'center', font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: 152 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(...goldDividerDiamond(f, cx, 348 * s, 220 * s, s))
  // large circular portrait, double gold ring, dark silhouette, small ribbon
  const pcy = 660 * s, pr = 200 * s
  objs.push(new f.Circle({ left: cx - pr, top: pcy - pr, radius: pr, fill: '#1f2937', name: 'portrait' }))
  objs.push(new f.Circle({ left: cx - pr, top: pcy - pr, radius: pr, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 3 * s, name: 'portrait-ring' }))
  objs.push(new f.Circle({ left: cx - pr + 16 * s, top: pcy - pr + 16 * s, radius: pr - 16 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 1.5 * s, name: 'portrait-ring-inner' }))
  objs.push(...mourningBust(f, cx, pcy - 85 * s, 60 * s, '#020617'))
  objs.push(...mourningRibbon(f, cx + 148 * s, pcy + 148 * s, s, 30))
  // second centred headline below the portrait
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 920 * s, w: W - pad * 2, size: 52 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 104 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 104 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#d4a017', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplWhiteMourning(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#f5f0e6', name: 'bg' })]
  // thick black frame
  objs.push(R(f, { x: 20 * s, y: 20 * s, w: W - 40 * s, h: H - 40 * s, fill: 'rgba(0,0,0,0)', stroke: '#111827', sw: 12 * s, name: 'black-frame' }))
  // solid black banner across the top inside the frame
  const bannerH = 170 * s
  objs.push(R(f, { x: 32 * s, y: 32 * s, w: W - 64 * s, h: bannerH, fill: '#111827', name: 'top-banner' }))
  objs.push(T(f, c.headline, { x: 64 * s, y: 32 * s + 42 * s, w: W - 128 * s, size: 50 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // small centred black line below the banner (date)
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 32 * s + bannerH + 20 * s, w: W - pad * 2, size: 26 * s, weight: 600, color: '#111827', font: c.font, align: 'center', name: 'dateText' }))
  // central rectangular portrait, thick black border, dark silhouette
  const px = cx - 220 * s, py = 310 * s, pw = 440 * s, ph = 460 * s
  objs.push(R(f, { x: px, y: py, w: pw, h: ph, fill: '#1f2937', stroke: '#111827', sw: 8 * s, name: 'portrait' }))
  objs.push(...mourningBust(f, cx, py + 150 * s, 64 * s, '#020617'))
  // black mourning ribbon as a diagonal stripe across the portrait's top-right corner
  objs.push(new f.Rect({
    left: px + pw - 40 * s, top: py - 30 * s, originX: 'center', originY: 'center',
    width: 300 * s, height: 36 * s, fill: '#000000', stroke: '#6b7280', strokeWidth: 2 * s, angle: 45, name: 'mourning-ribbon',
  }))
  // second centred headline below the portrait, black
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 830 * s, w: W - pad * 2, size: 52 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'subtitle' }))
  // solid black footer banner with a centred white line
  objs.push(R(f, { x: 32 * s, y: H - 32 * s - 120 * s, w: W - 64 * s, h: 120 * s, fill: '#111827', name: 'footer-banner' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 32 * s - 120 * s + 38 * s, w: W - pad * 2, size: 28 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplMourningSplit(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const leftW = W * 0.45
  const rightX = W * 0.45
  const rightW = W * 0.55
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // tall rounded portrait panel on the left, grey gradient
  const panel = gradRect(f, { x: 20 * s, y: 20 * s, w: leftW - 20 * s, h: H - 40 * s, stops: [[0, '#6b7280'], [1, '#1f2937']], name: 'portrait-panel' })
  panel.set({ rx: 24 * s, ry: 24 * s })
  objs.push(panel)
  const pcx = 20 * s + (leftW - 20 * s) / 2
  objs.push(...mourningBust(f, pcx, 300 * s, 70 * s, '#111827'))
  objs.push(...mourningRibbon(f, 20 * s + 70 * s, 20 * s + 70 * s, s, -20))
  // right black panel
  objs.push(R(f, { x: rightX, y: 0, w: rightW, h: H, fill: '#0a0a0a', name: 'right-panel' }))
  // headline left-aligned near the top, thin white vertical bar before it
  objs.push(R(f, { x: rightX + 48 * s, y: 120 * s, w: 8 * s, h: 200 * s, fill: '#ffffff', name: 'accent-bar' }))
  objs.push(T(f, c.headline, { x: rightX + 80 * s, y: 110 * s, w: rightW - 128 * s, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || '', { x: rightX + 80 * s, y: 360 * s, w: rightW - 128 * s, size: 30 * s, weight: 500, color: '#e5e7eb', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, c.body, { x: rightX + 80 * s, y: 430 * s, w: rightW - 128 * s, size: 44 * s, weight: 700, color: '#ffffff', font: c.font, lh: 1.3, name: 'body' }))
  // logo lower-left of the right panel, date directly beneath it
  objs.push(...await logoObjects(f, c, { x: rightX + 48 * s, y: H - 170 * s, maxW: rightW - 96 * s, maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: rightX + 48 * s, y: H - 108 * s, w: rightW - 96 * s, size: 24 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  return objs
}

async function tplStarNight(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#050816', name: 'bg' })]
  // faint warm glow behind the centre
  objs.push(gradRect(f, { x: W * 0.1, y: H * 0.22, w: W * 0.8, h: H * 0.55, radial: true, stops: [[0, 'rgba(212,160,23,0.16)'], [0.6, 'rgba(212,160,23,0.05)'], [1, 'rgba(212,160,23,0)']], name: 'warm-glow' }))
  // star-speckled night: deterministic pseudo-random white dots
  let seed = 1234567
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  for (let i = 0; i < 90; i++) {
    const r = (1.2 + rnd() * 1.8) * s
    objs.push(new f.Circle({
      left: rnd() * W - r, top: rnd() * H - r, radius: r,
      fill: '#ffffff', opacity: 0.35 + rnd() * 0.55, name: 'star',
    }))
  }
  // gold headline at the top, smaller white line beneath it
  objs.push(T(f, c.headline, { x: pad, y: 80 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#d4a017', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: 250 * s, w: W - pad * 2, size: 30 * s, weight: 500, color: '#e2e8f0', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // tall arched portrait frame, thin double gold border, dark silhouette
  const archTop = 500 * s, rw = 200 * s, archH = 420 * s
  const archBottom = archTop + archH
  objs.push(R(f, { x: cx - rw, y: archTop, w: rw * 2, h: archH, fill: '#1f2937', name: 'portrait' }))
  objs.push(new f.Circle({ left: cx - rw, top: archTop - rw, radius: rw, fill: '#1f2937', name: 'portrait-arch' }))
  objs.push(archOutline(f, cx, archTop, rw, archH, s))
  objs.push(archOutline(f, cx, archTop + 10 * s, rw - 10 * s, archH - 10 * s, s))
  objs.push(...mourningBust(f, cx, archTop + 40 * s, 62 * s, '#020617'))
  // two lit candles flanking the arch base, standing on a thin gold line
  const lineY = archBottom + 10 * s
  objs.push(R(f, { x: cx - 320 * s, y: lineY, w: 640 * s, h: 3 * s, fill: '#d4a017', name: 'gold-line' }))
  objs.push(...litCandle(f, cx - 300 * s, lineY, s))
  objs.push(...litCandle(f, cx + 300 * s, lineY, s))
  // centred white headline below, small centred white line at the very bottom
  objs.push(T(f, c.body, { x: pad, y: 1010 * s, w: W - pad * 2, size: 52 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'body' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 80 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#e2e8f0', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGoldDivider(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // top: circular portrait with gold ring + silhouette + small ribbon, left
  const pcx = 150 * s, pcy = 170 * s, pr = 90 * s
  objs.push(new f.Circle({ left: pcx - pr, top: pcy - pr, radius: pr, fill: '#1f2937', name: 'portrait' }))
  objs.push(new f.Circle({ left: pcx - pr, top: pcy - pr, radius: pr, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 2.5 * s, name: 'portrait-ring' }))
  objs.push(...mourningBust(f, pcx, pcy - 25 * s, 26 * s, '#020617'))
  objs.push(...mourningRibbon(f, pcx + 65 * s, pcy + 65 * s, s, 20))
  // small gold line above a headline, beside the portrait
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: 270 * s, y: 108 * s, w: W - 270 * s - pad, size: 26 * s, weight: 700, color: '#d4a017', cs: 6, font: c.font, name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: 270 * s, y: 148 * s, w: W - 270 * s - pad, size: 52 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  // first gold divider
  objs.push(R(f, { x: pad, y: 340 * s, w: W - pad * 2, h: 2 * s, fill: '#d4a017', name: 'gold-divider-1' }))
  // second gold divider with a gold pill label centred on it
  objs.push(R(f, { x: pad, y: 560 * s, w: W - pad * 2, h: 2 * s, fill: '#d4a017', name: 'gold-divider-2' }))
  const pill = buildBadge(f, badgeText(c), { x: 0, y: 560 * s - 26 * s, bg: '#d4a017', fg: '#0a0a0a', size: 28 * s, h: 52 * s, name: 'gold-pill' })
  pill.set({ left: (W - pill.width) / 2 })
  objs.push(pill)
  // large gold quotation mark + centred white headline with gold final line
  objs.push(T(f, '“', { x: pad, y: 596 * s, w: 160 * s, size: 130 * s, weight: 900, color: '#d4a017', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 740 * s, w: W - pad * 2, size: 54 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'subtitle' }))
  objs.push(T(f, c.body, { x: pad, y: 900 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#d4a017', font: c.font, lh: 1.35, align: 'center', name: 'body' }))
  // third gold divider, second small circular portrait bottom-left, logo, website
  objs.push(R(f, { x: pad, y: H - 320 * s, w: W - pad * 2, h: 2 * s, fill: '#d4a017', name: 'gold-divider-3' }))
  const pcx2 = 140 * s, pcy2 = H - 220 * s, pr2 = 70 * s
  objs.push(new f.Circle({ left: pcx2 - pr2, top: pcy2 - pr2, radius: pr2, fill: '#1f2937', name: 'portrait-2' }))
  objs.push(new f.Circle({ left: pcx2 - pr2, top: pcy2 - pr2, radius: pr2, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 2.5 * s, name: 'portrait-2-ring' }))
  objs.push(...mourningBust(f, pcx2, pcy2 - 18 * s, 24 * s, '#020617'))
  objs.push(...await logoObjects(f, c, { x: 240 * s, y: H - 250 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 30 * s }))
  objs.push(T(f, c.siteUrl, { x: W * 0.55, y: H - 232 * s, w: W * 0.45 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplOvalCandle(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  // warm brown-gold radial glow behind the centre
  objs.push(gradRect(f, { x: W * 0.15, y: H * 0.18, w: W * 0.7, h: H * 0.55, radial: true, stops: [[0, 'rgba(180,120,40,0.38)'], [0.6, 'rgba(180,120,40,0.12)'], [1, 'rgba(180,120,40,0)']], name: 'warm-glow' }))
  // centred white headline at the top + gold divider with diamond
  objs.push(T(f, c.headline, { x: pad, y: 90 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(...goldDividerDiamond(f, cx, 280 * s, 220 * s, s))
  // large oval portrait, scalloped gold frame, dark silhouette
  const ocy = 640 * s, orx = 210 * s, ory = 280 * s
  objs.push(new f.Ellipse({ left: cx - orx, top: ocy - ory, rx: orx, ry: ory, fill: '#1f2937', name: 'portrait' }))
  objs.push(new f.Ellipse({ left: cx - orx, top: ocy - ory, rx: orx, ry: ory, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 2.5 * s, name: 'portrait-ring' }))
  // scalloped gold beads around the oval
  for (let a = 0; a < 360; a += 12) {
    const rad = (a * Math.PI) / 180
    const bx = cx + Math.cos(rad) * (orx + 14 * s)
    const by = ocy + Math.sin(rad) * (ory + 14 * s)
    objs.push(new f.Circle({ left: bx - 9 * s, top: by - 9 * s, radius: 9 * s, fill: '#d4a017', name: 'scallop-bead' }))
  }
  objs.push(...mourningBust(f, cx, ocy - 90 * s, 62 * s, '#020617'))
  // lit candles flanking the portrait left and right
  objs.push(...litCandle(f, cx - 330 * s, 780 * s, s))
  objs.push(...litCandle(f, cx + 330 * s, 780 * s, s))
  // second centred headline below the portrait
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 1000 * s, w: W - pad * 2, size: 52 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 100 * s, w: W * 0.5, size: 26 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 100 * s, w: W * 0.5 - pad, size: 26 * s, weight: 700, color: '#d4a017', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedQuoteFrame(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // red angular graphics top-left + faint red dotted globe top-right
  objs.push(R(f, { x: -70 * s, y: -70 * s, w: 220 * s, h: 220 * s, fill: '#dc2626', angle: 45, name: 'red-corner' }))
  objs.push(R(f, { x: 120 * s, y: -40 * s, w: 120 * s, h: 26 * s, fill: '#dc2626', angle: 30, name: 'red-slash' }))
  const gx = W - 190 * s, gy = 130 * s, gr = 85 * s
  objs.push(new f.Circle({ left: gx - gr, top: gy - gr, radius: gr, fill: 'rgba(0,0,0,0)', stroke: 'rgba(220,38,38,0.35)', strokeWidth: 2 * s, name: 'globe' }))
  objs.push(new f.Ellipse({ left: gx - gr, top: gy - 30 * s, rx: gr, ry: 30 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(220,38,38,0.25)', strokeWidth: 1.5 * s, name: 'globe-lat' }))
  objs.push(new f.Ellipse({ left: gx - 30 * s, top: gy - gr, rx: 30 * s, ry: gr, fill: 'rgba(0,0,0,0)', stroke: 'rgba(220,38,38,0.25)', strokeWidth: 1.5 * s, name: 'globe-lon' }))
  objs.push(new f.Circle({ left: gx - 50 * s, top: gy - 10 * s, radius: 4 * s, fill: 'rgba(220,38,38,0.35)', name: 'globe-dot' }))
  objs.push(new f.Circle({ left: gx + 30 * s, top: gy + 20 * s, radius: 4 * s, fill: 'rgba(220,38,38,0.35)', name: 'globe-dot2' }))
  // logo centred at the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 64 * s, maxW: W, maxH: 64 * s, color: '#111827', size: 40 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  // white pill date chip with red border + small red calendar icon, centred
  const dateStr = c.dateText || bnToday()
  const dSize = 26 * s
  const textW = Math.ceil(measureText(dateStr, `700 ${dSize}px Hind Siliguri`))
  const chipW = 20 * s + 24 * s + 12 * s + textW + 24 * s
  const chipH = 52 * s
  const chipX = (W - chipW) / 2, chipY = 150 * s
  objs.push(R(f, { x: chipX, y: chipY, w: chipW, h: chipH, rx: chipH / 2, fill: '#ffffff', stroke: '#dc2626', sw: 2 * s, name: 'date-chip' }))
  objs.push(R(f, { x: chipX + 20 * s, y: chipY + 15 * s, w: 24 * s, h: 22 * s, fill: '#ffffff', stroke: '#dc2626', sw: 2 * s, name: 'calendar-icon' }))
  objs.push(R(f, { x: chipX + 20 * s, y: chipY + 15 * s, w: 24 * s, h: 7 * s, fill: '#dc2626', name: 'calendar-top' }))
  objs.push(T(f, dateStr, { x: chipX + 20 * s + 24 * s + 12 * s, y: chipY + (chipH - dSize * 1.15) / 2, w: textW + 12, size: dSize, weight: 700, color: '#dc2626', font: c.font, name: 'dateText' }))
  // large white quote box with thin red border, red quotation marks outside corners
  const boxX = pad, boxY = 300 * s, boxW = W - pad * 2, boxH = 560 * s
  objs.push(R(f, { x: boxX, y: boxY, w: boxW, h: boxH, rx: 20 * s, fill: '#ffffff', stroke: '#dc2626', sw: 3 * s, name: 'quote-box' }))
  objs.push(T(f, '“', { x: boxX - 16 * s, y: boxY - 72 * s, w: 150 * s, size: 150 * s, weight: 900, color: '#dc2626', font: 'Noto Serif Bengali', name: 'quote-mark' }))
  objs.push(T(f, '”', { x: boxX + boxW - 134 * s, y: boxY + boxH - 78 * s, w: 150 * s, size: 150 * s, weight: 900, color: '#dc2626', font: 'Noto Serif Bengali', name: 'quote-mark2' }))
  // centred headline inside the box, black, with a red final line
  objs.push(T(f, c.headline, { x: boxX + 40 * s, y: boxY + 80 * s, w: boxW - 80 * s, size: 54 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || '', { x: boxX + 40 * s, y: boxY + 240 * s, w: boxW - 80 * s, size: 32 * s, weight: 600, color: '#dc2626', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // rectangular portrait with red border overlapping the box's lower-left,
  // beside a red name bar + light-grey subtitle bar
  const portX = boxX + 40 * s, portY = boxY + boxH - 180 * s, portW = 170 * s, portH = 210 * s
  objs.push(R(f, { x: portX, y: portY, w: portW, h: portH, fill: '#1f2937', stroke: '#dc2626', sw: 3 * s, name: 'portrait' }))
  objs.push(...mourningBust(f, portX + portW / 2, portY + 62 * s, 28 * s, '#020617'))
  const barX = portX + portW + 24 * s, barW = boxX + boxW - 24 * s - barX
  objs.push(R(f, { x: barX, y: portY + 20 * s, w: barW, h: 64 * s, fill: '#dc2626', name: 'name-bar' }))
  objs.push(T(f, c.siteName, { x: barX + 20 * s, y: portY + 20 * s + 14 * s, w: barW - 40 * s, size: 30 * s, weight: 800, color: '#ffffff', font: c.font, name: 'nameText' }))
  objs.push(R(f, { x: barX, y: portY + 92 * s, w: barW, h: 48 * s, fill: '#e5e7eb', name: 'name-sub-bar' }))
  objs.push(T(f, c.siteUrl, { x: barX + 20 * s, y: portY + 92 * s + 10 * s, w: barW - 40 * s, size: 24 * s, weight: 600, color: '#475569', font: c.font, name: 'siteText' }))
  // thin red diagonal stripe above the footer + solid red footer in 3 sections
  objs.push(R(f, { x: -100 * s, y: H - 168 * s, w: W + 200 * s, h: 14 * s, fill: '#dc2626', angle: -4, name: 'diagonal-band' }))
  objs.push(R(f, { x: 0, y: H - 130 * s, w: W, h: 130 * s, fill: '#dc2626', name: 'footer' }))
  objs.push(R(f, { x: W / 3, y: H - 130 * s, w: 2 * s, h: 130 * s, fill: 'rgba(255,255,255,0.7)', name: 'footer-divider-1' }))
  objs.push(R(f, { x: (2 * W) / 3, y: H - 130 * s, w: 2 * s, h: 130 * s, fill: 'rgba(255,255,255,0.7)', name: 'footer-divider-2' }))
  const fSize = 22 * s
  objs.push(T(f, c.siteUrl, { x: 16 * s, y: H - 130 * s + 48 * s, w: W / 3 - 32 * s, size: fSize, weight: 700, color: '#ffffff', align: 'center', font: c.font, name: 'footer-site' }))
  objs.push(T(f, '@SPCardMaker', { x: W / 3 + 16 * s, y: H - 130 * s + 48 * s, w: W / 3 - 32 * s, size: fSize, weight: 700, color: '#ffffff', align: 'center', font: c.font, name: 'footer-social' }))
  objs.push(T(f, 'ভিডিও', { x: (2 * W) / 3 + 16 * s, y: H - 130 * s + 48 * s, w: W / 3 - 32 * s, size: fSize, weight: 700, color: '#ffffff', align: 'center', font: c.font, name: 'footer-video' }))
  return objs
}

async function tplRedGlow(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#7f1d1d', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, radial: true, stops: [[0, 'rgba(220,38,38,0.55)'], [0.55, 'rgba(185,28,28,0.25)'], [1, 'rgba(127,29,29,0)']], name: 'red-glow' }))
  // thin glowing red frame inset from the edges
  objs.push(R(f, { x: 28 * s, y: 28 * s, w: W - 56 * s, h: H - 56 * s, fill: 'rgba(0,0,0,0)', stroke: '#f87171', sw: 3 * s, name: 'glow-frame' }))
  objs.push(R(f, { x: 44 * s, y: 44 * s, w: W - 88 * s, h: H - 88 * s, fill: 'rgba(0,0,0,0)', stroke: 'rgba(248,113,113,0.45)', sw: 1.5 * s, name: 'glow-frame-inner' }))
  // large white logo centred at the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 70 * s, maxW: W, maxH: 70 * s, color: '#ffffff', size: 44 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  // large rectangular city photo with thin light border, upper-middle
  const photoY = 170 * s, photoH = 420 * s
  objs.push(...await photoObjects(f, c, { x: pad, y: photoY, w: W - pad * 2, h: photoH }))
  objs.push(R(f, { x: pad, y: photoY, w: W - pad * 2, h: photoH, fill: 'rgba(0,0,0,0)', stroke: 'rgba(255,255,255,0.6)', sw: 2 * s, name: 'photo-frame' }))
  // centred white headline with gold final line
  objs.push(T(f, c.headline, { x: pad, y: 640 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: 820 * s, w: W - pad * 2, size: 32 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // small centred white label + white pill button with red text + red arrow square
  objs.push(T(f, c.category || 'জাতীয়', { x: pad, y: 920 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'categoryText' }))
  const btnLabel = 'বিস্তারিত পড়ুন'
  const bSize = 28 * s
  const btnW = Math.ceil(measureText(btnLabel, `700 ${bSize}px Hind Siliguri`)) + 64 + 52 * s
  const btnH = 64 * s
  const btnX = (W - btnW) / 2, btnY = 980 * s
  objs.push(R(f, { x: btnX, y: btnY, w: btnW, h: btnH, rx: btnH / 2, fill: '#ffffff', name: 'cta-pill' }))
  objs.push(T(f, btnLabel, { x: btnX + 22 * s, y: btnY + (btnH - bSize * 1.15) / 2, w: btnW - 52 * s - 44 * s, size: bSize, weight: 700, color: '#dc2626', font: c.font, name: 'cta-label' }))
  objs.push(R(f, { x: btnX + btnW - 52 * s, y: btnY + 12 * s, w: 40 * s, h: 40 * s, fill: '#dc2626', name: 'cta-arrow-box' }))
  objs.push(new f.Triangle({ left: btnX + btnW - 32 * s, top: btnY + 32 * s, originX: 'center', originY: 'center', width: 14 * s, height: 16 * s, fill: '#ffffff', angle: 90, name: 'cta-arrow' }))
  // small white icon-and-text line bottom-left, website bottom-right
  objs.push(new f.Circle({ left: pad, top: H - 116 * s, radius: 6 * s, fill: '#ffffff', name: 'live-dot' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad + 24 * s, y: H - 124 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#e2e8f0', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 124 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch: catalog #69–76 (birthday / greeting / notice cards) ----------
// Helpers shared by this batch only. Portraits are drawn dark silhouettes
// (no real faces), following the mourning/tribute builders. Own names and
// sample content only — no copied titles, text, logo or branding.
function batchSeededRnd(seed) {
  let sd = seed
  return () => { sd = (sd * 1103515245 + 12345) % 2147483648; return sd / 2147483648 }
}

function flowerOrnament(f, cx, cy, r, color) {
  const objs = []
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2
    const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r
    objs.push(new f.Circle({ left: px - r * 0.55, top: py - r * 0.55, radius: r * 0.55, fill: color, name: 'flower-petal' }))
  }
  objs.push(new f.Circle({ left: cx - r * 0.45, top: cy - r * 0.45, radius: r * 0.45, fill: '#fbbf24', name: 'flower-centre' }))
  return objs
}

function dropShape(f, cx, cy, r, fill, opacity) {
  const d = `M ${cx} ${cy - 1.5 * r} ` +
    `C ${cx + 0.85 * r} ${cy - 0.5 * r}, ${cx + r} ${cy}, ${cx + r} ${cy + 0.3 * r} ` +
    `A ${r} ${r} 0 0 1 ${cx} ${cy + 1.3 * r} ` +
    `A ${r} ${r} 0 0 1 ${cx - r} ${cy + 0.3 * r} ` +
    `C ${cx - r} ${cy}, ${cx - 0.85 * r} ${cy - 0.5 * r}, ${cx} ${cy - 1.5 * r} Z`
  return new f.Path(d, { fill, opacity: opacity ?? 1, name: 'blood-drop' })
}

function phoneIcon(f, cx, cy, s, color) {
  const d = `M ${cx - 20 * s} ${cy + 14 * s} Q ${cx - 26 * s} ${cy - 16 * s} ${cx + 12 * s} ${cy - 20 * s}`
  return [
    new f.Path(d, { fill: 'rgba(0,0,0,0)', stroke: color, strokeWidth: 10 * s, strokeLinecap: 'round', name: 'phone-arc' }),
    new f.Circle({ left: cx - 27 * s, top: cy + 7 * s, radius: 7 * s, fill: color, name: 'phone-end' }),
    new f.Circle({ left: cx + 5 * s, top: cy - 27 * s, radius: 7 * s, fill: color, name: 'phone-end' }),
  ]
}

function hazardStripes(f, x, y, w, h, s) {
  const objs = [R(f, { x, y, w, h, fill: '#111827', name: 'hazard-base' })]
  const sw = 30 * s
  for (let x0 = x - h; x0 < x + w; x0 += sw * 2) {
    objs.push(new f.Polygon([
      { x: x0, y }, { x: x0 + sw, y }, { x: x0 + sw + h, y: y + h }, { x: x0 + h, y: y + h },
    ], { fill: '#facc15', name: 'hazard-stripe' }))
  }
  return objs
}

async function tplBirthdayPurple(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#7c3aed', name: 'bg' })]
  // darker purple band along the bottom
  objs.push(R(f, { x: 0, y: H - 110 * s, w: W, h: 110 * s, fill: '#4c1d95', name: 'bottom-band' }))
  // scattered confetti dots in the upper area
  const rnd = batchSeededRnd(69001)
  const confettiCols = ['#fbbf24', '#f472b6', '#34d399', '#ffffff', '#facc15', '#38bdf8']
  for (let i = 0; i < 26; i++) {
    const r = (5 + rnd() * 5) * s
    objs.push(new f.Circle({
      left: rnd() * W - r, top: rnd() * (H * 0.42) - r, radius: r,
      fill: confettiCols[i % confettiCols.length], opacity: 0.55 + rnd() * 0.45, name: 'confetti',
    }))
  }
  // balloon clusters top-left and top-right
  const balloonCols = ['#f472b6', '#fbbf24', '#38bdf8']
  for (const bx of [110 * s, W - 110 * s]) {
    for (let i = 0; i < 3; i++) {
      const bxx = bx + (i - 1) * 56 * s, byy = 130 * s + (i % 2) * 44 * s
      objs.push(new f.Ellipse({ left: bxx - 26 * s, top: byy - 34 * s, rx: 26 * s, ry: 34 * s, fill: balloonCols[i % 3], opacity: 0.92, name: 'balloon' }))
      objs.push(new f.Triangle({ left: bxx - 8 * s, top: byy + 34 * s, width: 16 * s, height: 14 * s, fill: balloonCols[i % 3], opacity: 0.92, name: 'balloon-knot' }))
      objs.push(R(f, { x: bxx - 1 * s, y: byy + 48 * s, w: 2 * s, h: 52 * s, fill: 'rgba(255,255,255,0.75)', name: 'balloon-string' }))
    }
  }
  // small centred logo, then large gold headline centred near the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 60 * s, maxW: W, maxH: 56 * s, color: '#ffffff', size: 32 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  objs.push(T(f, c.headline, { x: pad, y: 140 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#fbbf24', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // large circular portrait with thick gold ring, centred in the middle
  const pcy = 640 * s, pr = 150 * s
  objs.push(new f.Circle({ left: cx - pr, top: pcy - pr, radius: pr, fill: '#2e1065', name: 'portrait-disc' }))
  objs.push(new f.Circle({ left: cx - pr, top: pcy - pr, radius: pr, fill: 'rgba(0,0,0,0)', stroke: '#fbbf24', strokeWidth: 10 * s, name: 'portrait-ring' }))
  objs.push(new f.Circle({ left: cx - 55 * s, top: pcy - 145 * s, radius: 55 * s, fill: '#1e1b4b', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: cx - 105 * s, top: pcy - 10 * s, rx: 105 * s, ry: 65 * s, fill: '#1e1b4b', name: 'silhouette-body' }))
  // below the portrait: white bold line, gold pill chip, smaller line
  objs.push(T(f, c.subtitle || '', { x: pad, y: 820 * s, w: W - pad * 2, size: 38 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  const chipW = centerBadgeWidth('শুভ জন্মদিন', 26 * s)
  objs.push(buildBadge(f, 'শুভ জন্মদিন', { x: cx - chipW / 2, y: 905 * s, bg: '#d4a017', fg: '#4c1d95', size: 26 * s, h: 52 * s }))
  objs.push(T(f, c.body, { x: pad, y: 985 * s, w: W - pad * 2, size: 28 * s, weight: 500, color: '#ede9fe', font: c.font, lh: 1.35, align: 'center', name: 'bodyText' }))
  // website + credit line in the dark purple bottom band
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 78 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#ddd6fe', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 78 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplGreenHonour(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#04150c', name: 'bg' })]
  // soft grey-green glow behind the right side
  objs.push(gradRect(f, { x: W * 0.45, y: H * 0.08, w: W * 0.55, h: H * 0.8, radial: true, stops: [[0, 'rgba(148,163,148,0.28)'], [0.6, 'rgba(148,163,148,0.10)'], [1, 'rgba(148,163,148,0)']], name: 'side-glow' }))
  // large silhouette portrait filling the right half, cropped at bottom/right
  const sx = W * 0.76, sy = H * 0.34
  objs.push(new f.Circle({ left: sx - 130 * s, top: sy - 130 * s, radius: 130 * s, fill: '#0f2e1d', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: sx - 270 * s, top: H * 0.52, rx: 270 * s, ry: 340 * s, fill: '#0f2e1d', name: 'silhouette-body' }))
  // thin gold inset frame (drawn after the silhouette so it stays visible)
  objs.push(R(f, { x: 28 * s, y: 28 * s, w: W - 56 * s, h: H - 56 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 3 * s, name: 'gold-frame' }))
  // small logo top-left
  objs.push(...await logoObjects(f, c, { x: pad, y: 60 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#fde68a', size: 32 * s }))
  // gold honour medallion: ring + inner ring + star, upper-left
  const mx = pad + 58 * s, my = 190 * s
  objs.push(new f.Circle({ left: mx - 46 * s, top: my - 46 * s, radius: 46 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 4 * s, name: 'medallion-ring' }))
  objs.push(new f.Circle({ left: mx - 34 * s, top: my - 34 * s, radius: 34 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 2 * s, name: 'medallion-ring-inner' }))
  objs.push(starShape(f, mx, my, 22 * s, '#d4a017'))
  // left column: headline, gold line, dark pill, short paragraph
  const colW = W * 0.44
  objs.push(T(f, c.headline, { x: pad, y: 290 * s, w: colW, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(R(f, { x: pad, y: 600 * s, w: 90 * s, h: 6 * s, fill: '#d4a017', name: 'gold-line' }))
  objs.push(buildBadge(f, badgeText(c), { x: pad, y: 636 * s, bg: '#14532d', fg: '#fbbf24', size: 26 * s, h: 52 * s }))
  objs.push(T(f, c.body, { x: pad, y: 720 * s, w: colW, size: 28 * s, weight: 500, color: '#e5e7eb', font: c.font, lh: 1.4, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 100 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#9ca3af', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 100 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#d4a017', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplStarWish(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#8a7a88', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#8a7a88'], [0.55, '#4b3f4a'], [1, '#000000']], name: 'bg-gradient' }))
  // thin pink line along the very bottom edge
  objs.push(R(f, { x: 0, y: H - 8 * s, w: W, h: 8 * s, fill: '#f472b6', name: 'pink-line' }))
  // small logo top-left
  objs.push(...await logoObjects(f, c, { x: pad, y: 56 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  // large oval silhouette portrait centred in the upper half, no border
  const ocy = 430 * s, orx = 170 * s, ory = 230 * s
  objs.push(new f.Ellipse({ left: cx - orx, top: ocy - ory, rx: orx, ry: ory, fill: '#374151', name: 'portrait' }))
  objs.push(new f.Circle({ left: cx - 60 * s, top: ocy - 150 * s, radius: 60 * s, fill: '#0f172a', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: cx - 120 * s, top: ocy + 10 * s, rx: 120 * s, ry: 80 * s, fill: '#0f172a', name: 'silhouette-body' }))
  // centred stack below the portrait: gold line, gold headline, white name line, pink line, sentence
  objs.push(R(f, { x: cx - 40 * s, y: 700 * s, w: 80 * s, h: 5 * s, fill: '#d4a017', name: 'gold-line' }))
  objs.push(T(f, c.headline, { x: pad, y: 730 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#fbbf24', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: 900 * s, w: W - pad * 2, size: 38 * s, weight: 700, color: '#ffffff', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  const subW = Math.ceil(measureText(c.subtitle || '', `700 ${38 * s}px Hind Siliguri`))
  objs.push(starShape(f, cx - subW / 2 - 36 * s, 918 * s, 13 * s, '#fbbf24'))
  objs.push(starShape(f, cx + subW / 2 + 36 * s, 918 * s, 13 * s, '#fbbf24'))
  objs.push(R(f, { x: cx - 40 * s, y: 1010 * s, w: 80 * s, h: 5 * s, fill: '#f472b6', name: 'pink-line-2' }))
  objs.push(T(f, c.body, { x: pad, y: 1040 * s, w: W - pad * 2, size: 28 * s, weight: 500, color: '#f3f4f6', font: c.font, lh: 1.35, align: 'center', name: 'bodyText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 92 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#d1d5db', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplVintageWish(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf3e3', name: 'bg' })]
  // maroon outer border + thin inner gold line
  objs.push(R(f, { x: 0, y: 0, w: W, h: H, fill: 'rgba(0,0,0,0)', stroke: '#7f1d1d', sw: 12 * s, name: 'outer-border' }))
  objs.push(R(f, { x: 26 * s, y: 26 * s, w: W - 52 * s, h: H - 52 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 2 * s, name: 'inner-gold-line' }))
  // small maroon floral ornaments at the four corners
  for (const [fx, fy] of [[64 * s, 64 * s], [W - 64 * s, 64 * s], [64 * s, H - 64 * s], [W - 64 * s, H - 64 * s]]) {
    objs.push(...flowerOrnament(f, fx, fy, 16 * s, '#7f1d1d'))
  }
  // top centre: logo, large maroon headline, small brown subline
  const logoObjs = await logoObjects(f, c, { x: 0, y: 80 * s, maxW: W, maxH: 56 * s, color: '#7f1d1d', size: 30 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  objs.push(T(f, c.headline, { x: pad, y: 150 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#7f1d1d', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: 310 * s, w: W - pad * 2, size: 28 * s, weight: 600, color: '#92400e', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // rectangular portrait with sepia-gold gradient + thin gold border, centred
  const pArea = { x: cx - 260 * s, y: 390 * s, w: 520 * s, h: 380 * s }
  if (c.photoUrl) {
    objs.push(...await photoObjects(f, c, pArea))
  } else {
    objs.push(gradRect(f, { x: pArea.x, y: pArea.y, w: pArea.w, h: pArea.h, stops: [[0, '#d6a45c'], [1, '#8a5a1e']], name: 'photo-placeholder' }))
    objs.push(T(f, 'ছবি আপলোড করুন', { x: pArea.x, y: pArea.y + pArea.h / 2 - 26 * s, w: pArea.w, size: 32 * s, weight: 600, color: '#fef3c7', align: 'center', name: 'photo-label' }))
  }
  objs.push(R(f, { x: pArea.x, y: pArea.y, w: pArea.w, h: pArea.h, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 4 * s, name: 'portrait-border' }))
  // below the portrait: bold maroon line, gold-brown divider, maroon pill, brown sentence
  objs.push(T(f, 'শুভ জন্মদিন', { x: pad, y: 800 * s, w: W - pad * 2, size: 40 * s, weight: 800, color: '#7f1d1d', font: c.font, align: 'center', name: 'wishText' }))
  objs.push(R(f, { x: cx - 45 * s, y: 866 * s, w: 90 * s, h: 5 * s, fill: '#b45309', name: 'gold-line' }))
  const chipText = c.category || 'জাতীয়'
  const chipW = centerBadgeWidth(chipText, 26 * s)
  objs.push(buildBadge(f, chipText, { x: cx - chipW / 2, y: 892 * s, bg: '#7f1d1d', fg: '#ffffff', size: 26 * s, h: 52 * s }))
  objs.push(T(f, c.body, { x: pad, y: 970 * s, w: W - pad * 2, size: 28 * s, weight: 500, color: '#78350f', font: c.font, lh: 1.35, align: 'center', name: 'bodyText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 96 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#7f1d1d', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplSunburstGreet(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#14532d', name: 'bg' })]
  // radiating sunburst stripes from the top centre
  const Rr = 1700 * s
  for (let a = 0; a < 180; a += 15) {
    const a1 = (a * Math.PI) / 180, a2 = ((a + 15) * Math.PI) / 180
    objs.push(new f.Polygon([
      { x: cx, y: 0 },
      { x: cx + Rr * Math.cos(a1), y: Rr * Math.sin(a1) },
      { x: cx + Rr * Math.cos(a2), y: Rr * Math.sin(a2) },
    ], { fill: (a / 15) % 2 === 0 ? '#16a34a' : '#d4a017', opacity: 0.22, name: 'sunburst-ray' }))
  }
  // scattered gold dots
  const rnd = batchSeededRnd(73001)
  for (let i = 0; i < 14; i++) {
    const r = (4 + rnd() * 4) * s
    objs.push(new f.Circle({
      left: rnd() * W - r, top: 300 * s + rnd() * (H * 0.45) - r, radius: r,
      fill: '#fbbf24', opacity: 0.5 + rnd() * 0.4, name: 'gold-dot',
    }))
  }
  // centred logo + large gold headline at the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 60 * s, maxW: W, maxH: 56 * s, color: '#fde68a', size: 30 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  objs.push(T(f, c.headline, { x: pad, y: 130 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#fbbf24', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // large circular portrait with thick gold ring + gold leaf arc
  const pcy = 620 * s, pr = 150 * s
  objs.push(new f.Circle({ left: cx - pr, top: pcy - pr, radius: pr, fill: '#052e16', name: 'portrait-disc' }))
  objs.push(new f.Circle({ left: cx - pr, top: pcy - pr, radius: pr, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 10 * s, name: 'portrait-ring' }))
  objs.push(new f.Circle({ left: cx - 55 * s, top: pcy - 145 * s, radius: 55 * s, fill: '#020617', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: cx - 105 * s, top: pcy - 10 * s, rx: 105 * s, ry: 65 * s, fill: '#020617', name: 'silhouette-body' }))
  for (let a = 25; a <= 155; a += 16) {
    const rad = (a * Math.PI) / 180
    const lx = cx + Math.cos(rad) * (pr + 26 * s)
    const ly = pcy + Math.sin(rad) * (pr + 26 * s)
    objs.push(new f.Ellipse({ left: lx - 9 * s, top: ly - 17 * s, rx: 9 * s, ry: 17 * s, fill: '#d4a017', angle: a + 90, name: 'leaf' }))
  }
  // small centred gold pill + short white line below the portrait
  const chipW = centerBadgeWidth('অভিনন্দন', 26 * s)
  objs.push(buildBadge(f, 'অভিনন্দন', { x: cx - chipW / 2, y: 830 * s, bg: '#d4a017', fg: '#14532d', size: 26 * s, h: 52 * s }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: 912 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#ffffff', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  // thin footer line + credit left, date right
  objs.push(R(f, { x: pad, y: H - 100 * s, w: W - pad * 2, h: 3 * s, fill: '#22c55e', opacity: 0.55, name: 'footer-line' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 88 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#e5e7eb', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 88 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRibbonGreet(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // faint diagonal pink pinstripes
  for (let x = -H; x < W + H; x += 92 * s) {
    objs.push(R(f, { x, y: -H * 0.2, w: 3 * s, h: H * 1.4, fill: '#fbcfe8', opacity: 0.4, angle: 28, name: 'pinstripe' }))
  }
  // thin red line along the bottom edge
  objs.push(R(f, { x: 0, y: H - 8 * s, w: W, h: 8 * s, fill: '#dc2626', name: 'bottom-line' }))
  // small red logo top-left
  objs.push(...await logoObjects(f, c, { x: pad, y: 96 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#dc2626', size: 32 * s }))
  // wide red ribbon banner with folded ends across the upper third
  const rbY = 220 * s, rbH = 160 * s, rbX = 60 * s, rbW = W - 120 * s
  objs.push(new f.Polygon([
    { x: rbX, y: rbY }, { x: rbX - 36 * s, y: rbY + rbH / 2 }, { x: rbX, y: rbY + rbH },
  ], { fill: '#7f1d1d', name: 'ribbon-fold-l' }))
  objs.push(new f.Polygon([
    { x: rbX + rbW, y: rbY }, { x: rbX + rbW + 36 * s, y: rbY + rbH / 2 }, { x: rbX + rbW, y: rbY + rbH },
  ], { fill: '#7f1d1d', name: 'ribbon-fold-r' }))
  objs.push(R(f, { x: rbX, y: rbY, w: rbW, h: rbH, fill: '#dc2626', name: 'ribbon' }))
  objs.push(T(f, c.headline, { x: rbX + 40 * s, y: rbY + 18 * s, w: rbW - 80 * s, size: 50 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // rectangular portrait lower-left
  const pArea = { x: pad, y: 460 * s, w: 380 * s, h: 420 * s }
  objs.push(...await photoObjects(f, c, pArea))
  // right block: dark bold name, green line, light-green pill, dark paragraph with red accent
  const bx = pad + 420 * s, bw = W - bx - pad
  objs.push(T(f, c.subtitle || '', { x: bx, y: 470 * s, w: bw, size: 38 * s, weight: 800, color: '#111827', font: c.font, lh: 1.3, name: 'nameText' }))
  objs.push(R(f, { x: bx, y: 580 * s, w: 70 * s, h: 5 * s, fill: '#16a34a', name: 'green-line' }))
  objs.push(buildBadge(f, badgeText(c), { x: bx, y: 610 * s, bg: '#dcfce7', fg: '#166534', size: 26 * s, h: 52 * s }))
  objs.push(R(f, { x: bx, y: 700 * s, w: 6 * s, h: 140 * s, fill: '#dc2626', name: 'red-accent' }))
  objs.push(T(f, c.body, { x: bx + 24 * s, y: 700 * s, w: bw - 24 * s, size: 26 * s, weight: 500, color: '#374151', font: c.font, lh: 1.4, name: 'bodyText' }))
  // small grey credit line centred just above the bottom red line
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 72 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#6b7280', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplSearchNotice(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#fefce8', name: 'bg' })]
  // yellow-and-black hazard stripe along the very top
  objs.push(...hazardStripes(f, 0, 0, W, 36 * s, s))
  // solid red headline banner across the top
  const bY = 36 * s, bH = 150 * s
  objs.push(R(f, { x: 0, y: bY, w: W, h: bH, fill: '#dc2626', name: 'banner' }))
  objs.push(T(f, c.headline, { x: pad, y: bY + 22 * s, w: W - pad * 2 - 300 * (W / 1080), size: 50 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(...await logoObjects(f, c, { x: W - 300 * (W / 1080), y: bY + 34 * s, maxW: 260 * (W / 1080), maxH: 80 * s, color: '#ffffff', size: 30 * s }))
  // large rectangular portrait with thick black border, left side
  const pArea = { x: pad, y: 220 * s, w: 420 * s, h: 600 * s }
  objs.push(...await photoObjects(f, c, pArea))
  objs.push(R(f, { x: pArea.x, y: pArea.y, w: pArea.w, h: pArea.h, fill: 'rgba(0,0,0,0)', stroke: '#111827', sw: 10 * s, name: 'portrait-border' }))
  // right side: dark bold text + two short lines marked with small red icons
  const tx = pad + 460 * s, tw = W - tx - pad
  objs.push(T(f, c.subtitle || '', { x: tx, y: 230 * s, w: tw, size: 36 * s, weight: 800, color: '#111827', font: c.font, lh: 1.3, name: 'detailHead' }))
  objs.push(R(f, { x: tx, y: 400 * s, w: 14 * s, h: 14 * s, rx: 3 * s, fill: '#dc2626', name: 'detail-icon-1' }))
  objs.push(T(f, c.body, { x: tx + 30 * s, y: 392 * s, w: tw - 30 * s, size: 26 * s, weight: 500, color: '#374151', font: c.font, lh: 1.4, name: 'detailLine1' }))
  objs.push(R(f, { x: tx, y: 540 * s, w: 14 * s, h: 14 * s, rx: 3 * s, fill: '#dc2626', name: 'detail-icon-2' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: tx + 30 * s, y: 532 * s, w: tw - 30 * s, size: 26 * s, weight: 600, color: '#374151', font: c.font, name: 'detailLine2' }))
  // wide red rounded pill with white phone icon + white text, lower third
  const pillY = 880 * s, pillH = 110 * s
  objs.push(R(f, { x: pad, y: pillY, w: W - pad * 2, h: pillH, rx: pillH / 2, fill: '#dc2626', name: 'phone-pill' }))
  objs.push(...phoneIcon(f, pad + 90 * s, pillY + pillH / 2, s, '#ffffff'))
  objs.push(T(f, 'যোগাযোগ: ০১XXXXXXXXX', { x: pad + 150 * s, y: pillY + 32 * s, w: W - pad * 2 - 150 * s, size: 36 * s, weight: 700, color: '#ffffff', font: c.font, name: 'phoneText' }))
  // small credit line + hazard stripe along the bottom edge
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 118 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#92400e', font: c.font, align: 'center', name: 'siteText' }))
  objs.push(...hazardStripes(f, 0, H - 36 * s, W, 36 * s, s))
  return objs
}

async function tplBloodDonate(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // solid red banner across the top with centred white headline
  const bH = 170 * s
  objs.push(R(f, { x: 0, y: 0, w: W, h: bH, fill: '#dc2626', name: 'banner' }))
  objs.push(T(f, c.headline, { x: pad, y: 42 * s, w: W - pad * 2, size: 50 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // faint droplet marks scattered around the centre (drawn under the main drop)
  const rnd = batchSeededRnd(76001)
  for (let i = 0; i < 8; i++) {
    const dx = 140 + rnd() * (W - 280)
    const dy = 320 * s + rnd() * 560 * s
    const rr = (10 + rnd() * 14) * s
    objs.push(dropShape(f, dx, dy, rr, '#dc2626', 0.14))
  }
  // large red blood-drop graphic in the centre, white bold characters inside
  const dcy = 640 * s, dr = 190 * s
  objs.push(dropShape(f, cx, dcy, dr, '#dc2626', 1))
  objs.push(T(f, 'B+', { x: cx - 120 * s, y: dcy - 40 * s, w: 240 * s, size: 110 * s, weight: 900, color: '#ffffff', font: c.font, align: 'center', name: 'bloodGroup' }))
  // small red centred line directly below the drop
  objs.push(R(f, { x: cx - 45 * s, y: 930 * s, w: 90 * s, h: 6 * s, fill: '#dc2626', name: 'red-line' }))
  // wide red rounded pill with white phone icon + white text, lower third
  const pillY = 1010 * s, pillH = 100 * s
  objs.push(R(f, { x: pad, y: pillY, w: W - pad * 2, h: pillH, rx: pillH / 2, fill: '#dc2626', name: 'phone-pill' }))
  objs.push(...phoneIcon(f, pad + 90 * s, pillY + pillH / 2, s, '#ffffff'))
  objs.push(T(f, 'যোগাযোগ: ০১XXXXXXXXX', { x: pad + 150 * s, y: pillY + 30 * s, w: W - pad * 2 - 150 * s, size: 36 * s, weight: 700, color: '#ffffff', font: c.font, name: 'phoneText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 84 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#6b7280', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

// ---------- Batch: catalog #77–84 ----------
// #77 hazard announcement: black card, yellow-black hazard stripes top and
// bottom, yellow megaphone medallion, centred yellow headline, white panel
// with dark text + a yellow-highlighted phrase, site line below the panel.
// #78 milestone: royal-blue gradient, confetti, white badge with gold star,
// centred white headline, huge gold milestone number, white subline + body.
// #79 numbers: near-black navy, faint arcs top-right, cyan label + huge
// glowing cyan headline, white sentence ending in a cyan phrase, divider
// footer. #80 before/after: split photo halves with an orange divider and
// a circular arrow button, black panel below with a white headline ending
// in an orange phrase. #81 navy breaking: narrow photo strip, navy + black
// bands, headline with yellow accent, three icon items, red footer strip.
// #82 navy tab: photo strip, large navy rounded panel with red curved edge
// accents, white logo tab overlapping the panel top, centred headline +
// yellow second line + pill chip, white footer strip. #83 cream paper:
// cream paper, faint faded photo along the top, red pill, centred black
// headline + red second line, grey date | site footer. #84 red fade:
// full-bleed photo with a deep-red gradient fading left-to-right, white
// headline in the red overlay. Own names/sample content only.
function megaphoneIcon(f, cx, cy, s, color) {
  const cone = `M ${cx - 42 * s} ${cy - 26 * s} L ${cx + 34 * s} ${cy - 52 * s} ` +
    `L ${cx + 34 * s} ${cy + 52 * s} L ${cx - 42 * s} ${cy + 26 * s} Z`
  return [
    new f.Path(cone, { fill: color, name: 'megaphone-cone' }),
    R(f, { x: cx - 30 * s, y: cy + 26 * s, w: 18 * s, h: 34 * s, rx: 6 * s, fill: color, name: 'megaphone-handle' }),
    new f.Circle({ left: cx + 44 * s, top: cy - 30 * s, radius: 6 * s, fill: color, name: 'megaphone-dot' }),
    new f.Circle({ left: cx + 44 * s, top: cy - 6 * s, radius: 6 * s, fill: color, name: 'megaphone-dot' }),
    new f.Circle({ left: cx + 44 * s, top: cy + 18 * s, radius: 6 * s, fill: color, name: 'megaphone-dot' }),
  ]
}

async function tplHazardAnnounce(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0a0a', name: 'bg' })]
  objs.push(...hazardStripes(f, 0, 0, W, 44 * s, s))
  objs.push(...await logoObjects(f, c, { x: pad, y: 64 * s, maxW: 420 * (W / 1080), maxH: 60 * s, color: '#ffffff', size: 32 * s }))
  // yellow megaphone medallion centred near the top
  objs.push(new f.Circle({ left: cx - 78 * s, top: 222 * s, radius: 78 * s, fill: '#facc15', name: 'megaphone-circle' }))
  objs.push(...megaphoneIcon(f, cx, 300 * s, s, '#111827'))
  objs.push(T(f, c.headline, { x: pad, y: 420 * s, w: W - pad * 2, size: 64 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // large white rounded panel: dark bold text + one yellow-highlighted phrase
  const px = 96 * (W / 1080), pw = W - 192 * (W / 1080), py = 640 * s, ph = 360 * s
  objs.push(R(f, { x: px, y: py, w: pw, h: ph, rx: 24 * s, fill: '#ffffff', name: 'white-panel' }))
  const bodyWords = (c.body || '').split(' ')
  const bodyMain = bodyWords.slice(0, -2).join(' ')
  const bodyHl = bodyWords.slice(-2).join(' ')
  objs.push(T(f, bodyMain, { x: px + 48 * s, y: py + 40 * s, w: pw - 96 * s, size: 34 * s, weight: 700, color: '#111827', font: c.font, lh: 1.4, align: 'center', name: 'body' }))
  const hlW = Math.ceil(measureText(bodyHl, `700 ${34 * s}px Hind Siliguri`)) + 48 * s
  objs.push(R(f, { x: cx - hlW / 2, y: py + 200 * s, w: hlW, h: 64 * s, rx: 32 * s, fill: '#facc15', name: 'highlight-chip' }))
  objs.push(T(f, bodyHl, { x: cx - hlW / 2, y: py + 214 * s, w: hlW, size: 34 * s, weight: 800, color: '#111827', font: c.font, align: 'center', name: 'highlightText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 1050 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#9ca3af', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1100 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  objs.push(...hazardStripes(f, 0, H - 44 * s, W, 44 * s, s))
  return objs
}

async function tplMilestoneBlue(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#1d4ed8', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#1e3a8a'], [0.55, '#1d4ed8'], [1, '#2563eb']], name: 'bg-grad' }))
  // scattered gold + white confetti dots
  const rnd = batchSeededRnd(98001)
  for (let i = 0; i < 30; i++) {
    const r = (4 + rnd() * 6) * s
    objs.push(new f.Circle({
      left: rnd() * W - r, top: rnd() * H - r, radius: r,
      fill: i % 2 === 0 ? '#fbbf24' : '#ffffff', opacity: 0.5 + rnd() * 0.5, name: 'confetti',
    }))
  }
  // white circular badge with a gold star, centred at the top
  objs.push(new f.Circle({ left: cx - 72 * s, top: 138 * s, radius: 72 * s, fill: '#ffffff', name: 'badge-circle' }))
  objs.push(starShape(f, cx, 210 * s, 44 * s, '#f59e0b'))
  objs.push(T(f, c.headline, { x: pad, y: 330 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // the milestone number itself: very large gold, centred
  objs.push(T(f, '১০০০+', { x: 0, y: 540 * s, w: W, size: 150 * s, weight: 900, color: '#fbbf24', font: c.font, align: 'center', name: 'milestoneNumber' }))
  objs.push(T(f, c.subtitle || '', { x: pad, y: 740 * s, w: W - pad * 2, size: 28 * s, weight: 600, color: '#ffffff', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  objs.push(T(f, c.body, { x: pad, y: 830 * s, w: W - pad * 2, size: 28 * s, weight: 400, color: '#dbeafe', font: c.font, lh: 1.45, align: 'center', name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 170 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#bfdbfe', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 120 * s, w: W - pad * 2, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplCyanNumbers(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0a0f1e', name: 'bg' })]
  // faint concentric arcs in the top-right corner
  objs.push(ring(f, W, 0, 200 * s, s), ring(f, W, 0, 320 * s, s), ring(f, W, 0, 440 * s, s))
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 30 * s }))
  // small cyan label with an underline, top-left
  const label = c.category || 'জাতীয়'
  objs.push(T(f, label, { x: pad, y: 150 * s, w: 400 * s, size: 30 * s, weight: 700, color: '#22d3ee', font: c.font, name: 'categoryText' }))
  objs.push(R(f, { x: pad, y: 150 * s + 48 * s, w: Math.ceil(measureText(label, `700 ${30 * s}px Hind Siliguri`)) + 10, h: 4 * s, fill: '#22d3ee', name: 'label-underline' }))
  // huge glowing cyan headline across the middle
  objs.push(T(f, c.headline, {
    x: pad, y: 400 * s, w: W - pad * 2, size: 100 * s, weight: 900, color: '#22d3ee',
    font: c.font, lh: 1.25, name: 'headline',
    shadow: { color: 'rgba(34,211,238,0.5)', blur: 28 * s, offsetX: 0, offsetY: 0 },
  }))
  // below the headline: small label + bold sentence ending in a cyan phrase
  objs.push(T(f, 'আজকের খবর', { x: pad, y: 720 * s, w: W - pad * 2, size: 28 * s, weight: 600, color: '#e2e8f0', font: c.font, name: 'detailLabel' }))
  const subWords = (c.subtitle || '').split(' ')
  const subWhite = subWords.slice(0, -2).join(' ')
  const subCyan = subWords.slice(-2).join(' ')
  objs.push(T(f, subWhite, { x: pad, y: 770 * s, w: W - pad * 2, size: 34 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, subCyan, { x: pad, y: 830 * s, w: W - pad * 2, size: 34 * s, weight: 800, color: '#22d3ee', font: c.font, lh: 1.35, name: 'subtitleAccent' }))
  objs.push(R(f, { x: pad, y: H - 140 * s, w: W - pad * 2, h: 2, fill: 'rgba(255,255,255,0.25)', name: 'divider' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 100 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#e2e8f0', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 100 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplBeforeAfter(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const photoH = H * 0.5
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#000000', name: 'bg' })]
  // split photograph: two halves side by side
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W / 2, h: photoH }))
  objs.push(...await photoObjects(f, c, { x: W / 2, y: 0, w: W / 2, h: photoH }))
  // vertical orange divider + circular arrow button at its centre
  objs.push(R(f, { x: cx - 4 * s, y: 0, w: 8 * s, h: photoH, fill: '#f97316', name: 'divider' }))
  objs.push(new f.Circle({ left: cx - 46 * s, top: photoH / 2 - 46 * s, radius: 46 * s, fill: '#f97316', name: 'arrow-button' }))
  const ax = cx, ay = photoH / 2
  objs.push(new f.Path(
    `M ${ax - 24 * s} ${ay} L ${ax + 24 * s} ${ay} ` +
    `M ${ax + 24 * s} ${ay} L ${ax + 12 * s} ${ay - 10 * s} M ${ax + 24 * s} ${ay} L ${ax + 12 * s} ${ay + 10 * s} ` +
    `M ${ax - 24 * s} ${ay} L ${ax - 12 * s} ${ay - 10 * s} M ${ax - 24 * s} ${ay} L ${ax - 12 * s} ${ay + 10 * s}`,
    { fill: 'rgba(0,0,0,0)', stroke: '#ffffff', strokeWidth: 7 * s, strokeLinecap: 'round', name: 'arrow-icon' },
  ))
  // small labels at the bottom corners of each photo half
  const chip = (text, x) => {
    const w = Math.ceil(measureText(text, `700 ${26 * s}px Hind Siliguri`)) + 44 * s
    return [
      R(f, { x, y: photoH - 64 * s, w, h: 48 * s, rx: 24 * s, fill: 'rgba(0,0,0,0.65)', name: 'photo-label-chip' }),
      T(f, text, { x, y: photoH - 54 * s, w, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'photo-label-text' }),
    ]
  }
  objs.push(...chip('আগে', 24 * s))
  const afterW = Math.ceil(measureText('পরে', `700 ${26 * s}px Hind Siliguri`)) + 44 * s
  objs.push(...chip('পরে', W - 24 * s - afterW))
  // solid black panel below the photos
  objs.push(R(f, { x: 0, y: photoH, w: W, h: H - photoH, fill: '#000000', name: 'black-panel' }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 44 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // centred white headline ending in an orange phrase
  const headWords = (c.headline || '').split(' ')
  const headWhite = headWords.slice(0, -2).join(' ')
  const headOrange = headWords.slice(-2).join(' ')
  objs.push(T(f, headWhite, { x: pad, y: photoH + 90 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, headOrange, { x: pad, y: photoH + 280 * s, w: W - pad * 2, size: 44 * s, weight: 800, color: '#fb923c', font: c.font, lh: 1.25, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 84 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#d1d5db', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 84 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplNavyBreakingStrip(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0b1220', name: 'bg' })]
  // narrow photo strip across the very top
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: 180 * s }))
  // dark navy band with category label + date
  objs.push(R(f, { x: 0, y: 180 * s, w: W, h: 220 * s, fill: '#1d2f52', name: 'navy-band' }))
  objs.push(T(f, (c.category || 'জাতীয়').toUpperCase(), { x: pad, y: 250 * s, w: W * 0.5, size: 30 * s, weight: 700, color: '#facc15', font: c.font, name: 'categoryText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.55, y: 250 * s, w: W * 0.45 - pad, size: 26 * s, weight: 600, color: '#e2e8f0', align: 'right', font: c.font, name: 'dateText' }))
  // thin red line, then the black band holding the headline
  objs.push(R(f, { x: 0, y: 400 * s, w: W, h: 6 * s, fill: '#dc2626', name: 'red-line' }))
  objs.push(R(f, { x: 0, y: 406 * s, w: W, h: 614 * s, fill: '#000000', name: 'black-band' }))
  objs.push(T(f, c.headline, { x: pad, y: 470 * s, w: W * 0.72, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(R(f, { x: pad, y: 660 * s, w: 140 * s, h: 8 * s, fill: '#facc15', name: 'yellow-accent' }))
  objs.push(T(f, c.body, { x: pad, y: 700 * s, w: W * 0.72, size: 28 * s, weight: 400, color: '#d1d5db', font: c.font, lh: 1.4, name: 'body' }))
  // dark strip with three small icon-and-text items, separated by dividers
  objs.push(R(f, { x: 0, y: 1020 * s, w: W, h: 220 * s, fill: '#1f2937', name: 'icon-strip' }))
  const items = ['সর্বশেষ', 'খেলাধুলা', 'বিনোদন']
  items.forEach((label, i) => {
    const itemCx = W * ((2 * i + 1) / 6)
    objs.push(new f.Circle({ left: itemCx - 90 * s - 22 * s, top: 1130 * s - 22 * s, radius: 22 * s, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', strokeWidth: 3 * s, name: 'icon-ring' }))
    objs.push(T(f, label, { x: itemCx - 90 * s + 34 * s, y: 1130 * s - 18 * s, w: 170 * s, size: 26 * s, weight: 600, color: '#ffffff', font: c.font, name: 'icon-text' }))
  })
  objs.push(R(f, { x: W / 3 - 1, y: 1060 * s, w: 2, h: 140 * s, fill: 'rgba(255,255,255,0.25)', name: 'icon-divider' }))
  objs.push(R(f, { x: (2 * W) / 3 - 1, y: 1060 * s, w: 2, h: 140 * s, fill: 'rgba(255,255,255,0.25)', name: 'icon-divider' }))
  // solid red strip at the bottom: social icons left, website right
  objs.push(R(f, { x: 0, y: H - 110 * s, w: W, h: 110 * s, fill: '#dc2626', name: 'red-strip' }))
  for (let i = 0; i < 3; i++) {
    objs.push(new f.Circle({ left: pad + i * 64 * s, top: H - 55 * s - 16 * s, radius: 16 * s, fill: '#ffffff', name: 'social-icon' }))
  }
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: pad + 220 * s, y: H - 72 * s, w: 320 * s, size: 24 * s, weight: 600, color: '#ffffff', font: c.font, name: 'socialText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.55, y: H - 72 * s, w: W * 0.45 - pad, size: 26 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplNavyTabPanel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#e8edf5', name: 'bg' })]
  // narrow photo strip across the top
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: 160 * s }))
  // large navy-blue rounded panel with red curved accents on its edges
  objs.push(R(f, { x: pad, y: 200 * s, w: W - pad * 2, h: 820 * s, rx: 28 * s, fill: '#1e3a8a', name: 'navy-panel' }))
  objs.push(R(f, { x: pad - 8 * s, y: 460 * s, w: 16 * s, h: 300 * s, rx: 8 * s, fill: '#dc2626', angle: 10, name: 'red-accent-left' }))
  objs.push(R(f, { x: W - pad - 8 * s, y: 460 * s, w: 16 * s, h: 300 * s, rx: 8 * s, fill: '#dc2626', angle: -10, name: 'red-accent-right' }))
  // white rounded tab overlapping the top centre of the panel, holding the logo
  objs.push(R(f, { x: cx - 190 * s, y: 170 * s, w: 380 * s, h: 90 * s, rx: 45 * s, fill: '#ffffff', name: 'logo-tab' }))
  objs.push(...await logoObjects(f, c, { x: cx - 190 * s, y: 186 * s, maxW: 380 * s, maxH: 60 * s, color: '#1e3a8a', size: 30 * s, center: true }))
  // centred headline + yellow second line + pill chip inside the panel
  objs.push(T(f, c.headline, { x: pad + 40 * s, y: 420 * s, w: W - pad * 2 - 80 * s, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad + 40 * s, y: 640 * s, w: W - pad * 2 - 80 * s, size: 34 * s, weight: 600, color: '#facc15', font: c.font, lh: 1.35, align: 'center', name: 'subtitle' }))
  const chipLabel = badgeText(c)
  objs.push(buildBadge(f, chipLabel, { x: (W - centerBadgeWidth(chipLabel, 26 * s)) / 2, y: 780 * s, bg: '#f59e0b', size: 26 * s, h: 52 * s }))
  // white strip below the panel: social + date + website in dark grey
  objs.push(R(f, { x: 0, y: 1060 * s, w: W, h: 290 * s, fill: '#ffffff', name: 'white-strip' }))
  for (let i = 0; i < 3; i++) {
    objs.push(new f.Circle({ left: pad + i * 56 * s, top: 1170 * s - 14 * s, radius: 14 * s, fill: '#64748b', name: 'social-icon' }))
  }
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: pad + 190 * s, y: 1158 * s, w: 300 * s, size: 24 * s, weight: 600, color: '#64748b', font: c.font, name: 'socialText' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W * 0.35, y: 1158 * s, w: W * 0.3, size: 24 * s, weight: 600, color: '#64748b', align: 'center', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.65, y: 1158 * s, w: W * 0.35 - pad, size: 26 * s, weight: 700, color: '#334155', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplCreamPaperFade(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#faf6ec', name: 'bg' })]
  // very faint faded photo along the top edge (label hidden)
  const faded = await photoObjects(f, c, { x: 0, y: 0, w: W, h: 300 * s })
  faded.filter((o) => o.name !== 'photo-label').forEach((o) => o.set('opacity', 0.28))
  objs.push(...faded)
  // small red pill centred at the top
  const pillLabel = badgeText(c)
  objs.push(buildBadge(f, pillLabel, { x: (W - centerBadgeWidth(pillLabel, 26 * s)) / 2, y: 340 * s, bg: '#dc2626', size: 26 * s, h: 52 * s }))
  // centred headline: black bold first line, red bold second line
  objs.push(T(f, c.headline, { x: pad, y: 440 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#111827', font: c.font, lh: 1.3, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 640 * s, w: W - pad * 2, size: 40 * s, weight: 800, color: '#dc2626', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  objs.push(R(f, { x: cx - 45 * s, y: 760 * s, w: 90 * s, h: 6 * s, fill: '#dc2626', name: 'red-line' }))
  objs.push(T(f, c.body, { x: pad + 120 * s, y: 820 * s, w: W - pad * 2 - 240 * s, size: 28 * s, weight: 400, color: '#57534e', font: c.font, lh: 1.45, align: 'center', name: 'body' }))
  // small grey footer centred at the very bottom: date | website
  const fSize = 24 * s
  const dw = Math.ceil(measureText(c.dateText || '', `600 ${fSize}px Hind Siliguri`))
  const sw = Math.ceil(measureText(c.siteUrl, `600 ${fSize}px Hind Siliguri`))
  const total = dw + 36 * s + sw
  const startX = (W - total) / 2
  if (c.showDate) objs.push(T(f, c.dateText, { x: startX, y: H - 70 * s, w: dw + 8, size: fSize, weight: 600, color: '#6b7280', font: c.font, name: 'dateText' }))
  objs.push(R(f, { x: startX + dw + 16 * s, y: H - 72 * s, w: 2, h: 30 * s, fill: '#d6d3d1', name: 'footer-divider' }))
  objs.push(T(f, c.siteUrl, { x: startX + dw + 36 * s, y: H - 70 * s, w: sw + 8, size: fSize, weight: 600, color: '#6b7280', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedFadeQuote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#7f1d1d', name: 'bg' })]
  // full-bleed photo
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: H }))
  // deep red gradient over the left, fading into the photo on the right
  objs.push(gradRect(f, {
    x: 0, y: 0, w: W, h: H, horizontal: true, name: 'red-overlay',
    stops: [[0, 'rgba(153,27,27,0.96)'], [0.5, 'rgba(153,27,27,0.6)'], [0.75, 'rgba(153,27,27,0.18)'], [1, 'rgba(153,27,27,0)']],
  }))
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 420 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  // headline in the red overlay on the left, left-aligned white
  objs.push(T(f, c.headline, { x: pad, y: H * 0.36, w: W * 0.58, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: H * 0.36 + 260 * s, w: W * 0.55, size: 30 * s, weight: 600, color: '#fecaca', font: c.font, lh: 1.35, name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 84 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#ffffff', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 84 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch: reference #85–92 (local only) ----------
// Silhouette portrait box: grey gradient, white border, dark bust inside,
// optional label strip along the bottom inside edge. The bust is sized
// from the box so the body ends exactly at the box bottom edge.
function portraitBox(f, x, y, w, h, s, opts = {}) {
  const objs = [
    gradRect(f, { x, y, w, h, stops: [[0, '#9ca3af'], [1, '#4b5563']], name: 'portrait-bg' }),
    new f.Circle({ left: x + w / 2 - h * 0.11, top: y + h * 0.28 - h * 0.11, radius: h * 0.11, fill: '#1f2937', name: 'silhouette-head' }),
    new f.Ellipse({ left: x + w / 2 - w * 0.36, top: y + h - h * 0.60, rx: w * 0.36, ry: h * 0.30, fill: '#1f2937', name: 'silhouette-body' }),
    R(f, { x, y, w, h, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', sw: 4 * s, name: 'portrait-border' }),
  ]
  if (opts.label) {
    objs.push(R(f, { x: x + 8 * s, y: y + h - 64 * s, w: w - 16 * s, h: 48 * s, fill: opts.labelBg || '#111827', name: 'portrait-label-bar' }))
    objs.push(T(f, opts.label, { x: x + 8 * s, y: y + h - 64 * s + 8 * s, w: w - 16 * s, size: 26 * s, weight: 700, color: opts.labelFg || '#ffffff', font: 'Hind Siliguri', align: 'center', name: 'portrait-label' }))
  }
  return objs
}

// Large silhouette bust: head circle + shoulders ellipse, both dark.
function bust(f, cx, headCy, headR, bodyCy, bodyRx, bodyRy, fill) {
  return [
    new f.Circle({ left: cx - headR, top: headCy - headR, radius: headR, fill, name: 'silhouette-head' }),
    new f.Ellipse({ left: cx - bodyRx, top: bodyCy - bodyRy, rx: bodyRx, ry: bodyRy, fill, name: 'silhouette-body' }),
  ]
}

async function tplFaceoffDuel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const photoH = 560 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#0b1220', name: 'bg' })]
  // split photo in the upper half: dark left half + stadium right half
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W / 2, h: photoH }))
  objs.push(...await photoObjects(f, c, { x: W / 2, y: 0, w: W / 2, h: photoH }))
  // thin yellow diagonal divider between the two halves
  objs.push(new f.Polygon([
    { x: cx + 46 * s, y: 0 }, { x: cx + 54 * s, y: 0 },
    { x: cx - 54 * s, y: photoH }, { x: cx - 46 * s, y: photoH },
  ], { fill: '#facc15', name: 'diagonal-divider' }))
  // circular yellow badge straddling the centre of the divide
  objs.push(new f.Circle({ left: cx - 54 * s, top: 280 * s - 54 * s, radius: 54 * s, fill: '#facc15', name: 'vs-badge' }))
  objs.push(T(f, 'VS', { x: cx - 54 * s, y: 280 * s - 30 * s, w: 108 * s, size: 44 * s, weight: 900, color: '#111827', font: c.font, align: 'center', name: 'vs-badge-text' }))
  // crimson bar left + blue bar right below the photo, each with a label
  objs.push(R(f, { x: 0, y: photoH, w: W / 2, h: 64 * s, fill: '#dc2626', name: 'bar-left' }))
  objs.push(R(f, { x: W / 2, y: photoH, w: W / 2, h: 64 * s, fill: '#2563eb', name: 'bar-right' }))
  objs.push(T(f, 'দল ১', { x: 24 * s, y: photoH + 16 * s, w: 200 * s, size: 28 * s, weight: 700, color: '#ffffff', font: c.font, name: 'bar-label-left' }))
  objs.push(T(f, 'দল ২', { x: W - 224 * s, y: photoH + 16 * s, w: 200 * s, size: 28 * s, weight: 700, color: '#ffffff', font: c.font, align: 'right', name: 'bar-label-right' }))
  // small logo top-left over the photo
  objs.push(...await logoObjects(f, c, { x: pad, y: 44 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  // centred headline in the dark lower panel, white with a yellow second line
  objs.push(T(f, c.headline, { x: pad, y: 720 * s, w: W - pad * 2, size: 62 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 870 * s, w: W - pad * 2, size: 40 * s, weight: 700, color: '#facc15', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // small yellow chip centred just above the bottom strip
  const chipLabel = badgeText(c)
  objs.push(buildBadge(f, chipLabel, { x: (W - centerBadgeWidth(chipLabel, 26 * s)) / 2, y: 1060 * s, bg: '#facc15', fg: '#111827', size: 26 * s, h: 52 * s }))
  // bottom strip: date left, website right
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 88 * s, w: W * 0.5, size: 24 * s, weight: 600, color: '#cbd5e1', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: H - 88 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', align: 'right', font: c.font, name: 'siteText' }))
  return objs
}

async function tplInsetBreaking(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const photoH = 810 * s
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#111827', name: 'bg' })]
  // full-width photo across the upper roughly three-fifths
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: photoH }))
  // small white rounded logo chip at the photo's top left
  objs.push(R(f, { x: pad, y: 44 * s, w: 300 * s, h: 64 * s, rx: 32 * s, fill: '#ffffff', name: 'logo-chip' }))
  objs.push(...await logoObjects(f, c, { x: pad + 30 * s, y: 56 * s, maxW: 240 * s, maxH: 40 * s, color: '#111827', size: 26 * s }))
  // grey silhouette portrait box inset on the right, overlapping the photo's lower-right
  objs.push(...portraitBox(f, W - 380 * s, 560 * s, 320 * s, 300 * s, s))
  // thin yellow divider strip below the photo, small dark chip at its left end
  objs.push(R(f, { x: 0, y: photoH, w: W, h: 10 * s, fill: '#facc15', name: 'yellow-divider' }))
  objs.push(R(f, { x: pad, y: 795 * s, w: 150 * s, h: 40 * s, rx: 20 * s, fill: '#111827', name: 'divider-chip' }))
  objs.push(T(f, 'সরাসরি', { x: pad, y: 795 * s + 6 * s, w: 150 * s, size: 22 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'divider-chip-text' }))
  // large crimson lower panel with a bold white headline, yellow second line
  objs.push(R(f, { x: 0, y: 820 * s, w: W, h: H - 820 * s - 110 * s, fill: '#b91c1c', name: 'crimson-panel' }))
  objs.push(T(f, c.headline, { x: pad, y: 880 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 1000 * s, w: W - pad * 2, size: 36 * s, weight: 700, color: '#facc15', font: c.font, lh: 1.3, name: 'subtitle' }))
  // black bottom strip: website left, yellow chip right
  objs.push(R(f, { x: 0, y: H - 110 * s, w: W, h: 110 * s, fill: '#000000', name: 'bottom-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 72 * s, w: W * 0.5, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  const chipLabel = badgeText(c)
  const chipW = centerBadgeWidth(chipLabel, 26 * s)
  objs.push(buildBadge(f, chipLabel, { x: W - pad - chipW, y: H - 82 * s, bg: '#facc15', fg: '#111827', size: 26 * s, h: 52 * s }))
  return objs
}

async function tplTalkshowTrio(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#1e1b4b', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#312e81'], [0.55, '#1e1b4b'], [1, '#0f0a2e']], name: 'bg-gradient' }))
  // small logo top-left
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  // small yellow slanted chip (parallelogram) centred near the top, above the headline
  const chipW = centerBadgeWidth('টকশো', 26 * s) + 28 * s
  const chipY = 120 * s
  objs.push(new f.Polygon([
    { x: cx - chipW / 2 + 14 * s, y: chipY }, { x: cx + chipW / 2 + 14 * s, y: chipY },
    { x: cx + chipW / 2 - 14 * s, y: chipY + 52 * s }, { x: cx - chipW / 2 - 14 * s, y: chipY + 52 * s },
  ], { fill: '#facc15', name: 'slant-chip' }))
  objs.push(T(f, 'টকশো', { x: cx - chipW / 2, y: chipY + 8 * s, w: chipW, size: 26 * s, weight: 700, color: '#111827', font: c.font, align: 'center', name: 'slant-chip-text' }))
  // centred headline in the upper area, white with a pink-red second line
  objs.push(T(f, c.headline, { x: pad, y: 210 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 360 * s, w: W - pad * 2, size: 40 * s, weight: 700, color: '#f43f5e', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // three equal silhouette portrait boxes in a row
  const boxW = 300 * s, boxH = 380 * s, boxY = 480 * s
  const labels = ['অতিথি ১', 'অতিথি ২', 'অতিথি ৩']
  for (let i = 0; i < 3; i++) {
    objs.push(...portraitBox(f, pad + i * 342 * s, boxY, boxW, boxH, s, { label: labels[i], labelBg: '#111827', labelFg: '#ffffff' }))
  }
  // bottom bar: small red pill left + long white pill holding the date right
  objs.push(R(f, { x: pad, y: 1020 * s, w: 180 * s, h: 64 * s, rx: 32 * s, fill: '#dc2626', name: 'red-pill' }))
  objs.push(T(f, 'টকশো', { x: pad, y: 1020 * s + 14 * s, w: 180 * s, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'red-pill-text' }))
  objs.push(R(f, { x: pad + 200 * s, y: 1020 * s, w: W - pad * 2 - 200 * s, h: 64 * s, rx: 32 * s, fill: '#ffffff', name: 'white-pill' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad + 224 * s, y: 1020 * s + 14 * s, w: W - pad * 2 - 224 * s, size: 26 * s, weight: 600, color: '#111827', font: c.font, name: 'dateText' }))
  // thin footer strip with small centred website/social text
  objs.push(T(f, 'ফেসবুক • ইউটিউব', { x: pad, y: 1180 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#c7d2fe', font: c.font, align: 'center', name: 'socialText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1250 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#ffffff', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplFaceToFaceTalk(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#450a0a', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#7f1d1d'], [0.6, '#450a0a'], [1, '#1c0505']], name: 'bg-gradient' }))
  // faint oversized background lettering across the top (own generic letter)
  objs.push(T(f, 'ম', { x: 0, y: -60 * s, w: W, size: 520 * s, weight: 900, color: '#ffffff', font: c.font, align: 'center', opacity: 0.07, name: 'bg-letter' }))
  // pale grey-pink field in the middle
  objs.push(R(f, { x: 0, y: 280 * s, w: W, h: 480 * s, fill: '#e5d3d6', name: 'mid-field' }))
  // dark red panel below the busts
  objs.push(R(f, { x: 0, y: 960 * s, w: W, h: 310 * s, fill: '#7f1d1d', name: 'red-panel' }))
  // two large black silhouette busts side by side in the centre
  objs.push(...bust(f, 340 * s, 470 * s, 105 * s, 760 * s, 185 * s, 210 * s, '#0f172a'))
  objs.push(...bust(f, 740 * s, 470 * s, 105 * s, 760 * s, 185 * s, 210 * s, '#0f172a'))
  // thin vertical yellow line between the busts
  objs.push(R(f, { x: cx - 3 * s, y: 380 * s, w: 6 * s, h: 420 * s, fill: '#facc15', name: 'divider' }))
  // small logo block at the panel's left edge
  objs.push(...await logoObjects(f, c, { x: pad, y: 1000 * s, maxW: 190 * s, maxH: 48 * s, color: '#ffffff', size: 26 * s }))
  // centred headline in the dark red panel, white with a yellow second line
  objs.push(T(f, c.headline, { x: pad, y: 1010 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 1130 * s, w: W - pad * 2, size: 36 * s, weight: 700, color: '#facc15', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // thin footer strip with small centred website text
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 64 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#fca5a5', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedNavyFrame(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // white header band: logo left, layered red-and-blue date chip right
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 360 * (W / 1080), maxH: 60 * s, color: '#1e3a8a', size: 34 * s }))
  objs.push(R(f, { x: W - pad - 270 * s, y: 56 * s, w: 260 * s, h: 60 * s, rx: 12 * s, fill: '#dc2626', name: 'date-chip-red' }))
  objs.push(R(f, { x: W - pad - 250 * s, y: 44 * s, w: 250 * s, h: 60 * s, rx: 12 * s, fill: '#1e3a8a', name: 'date-chip-blue' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W - pad - 250 * s, y: 44 * s + 14 * s, w: 250 * s, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'dateText' }))
  // thin red stripe, then the full-width cityscape photo, then a navy stripe
  objs.push(R(f, { x: 0, y: 160 * s, w: W, h: 10 * s, fill: '#dc2626', name: 'red-stripe' }))
  objs.push(...await photoObjects(f, c, { x: 0, y: 170 * s, w: W, h: 560 * s }))
  objs.push(R(f, { x: 0, y: 730 * s, w: W, h: 10 * s, fill: '#1e3a8a', name: 'navy-stripe' }))
  // centred headline on the white lower panel, dark navy with a red second line
  objs.push(T(f, c.headline, { x: pad, y: 800 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#172554', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 980 * s, w: W - pad * 2, size: 40 * s, weight: 700, color: '#dc2626', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // small red-and-blue diagonal graphic at the panel's bottom-right corner
  objs.push(R(f, { x: W - 150 * s, y: H - 90 * s, w: 90 * s, h: 16 * s, fill: '#dc2626', angle: -30, name: 'corner-accent-red' }))
  objs.push(R(f, { x: W - 150 * s, y: H - 60 * s, w: 90 * s, h: 16 * s, fill: '#1e3a8a', angle: -30, name: 'corner-accent-blue' }))
  // small centred website line at the very bottom
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 80 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#64748b', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRedTilt(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#7f1d1d', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#b91c1c'], [1, '#7f1d1d']], name: 'bg-gradient' }))
  // small logo top-left, small date chip top-right
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 34 * s }))
  objs.push(R(f, { x: W - pad - 270 * s, y: 44 * s, w: 270 * s, h: 56 * s, rx: 28 * s, fill: 'rgba(0,0,0,0.35)', name: 'date-chip' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: W - pad - 270 * s, y: 44 * s + 12 * s, w: 250 * s, size: 26 * s, weight: 600, color: '#ffffff', font: c.font, align: 'center', name: 'dateText' }))
  // night-street photo inset in the upper middle inside a thick red frame,
  // the frame slightly tilted (photo kept unrotated so its clip stays aligned)
  objs.push(R(f, { x: 130 * s, y: 160 * s, w: 820 * s, h: 470 * s, fill: '#ef4444', angle: 2.5, name: 'photo-frame' }))
  objs.push(...await photoObjects(f, c, { x: 170 * s, y: 200 * s, w: 740 * s, h: 390 * s }))
  // centred headline below the photo, white with a yellow second line
  objs.push(T(f, c.headline, { x: pad, y: 720 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 900 * s, w: W - pad * 2, size: 40 * s, weight: 700, color: '#facc15', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // row of small red dots flanking a small central pill chip
  const chipLabel = badgeText(c)
  const chipW = centerBadgeWidth(chipLabel, 26 * s)
  objs.push(buildBadge(f, chipLabel, { x: (W - chipW) / 2, y: 1010 * s, bg: '#ffffff', fg: '#b91c1c', size: 26 * s, h: 52 * s }))
  for (let i = 0; i < 3; i++) {
    objs.push(new f.Circle({ left: (W - chipW) / 2 - 40 * s - i * 36 * s - 7 * s, top: 1036 * s - 7 * s, radius: 7 * s, fill: '#f87171', name: 'dot' }))
    objs.push(new f.Circle({ left: (W + chipW) / 2 + 33 * s + i * 36 * s - 7 * s, top: 1036 * s - 7 * s, radius: 7 * s, fill: '#f87171', name: 'dot' }))
  }
  // no separate footer strip — small centred website line at the bottom
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 80 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#fecaca', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplGreenCongrats(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#166534', name: 'bg' })]
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#15803d'], [1, '#166534']], name: 'bg-gradient' }))
  // lighter radial rays from the top centre
  const Rr = 1700 * s
  for (let a = 0; a < 180; a += 15) {
    const a1 = (a * Math.PI) / 180, a2 = ((a + 15) * Math.PI) / 180
    objs.push(new f.Polygon([
      { x: cx, y: 0 },
      { x: cx + Rr * Math.cos(a1), y: Rr * Math.sin(a1) },
      { x: cx + Rr * Math.cos(a2), y: Rr * Math.sin(a2) },
    ], { fill: (a / 15) % 2 === 0 ? '#22c55e' : '#4ade80', opacity: 0.15, name: 'sunburst-ray' }))
  }
  // scattered light dots
  const rnd = batchSeededRnd(91001)
  for (let i = 0; i < 18; i++) {
    const r = (4 + rnd() * 4) * s
    objs.push(new f.Circle({
      left: rnd() * W - r, top: rnd() * (H * 0.5) - r, radius: r,
      fill: '#bbf7d0', opacity: 0.4 + rnd() * 0.4, name: 'light-dot',
    }))
  }
  // red diagonal wedges rising from both bottom corners
  objs.push(new f.Polygon([
    { x: 0, y: H }, { x: 0, y: H - 260 * s }, { x: 320 * s, y: H },
  ], { fill: '#b91c1c', name: 'wedge-left' }))
  objs.push(new f.Polygon([
    { x: W, y: H }, { x: W, y: H - 260 * s }, { x: W - 320 * s, y: H },
  ], { fill: '#b91c1c', name: 'wedge-right' }))
  // small centred text line near the top, above a large gold headline
  objs.push(T(f, c.category || 'জাতীয়', { x: pad, y: 64 * s, w: W - pad * 2, size: 30 * s, weight: 600, color: '#bbf7d0', font: c.font, align: 'center', name: 'categoryText' }))
  objs.push(T(f, c.headline, { x: pad, y: 120 * s, w: W - pad * 2, size: 64 * s, weight: 800, color: '#fbbf24', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // single silhouette portrait in a square frame, centred: white inner
  // border with an offset red-and-gold outer border
  const px = cx - 260 * s, py = 340 * s, pw = 520 * s, ph = 520 * s
  objs.push(R(f, { x: px - 16 * s, y: py - 16 * s, w: pw + 32 * s, h: ph + 32 * s, fill: '#b91c1c', name: 'frame-red' }))
  objs.push(R(f, { x: px - 8 * s, y: py - 8 * s, w: pw + 16 * s, h: ph + 16 * s, fill: '#d4a017', name: 'frame-gold' }))
  objs.push(gradRect(f, { x: px, y: py, w: pw, h: ph, stops: [[0, '#9ca3af'], [1, '#4b5563']], name: 'portrait-bg' }))
  objs.push(new f.Circle({ left: cx - 95 * s, top: py + 200 * s - 95 * s, radius: 95 * s, fill: '#1f2937', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: cx - 180 * s, top: py + 430 * s - 130 * s, rx: 180 * s, ry: 130 * s, fill: '#1f2937', name: 'silhouette-body' }))
  objs.push(R(f, { x: px, y: py, w: pw, h: ph, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', sw: 4 * s, name: 'portrait-border' }))
  // centred bold white name line directly under the portrait
  objs.push(T(f, c.subtitle || '', { x: pad, y: 900 * s, w: W - pad * 2, size: 40 * s, weight: 700, color: '#ffffff', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // small logo pill at the top right (drawn manually so badge refresh never touches it)
  const logoLabel = c.logoText || 'SP Card Maker'
  const pillW = Math.ceil(measureText(logoLabel, `700 ${26 * s}px Hind Siliguri`)) + 48 * s
  objs.push(R(f, { x: W - pad - pillW, y: 48 * s, w: pillW, h: 52 * s, rx: 26 * s, fill: '#ffffff', name: 'logo-pill' }))
  objs.push(T(f, logoLabel, { x: W - pad - pillW, y: 48 * s + 10 * s, w: pillW, size: 26 * s, weight: 700, color: '#166534', font: c.font, align: 'center', name: 'logoText' }))
  // small centred date + website lines on the green just above the red wedges
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 170 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#86efac', align: 'center', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 110 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#ffffff', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

async function tplCommitteeTrio(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#172554', name: 'bg' })]
  // subtle diagonal light streaks
  for (let i = 0; i < 6; i++) {
    objs.push(R(f, { x: -100 * s + i * 220 * s, y: -200 * s, w: 14 * s, h: 1800 * s, fill: '#ffffff', opacity: 0.05, angle: 28, name: 'streak' }))
  }
  // small logo top-left
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  // centred bold headline near the top, white with a gold underline + gold second line
  objs.push(T(f, c.headline, { x: pad, y: 110 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(R(f, { x: cx - 70 * s, y: 215 * s, w: 140 * s, h: 8 * s, fill: '#facc15', name: 'gold-underline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 250 * s, w: W - pad * 2, size: 36 * s, weight: 700, color: '#facc15', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  // three tall silhouette portrait panels in a row
  const boxW = 300 * s, boxH = 620 * s, boxY = 350 * s
  const labels = ['সভাপতি', 'সাধারণ সম্পাদক', 'সদস্য']
  for (let i = 0; i < 3; i++) {
    objs.push(...portraitBox(f, pad + i * 342 * s, boxY, boxW, boxH, s, { label: labels[i], labelBg: '#dc2626', labelFg: '#ffffff' }))
  }
  // small centred date line, then a thin bottom strip with the website
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: H - 150 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#94a3b8', align: 'center', font: c.font, name: 'dateText' }))
  objs.push(R(f, { x: 0, y: H - 100 * s, w: W, h: 100 * s, fill: '#0f1f4d', name: 'bottom-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: H - 66 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#ffffff', align: 'center', font: c.font, name: 'siteText' }))
  return objs
}

// ---------- Batch: reference #93–100 (local only) ----------
// Small drawn icons for this batch: a clock (ring + hands) and a location
// pin (head circle + polygon tip).
function clockIcon(f, cx, cy, r, color) {
  return [
    new f.Circle({ left: cx - r, top: cy - r, radius: r, fill: 'rgba(0,0,0,0)', stroke: color, strokeWidth: 3, name: 'clock-ring' }),
    R(f, { x: cx - 1.5, y: cy - r * 0.55, w: 3, h: r * 0.55, fill: color, name: 'clock-hand' }),
    R(f, { x: cx - 1.5, y: cy - 1.5, w: r * 0.5, h: 3, fill: color, name: 'clock-hand-2' }),
  ]
}

function pinIcon(f, cx, cy, s, color) {
  return [
    new f.Circle({ left: cx - 10 * s, top: cy - 16 * s, radius: 10 * s, fill: color, name: 'pin-head' }),
    // Polygon points are relative to the bbox top-left: left/top carry the position.
    new f.Polygon([
      { x: 0, y: 0 }, { x: 20 * s, y: 0 }, { x: 10 * s, y: 18 * s },
    ], { left: cx - 10 * s, top: cy - 2 * s, fill: color, name: 'pin-tip' }),
  ]
}

async function tplTornPoster(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#fdf8ec', name: 'bg' })]
  // deep red lower half with a rough torn edge (seeded jagged top line).
  // NOTE: Fabric draws Polygon/Polyline points relative to the bbox
  // top-left, so the points are offset by their minimum and left/top
  // carry the real position — absolute canvas coords would land at 0,0.
  const rnd = batchSeededRnd(93001)
  const edgeRaw = []
  for (let i = 0; i <= 12; i++) edgeRaw.push({ x: (W / 12) * i, y: (690 + rnd() * 30) * s })
  const minY = Math.min(...edgeRaw.map((p) => p.y))
  const edge = edgeRaw.map((p) => ({ x: p.x, y: p.y - minY }))
  objs.push(new f.Polygon([...edge, { x: W, y: 1280 * s - minY }, { x: 0, y: 1280 * s - minY }], { left: 0, top: minY, fill: '#b91c1c', name: 'red-half' }))
  objs.push(new f.Polyline(edge, { left: 0, top: minY, fill: 'rgba(0,0,0,0)', stroke: '#111827', strokeWidth: 5 * s, name: 'torn-edge' }))
  // small flag at the top-left corner
  objs.push(R(f, { x: 64 * s, y: 60 * s, w: 5 * s, h: 64 * s, fill: '#991b1b', name: 'flag-pole' }))
  objs.push(new f.Polygon([{ x: 0, y: 0 }, { x: 53 * s, y: 16 * s }, { x: 0, y: 32 * s }], { left: 69 * s, top: 60 * s, fill: '#dc2626', name: 'flag' }))
  // small logo centred near the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 56 * s, maxW: W, maxH: 56 * s, color: '#991b1b', size: 30 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  // two small centred lines in the upper area: black, then red
  objs.push(T(f, c.subtitle || '', { x: pad, y: 176 * s, w: W - pad * 2, size: 30 * s, weight: 700, color: '#111827', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  objs.push(T(f, badgeText(c), { x: pad, y: 226 * s, w: W - pad * 2, size: 28 * s, weight: 700, color: '#dc2626', font: c.font, lh: 1.3, align: 'center', name: 'categoryText' }))
  // large white banner with a dashed red border holding the headline
  objs.push(new f.Rect({ left: 64 * s, top: 290 * s, width: 952 * s, height: 360 * s, fill: '#ffffff', stroke: '#dc2626', strokeWidth: 3 * s, strokeDashArray: [16 * s, 10 * s], name: 'banner' }))
  objs.push(T(f, c.headline, { x: 104 * s, y: 340 * s, w: 872 * s, size: 56 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  // white clock pill on the red half with the date, then a location line
  const pillText = c.dateText || ''
  const pillW = Math.ceil(measureText(pillText, `700 ${26 * s}px Hind Siliguri`)) + 130 * s
  const pillX = (W - pillW) / 2, pillY = 700 * s
  objs.push(R(f, { x: pillX, y: pillY, w: pillW, h: 72 * s, rx: 36 * s, fill: '#ffffff', name: 'time-pill' }))
  objs.push(...clockIcon(f, pillX + 40 * s, pillY + 36 * s, 15 * s, '#b91c1c'))
  objs.push(T(f, pillText, { x: pillX + 66 * s, y: pillY + 21 * s, w: pillW - 86 * s, size: 26 * s, weight: 700, color: '#111827', font: c.font, name: 'dateText' }))
  const locLabel = 'ঢাকা, বাংলাদেশ'
  const locW = Math.ceil(measureText(locLabel, `700 ${28 * s}px Hind Siliguri`))
  const locX = (W - (locW + 40 * s)) / 2
  objs.push(...pinIcon(f, locX + 12 * s, 816 * s, s, '#ffffff'))
  objs.push(T(f, locLabel, { x: locX + 40 * s, y: 800 * s, w: locW + 10, size: 28 * s, weight: 700, color: '#ffffff', font: c.font, name: 'locationText' }))
  objs.push(T(f, c.body, { x: pad, y: 880 * s, w: W - pad * 2, size: 26 * s, weight: 500, color: '#fecaca', font: c.font, lh: 1.4, align: 'center', name: 'body' }))
  // cream strip at the very bottom with the website line
  objs.push(R(f, { x: 0, y: 1280 * s, w: W, h: 70 * s, fill: '#fdf8ec', name: 'bottom-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1300 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#991b1b', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplNoteQuote(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#14532d'], [1, '#052e16']], name: 'bg' })]
  // faint rays in the top-left corner
  for (const a of [10, 28, 46, 64, 82]) {
    const a1 = (a - 3) * Math.PI / 180, a2 = (a + 3) * Math.PI / 180, Rr = 900 * s
    objs.push(new f.Polygon([{ x: 0, y: 0 }, { x: Rr * Math.cos(a1), y: Rr * Math.sin(a1) }, { x: Rr * Math.cos(a2), y: Rr * Math.sin(a2) }], { left: 0, top: 0, fill: '#ffffff', opacity: 0.05, name: 'ray' }))
  }
  // small logo centred near the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 48 * s, maxW: W, maxH: 56 * s, color: '#bbf7d0', size: 32 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  // gold double-quote mark centred just above the note
  objs.push(T(f, '“', { x: 0, y: 116 * s, w: W, size: 110 * s, weight: 900, color: '#d4a017', font: c.font, align: 'center', name: 'quote-mark' }))
  // white note paper with a folded top-right corner and faint ruled lines
  objs.push(R(f, { x: 104 * s, y: 244 * s, w: 872 * s, h: 480 * s, fill: 'rgba(0,0,0,0.25)', name: 'note-shadow' }))
  objs.push(R(f, { x: 90 * s, y: 230 * s, w: 872 * s, h: 480 * s, fill: '#ffffff', name: 'note-paper' }))
  objs.push(new f.Polygon([{ x: 56 * s, y: 0 }, { x: 56 * s, y: 56 * s }, { x: 0, y: 0 }], { left: 906 * s, top: 230 * s, fill: '#e5e7eb', name: 'folded-corner' }))
  for (let y = 330; y <= 650; y += 64) {
    objs.push(R(f, { x: 130 * s, y: y * s, w: 792 * s, h: 2, fill: '#e5e7eb', name: 'ruled-line' }))
  }
  // text inside the note: black headline, then red lines
  objs.push(T(f, c.headline, { x: 130 * s, y: 268 * s, w: 792 * s, size: 44 * s, weight: 800, color: '#111827', font: c.font, lh: 1.3, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: 130 * s, y: 408 * s, w: 792 * s, size: 30 * s, weight: 700, color: '#dc2626', font: c.font, lh: 1.35, name: 'subtitle' }))
  objs.push(T(f, c.body, { x: 130 * s, y: 500 * s, w: 792 * s, size: 26 * s, weight: 500, color: '#b91c1c', font: c.font, lh: 1.4, name: 'body' }))
  // small red ribbon chip below the note at the left
  objs.push(buildBadge(f, badgeText(c), { x: 90 * s, y: 740 * s, bg: '#dc2626', size: 26 * s, h: 52 * s }))
  // misty grey-green field + large silhouette bust in the lower right
  objs.push(gradRect(f, { x: 560 * s, y: 780 * s, w: 520 * s, h: 570 * s, radial: true, stops: [[0, 'rgba(148,163,148,0.30)'], [0.6, 'rgba(148,163,148,0.10)'], [1, 'rgba(148,163,148,0)']], name: 'mist-field' }))
  objs.push(...bust(f, 850 * s, 1000 * s, 115 * s, 1350 * s, 230 * s, 260 * s, '#0f172a'))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 1230 * s, w: 500 * s, size: 24 * s, weight: 600, color: '#bbf7d0', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1280 * s, w: 500 * s, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, name: 'siteText' }))
  return objs
}

async function tplSunTribute(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#f0fdf4', name: 'bg' })]
  // thin inset gold double-frame border
  objs.push(R(f, { x: 24 * s, y: 24 * s, w: W - 48 * s, h: H - 48 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 3 * s, name: 'frame-outer' }))
  objs.push(R(f, { x: 40 * s, y: 40 * s, w: W - 80 * s, h: H - 80 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', sw: 1.5 * s, name: 'frame-inner' }))
  // small logo centred near the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 72 * s, maxW: W, maxH: 56 * s, color: '#166534', size: 30 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  // short gold sunburst spikes around the circular portrait
  const pcy = 480 * s
  for (let i = 0; i < 12; i++) {
    const a = (i * 30) * Math.PI / 180
    const px = cx + Math.cos(a) * 207 * s, py = pcy + Math.sin(a) * 207 * s
    objs.push(new f.Triangle({ left: px - 11 * s, top: py - 16 * s, width: 22 * s, height: 32 * s, fill: '#d4a017', angle: (i * 30) + 90, name: 'sun-spike' }))
  }
  // large circular silhouette portrait with a green-and-gold ring
  objs.push(new f.Circle({ left: cx - 170 * s, top: pcy - 170 * s, radius: 170 * s, fill: '#9ca3af', name: 'portrait-disc' }))
  objs.push(new f.Circle({ left: cx - 130 * s, top: pcy - 130 * s, radius: 130 * s, fill: '#4b5563', name: 'portrait-inner' }))
  objs.push(new f.Circle({ left: cx - 62 * s, top: pcy - 117 * s, radius: 62 * s, fill: '#1f2937', name: 'silhouette-head' }))
  objs.push(new f.Ellipse({ left: cx - 105 * s, top: pcy + 5 * s, rx: 105 * s, ry: 70 * s, fill: '#1f2937', name: 'silhouette-body' }))
  objs.push(new f.Circle({ left: cx - 170 * s, top: pcy - 170 * s, radius: 170 * s, fill: 'rgba(0,0,0,0)', stroke: '#166534', strokeWidth: 6 * s, name: 'portrait-ring-green' }))
  objs.push(new f.Circle({ left: cx - 184 * s, top: pcy - 184 * s, radius: 184 * s, fill: 'rgba(0,0,0,0)', stroke: '#d4a017', strokeWidth: 3 * s, name: 'portrait-ring-gold' }))
  // two centred bold lines below the circle: green, then larger red
  objs.push(T(f, c.subtitle || '', { x: pad, y: 700 * s, w: W - pad * 2, size: 38 * s, weight: 700, color: '#166534', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  objs.push(T(f, c.headline, { x: pad, y: 772 * s, w: W - pad * 2, size: 56 * s, weight: 800, color: '#dc2626', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.body, { x: pad + 120 * s, y: 940 * s, w: W - pad * 2 - 240 * s, size: 26 * s, weight: 500, color: '#57534e', font: c.font, lh: 1.4, align: 'center', name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 1180 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#6b7280', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1230 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#166534', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplTapeProtest(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const cx = W / 2
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, stops: [[0, '#991b1b'], [1, '#7f1d1d']], name: 'bg' })]
  // cream lower half with a torn black paper edge (points relative to
  // the bbox top-left, like tplTornPoster — see the note there)
  const rnd = batchSeededRnd(96001)
  const edgeRaw = []
  for (let i = 0; i <= 12; i++) edgeRaw.push({ x: (W / 12) * i, y: (700 + rnd() * 18) * s })
  const minY = Math.min(...edgeRaw.map((p) => p.y))
  const edge = edgeRaw.map((p) => ({ x: p.x, y: p.y - minY }))
  objs.push(new f.Polygon([...edge, { x: W, y: H - minY }, { x: 0, y: H - minY }], { left: 0, top: minY, fill: '#faf6ec', name: 'cream-half' }))
  objs.push(new f.Polyline(edge, { left: 0, top: minY, fill: 'rgba(0,0,0,0)', stroke: '#111827', strokeWidth: 6 * s, name: 'torn-edge' }))
  // small logo top-left on the red area
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#ffffff', size: 32 * s }))
  // tilted square silhouette portrait box, taped at the top corners,
  // red splatter dots at its right edge — grouped so it tilts as one piece
  const kids = [
    gradRect(f, { x: 330 * s, y: 190 * s, w: 420 * s, h: 420 * s, stops: [[0, '#9ca3af'], [1, '#4b5563']], name: 'portrait-bg' }),
    new f.Circle({ left: cx - 46 * s, top: 261 * s, radius: 46 * s, fill: '#1f2937', name: 'silhouette-head' }),
    new f.Ellipse({ left: cx - 151 * s, top: 358 * s, rx: 151 * s, ry: 126 * s, fill: '#1f2937', name: 'silhouette-body' }),
    R(f, { x: 330 * s, y: 190 * s, w: 420 * s, h: 420 * s, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', sw: 5 * s, name: 'portrait-border' }),
    new f.Rect({ left: 350 * s, top: 192 * s, width: 110 * s, height: 34 * s, fill: '#d6c9a8', opacity: 0.92, angle: -28, originX: 'center', originY: 'center', name: 'tape-left' }),
    new f.Rect({ left: 730 * s, top: 192 * s, width: 110 * s, height: 34 * s, fill: '#d6c9a8', opacity: 0.92, angle: 28, originX: 'center', originY: 'center', name: 'tape-right' }),
    new f.Circle({ left: 758 * s, top: 300 * s, radius: 8 * s, fill: '#dc2626', name: 'splatter' }),
    new f.Circle({ left: 770 * s, top: 340 * s, radius: 6 * s, fill: '#dc2626', name: 'splatter' }),
    new f.Circle({ left: 754 * s, top: 380 * s, radius: 9 * s, fill: '#dc2626', name: 'splatter' }),
    new f.Circle({ left: 768 * s, top: 420 * s, radius: 5 * s, fill: '#dc2626', name: 'splatter' }),
  ]
  const grp = new f.Group(kids, { name: 'portrait-group' })
  const cpt = grp.getCenterPoint()
  grp.set({ originX: 'center', originY: 'center' })
  grp.setPositionByOrigin(cpt, 'center', 'center')
  grp.set({ angle: -4 })
  objs.push(grp)
  // large centred headline on the cream half: black first line, red second
  objs.push(T(f, c.headline, { x: pad, y: 800 * s, w: W - pad * 2, size: 58 * s, weight: 800, color: '#111827', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 970 * s, w: W - pad * 2, size: 40 * s, weight: 700, color: '#dc2626', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 1200 * s, w: W - pad * 2, size: 24 * s, weight: 600, color: '#6b7280', font: c.font, align: 'center', name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1250 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#991b1b', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplGreenQuotePanel(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#f7fee7', name: 'bg' })]
  // soft green glow at the top
  objs.push(gradRect(f, { x: 0, y: 0, w: W, h: 520 * s, radial: true, stops: [[0, 'rgba(134,239,172,0.45)'], [0.6, 'rgba(134,239,172,0.12)'], [1, 'rgba(134,239,172,0)']], name: 'top-glow' }))
  // small green logo block centred near the top
  const logoObjs = await logoObjects(f, c, { x: 0, y: 48 * s, maxW: W, maxH: 56 * s, color: '#15803d', size: 32 * s, center: true })
  const logoTxt = logoObjs[logoObjs.length - 1]
  if (logoTxt && logoTxt.type === 'textbox') logoTxt.set({ textAlign: 'center' })
  objs.push(...logoObjs)
  // large green rounded-corner panel, upper-left to middle
  objs.push(R(f, { x: 48 * s, y: 180 * s, w: 700 * s, h: 640 * s, rx: 36 * s, fill: '#15803d', name: 'quote-panel' }))
  // gold quote mark at the panel's top left
  objs.push(T(f, '“', { x: 84 * s, y: 196 * s, w: 200 * s, size: 120 * s, weight: 900, color: '#d4a017', font: c.font, name: 'quote-mark' }))
  // text inside the panel: yellow first line, white remaining lines
  objs.push(T(f, c.headline, { x: 90 * s, y: 340 * s, w: 616 * s, size: 46 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.3, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: 90 * s, y: 490 * s, w: 616 * s, size: 34 * s, weight: 700, color: '#ffffff', font: c.font, lh: 1.35, name: 'subtitle' }))
  // thin gold divider + small yellow attribution line near the panel bottom
  objs.push(R(f, { x: 90 * s, y: 720 * s, w: 120 * s, h: 4, fill: '#d4a017', name: 'gold-divider' }))
  objs.push(T(f, '— ' + (c.logoText || 'SP Card Maker'), { x: 90 * s, y: 744 * s, w: 616 * s, size: 24 * s, weight: 600, color: '#fde68a', font: c.font, name: 'attribution' }))
  // misty field + large silhouette bust overlapping the panel's lower-right edge
  objs.push(gradRect(f, { x: 600 * s, y: 800 * s, w: 480 * s, h: 550 * s, radial: true, stops: [[0, 'rgba(148,163,148,0.28)'], [0.6, 'rgba(148,163,148,0.10)'], [1, 'rgba(148,163,148,0)']], name: 'mist-field' }))
  objs.push(...bust(f, 840 * s, 920 * s, 115 * s, 1350 * s, 240 * s, 260 * s, '#111827'))
  // body text under the panel, then date + website at the bottom left
  objs.push(T(f, c.body, { x: pad, y: 880 * s, w: 520 * s, size: 28 * s, weight: 500, color: '#374151', font: c.font, lh: 1.4, name: 'body' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: pad, y: 1180 * s, w: 520 * s, size: 24 * s, weight: 600, color: '#4b5563', font: c.font, name: 'dateText' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1230 * s, w: 520 * s, size: 24 * s, weight: 700, color: '#15803d', font: c.font, name: 'siteText' }))
  return objs
}

async function tplRallyRed(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // faint map-like shapes
  objs.push(new f.Ellipse({ left: 80 * s, top: 120 * s, rx: 130 * s, ry: 70 * s, fill: '#f1f5f9', name: 'map-shape' }))
  objs.push(new f.Ellipse({ left: 820 * s, top: 220 * s, rx: 150 * s, ry: 80 * s, fill: '#f1f5f9', name: 'map-shape' }))
  objs.push(new f.Ellipse({ left: 620 * s, top: 1050 * s, rx: 170 * s, ry: 60 * s, fill: '#f1f5f9', name: 'map-shape' }))
  // small flag at the top right
  objs.push(R(f, { x: 1010 * s, y: 56 * s, w: 5 * s, h: 64 * s, fill: '#16a34a', name: 'flag-pole' }))
  objs.push(new f.Polygon([{ x: 47 * s, y: 0 }, { x: 0, y: 14 * s }, { x: 47 * s, y: 28 * s }], { left: 968 * s, top: 56 * s, fill: '#dc2626', name: 'flag' }))
  // small logo top-left
  objs.push(...await logoObjects(f, c, { x: pad, y: 48 * s, maxW: 300 * (W / 1080), maxH: 56 * s, color: '#166534', size: 32 * s }))
  // two small centred lines in the upper area: black, then red
  objs.push(T(f, c.subtitle || '', { x: pad, y: 150 * s, w: W - pad * 2, size: 30 * s, weight: 700, color: '#111827', font: c.font, lh: 1.3, align: 'center', name: 'subtitle' }))
  objs.push(T(f, badgeText(c), { x: pad, y: 200 * s, w: W - pad * 2, size: 28 * s, weight: 700, color: '#dc2626', font: c.font, lh: 1.3, align: 'center', name: 'categoryText' }))
  // very large bold red headline with a white outline and shadow
  objs.push(T(f, c.headline, { x: pad, y: 330 * s, w: W - pad * 2, size: 92 * s, weight: 900, color: '#dc2626', font: c.font, lh: 1.2, align: 'center', stroke: '#ffffff', strokeWidth: 4, shadow: new f.Shadow({ color: 'rgba(0,0,0,0.35)', blur: 10, offsetX: 5, offsetY: 8 }), name: 'headline' }))
  // two centred pill bars: green on top, red below, each with an icon
  objs.push(R(f, { x: 190 * s, y: 640 * s, w: 700 * s, h: 72 * s, rx: 36 * s, fill: '#16a34a', name: 'pill-green' }))
  objs.push(...clockIcon(f, 232 * s, 676 * s, 14 * s, '#ffffff'))
  objs.push(T(f, c.dateText || '', { x: 272 * s, y: 660 * s, w: 560 * s, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'pill-date' }))
  objs.push(R(f, { x: 190 * s, y: 736 * s, w: 700 * s, h: 72 * s, rx: 36 * s, fill: '#dc2626', name: 'pill-red' }))
  objs.push(new f.Circle({ left: 232 * s - 14 * s, top: 772 * s - 14 * s, radius: 14 * s, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', strokeWidth: 3 * s, name: 'pill-icon-ring' }))
  objs.push(new f.Circle({ left: 232 * s - 5 * s, top: 772 * s - 5 * s, radius: 5 * s, fill: '#ffffff', name: 'pill-icon-dot' }))
  objs.push(T(f, badgeText(c), { x: 272 * s, y: 756 * s, w: 560 * s, size: 26 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'pill-category' }))
  // centred location line with a pin icon
  const locLabel = 'ঢাকা, বাংলাদেশ'
  const locW = Math.ceil(measureText(locLabel, `700 ${28 * s}px Hind Siliguri`))
  const locX = (W - (locW + 40 * s)) / 2
  objs.push(...pinIcon(f, locX + 12 * s, 876 * s, s, '#111827'))
  objs.push(T(f, locLabel, { x: locX + 40 * s, y: 860 * s, w: locW + 10, size: 28 * s, weight: 700, color: '#111827', font: c.font, name: 'locationText' }))
  objs.push(T(f, c.body, { x: pad + 120 * s, y: 940 * s, w: W - pad * 2 - 240 * s, size: 28 * s, weight: 500, color: '#374151', font: c.font, lh: 1.4, align: 'center', name: 'body' }))
  // thick green strip across the very bottom with the website line
  objs.push(R(f, { x: 0, y: 1260 * s, w: W, h: 90 * s, fill: '#16a34a', name: 'bottom-strip' }))
  objs.push(T(f, c.siteUrl, { x: pad, y: 1288 * s, w: W - pad * 2, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, align: 'center', name: 'siteText' }))
  return objs
}

async function tplMarbleComment(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [R(f, { x: 0, y: 0, w: W, h: H, fill: '#ffffff', name: 'bg' })]
  // marble veins: thin light-grey diagonal + horizontal lines
  // (negative angles: rotation is around left/top, so a negative angle
  // swings the long rect down-right across the canvas)
  for (let i = 0; i < 4; i++) {
    objs.push(R(f, { x: -60 * s + i * 300 * s, y: -120 * s, w: 3, h: 1700 * s, fill: '#e5e7eb', opacity: 0.8, angle: -(14 + i * 5), name: 'marble-vein' }))
  }
  objs.push(R(f, { x: -100 * s, y: 980 * s, w: 1300 * s, h: 3, fill: '#e5e7eb', opacity: 0.6, angle: -3, name: 'marble-vein' }))
  // faint dotted pattern in the top-left of the marble area below the photo
  for (let dx = 0; dx < 8; dx++) {
    for (let dy = 0; dy < 3; dy++) {
      objs.push(new f.Circle({ left: 44 * s + dx * 28 * s - 3 * s, top: 600 * s + dy * 28 * s - 3 * s, radius: 3 * s, fill: '#d1d5db', name: 'marble-dot' }))
    }
  }
  // full-width photo across the upper two-fifths
  objs.push(...await photoObjects(f, c, { x: 0, y: 0, w: W, h: 520 * s }))
  // small blue circular logo element cropped at the photo's top-left corner
  objs.push(new f.Circle({ left: -25 * s, top: -25 * s, radius: 55 * s, fill: '#2563eb', name: 'logo-circle' }))
  objs.push(T(f, 'SP', { x: -25 * s, y: 6 * s, w: 110 * s, size: 40 * s, weight: 900, color: '#ffffff', font: c.font, align: 'center', name: 'logo-initials' }))
  // small red pill chip centred below the photo, then the blue headline
  const pillLabel = badgeText(c)
  objs.push(buildBadge(f, pillLabel, { x: (W - centerBadgeWidth(pillLabel, 26 * s)) / 2, y: 556 * s, bg: '#dc2626', size: 26 * s, h: 52 * s }))
  objs.push(T(f, c.headline, { x: pad, y: 640 * s, w: W - pad * 2, size: 60 * s, weight: 800, color: '#1d4ed8', font: c.font, lh: 1.25, align: 'center', name: 'headline' }))
  objs.push(T(f, c.body, { x: pad + 120 * s, y: 820 * s, w: W - pad * 2 - 240 * s, size: 28 * s, weight: 500, color: '#475569', font: c.font, lh: 1.4, align: 'center', name: 'body' }))
  // blue strip across the bottom with centred website text + small icons
  objs.push(R(f, { x: 0, y: 1250 * s, w: W, h: 100 * s, fill: '#1d4ed8', name: 'bottom-strip' }))
  const fSize = 24 * s
  const dw = Math.ceil(measureText(c.dateText || '', `600 ${fSize}px Hind Siliguri`))
  const sw = Math.ceil(measureText(c.siteUrl, `600 ${fSize}px Hind Siliguri`))
  const total = dw + 36 * s + sw
  const startX = (W - total) / 2
  objs.push(new f.Circle({ left: startX - 40 * s, top: 1291 * s - 6 * s, radius: 6 * s, fill: '#ffffff', name: 'social-dot' }))
  if (c.showDate) objs.push(T(f, c.dateText, { x: startX, y: 1285 * s, w: dw + 8, size: fSize, weight: 600, color: '#ffffff', font: c.font, name: 'dateText' }))
  objs.push(R(f, { x: startX + dw + 16 * s, y: 1283 * s, w: 2, h: 30 * s, fill: '#93c5fd', name: 'footer-divider' }))
  objs.push(T(f, c.siteUrl, { x: startX + dw + 36 * s, y: 1285 * s, w: sw + 8, size: fSize, weight: 600, color: '#ffffff', font: c.font, name: 'siteText' }))
  objs.push(new f.Circle({ left: startX + total + 34 * s, top: 1291 * s - 6 * s, radius: 6 * s, fill: '#ffffff', name: 'social-dot' }))
  return objs
}

async function tplRedBreakingPlain(f, c, W, H, s) {
  const pad = 48 * (W / 1080)
  const objs = [gradRect(f, { x: 0, y: 0, w: W, h: H, radial: true, stops: [[0, '#dc2626'], [1, '#7f1d1d']], name: 'bg' })]
  // small white rounded logo block top-left
  objs.push(R(f, { x: pad, y: 48 * s, w: 320 * s, h: 64 * s, rx: 14 * s, fill: '#ffffff', name: 'logo-block' }))
  objs.push(T(f, c.logoText || 'SP Card Maker', { x: pad, y: 48 * s + 14 * s, w: 320 * s, size: 30 * s, weight: 800, color: '#991b1b', font: c.font, align: 'center', name: 'logoText' }))
  // stacked label badge upper left: white rect over a yellow rect, offset
  const badgeKids = [
    new f.Rect({ left: 0, top: 14 * s, width: 260 * s, height: 64 * s, fill: '#facc15' }),
    new f.Rect({ left: 16 * s, top: 0, width: 260 * s, height: 64 * s, fill: '#ffffff' }),
    T(f, badgeText(c), { x: 16 * s, y: 12 * s, w: 260 * s, size: 30 * s, weight: 800, color: '#991b1b', font: c.font, align: 'center', name: 'categoryText' }),
  ]
  objs.push(new f.Group(badgeKids, { left: pad, top: 170 * s, name: 'stacked-badge' }))
  // large headline toward the left: white first lines, yellow third line
  objs.push(T(f, c.headline, { x: pad, y: 300 * s, w: W - pad * 2, size: 64 * s, weight: 800, color: '#ffffff', font: c.font, lh: 1.25, name: 'headline' }))
  objs.push(T(f, c.subtitle || c.body, { x: pad, y: 490 * s, w: W - pad * 2, size: 48 * s, weight: 800, color: '#facc15', font: c.font, lh: 1.3, name: 'subtitle' }))
  objs.push(T(f, c.body, { x: pad, y: 700 * s, w: W - pad * 2 - 160 * s, size: 28 * s, weight: 500, color: '#fecaca', font: c.font, lh: 1.4, name: 'body' }))
  // small white date/time line with a tiny clock icon, lower area
  objs.push(...clockIcon(f, pad + 14 * s, 1014 * s, 14 * s, '#ffffff'))
  objs.push(T(f, c.dateText || '', { x: pad + 40 * s, y: 1000 * s, w: 700 * s, size: 26 * s, weight: 600, color: '#ffffff', font: c.font, name: 'dateText' }))
  // footer: yellow angular chip bottom-left + black strip with website text
  objs.push(R(f, { x: 0, y: 1260 * s, w: W, h: 90 * s, fill: '#111827', name: 'bottom-strip' }))
  objs.push(new f.Polygon([{ x: 0, y: 0 }, { x: 240 * s, y: 0 }, { x: 190 * s, y: 90 * s }, { x: 0, y: 90 * s }], { left: 0, top: 1260 * s, fill: '#facc15', name: 'footer-chip' }))
  objs.push(T(f, c.category || 'জাতীয়', { x: 16 * s, y: 1290 * s, w: 170 * s, size: 24 * s, weight: 800, color: '#111827', font: c.font, align: 'center', name: 'chip-text' }))
  objs.push(T(f, c.siteUrl, { x: W * 0.5, y: 1290 * s, w: W * 0.5 - pad, size: 24 * s, weight: 700, color: '#ffffff', font: c.font, align: 'right', name: 'siteText' }))
  return objs
}

export async function buildTemplateScene(f, tplId, content, W, H) {
  const s = Math.min(W / 1080, H / 1350)
  const c = { ...content, dateText: content.dateText || bnToday() }
  const build = BUILDERS[tplId] || BUILDERS[1]
  const objs = await build(f, c, W, H, s)
  if (c.showWatermark && c.watermark) {
    objs.push(T(f, c.watermark, {
      x: 0, y: H / 2 - 60 * s, w: W, size: 120 * s, weight: 800,
      color: '#94a3b8', align: 'center', opacity: 0.18, angle: -28, name: 'watermark',
    }))
  }
  return objs
}
