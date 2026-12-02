// Professional News Card Editor — Fabric.js canvas editor.
// Client-only: fabric is loaded with a dynamic import inside useEffect,
// so the SSR/prerender build never executes it.
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  PRO_TEMPLATES, DEFAULT_PRO_CONTENT, buildTemplateScene, buildBadge,
  photoObjects, logoObjects, bnToday,
} from '../lib/proTemplates.js'
import { newsStore } from '../lib/editorStore.js'
import NewsLinkImporter from './NewsLinkImporter.jsx'

const FORMATS = [
  { id: 'portrait', label: '১০৮০ × ১৩৫০', sub: '৪:৫ পোর্ট্রেট', w: 1080, h: 1350 },
  { id: 'square', label: '১০৮০ × ১০৮০', sub: '১:১ বর্গ', w: 1080, h: 1080 },
  { id: 'landscape', label: '১৯২০ × ১০৮০', sub: '১৬:৯ ল্যান্ডস্কেপ', w: 1920, h: 1080 },
]
const FONTS = [
  { id: 'Hind Siliguri', label: 'হিন্দ শিলিগুড়ি' },
  { id: 'Noto Sans Bengali', label: 'নোটো স্যান্স বাংলা' },
  { id: 'Noto Serif Bengali', label: 'নোটো সেরিফ বাংলা' },
  { id: 'Baloo Da 2', label: 'বালু দা ২' },
]
const CATEGORIES = ['জাতীয়', 'আন্তর্জাতিক', 'রাজনীতি', 'খেলাধুলা', 'প্রযুক্তি', 'শিক্ষা', 'ব্যবসা', 'স্বাস্থ্য', 'বিনোদন']
const JSON_PROPS = ['name', 'photoArea', 'logoArea', 'badgeSpec', 'baseScale', 'overlayStops']
// Which field feeds the footer "siteText" object in each template.
const SITE_TEXT_FIELD = { 1: 'siteUrl', 2: 'siteName', 3: 'source', 4: 'siteName', 5: 'siteUrl', 6: 'siteUrl', 7: 'siteName', 8: 'siteUrl', 9: 'siteUrl', 10: 'siteUrl', 11: 'siteUrl', 12: 'siteUrl', 13: 'siteUrl', 14: 'siteUrl', 15: 'siteUrl', 16: 'siteUrl', 17: 'siteUrl', 18: 'siteUrl', 19: 'siteUrl', 20: 'siteUrl', 21: 'siteUrl', 22: 'siteUrl', 23: 'siteUrl', 24: 'siteUrl', 25: 'siteUrl', 26: 'siteUrl', 27: 'siteUrl', 28: 'siteUrl', 29: 'siteUrl', 30: 'siteUrl', 31: 'siteUrl', 32: 'siteUrl', 33: 'siteUrl', 34: 'siteName', 35: 'siteUrl', 36: 'siteUrl', 37: 'source', 38: 'siteUrl', 39: 'siteUrl', 40: 'siteUrl', 41: 'siteUrl', 42: 'siteUrl', 43: 'siteUrl', 44: 'siteUrl', 45: 'siteUrl', 46: 'siteUrl', 47: 'siteUrl', 48: 'siteUrl', 49: 'siteUrl', 50: 'siteUrl', 51: 'siteUrl', 52: 'siteUrl', 53: 'siteUrl', 54: 'siteUrl', 55: 'siteUrl', 56: 'siteUrl', 57: 'siteUrl', 58: 'siteUrl', 59: 'siteUrl', 60: 'siteUrl', 61: 'siteUrl', 62: 'siteUrl', 63: 'siteUrl', 64: 'siteUrl', 65: 'siteUrl', 66: 'siteUrl', 67: 'siteUrl', 68: 'siteUrl', 69: 'siteUrl', 70: 'siteUrl', 71: 'siteUrl', 72: 'siteUrl', 73: 'siteUrl', 74: 'siteUrl', 75: 'siteUrl', 76: 'siteUrl', 77: 'siteUrl', 78: 'siteUrl', 79: 'siteUrl', 80: 'siteUrl', 81: 'siteUrl', 82: 'siteUrl', 83: 'siteUrl', 84: 'siteUrl', 85: 'siteUrl', 86: 'siteUrl', 87: 'siteUrl', 88: 'siteUrl', 89: 'siteUrl', 90: 'siteUrl', 91: 'siteUrl', 92: 'siteUrl', 93: 'siteUrl', 94: 'siteUrl', 95: 'siteUrl', 96: 'siteUrl', 97: 'siteUrl', 98: 'siteUrl', 99: 'siteUrl', 100: 'siteUrl', 101: 'siteUrl', 102: 'siteUrl', 103: 'siteUrl', 104: 'siteUrl', 105: 'siteUrl', 106: 'siteUrl', 107: 'siteUrl', 108: 'siteUrl', 109: 'siteUrl', 110: 'siteUrl', 111: 'siteUrl', 112: 'siteUrl', 113: 'siteUrl', 114: 'siteUrl', 115: 'siteUrl', 116: 'siteUrl', 117: 'siteUrl', 118: 'siteUrl', 119: 'siteUrl', 120: 'siteUrl' }

async function ensureFonts() {
  if (typeof document === 'undefined') return
  try {
    await Promise.all([
      document.fonts.load('400 40px "Hind Siliguri"'),
      document.fonts.load('700 60px "Hind Siliguri"'),
      document.fonts.load('800 60px "Hind Siliguri"'),
      document.fonts.load('700 60px "Noto Sans Bengali"'),
      document.fonts.load('900 60px "Noto Serif Bengali"'),
      document.fonts.load('700 60px "Baloo Da 2"'),
      document.fonts.ready,
    ])
  } catch { /* fonts fall back gracefully */ }
}

function imgElToDataURL(imgEl) {
  try {
    const c = document.createElement('canvas')
    c.width = imgEl.naturalWidth || imgEl.width || 800
    c.height = imgEl.naturalHeight || imgEl.height || 600
    c.getContext('2d').drawImage(imgEl, 0, 0)
    return c.toDataURL('image/png')
  } catch { return null }
}

// Thumbnail snapshots are cached per template id, so each thumb is built
// once and then shown as a plain image — the page never holds 120 live
// Fabric canvases at once (that hung low-end phones on the editor page).
const thumbCache = new Map()

