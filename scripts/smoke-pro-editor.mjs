// SP Card Maker — Pro News Editor smoke test (Node, no browser).
// Renders the REAL template builders with fabric (node build) + node-canvas
// and checks PIXELS, not just the object model. Catches: headline not
// rendering, photo upload corrupting the canvas, export producing a blank PNG.
// Requires node-canvas + jsdom, which are NOT project dependencies — install
// them once in a scratch dir and point NODE_PATH at it:
//   mkdir /tmp/pro-smoke && cd /tmp/pro-smoke && npm init -y && npm i canvas@3 jsdom@20 --legacy-peer-deps
//   NODE_PATH=/tmp/pro-smoke/node_modules node scripts/smoke-pro-editor.mjs
import { JSDOM } from 'jsdom'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import fs from 'fs'

const require = createRequire(import.meta.url)
// jsdom globals FIRST (proTemplates.js measureText uses document)
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', { pretendToBeVisual: true })
global.window = dom.window
global.document = dom.window.document
try { Object.defineProperty(global, 'navigator', { value: dom.window.navigator, configurable: true }) } catch { /* node has a navigator getter */ }
global.HTMLCanvasElement = dom.window.HTMLCanvasElement
global.Image = dom.window.Image

const f = require(fileURLToPath(new URL('../node_modules/fabric/dist/index.node.cjs', import.meta.url)))
const { loadImage, createCanvas } = require('canvas')
const tpl = await import(new URL('../src/lib/proTemplates.js', import.meta.url))

