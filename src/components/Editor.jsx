import { useRef, useState } from 'react'
import { drawPhotoFrame } from '../lib/frameDraw.js'
import { uploadToImgBB, imgbbConfigured } from '../lib/imgbb.js'
import { frameStore } from '../lib/editorStore.js'
import { FramePreview } from './FramePreview.jsx'

// Working photo-frame editor: upload, drag to position, zoom, download PNG.
// Edits live in frameStore, so switching to another template keeps the
// photo, position, zoom, name and designation the user already set.
export default function FrameEditor({ frame, isText }) {
  const canvasRef = useRef(null)
  const [photo, setPhotoState] = useState(frameStore.photo) // { img, url }
  const [pos, setPosState] = useState(frameStore.pos)
  const [scale, setScaleState] = useState(frameStore.scale)
  const [name, setNameState] = useState(frameStore.name)
  const [designation, setDesignationState] = useState(frameStore.designation)
  const [drag, setDrag] = useState(null)
  const [msg, setMsg] = useState('')
  const [remoteUrl, setRemoteUrlState] = useState(frameStore.remoteUrl)

  const setPhoto = (p) => { frameStore.photo = p; setPhotoState(p) }
  const setPos = (p) => { frameStore.pos = p; setPosState(p) }
  const setScale = (s) => { frameStore.scale = s; setScaleState(s) }
  const setName = (v) => { frameStore.name = v; setNameState(v) }
  const setDesignation = (v) => { frameStore.designation = v; setDesignationState(v) }
  const setRemoteUrl = (u) => { frameStore.remoteUrl = u; setRemoteUrlState(u) }

  function onFile(e) {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/')) { setMsg('শুধু ছবির ফাইল আপলোড করুন।'); return }
    const url = URL.createObjectURL(f)
    const img = new Image()
    img.onload = () => { setPhoto({ img, url }); setMsg('ছবি বসানো হয়েছে — ড্র্যাগ করে সাজান।') }
    img.onerror = () => setMsg('ছবিটি পড়া যায়নি — অন্য ছবি চেষ্টা করুন।')
    img.src = url
    // Store the photo on ImgBB (env key only) in the background; the editor
    // keeps drawing from the local file so PNG download never breaks.
    uploadToImgBB(f)
      .then((r) => { setRemoteUrl(r.url); if (r.provider === 'imgbb') setMsg('ছবি ImgBB-তে আপলোড হয়েছে — ড্র্যাগ করে সাজান।') })
      .catch((err) => setMsg(err.message || 'ছবি আপলোড করা যায়নি — লোকাল ছবি দিয়েই বানানো যাবে।'))
  }

  function download() {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    drawPhotoFrame(ctx, frame, photo?.img || null, { x: pos.x, y: pos.y, scale, name: isText ? name : '', designation: isText ? designation : '' })
    const a = document.createElement('a')
    a.href = canvas.toDataURL('image/png')
    a.download = `sp-card-maker-${frame.slug}.png`
    a.click()
    setMsg('ফ্রেম ডাউনলোড হয়েছে।')
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareUrl); setMsg('লিংক কপি হয়েছে।') }
    catch { setMsg('লিংক কপি করা যায়নি — ঠিকানা বার থেকে কপি করুন।') }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <div
          onPointerDown={(e) => { if (photo) { setDrag({ sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y }); e.currentTarget.setPointerCapture(e.pointerId) } }}
          onPointerMove={(e) => { if (drag) setPos({ x: drag.ox + (e.clientX - drag.sx) * 2, y: drag.oy + (e.clientY - drag.sy) * 2 }) }}
          onPointerUp={() => setDrag(null)}
          className="touch-none cursor-grab active:cursor-grabbing"
        >
          <FramePreview frame={frame} photo={photo?.url} name={isText ? name : ''} designation={isText ? designation : ''} />
        </div>
        <p className="text-sm text-slate-500 mt-2 text-center">ছবি ড্র্যাগ করে ফ্রেমের মধ্যে সাজান</p>
        <p className="text-xs text-[#0a6c2e] text-center font-semibold">টেমপ্লেট বদলালেও আপনার ছবি ও লেখা থাকবে — আবার বসাতে হবে না।</p>
        <canvas ref={canvasRef} width={1080} height={1080} className="hidden" aria-hidden="true" />
      </div>
      <div className="space-y-4">
        <label className="btn-green rounded-full px-6 py-3 font-bold inline-block cursor-pointer text-center w-full">
          ফটো আপলোড করুন
          <input type="file" accept="image/*" className="hidden" onChange={onFile} />
        </label>
        <div>
          <label className="font-semibold text-sm">জুম: {Math.round(scale * 100)}%</label>
          <input type="range" min="0.6" max="2.5" step="0.05" value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full accent-[#0a6c2e]" />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPos({ x: 0, y: 0 })} className="chip">মাঝখানে বসান</button>
          <button onClick={() => { setPhoto(null); setPos({ x: 0, y: 0 }); setScale(1) }} className="chip">ছবি সরান</button>
        </div>
        {isText && (
          <div className="card p-4 space-y-3">
            <h3 className="font-bold">নাম ও পদবি লিখুন</h3>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" className="w-full border rounded-xl px-4 py-2.5" />
            <input value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="পদবি (যেমন: সহ-সম্পাদক)" className="w-full border rounded-xl px-4 py-2.5" />
          </div>
        )}
        <button onClick={download} className="btn-green w-full rounded-full py-3 font-bold text-lg">ডাউনলোড করুন (PNG)</button>
        <div>
          <p className="font-semibold text-sm mb-2">শেয়ার করুন</p>
          <div className="flex flex-wrap gap-2">
            <button onClick={copyLink} className="chip">কপি লিংক</button>
            <a className="chip" target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}>Facebook</a>
            <a className="chip" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent('SP Card Maker ফ্রেম: ' + shareUrl)}`}>WhatsApp</a>
          </div>
        </div>
        {msg && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2">{msg}</p>}
        {remoteUrl && imgbbConfigured && <p className="text-xs text-slate-500 break-all">আপলোড করা ছবির লিংক: {remoteUrl}</p>}
        <p className="text-xs text-slate-500">{imgbbConfigured ? 'ছবি ImgBB-তে সংরক্ষণ হয়।' : 'ছবি শুধু আপনার ব্রাউজারেই থাকে — সার্ভারে আপলোড হয় না।'}</p>
      </div>
    </div>
  )
}