// Small live thumbnail of a template, rendered with the real builder.
function TemplateThumb({ tpl, active, onClick }) {
  const ref = useRef(null)
  const boxRef = useRef(null)
  const [img, setImg] = useState(() => thumbCache.get(tpl.id) || null)
  useEffect(() => {
    if (thumbCache.has(tpl.id)) { setImg(thumbCache.get(tpl.id)); return }
    let dead = false
    let cnv = null
    let observer = null
    const render = async () => {
      const f = await import('fabric')
      if (dead || !ref.current) return
      await ensureFonts()
      if (dead || !ref.current) return
      cnv = new f.StaticCanvas(ref.current, { width: 216, height: 270, renderOnAddRemove: false })
      const sample = { ...DEFAULT_PRO_CONTENT, headline: 'শিরোনাম এখানে', subtitle: '', body: '', dateText: bnToday() }
      const objs = await buildTemplateScene(f, tpl.id, sample, 216, 270)
      if (dead) return
      objs.forEach((o) => cnv.add(o))
      cnv.renderAll()
      // Snapshot to a plain image and free the Fabric canvas — the thumb
      // stays visible as an <img> while the canvas is gone.
      try {
        const url = cnv.toDataURL('image/png')
        thumbCache.set(tpl.id, url)
        if (!dead) setImg(url)
      } catch { /* keep the live canvas if the snapshot fails */ }
      if (!dead) { try { cnv.dispose() } catch { /* noop */ } cnv = null }
    }
    if (typeof IntersectionObserver === 'undefined' || !boxRef.current) {
      render()
    } else {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect()
          observer = null
          render()
        }
      }, { rootMargin: '300px' })
      observer.observe(boxRef.current)
    }
    return () => { dead = true; observer?.disconnect(); try { cnv?.dispose() } catch { /* noop */ } }
  }, [tpl.id])
  return (
    <button type="button" ref={boxRef} onClick={onClick} className={`text-left rounded-2xl overflow-hidden border-2 transition ${active ? 'border-[#0a6c2e] shadow-lg' : 'border-slate-200 hover:border-[#0a6c2e]/50'}`}>
      {img
        ? <img src={img} alt={tpl.name} className="block w-full h-auto bg-slate-100" />
        : <canvas ref={ref} width={216} height={270} className="block w-full h-auto bg-slate-100" />}
      <span className="block px-2 py-1.5 text-xs font-bold leading-tight">{tpl.name}</span>
    </button>
  )
}