let pass = 0, fail = 0
const results = []
function check(name, ok, detail = '') {
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`)
  ok ? pass++ : fail++
}

// ---- pixel helpers (node-canvas) ----
async function pngToPixels(buf) {
  const img = await loadImage(buf)
  const c = createCanvas(img.width, img.height)
  const ctx = c.getContext('2d')
  ctx.drawImage(img, 0, 0)
  return { ctx, w: img.width, h: img.height, data: ctx.getImageData(0, 0, img.width, img.height).data }
}
function pxAt(P, x, y) {
  const i = (Math.floor(y) * P.w + Math.floor(x)) * 4
  return [P.data[i], P.data[i + 1], P.data[i + 2], P.data[i + 3]]
}
function lum([r, g, b]) { return 0.299 * r + 0.587 * g + 0.114 * b }
// count pixels in a rect that differ from the rect's dominant (background) colour
function textPixelCount(P, x, y, w, h) {
  const counts = new Map()
  const step = 2
  for (let yy = y; yy < y + h; yy += step) {
    for (let xx = x; xx < x + w; xx += step) {
      const [r, g, b] = pxAt(P, xx, yy)
      const key = `${r >> 4},${g >> 4},${b >> 4}`
      counts.set(key, (counts.get(key) || 0) + 1)
    }
  }
  let bg = null, bgN = 0
  for (const [k, n] of counts) if (n > bgN) { bgN = n; bg = k }
  const [br, bg2, bb] = bg.split(',').map((v) => parseInt(v, 10) * 16 + 8)
  const bgLum = lum([br, bg2, bb])
  let text = 0
  for (let yy = y; yy < y + h; yy += step) {
    for (let xx = x; xx < x + w; xx += step) {
      if (Math.abs(lum(pxAt(P, xx, yy)) - bgLum) > 40) text++
    }
  }
  return { text, bgLum }
}
function meanLum(P) {
  let s = 0, n = 0
  for (let y = 0; y < P.h; y += 7) for (let x = 0; x < P.w; x += 7) { s += lum(pxAt(P, x, y)); n++ }
  return s / n
}
function distinctColors(P) {
  const set = new Set()
  for (let y = 0; y < P.h; y += 5) for (let x = 0; x < P.w; x += 5) {
    const [r, g, b] = pxAt(P, x, y)
    set.add(`${r >> 3},${g >> 3},${b >> 3}`)
  }
  return set.size
}

function findObj(cv, name) { return cv.getObjects().find((o) => o.name === name) }
function objOrder(cv, name) { return cv.getObjects().findIndex((o) => o.name === name) }

// Is `inner` rect covered by any opaque rect ABOVE it in z-order?
function coveredByOpaqueRect(cv, target) {
  const objs = cv.getObjects()
  const ti = objs.indexOf(target)
  const r = target.getBoundingRect(true, true)
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2
  for (let i = ti + 1; i < objs.length; i++) {
    const o = objs[i]
    if (o.type !== 'rect' || o.visible === false || (o.opacity ?? 1) < 0.98) continue
    if (typeof o.fill === 'string' && o.fill !== 'rgba(0,0,0,0)') {
      const b = o.getBoundingRect(true, true)
      if (cx >= b.left && cx <= b.left + b.width && cy >= b.top && cy <= b.top + b.height) return o.name || o.type
    }
  }
  return null
}

const W = 1080, H = 1350
const content = { ...tpl.DEFAULT_PRO_CONTENT, dateText: tpl.bnToday() }

// ---------- 1. all 10 templates, no photo ----------
for (const t of tpl.PRO_TEMPLATES) {
  const cv = new f.StaticCanvas(null, { width: W, height: H, renderOnAddRemove: false })
  const objs = await tpl.buildTemplateScene(f, t.id, content, W, H)
  objs.forEach((o) => cv.add(o))
  cv.renderAll()
  const hl = findObj(cv, 'headline')
  check(`tpl ${t.id} (${t.name}): headline object exists`, !!hl)
  if (hl) {
    const r = hl.getBoundingRect(true, true)
    check(`tpl ${t.id}: headline visible+opaque`, hl.visible !== false && (hl.opacity ?? 1) > 0, `opacity=${hl.opacity}`)
    check(`tpl ${t.id}: headline inside canvas`, r.left >= -1 && r.top >= -1 && r.left + r.width <= W + 1 && r.top + r.height <= H + 1,
      `rect=${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`)
    const cover = coveredByOpaqueRect(cv, hl)
    check(`tpl ${t.id}: headline not covered by opaque rect above it`, !cover, cover ? `covered by ${cover}` : '')
    check(`tpl ${t.id}: headline fill is a string colour`, typeof hl.fill === 'string', `fill=${hl.fill}`)
  }
  const buf = Buffer.from(cv.toDataURL({ format: 'png' }).split(',')[1], 'base64')
  const P = await pngToPixels(buf)
  check(`tpl ${t.id}: canvas not blank`, distinctColors(P) > 20, `distinct=${distinctColors(P)}`)
  if (hl) {
    const r = hl.getBoundingRect(true, true)
    const { text } = textPixelCount(P, Math.max(0, r.left), Math.max(0, r.top), Math.min(r.width, W - r.left), Math.min(r.height, H - r.top))
    check(`tpl ${t.id}: headline PIXELS render (text pixels in headline box)`, text > 80, `textPx=${text}`)
  }
  cv.dispose()
}

// ---------- 2. photo upload path (template 1, same steps as replacePhoto) ----------
{
  const jpg = fs.readFileSync(new URL('../test-news-photo.jpg', import.meta.url))
  const dataUrl = 'data:image/jpeg;base64,' + jpg.toString('base64')
  const c2 = { ...content, photoUrl: dataUrl }
  const cv = new f.StaticCanvas(null, { width: W, height: H, renderOnAddRemove: false })
  const objs = await tpl.buildTemplateScene(f, 1, content, W, H) // no photo first
  objs.forEach((o) => cv.add(o))
  cv.renderAll()
  // --- replicate replacePhoto() exactly ---
  const old = cv.getObjects().find((o) => o.name === 'photo')
  const area = old?.photoArea || { x: 0, y: 0, w: W, h: H }
  const oldIdx = old ? cv.getObjects().indexOf(old) : 1
  cv.getObjects().filter((o) => o.name === 'photo' || o.name === 'photo-placeholder' || o.name === 'photo-label').forEach((o) => cv.remove(o))
  const photoObjs = await tpl.photoObjects(f, c2, area)
  // FIXED call order (Fabric v6: insertAt(index, ...objects))
  photoObjs.forEach((o, i) => cv.insertAt(Math.min(oldIdx + i, cv.getObjects().length), o))
  cv.renderAll()
  check('photo upload: no stray non-object values in objects array',
    cv.getObjects().every((o) => o && typeof o.render === 'function' && o instanceof f.Object),
    `types=${cv.getObjects().map((o) => typeof o).join(',')}`)
  // undo round-trip: serialize + reload (editor uses toObject, NOT toJSON —
  // v6 toJSON() drops the extra props, so names/clipPath would be lost)
  const json = JSON.stringify(cv.toObject(['name', 'photoArea', 'logoArea', 'badgeSpec', 'baseScale', 'overlayStops']))
  const cv2 = new f.StaticCanvas(null, { width: W, height: H, renderOnAddRemove: false })
  await cv2.loadFromJSON(json)
  cv2.renderAll()
  const photo2 = cv2.getObjects().find((o) => o.name === 'photo')
  check('undo round-trip: photo survives loadFromJSON', !!photo2)
  check('undo round-trip: photo keeps clipPath', !!photo2?.clipPath)
  const buf2 = Buffer.from(cv2.toDataURL({ format: 'png' }).split(',')[1], 'base64')
  const P2 = await pngToPixels(buf2)
  check('undo round-trip: reloaded canvas not blank', distinctColors(P2) > 50, `distinct=${distinctColors(P2)}`)
  cv2.dispose()
  const photo = findObj(cv, 'photo')
  check('photo upload: photo object exists after replacePhoto path', !!photo)
  if (photo) {
    check('photo upload: finite scale', Number.isFinite(photo.scaleX) && Number.isFinite(photo.scaleY) && photo.scaleX > 0,
      `scaleX=${photo.scaleX} scaleY=${photo.scaleY}`)
    check('photo upload: photo visible', photo.visible !== false && (photo.opacity ?? 1) > 0)
    check('photo upload: photo has clipPath', !!photo.clipPath)
    const r = photo.getBoundingRect(true, true)
    check('photo upload: photo covers its area', r.width >= 900 && r.height >= 1100, `rect=${Math.round(r.width)}x${Math.round(r.height)}`)
  }
  const buf = Buffer.from(cv.toDataURL({ format: 'png' }).split(',')[1], 'base64')
  const P = await pngToPixels(buf)
  check('photo upload: canvas NOT all white', meanLum(P) < 240, `meanLum=${meanLum(P).toFixed(1)}`)
  check('photo upload: canvas has varied content', distinctColors(P) > 50, `distinct=${distinctColors(P)}`)
  const hl = findObj(cv, 'headline')
  if (hl) {
    const r = hl.getBoundingRect(true, true)
    const { text } = textPixelCount(P, Math.max(0, r.left), Math.max(0, r.top), Math.min(r.width, W - r.left), Math.min(r.height, H - r.top))
    check('photo upload: headline still renders in pixels', text > 80, `textPx=${text}`)
    const cover = coveredByOpaqueRect(cv, hl)
    check('photo upload: headline not covered', !cover, cover ? `covered by ${cover}` : '')
  }
  // export path = same canvas the user sees
  const exp = Buffer.from(cv.toDataURL({ format: 'png', multiplier: 1 }).split(',')[1], 'base64')
  const EP = await pngToPixels(exp)
  check('export: PNG is 1080x1350', EP.w === 1080 && EP.h === 1350, `${EP.w}x${EP.h}`)
  check('export: PNG not blank', distinctColors(EP) > 50, `distinct=${distinctColors(EP)}`)
  if (hl) {
    const r = hl.getBoundingRect(true, true)
    const { text } = textPixelCount(EP, Math.max(0, r.left), Math.max(0, r.top), Math.min(r.width, W - r.left), Math.min(r.height, H - r.top))
    check('export: PNG contains headline pixels', text > 80, `textPx=${text}`)
  }
  cv.dispose()
}

// ---------- 3. thumbnail size (216x270) — template picker thumbs ----------
{
  const cv = new f.StaticCanvas(null, { width: 216, height: 270, renderOnAddRemove: false })
  const objs = await tpl.buildTemplateScene(f, 1, { ...content, headline: 'শিরোনাম এখানে', subtitle: '', body: '' }, 216, 270)
  objs.forEach((o) => cv.add(o))
  cv.renderAll()
  const hl = findObj(cv, 'headline')
  const r = hl.getBoundingRect(true, true)
  check('thumb 216x270: headline inside bounds', r.left >= -1 && r.top >= -1 && r.left + r.width <= 217 && r.top + r.height <= 271,
    `rect=${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`)
  cv.dispose()
}

console.log(results.join('\n'))
console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
