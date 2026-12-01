// Pro News Card templates — 10 genuinely different professional designs.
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

// ---------- the 10 template builders ----------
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