export default function ProNewsEditor() {
  const [params] = useSearchParams()
  const canvasElRef = useRef(null)
  const fabricRef = useRef(null)
  const canvasRef = useRef(null)
  const photoInputRef = useRef(null)
  const logoInputRef = useRef(null)
  const contentRef = useRef({ ...DEFAULT_PRO_CONTENT, dateText: bnToday() })
  const tplRef = useRef(1)
  const formatRef = useRef('portrait')
  const historyRef = useRef({ past: [], future: [] })
  const suppressRef = useRef(false)
  const histTimerRef = useRef(null)
  const buildSeqRef = useRef(0)

  const [ready, setReady] = useState(false)
  const [tplId, setTplId] = useState(() => {
    const t = parseInt(params.get('tpl') || '1', 10)
    return PRO_TEMPLATES.some((x) => x.id === t) ? t : 1
  })
  const [formatId, setFormatId] = useState('portrait')
  const [content, setContent] = useState(contentRef.current)
  const [layers, setLayers] = useState([])
  const [sel, setSel] = useState(null)
  const [tab, setTab] = useState('template')
  const [msg, setMsg] = useState('')
  // Sticky preview: on small screens the card shrinks to a small preview
  // once the user scrolls down to browse templates, so the card stays
  // visible at the top while the template list scrolls underneath it.
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 160 && window.innerWidth < 1024)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  const [busy, setBusy] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [photoZoom, setPhotoZoomState] = useState(1)

  const tpl = PRO_TEMPLATES.find((t) => t.id === tplId) || PRO_TEMPLATES[0]
  const format = FORMATS.find((f) => f.id === formatId) || FORMATS[0]
  tplRef.current = tplId
  formatRef.current = formatId

  // ---------- canvas plumbing ----------

  // Responsive display: Fabric's setDimensions() sizes the
  // .canvas-container wrapper to 1080px too. Resizing only the two canvas
  // elements leaves that wrapper at full size, so the outer
  // overflow-hidden box clips the card and anything low on it (headline,
  // footer) is never seen. cssOnly resizes lower + upper + wrapper
  // together; the backstore stays at full export size.
  function styleCanvas() {
    const cv = canvasRef.current
    if (!cv) return
    cv.setDimensions({ width: '100%', height: 'auto' }, { cssOnly: true })
  }

  function syncLayers() {
    const cv = canvasRef.current
    if (!cv) return
    const active = cv.getActiveObject()
    const list = cv.getObjects().map((o, i) => ({
      idx: i, name: o.name || o.type, type: o.type,
      visible: o.visible !== false, locked: o.selectable === false, active: o === active,
    }))
    setLayers(list.slice().reverse())
  }

  function pushHistory() {
    const cv = canvasRef.current
    if (!cv || suppressRef.current) return
    try {
      // Fabric v6: canvas.toJSON() takes NO arguments — extra props are
      // silently dropped. toObject(JSON_PROPS) is what keeps name,
      // photoArea, baseScale, badgeSpec and overlayStops, so after an
      // undo the headline/photo/badge can still be found by name.
      const json = JSON.stringify(cv.toObject(JSON_PROPS))
      const h = historyRef.current
      if (h.past[h.past.length - 1] === json) return
      h.past.push(json)
      if (h.past.length > 15) h.past.shift()
      h.future = []
    } catch { /* ignore */ }
  }

  function scheduleHistory() {
    clearTimeout(histTimerRef.current)
    histTimerRef.current = setTimeout(pushHistory, 500)
  }

  function cropPercents(o) {
    try {
      const orig = o.getOriginalSize()
      const wPct = Math.round((o.width / orig.width) * 100)
      const hPct = Math.round((o.height / orig.height) * 100)
      const xPct = orig.width > o.width ? Math.round(((o.cropX || 0) / (orig.width - o.width)) * 100) : 0
      const yPct = orig.height > o.height ? Math.round(((o.cropY || 0) / (orig.height - o.height)) * 100) : 0
      return { cropX: xPct, cropY: yPct, cropW: wPct, cropH: hPct }
    } catch { return { cropX: 0, cropY: 0, cropW: 100, cropH: 100 } }
  }

  function snapshotSel() {
    const cv = canvasRef.current
    if (!cv) return
    const o = cv.getActiveObject()
    if (!o) { setSel(null); return }
    const snap = {
      name: o.name, type: o.type,
      left: Math.round(o.left || 0), top: Math.round(o.top || 0),
      angle: Math.round(o.angle || 0), opacity: o.opacity ?? 1,
    }
    if (o.type === 'textbox') {
      Object.assign(snap, {
        text: o.text, fontFamily: o.fontFamily, fontSize: o.fontSize, fontWeight: o.fontWeight,
        fill: typeof o.fill === 'string' ? o.fill : '#000000',
        textAlign: o.textAlign, lineHeight: o.lineHeight, charSpacing: o.charSpacing || 0,
        hasShadow: !!o.shadow, shadowColor: o.shadow?.color || '#000000',
        stroke: o.stroke || '', strokeWidth: o.strokeWidth || 0,
      })
    }
    if (o.type === 'image') {
      const flt = (t) => o.filters?.find((x) => x.type === t)
      Object.assign(snap, {
        brightness: flt('Brightness')?.brightness ?? 0,
        contrast: flt('Contrast')?.contrast ?? 0,
        saturation: flt('Saturation')?.saturation ?? 0,
        blur: flt('Blur')?.blur ?? 0,
        zoom: o.baseScale ? +(o.scaleX / o.baseScale).toFixed(2) : 1,
        ...cropPercents(o),
      })
      // Keep the always-visible photo zoom slider in sync when the photo
      // is scaled by dragging its corners on the canvas.
      if (o.name === 'photo') setPhotoZoomState(o.baseScale ? +(o.scaleX / o.baseScale).toFixed(2) : 1)
    }
    if (o.type === 'rect' && typeof o.fill === 'string') snap.fill = o.fill
    if (o.name === 'overlay' && o.overlayStops) snap.overlayStops = o.overlayStops
    setSel(snap)
  }

  function onSelChange() { snapshotSel(); syncLayers() }

  async function rebuildScene(push = true) {
    const f = fabricRef.current, cv = canvasRef.current
    if (!f || !cv) return
    const seq = ++buildSeqRef.current
    const fmt = FORMATS.find((x) => x.id === formatRef.current)
    suppressRef.current = true
    cv.setDimensions({ width: fmt.w, height: fmt.h })
    styleCanvas()
    cv.clear()
    cv.discardActiveObject()
    const objs = await buildTemplateScene(f, tplRef.current, contentRef.current, fmt.w, fmt.h)
    if (seq !== buildSeqRef.current) return // a newer rebuild started
    objs.forEach((o) => cv.add(o))
    cv.renderAll()
    suppressRef.current = false
    setSel(null)
    syncLayers()
    if (push) pushHistory()
  }

  async function initFromNewsStore() {
    const next = { ...contentRef.current }
    if (newsStore.headline) next.headline = newsStore.headline
    if (newsStore.body) next.body = newsStore.body
    if (newsStore.category) next.category = newsStore.category
    if (newsStore.logoText) next.logoText = newsStore.logoText
    if (newsStore.photo) { const u = imgElToDataURL(newsStore.photo); if (u) next.photoUrl = u }
    if (newsStore.logoImg) { const u = imgElToDataURL(newsStore.logoImg); if (u) next.logoUrl = u }
    next.dateText = bnToday()
    contentRef.current = next
    setContent(next)
  }

  // Mount the canvas once (client only).
  useEffect(() => {
    let dead = false
    ;(async () => {
      const f = await import('fabric')
      if (dead) return
      fabricRef.current = f
      f.Object.prototype.cornerColor = '#0a6c2e'
      f.Object.prototype.borderColor = '#0a6c2e'
      f.Object.prototype.cornerSize = 16
      f.Object.prototype.transparentCorners = false
      await ensureFonts()
      if (dead || !canvasElRef.current) return
      const cv = new f.Canvas(canvasElRef.current, {
        preserveObjectStacking: true, selection: false, stopContextMenu: true, controlsAboveOverlay: true,
      })
      canvasRef.current = cv
      cv.on('selection:created', onSelChange)
      cv.on('selection:updated', onSelChange)
      cv.on('selection:cleared', onSelChange)
      cv.on('object:modified', () => { syncLayers(); pushHistory() })
      cv.on('object:added', () => { if (!suppressRef.current) syncLayers() })
      cv.on('object:removed', () => { if (!suppressRef.current) syncLayers() })
      cv.on('mouse:down', (e) => {
        const t = e.target
        if (t && typeof t.name === 'string' && t.name.startsWith('photo-')) photoInputRef.current?.click()
      })
      await initFromNewsStore()
      if (dead) return
      await rebuildScene(false)
      pushHistory()
      setReady(true)
    })()
    return () => {
      dead = true
      try { canvasRef.current?.dispose() } catch { /* noop */ }
      canvasRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ---------- template / format ----------

  function changeTemplate(id) {
    if (id === tplRef.current) return
    tplRef.current = id
    setTplId(id)
    setMsg('টেমপ্লেট বদলানো হয়েছে — শিরোনাম, লেখা, ছবি ও লোগো ঠিক আছে।')
    rebuildScene()
  }

  function changeFormat(id) {
    if (id === formatRef.current) return
    formatRef.current = id
    setFormatId(id)
    setMsg('সাইজ বদলানো হয়েছে — লেখা ও ছবি ঠিক আছে, হাতে সরানো অবস্থান আবার সাজানো হয়েছে।')
    rebuildScene()
  }

  // ---------- undo / redo ----------

  async function undo() {
    const h = historyRef.current, cv = canvasRef.current
    if (!cv || h.past.length < 2) return
    suppressRef.current = true
    h.future.push(h.past.pop())
    await cv.loadFromJSON(h.past[h.past.length - 1])
    styleCanvas()
    cv.renderAll()
    suppressRef.current = false
    setSel(null); syncLayers()
  }

  async function redo() {
    const h = historyRef.current, cv = canvasRef.current
    if (!cv || !h.future.length) return
    suppressRef.current = true
    const s = h.future.pop()
    h.past.push(s)
    await cv.loadFromJSON(s)
    styleCanvas()
    cv.renderAll()
    suppressRef.current = false
    setSel(null); syncLayers()
  }

  // ---------- content (in-place, keeps drag positions) ----------

  function refreshBadge() {
    const cv = canvasRef.current, f = fabricRef.current
    if (!cv || !f) return
    const g = cv.getObjects().find((o) => o.name === 'categoryBadge')
    if (!g || !g.badgeSpec) return
    const c = contentRef.current
    const label = tplRef.current === 9 ? 'খেলাধুলা' : (c.breaking ? 'ব্রেকিং নিউজ' : (c.category || 'জাতীয়'))
    const spec = { ...g.badgeSpec }
    if (c.breaking) { spec.bg = '#dc2626'; spec.fg = '#ffffff' }
    else { spec.bg = spec.baseBg || spec.bg }
    const idx = cv.getObjects().indexOf(g)
    cv.remove(g)
    // Fabric v6: insertAt(index, ...objects) — object first was the v5 order.
    cv.insertAt(Math.max(0, idx), buildBadge(f, label, spec))
    cv.renderAll()
  }

  function updateContent(patch, opts = {}) {
    const next = { ...contentRef.current, ...patch }
    contentRef.current = next
    setContent(next)
    const cv = canvasRef.current
    if (!cv) return
    const byName = (n) => cv.getObjects().find((o) => o.name === n)
    const has = (k) => patch[k] !== undefined
    if (has('headline')) { const o = byName('headline'); if (o) o.set('text', next.headline) }
    if (has('subtitle')) { const o = byName('subtitle'); if (o) o.set('text', next.subtitle || next.body) }
    if (has('body')) {
      const o = byName('body'); if (o) o.set('text', next.body)
      const s = byName('subtitle'); if (s && !next.subtitle) s.set('text', next.body)
    }
    if (has('dateText')) { const o = byName('dateText'); if (o) o.set('text', next.dateText) }
    if (has('showDate')) { const o = byName('dateText'); if (o) o.set('visible', !!next.showDate) }
    if (has('logoText')) { const o = byName('logoText'); if (o) o.set('text', next.logoText) }
    if (has('siteName') || has('siteUrl')) {
      const st = byName('siteText')
      if (st) {
        const field = SITE_TEXT_FIELD[tplRef.current]
        st.set('text', field === 'source' ? `সূত্র: ${next.siteUrl}` : field === 'siteName' ? next.siteName : next.siteUrl)
      }
      const su = byName('siteUrlText'); if (su) su.set('text', next.siteUrl)
    }
    if (has('category') || has('breaking')) {
      const bt = byName('bandText'); if (bt) bt.set('text', next.breaking ? '● ব্রেকিং নিউজ' : `● ${next.category || 'জাতীয়'}`)
      const ct = byName('categoryText'); if (ct) ct.set('text', (next.category || 'জাতীয়').toUpperCase())
      refreshBadge()
    }
    if (has('font')) {
      cv.getObjects().forEach((o) => {
        if (o.type === 'textbox' && ['headline', 'body', 'subtitle', 'dateText', 'siteText', 'siteUrlText', 'categoryText'].includes(o.name)) o.set('fontFamily', next.font)
      })
    }
    if (has('showWatermark')) {
      const w = byName('watermark')
      if (w) w.set('visible', !!next.showWatermark)
      else if (next.showWatermark) { rebuildScene(); return }
    }
    if (has('watermark')) { const w = byName('watermark'); if (w) w.set('text', next.watermark) }
    cv.renderAll()
    if (cv.getActiveObject()) snapshotSel()
    if (opts.push) scheduleHistory()
  }

  // Sync back from the shared news store (news-link auto-fill).
  async function syncFromStore() {
    const patch = {}
    if (newsStore.headline) patch.headline = newsStore.headline
    if (newsStore.body) patch.body = newsStore.body
    if (newsStore.category) patch.category = newsStore.category
    if (newsStore.logoText) patch.logoText = newsStore.logoText
    updateContent(patch)
    if (newsStore.photo) { const u = imgElToDataURL(newsStore.photo); if (u) await replacePhoto(u) }
    if (newsStore.logoImg) { const u = imgElToDataURL(newsStore.logoImg); if (u) await replaceLogo(u) }
    setMsg('লিংক থেকে আনা খবর কার্ডে বসানো হয়েছে।')
  }

  // ---------- photo / logo replace (keeps the template's photo area) ----------

  async function replacePhoto(dataUrl) {
    const f = fabricRef.current, cv = canvasRef.current
    if (!f || !cv) return
    contentRef.current = { ...contentRef.current, photoUrl: dataUrl }
    setContent(contentRef.current)
    const fmt = FORMATS.find((x) => x.id === formatRef.current)
    const old = cv.getObjects().find((o) => o.name === 'photo')
    const area = old?.photoArea || { x: 0, y: 0, w: fmt.w, h: fmt.h }
    const oldIdx = old ? cv.getObjects().indexOf(old) : 1
    cv.getObjects().filter((o) => o.name === 'photo' || o.name === 'photo-placeholder' || o.name === 'photo-label').forEach((o) => cv.remove(o))
    const objs = await photoObjects(f, contentRef.current, area)
    // Fabric v6: insertAt(index, ...objects) — object first was the v5 order.
    objs.forEach((o, i) => cv.insertAt(Math.min(oldIdx + i, cv.getObjects().length), o))
    cv.renderAll(); syncLayers(); pushHistory()
    setPhotoZoomState(1)
    setMsg('ছবি যোগ হয়েছে — টেনে সরান, জুম করুন, ফিল্টার বদলান।')
  }

  async function replaceLogo(dataUrl) {
    const f = fabricRef.current, cv = canvasRef.current
    if (!f || !cv) return
    contentRef.current = { ...contentRef.current, logoUrl: dataUrl }
    setContent(contentRef.current)
    const old = cv.getObjects().find((o) => o.name === 'logoImg' || o.name === 'logoText')
    const area = old?.logoArea || { x: 48, y: 48, maxW: 300, maxH: 80 }
    const oldIdx = old ? cv.getObjects().indexOf(old) : 2
    if (old) cv.remove(old)
    const objs = await logoObjects(f, contentRef.current, area)
    // Fabric v6: insertAt(index, ...objects) — object first was the v5 order.
    objs.forEach((o, i) => cv.insertAt(Math.min(oldIdx + i, cv.getObjects().length), o))
    cv.renderAll(); syncLayers(); pushHistory()
    setMsg('লোগো যোগ হয়েছে।')
  }

  function onFile(e, kind) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file || !file.type.startsWith('image/')) { setMsg('শুধু ছবির ফাইল আপলোড করুন।'); return }
    const reader = new FileReader()
    reader.onload = () => {
      const url = String(reader.result)
      if (kind === 'photo') replacePhoto(url)
      else replaceLogo(url)
    }
    reader.readAsDataURL(file)
  }

  // ---------- selected-object editing ----------

  function setActive(props, opts = {}) {
    const cv = canvasRef.current
    const o = cv?.getActiveObject()
    if (!o) return
    o.set(props)
    o.setCoords()
    cv.renderAll()
    snapshotSel()
    if (opts.push) pushHistory(); else scheduleHistory()
  }

  function applyImageFilters(o, v) {
    const f = fabricRef.current
    o.filters = [
      new f.filters.Brightness({ brightness: v.brightness || 0 }),
      new f.filters.Contrast({ contrast: v.contrast || 0 }),
      new f.filters.Saturation({ saturation: v.saturation || 0 }),
    ]
    if ((v.blur || 0) > 0) o.filters.push(new f.filters.Blur({ blur: v.blur }))
    o.applyFilters()
  }

  function setImageProp(key, value) {
    const cv = canvasRef.current
    const o = cv?.getActiveObject()
    if (!o || o.type !== 'image') return
    const cur = {
      brightness: sel?.brightness || 0, contrast: sel?.contrast || 0,
      saturation: sel?.saturation || 0, blur: sel?.blur || 0,
    }
    if (key === 'zoom') {
      const base = o.baseScale || o.scaleX
      o.set({ scaleX: base * value, scaleY: base * value })
      o.setCoords(); cv.renderAll(); snapshotSel(); scheduleHistory()
      return
    }
    if (key.startsWith('crop')) {
      const next = { cropX: sel?.cropX ?? 0, cropY: sel?.cropY ?? 0, cropW: sel?.cropW ?? 100, cropH: sel?.cropH ?? 100, [key]: value }
      try {
        const orig = o.getOriginalSize()
        const newW = Math.max(10, (orig.width * next.cropW) / 100)
        const newH = Math.max(10, (orig.height * next.cropH) / 100)
        o.set({
          cropX: ((orig.width - newW) * next.cropX) / 100,
          cropY: ((orig.height - newH) * next.cropY) / 100,
          width: newW, height: newH,
        })
      } catch { /* ignore */ }
      o.setCoords(); cv.renderAll(); snapshotSel(); scheduleHistory()
      return
    }
    cur[key] = value
    applyImageFilters(o, cur)
    cv.renderAll(); snapshotSel(); scheduleHistory()
  }

  // Photo zoom from the content form — always visible while a photo exists,
  // so it does not depend on first selecting the photo on the canvas.
  function setPhotoZoom(v) {
    const cv = canvasRef.current
    const o = cv?.getObjects().find((x) => x.name === 'photo')
    setPhotoZoomState(v)
    if (!cv || !o) return
    const base = o.baseScale || o.scaleX
    o.set({ scaleX: base * v, scaleY: base * v })
    o.setCoords()
    cv.renderAll()
    if (cv.getActiveObject() === o) snapshotSel()
    scheduleHistory()
  }

  function resetImageFilters() {
    const cv = canvasRef.current
    const o = cv?.getActiveObject()
    if (!o || o.type !== 'image') return
    o.filters = []
    o.applyFilters()
    o.set({ cropX: 0, cropY: 0 })
    try {
      const orig = o.getOriginalSize()
      o.set({ width: orig.width, height: orig.height })
    } catch { /* ignore */ }
    if (o.baseScale) o.set({ scaleX: o.baseScale, scaleY: o.baseScale })
    o.setCoords(); cv.renderAll(); snapshotSel(); pushHistory()
    setMsg('ছবির ফিল্টার ও ক্রপ রিসেট হয়েছে।')
  }

  // ---------- layers ----------

  function layerObj(entry) {
    const cv = canvasRef.current
    return cv?.getObjects()[entry.idx]
  }

  function selectLayer(entry) {
    const cv = canvasRef.current
    const o = layerObj(entry)
    if (!cv || !o) return
    cv.setActiveObject(o)
    cv.renderAll()
    snapshotSel(); syncLayers()
  }

  function layerAction(entry, action) {
    const cv = canvasRef.current
    const o = layerObj(entry)
    if (!cv || !o) return
    // Fabric v6 renamed the v5 layer methods (bringForward etc. do not exist).
    if (action === 'up') cv.bringObjectForward(o)
    if (action === 'down') cv.sendObjectBackwards(o)
    if (action === 'front') cv.bringObjectToFront(o)
    if (action === 'back') cv.sendObjectToBack(o)
    if (action === 'delete') { cv.remove(o); cv.discardActiveObject() }
    if (action === 'visible') o.set('visible', o.visible === false ? true : false)
    if (action === 'lock') {
      const locked = o.selectable !== false
      o.set({ selectable: !locked, evented: !locked, lockMovementX: locked, lockMovementY: locked, lockScalingX: locked, lockScalingY: locked, lockRotation: locked })
      if (locked) cv.discardActiveObject()
    }
    if (action === 'duplicate') {
      o.clone().then((c) => {
        c.set({ left: (o.left || 0) + 24, top: (o.top || 0) + 24 })
        cv.add(c)
        cv.setActiveObject(c)
        cv.renderAll(); snapshotSel(); syncLayers(); pushHistory()
      })
      return
    }
    cv.renderAll(); snapshotSel(); syncLayers(); pushHistory()
  }

  function activeAction(action) {
    const cv = canvasRef.current
    const o = cv?.getActiveObject()
    if (!o) return
    const idx = cv.getObjects().indexOf(o)
    layerAction({ idx }, action)
  }

  // ---------- add elements ----------

  function addElement(kind) {
    const f = fabricRef.current, cv = canvasRef.current
    if (!f || !cv) return
    const fmt = FORMATS.find((x) => x.id === formatRef.current)
    const cx = fmt.w / 2, cy = fmt.h / 2
    let obj = null
    if (kind === 'rect') obj = new f.Rect({ left: cx - 150, top: cy - 75, width: 300, height: 150, fill: '#0a6c2e', name: 'shape' })
    if (kind === 'circle') obj = new f.Circle({ left: cx - 100, top: cy - 100, radius: 100, fill: '#dc2626', name: 'shape' })
    if (kind === 'line') obj = new f.Line([0, 0, 320, 0], { left: cx - 160, top: cy, stroke: '#111827', strokeWidth: 6, name: 'shape' })
    if (kind === 'text') {
      obj = new f.Textbox('নতুন লেখা', { left: cx - 200, top: cy - 40, width: 400, fontFamily: contentRef.current.font, fontSize: 48, fontWeight: 700, fill: '#111827', textAlign: 'center', splitByGrapheme: true, name: 'custom-text' })
    }
    if (kind === 'overlay') {
      const g = new f.Gradient({ type: 'linear', coords: { x1: 0, y1: 0, x2: 0, y2: fmt.h }, colorStops: [{ offset: 0, color: 'rgba(0,0,0,0)' }, { offset: 1, color: 'rgba(0,0,0,0.9)' }] })
      obj = new f.Rect({ left: 0, top: 0, width: fmt.w, height: fmt.h, fill: g, opacity: 0.55, name: 'overlay' })
      obj.set('overlayStops', [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.9)']])
      // Fabric v6: insertAt(index, ...objects) — object first was the v5 order.
      cv.insertAt(2, obj)
      cv.renderAll(); snapshotSel(); syncLayers(); pushHistory()
      setMsg('গ্রেডিয়েন্ট ওভারলে যোগ হয়েছে — সিলেক্ট করে রং ও তীব্রতা বদলান।')
      return
    }
    if (!obj) return
    cv.add(obj)
    cv.setActiveObject(obj)
    cv.renderAll(); snapshotSel(); syncLayers(); pushHistory()
  }

  function setOverlayColor(which, color) {
    const cv = canvasRef.current, f = fabricRef.current
    const o = cv?.getActiveObject()
    if (!o || o.name !== 'overlay') return
    const stops = (o.overlayStops || [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.9)']]).map(([off, col]) => [off, col])
    stops[which] = [stops[which][0], color]
    o.set('overlayStops', stops)
    o.set('fill', new f.Gradient({ type: 'linear', coords: { x1: 0, y1: 0, x2: 0, y2: o.height }, colorStops: stops.map(([off, col]) => ({ offset: off, color: col })) }))
    cv.renderAll(); snapshotSel(); scheduleHistory()
  }

  // ---------- export ----------

  async function exportCard(fmt, mult) {
    const cv = canvasRef.current
    if (!cv) return
    setBusy(true)
    setMsg('')
    try {
      await ensureFonts()
      cv.discardActiveObject()
      cv.renderAll()
      const url = cv.toDataURL({ format: fmt === 'jpg' ? 'jpeg' : 'png', multiplier: mult, quality: 0.92 })
      const format = FORMATS.find((x) => x.id === formatRef.current)
      const a = document.createElement('a')
      a.href = url
      a.download = `sp-news-card-${tpl.slug}-${format.w}x${format.h}${mult > 1 ? '@2x' : ''}.${fmt}`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setMsg(`ডাউনলোড হয়েছে — ${format.w}×${format.h}${mult > 1 ? ' @2x (হাই রেজোলিউশন)' : ''} ${fmt.toUpperCase()}।`)
    } catch {
      setMsg('ডাউনলোড করা যায়নি — আবার চেষ্টা করুন।')
    } finally { setBusy(false) }
  }

  async function removePhoto() {
    contentRef.current = { ...contentRef.current, photoUrl: null }
    setContent(contentRef.current)
    await rebuildScene()
    setMsg('ছবি সরানো হয়েছে।')
  }

  async function removeLogo() {
    contentRef.current = { ...contentRef.current, logoUrl: null }
    setContent(contentRef.current)
    await rebuildScene()
    setMsg('লোগো সরানো হয়েছে।')
  }

  // ---------- render helpers (plain calls, not components, so inputs keep focus) ----------

  function renderTemplates() {
    return (
      <div>
        <h3 className="font-bold mb-2">টেমপ্লেট — {PRO_TEMPLATES.length.toLocaleString('bn-BD')}টি প্রো ডিজাইন</h3>
        <div className="grid grid-cols-2 gap-2">
          {PRO_TEMPLATES.map((t) => (
            <TemplateThumb key={t.id} tpl={t} active={t.id === tplId} onClick={() => changeTemplate(t.id)} />
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2"><b className="text-slate-700">{tpl.name}</b> — {tpl.desc}</p>
        <h3 className="font-bold mt-4 mb-2">সাইজ</h3>
        <div className="space-y-2">
          {FORMATS.map((f) => (
            <button key={f.id} onClick={() => changeFormat(f.id)} className={`chip w-full text-left ${formatId === f.id ? 'active' : ''}`}>
              {f.label} — {f.sub}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2">সাইজ বদলালে লেখা ও ছবি ঠিক থাকবে, শুধু হাতে সরানো অবস্থান আবার সাজানো হবে।</p>
      </div>
    )
  }

  function renderContentForm() {
    return (
      <div className="space-y-3">
        <h3 className="font-bold">কার্ডের লেখা</h3>
        <label className="block">
          <span className="text-xs font-semibold">শিরোনাম</span>
          <textarea value={content.headline} onChange={(e) => updateContent({ headline: e.target.value })} onBlur={() => scheduleHistory()} rows={2} className="w-full border rounded-xl px-3 py-2 mt-1" />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">সাব-শিরোনাম</span>
          <textarea value={content.subtitle} onChange={(e) => updateContent({ subtitle: e.target.value })} onBlur={() => scheduleHistory()} rows={2} className="w-full border rounded-xl px-3 py-2 mt-1" />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">বিবরণ</span>
          <textarea value={content.body} onChange={(e) => updateContent({ body: e.target.value })} onBlur={() => scheduleHistory()} rows={3} className="w-full border rounded-xl px-3 py-2 mt-1" />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-xs font-semibold">ক্যাটাগরি</span>
            <select value={content.category} onChange={(e) => updateContent({ category: e.target.value }, { push: true })} className="w-full border rounded-xl px-3 py-2 mt-1 bg-white">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold">মূল লেখার ফন্ট</span>
            <select value={content.font} onChange={(e) => updateContent({ font: e.target.value }, { push: true })} className="w-full border rounded-xl px-3 py-2 mt-1 bg-white">
              {FONTS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
            </select>
          </label>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={content.breaking} onChange={(e) => updateContent({ breaking: e.target.checked }, { push: true })} className="w-4 h-4 accent-[#b91c1c]" />
          ব্রেকিং নিউজ দেখান
        </label>
        <label className="block">
          <span className="text-xs font-semibold">লোগোর লেখা</span>
          <input value={content.logoText} onChange={(e) => updateContent({ logoText: e.target.value })} onBlur={() => scheduleHistory()} className="w-full border rounded-xl px-3 py-2 mt-1" />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-xs font-semibold">পোর্টালের নাম</span>
            <input value={content.siteName} onChange={(e) => updateContent({ siteName: e.target.value })} onBlur={() => scheduleHistory()} className="w-full border rounded-xl px-3 py-2 mt-1" />
          </label>
          <label className="block">
            <span className="text-xs font-semibold">ওয়েবসাইট</span>
            <input value={content.siteUrl} onChange={(e) => updateContent({ siteUrl: e.target.value })} onBlur={() => scheduleHistory()} className="w-full border rounded-xl px-3 py-2 mt-1" />
          </label>
        </div>
        <div className="flex gap-2 items-end">
          <label className="block flex-1">
            <span className="text-xs font-semibold">তারিখ</span>
            <input value={content.dateText} onChange={(e) => updateContent({ dateText: e.target.value })} onBlur={() => scheduleHistory()} className="w-full border rounded-xl px-3 py-2 mt-1" />
          </label>
          <label className="flex items-center gap-1 text-sm font-semibold pb-2 shrink-0">
            <input type="checkbox" checked={content.showDate} onChange={(e) => updateContent({ showDate: e.target.checked }, { push: true })} className="w-4 h-4 accent-[#0a6c2e]" />
            দেখান
          </label>
        </div>
        <div className="flex gap-2 items-end">
          <label className="block flex-1">
            <span className="text-xs font-semibold">ওয়াটারমার্ক</span>
            <input value={content.watermark} onChange={(e) => updateContent({ watermark: e.target.value })} onBlur={() => scheduleHistory()} className="w-full border rounded-xl px-3 py-2 mt-1" />
          </label>
          <label className="flex items-center gap-1 text-sm font-semibold pb-2 shrink-0">
            <input type="checkbox" checked={content.showWatermark} onChange={(e) => updateContent({ showWatermark: e.target.checked }, { push: true })} className="w-4 h-4 accent-[#0a6c2e]" />
            দেখান
          </label>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button type="button" onClick={() => photoInputRef.current?.click()} className="btn-green rounded-full px-5 py-2.5 font-bold text-sm">
            {content.photoUrl ? 'ছবি বদলান' : 'ছবি যোগ করুন'}
          </button>
          <button type="button" onClick={() => logoInputRef.current?.click()} className="chip">
            {content.logoUrl ? 'লোগো বদলান' : 'লোগোর ছবি'}
          </button>
          {content.photoUrl && <button type="button" onClick={removePhoto} className="chip">ছবি সরান</button>}
          {content.logoUrl && <button type="button" onClick={removeLogo} className="chip">লোগো সরান</button>}
        </div>
        {content.photoUrl && (
          <div>
            <Slider label="ছবির জুম" min={0.5} max={2.5} step={0.05} value={photoZoom} onChange={setPhotoZoom} format={(v) => `${Math.round(v * 100)}%`} />
            <p className="text-xs text-slate-500 mt-1">ছবিতে ক্লিক করে সিলেক্ট করলেও জুম, ফিল্টার ও ক্রপ বদলাতে পারবেন।</p>
          </div>
        )}
      </div>
    )
  }

  function renderAddElements() {
    return (
      <div>
        <h3 className="font-bold mb-2">উপাদান যোগ করুন</h3>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => addElement('text')} className="chip">লেখা</button>
          <button type="button" onClick={() => addElement('rect')} className="chip">আয়তক্ষেত্র</button>
          <button type="button" onClick={() => addElement('circle')} className="chip">বৃত্ত</button>
          <button type="button" onClick={() => addElement('line')} className="chip">লাইন</button>
          <button type="button" onClick={() => addElement('overlay')} className="chip">গ্রেডিয়েন্ট ওভারলে</button>
        </div>
      </div>
    )
  }

  function renderProps() {
    if (!ready) return <p className="text-sm text-slate-500">এডিটর লোড হচ্ছে…</p>
    if (!sel) {
      return (
        <div>
          <h3 className="font-bold mb-2">সাজান</h3>
          <p className="text-sm text-slate-500">ক্যানভাসে যেকোনো লেখা, ছবি বা আকৃতিতে ক্লিক করুন — এখানে তার সেটিংস আসবে।</p>
          {renderAddElements()}
        </div>
      )
    }
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold">সাজান — {sel.name || sel.type}</h3>
          <div className="flex gap-1">
            <button type="button" onClick={() => activeAction('duplicate')} className="chip !px-3 !py-1 text-xs">কপি</button>
            <button type="button" onClick={() => activeAction('delete')} className="chip !px-3 !py-1 text-xs !border-rose-300 !text-rose-600">মুছুন</button>
          </div>
        </div>

        {sel.type === 'textbox' && (
          <>
            <label className="block">
              <span className="text-xs font-semibold">লেখা</span>
              <textarea value={sel.text || ''} onChange={(e) => setActive({ text: e.target.value })} rows={2} className="w-full border rounded-xl px-3 py-2 mt-1" />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-semibold">ফন্ট</span>
                <select value={sel.fontFamily} onChange={(e) => setActive({ fontFamily: e.target.value }, { push: true })} className="w-full border rounded-xl px-3 py-2 mt-1 bg-white">
                  {FONTS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold">ওজন</span>
                <select value={sel.fontWeight} onChange={(e) => setActive({ fontWeight: parseInt(e.target.value, 10) }, { push: true })} className="w-full border rounded-xl px-3 py-2 mt-1 bg-white">
                  {[400, 500, 600, 700, 800, 900].map((w) => <option key={w} value={w}>{w}</option>)}
                </select>
              </label>
            </div>
            <Slider label="অক্ষরের সাইজ" min={16} max={160} step={1} value={sel.fontSize || 40} onChange={(v) => setActive({ fontSize: v })} />
            <div className="grid grid-cols-2 gap-2 items-end">
              <label className="block">
                <span className="text-xs font-semibold">রং</span>
                <input type="color" value={rgbaToHex(sel.fill)} onChange={(e) => setActive({ fill: e.target.value })} className="w-full h-10 border rounded-xl mt-1 bg-white" />
              </label>
              <div>
                <span className="text-xs font-semibold">সাজানো</span>
                <div className="flex gap-1 mt-1">
                  {['left', 'center', 'right'].map((a) => (
                    <button key={a} type="button" onClick={() => setActive({ textAlign: a }, { push: true })} className={`chip !px-3 !py-1 text-xs ${sel.textAlign === a ? 'active' : ''}`}>
                      {a === 'left' ? 'বাম' : a === 'center' ? 'মাঝ' : 'ডান'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <Slider label="লাইনের উচ্চতা" min={0.9} max={2} step={0.05} value={sel.lineHeight || 1.25} onChange={(v) => setActive({ lineHeight: v })} format={(v) => v.toFixed(2)} />
            <Slider label="অক্ষরের ফাঁক" min={0} max={20} step={1} value={sel.charSpacing || 0} onChange={(v) => setActive({ charSpacing: v })} />
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={sel.hasShadow} onChange={(e) => {
                if (e.target.checked) setActive({ shadow: { color: sel.shadowColor || '#000000', blur: 12, offsetX: 4, offsetY: 4 } }, { push: true })
                else setActive({ shadow: null }, { push: true })
              }} className="w-4 h-4 accent-[#0a6c2e]" />
              লেখার ছায়া
            </label>
            {sel.hasShadow && (
              <label className="block">
                <span className="text-xs font-semibold">ছায়ার রং</span>
                <input type="color" value={rgbaToHex(sel.shadowColor)} onChange={(e) => setActive({ shadow: { color: e.target.value, blur: 12, offsetX: 4, offsetY: 4 } })} className="w-full h-10 border rounded-xl mt-1 bg-white" />
              </label>
            )}
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-semibold">আউটলাইন রং</span>
                <input type="color" value={rgbaToHex(sel.stroke || '#000000')} onChange={(e) => setActive({ stroke: e.target.value, strokeWidth: sel.strokeWidth || 2 })} className="w-full h-10 border rounded-xl mt-1 bg-white" />
              </label>
              <Slider label="আউটলাইন মোটা" min={0} max={6} step={0.5} value={sel.strokeWidth || 0} onChange={(v) => setActive({ strokeWidth: v, stroke: v > 0 ? (sel.stroke || '#000000') : sel.stroke })} />
            </div>
          </>
        )}

        {sel.type === 'image' && (
          <>
            <Slider label="জুম" min={0.5} max={2.5} step={0.05} value={sel.zoom || 1} onChange={(v) => setImageProp('zoom', v)} format={(v) => `${Math.round(v * 100)}%`} />
            <Slider label="উজ্জ্বলতা" min={-1} max={1} step={0.05} value={sel.brightness || 0} onChange={(v) => setImageProp('brightness', v)} format={(v) => v.toFixed(2)} />
            <Slider label="কনট্রাস্ট" min={-1} max={1} step={0.05} value={sel.contrast || 0} onChange={(v) => setImageProp('contrast', v)} format={(v) => v.toFixed(2)} />
            <Slider label="রঙের গাঢ়ত্ব" min={-1} max={1} step={0.05} value={sel.saturation || 0} onChange={(v) => setImageProp('saturation', v)} format={(v) => v.toFixed(2)} />
            <Slider label="ঝাপসা" min={0} max={1} step={0.05} value={sel.blur || 0} onChange={(v) => setImageProp('blur', v)} format={(v) => v.toFixed(2)} />
            <div className="border-t pt-3">
              <p className="text-xs font-semibold mb-2">ক্রপ (ছবির অংশ কাটুন)</p>
              <Slider label="বাম থেকে" min={0} max={90} step={1} value={sel.cropX || 0} onChange={(v) => setImageProp('cropX', v)} format={(v) => `${v}%`} />
              <Slider label="উপর থেকে" min={0} max={90} step={1} value={sel.cropY || 0} onChange={(v) => setImageProp('cropY', v)} format={(v) => `${v}%`} />
              <Slider label="প্রস্থ" min={10} max={100} step={1} value={sel.cropW || 100} onChange={(v) => setImageProp('cropW', v)} format={(v) => `${v}%`} />
              <Slider label="উচ্চতা" min={10} max={100} step={1} value={sel.cropH || 100} onChange={(v) => setImageProp('cropH', v)} format={(v) => `${v}%`} />
            </div>
            <div className="flex gap-2 flex-wrap">
              <button type="button" onClick={() => (sel.name === 'photo' ? photoInputRef.current?.click() : logoInputRef.current?.click())} className="chip">ছবি বদলান</button>
              <button type="button" onClick={resetImageFilters} className="chip">ফিল্টার রিসেট</button>
            </div>
          </>
        )}

        {sel.type === 'rect' && sel.name !== 'overlay' && typeof sel.fill === 'string' && (
          <label className="block">
            <span className="text-xs font-semibold">রং</span>
            <input type="color" value={rgbaToHex(sel.fill)} onChange={(e) => setActive({ fill: e.target.value })} className="w-full h-10 border rounded-xl mt-1 bg-white" />
          </label>
        )}

        {sel.name === 'overlay' && sel.overlayStops && (
          <div className="space-y-2">
            <label className="block">
              <span className="text-xs font-semibold">উপরের রং</span>
              <input type="color" value={rgbaToHex(sel.overlayStops[0]?.[1])} onChange={(e) => setOverlayColor(0, e.target.value)} className="w-full h-10 border rounded-xl mt-1 bg-white" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">নিচের রং</span>
              <input type="color" value={rgbaToHex(sel.overlayStops[1]?.[1])} onChange={(e) => setOverlayColor(1, e.target.value)} className="w-full h-10 border rounded-xl mt-1 bg-white" />
            </label>
            <p className="text-xs text-slate-500">নিচের রং গাঢ় করলে শিরোনাম আরও স্পষ্ট হবে।</p>
          </div>
        )}

        {sel.type === 'group' && (
          <p className="text-xs text-slate-500">ব্যাজের লেখা বদলাতে বাম পাশের কনটেন্ট ফর্মে ক্যাটাগরি বদলান।</p>
        )}

        <div className="border-t pt-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Slider label="X অবস্থান" min={0} max={format.w} step={1} value={sel.left} onChange={(v) => setActive({ left: v })} />
            <Slider label="Y অবস্থান" min={0} max={format.h} step={1} value={sel.top} onChange={(v) => setActive({ top: v })} />
          </div>
          <Slider label="ঘোরান" min={-180} max={180} step={1} value={sel.angle} onChange={(v) => setActive({ angle: v })} format={(v) => `${v}°`} />
          <Slider label="অস্বচ্ছতা" min={0.1} max={1} step={0.05} value={sel.opacity} onChange={(v) => setActive({ opacity: v })} format={(v) => `${Math.round(v * 100)}%`} />
          <div className="flex gap-1 flex-wrap">
            <button type="button" onClick={() => activeAction('up')} className="chip !px-3 !py-1 text-xs">এক ধাপ উপরে</button>
            <button type="button" onClick={() => activeAction('down')} className="chip !px-3 !py-1 text-xs">এক ধাপ নিচে</button>
            <button type="button" onClick={() => activeAction('front')} className="chip !px-3 !py-1 text-xs">সবার উপরে</button>
            <button type="button" onClick={() => activeAction('back')} className="chip !px-3 !py-1 text-xs">সবার নিচে</button>
          </div>
        </div>
      </div>
    )
  }

  function renderLayers() {
    return (
      <div>
        <h3 className="font-bold mb-2">লেয়ার</h3>
        {layers.length === 0 && <p className="text-sm text-slate-500">এখনো কোনো লেয়ার নেই — এডিটর লোড হলে এখানে সব উপাদান দেখাবে।</p>}
        <ul className="space-y-1">
          {layers.map((l) => (
            <li key={l.idx} className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-sm ${l.active ? 'bg-[#dcfce7] font-bold' : 'bg-slate-50'}`}>
              <button type="button" onClick={() => selectLayer(l)} className="flex-1 text-left truncate" title={l.name}>
                {l.name} <span className="text-xs text-slate-400 font-normal">({l.type})</span>
              </button>
              <button type="button" onClick={() => layerAction(l, 'visible')} aria-label={l.visible ? 'লুকান' : 'দেখান'} className="w-7 h-7 rounded-full bg-white border text-xs shrink-0" title={l.visible ? 'লুকান' : 'দেখান'}>
                {l.visible ? (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3l18 18M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A16 16 0 0 0 2 12s3.5 7 10 7c1.5 0 2.8-.4 4-.9" /></svg>
                )}
              </button>
              <button type="button" onClick={() => layerAction(l, 'lock')} aria-label={l.locked ? 'আনলক' : 'লক'} className="w-7 h-7 rounded-full bg-white border text-xs shrink-0" title={l.locked ? 'আনলক' : 'লক'}>
                {l.locked ? (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 7.8-1.3" /></svg>
                )}
              </button>
              <button type="button" onClick={() => layerAction(l, 'up')} className="w-7 h-7 rounded-full bg-white border text-xs shrink-0" title="এক ধাপ উপরে">↑</button>
              <button type="button" onClick={() => layerAction(l, 'down')} className="w-7 h-7 rounded-full bg-white border text-xs shrink-0" title="এক ধাপ নিচে">↓</button>
              <button type="button" onClick={() => layerAction(l, 'delete')} className="w-7 h-7 rounded-full bg-white border text-xs text-rose-600 shrink-0" title="মুছুন">✕</button>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 mt-2">তালিকার উপরে যেটা, কার্ডে সেটা সবার উপরে থাকে।</p>
      </div>
    )
  }

  function renderExport() {
    return (
      <div className="space-y-3">
        <h3 className="font-bold">ডাউনলোড</h3>
        <p className="text-sm text-slate-600">বর্তমান সাইজ: <b>{format.label}</b> — ডাউনলোড করা ছবি প্রিভিউয়ের মতোই হবে।</p>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => exportCard('png', 1)} disabled={busy || !ready} className="btn-green rounded-full py-2.5 font-bold disabled:opacity-50">PNG ডাউনলোড</button>
          <button type="button" onClick={() => exportCard('jpg', 1)} disabled={busy || !ready} className="btn-green rounded-full py-2.5 font-bold disabled:opacity-50">JPG ডাউনলোড</button>
          <button type="button" onClick={() => exportCard('png', 2)} disabled={busy || !ready} className="chip !py-2.5">PNG @2x — হাই রেজোলিউশন</button>
          <button type="button" onClick={() => exportCard('jpg', 2)} disabled={busy || !ready} className="chip !py-2.5">JPG @2x — হাই রেজোলিউশন</button>
        </div>
        <p className="text-xs text-slate-500">@2x মানে দ্বিগুণ রেজোলিউশন — ছাপা বা বড় স্ক্রিনের জন্য ভালো।</p>
      </div>
    )
  }

  return (
    <div>
      <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e, 'photo')} />
      <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e, 'logo')} />

      <div className="mb-4"><NewsLinkImporter onApplied={syncFromStore} /></div>

      <div className="card px-3 py-2 mb-4 flex items-center gap-2 flex-wrap">
        <button type="button" onClick={undo} className="chip">↩ পূর্বাবস্থা</button>
        <button type="button" onClick={redo} className="chip">↪ পুনরায়</button>
        <span className="text-sm font-bold ml-1">{tpl.name} • {format.label}</span>
        <span className="flex-1" />
        <button type="button" onClick={() => exportCard('png', 1)} disabled={busy || !ready} className="btn-green rounded-full px-5 py-2 font-bold text-sm disabled:opacity-50">PNG ডাউনলোড</button>
        <button type="button" onClick={() => setExportOpen(!exportOpen)} className="chip">আরও ফরম্যাট</button>
      </div>
      {exportOpen && <div className="card p-4 mb-4">{renderExport()}</div>}

      <div className={`grid lg:grid-cols-[290px_minmax(0,1fr)_300px] gap-4 items-start max-lg:sticky max-lg:top-0 max-lg:z-20 ${compact ? 'max-lg:bg-white max-lg:shadow-md max-lg:pb-2' : ''}`}>
        <aside className="hidden lg:block card p-4 space-y-6">
          {renderTemplates()}
          {renderContentForm()}
          {renderAddElements()}
        </aside>

        <div className="lg:sticky lg:top-4 self-start">
          <div className={`mx-auto transition-all duration-300 ${compact ? 'w-[150px] max-w-[150px]' : 'w-full max-w-[560px]'}`}>
            <div className="rounded-[24px] overflow-hidden border shadow-lg bg-white relative" style={{ aspectRatio: `${format.w} / ${format.h}` }}>
              <canvas ref={canvasElRef} width={1080} height={1350} className="block w-full h-auto touch-none select-none" />
              {!ready && <div className="absolute inset-0 flex items-center justify-center bg-[#f0fdf4] font-bold text-[#0a6c2e]">প্রো এডিটর লোড হচ্ছে…</div>}
            </div>
            <p className={`text-center text-xs text-slate-500 mt-2 ${compact ? 'hidden' : ''}`}>ক্যানভাসে যেকোনো লেখা বা ছবিতে ক্লিক করুন — টেনে সরান, কোণা ধরে ছোট-বড় করুন, ঘোরান। ছবির ফাঁকা জায়গায় ক্লিক করলে ছবি আপলোড খুলবে।</p>
            {msg && !compact && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2 mt-2 text-center">{msg}</p>}
          </div>
        </div>

        <aside className="hidden lg:block space-y-4 lg:sticky lg:top-4 self-start">
          <div className="card p-4">{renderProps()}</div>
          <div className="card p-4">{renderLayers()}</div>
        </aside>
      </div>

      <div className="lg:hidden mt-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {[['template', 'টেমপ্লেট'], ['content', 'লেখা ও ছবি'], ['style', 'সাজান'], ['layers', 'লেয়ার'], ['export', 'ডাউনলোড']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => setTab(k)} className={`chip shrink-0 ${tab === k ? 'active' : ''}`}>{l}</button>
          ))}
        </div>
        <div className="card p-4 mt-2">
          {tab === 'template' && <div className="space-y-6">{renderTemplates()}</div>}
          {tab === 'content' && <div className="space-y-6">{renderContentForm()}{renderAddElements()}</div>}
          {tab === 'style' && renderProps()}
          {tab === 'layers' && renderLayers()}
          {tab === 'export' && renderExport()}
        </div>
      </div>
    </div>
  )
}

function Slider({ label, min, max, step, value, onChange, format }) {
  return (
    <label className="block">
      <span className="flex justify-between text-xs font-semibold">
        <span>{label}</span>
        <span>{format ? format(value) : value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full accent-[#0a6c2e]" />
    </label>
  )
}

function rgbaToHex(c) {
  if (!c) return '#000000'
  if (typeof c === 'string' && c.startsWith('#')) return c.slice(0, 7)
  if (typeof c === 'string') {
    const m = c.match(/rgba?\(([^)]+)\)/)
    if (m) {
      const [r, g, b] = m[1].split(',').map((x) => parseInt(x, 10) || 0)
      return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')
    }
  }
  return '#000000'
}
