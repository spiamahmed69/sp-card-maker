import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/site.js'

// Pure CSS/SVG preview of a frame design — no images, no copied assets.
export function FramePreview({ frame, photo, name, designation, size = 'full' }) {
  const grad = `linear-gradient(135deg, ${frame.bg1}, ${frame.bg2})`
  return (
    <div className="relative w-full aspect-square overflow-hidden" style={{ background: grad, borderRadius: size === 'full' ? 24 : 16 }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }} />
      <div className="absolute inset-3 rounded-[20px]" style={{ border: `3px solid ${frame.accent}` }} />
      <div className="absolute inset-0 flex flex-col items-center pt-6 px-4">
        <p className="font-bold text-center leading-tight" style={{ color: frame.accent2, fontSize: 'clamp(18px, 5vw, 30px)' }}>{frame.headline}</p>
        <p className="text-white/90 text-center text-xs sm:text-sm mt-1">{frame.sub}</p>
        <div className={`mt-4 w-[52%] aspect-square overflow-hidden bg-slate-200 flex items-center justify-center ${frame.photo === 'circle' ? 'rounded-full' : 'rounded-2xl'}`} style={{ border: `4px solid ${frame.accent}` }}>
          {photo ? <img src={photo} alt="আপনার ছবি" className="w-full h-full object-cover" /> : <span className="text-slate-500 text-xs text-center px-2">আপনার ছবি<br />এখানে আসবে</span>}
        </div>
        {name && <p className="font-bold mt-3 text-center" style={{ color: frame.accent, fontSize: 'clamp(15px, 4vw, 22px)' }}>{name}</p>}
        {designation && <p className="text-white/90 text-xs sm:text-sm text-center">{designation}</p>}
        <p className="absolute bottom-2 text-white/70 text-[10px]">SP Card Maker</p>
      </div>
    </div>
  )
}

export function FrameCard({ frame }) {
  const cat = CATEGORIES.find((c) => c.id === frame.category)
  return (
    <Link to={`/frame/${frame.id}/${frame.slug}`} className="card overflow-hidden block hover:shadow-lg transition">
      <FramePreview frame={frame} size="card" />
      <div className="p-4">
        <span className="text-xs font-bold text-[#0a6c2e] bg-[#dcfce7] rounded-full px-2 py-0.5">{cat?.label}</span>
        <h3 className="font-bold mt-2 leading-snug">{frame.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{frame.sub}</p>
        <span className="inline-block mt-3 btn-green rounded-full px-4 py-1.5 text-sm font-bold">ফ্রেম বানান →</span>
      </div>
    </Link>
  )
}
