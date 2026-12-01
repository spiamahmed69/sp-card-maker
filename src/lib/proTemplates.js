// Pro News Card templates — 40 genuinely different professional designs.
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

// ---------- the 40 template builders ----------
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

// Build a full scene for a template. Adds the watermark on top when enabled.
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
