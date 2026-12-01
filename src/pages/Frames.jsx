import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import { FrameCard } from '../components/FramePreview.jsx'
import FrameEditor from '../components/Editor.jsx'
import { FRAMES, CATEGORIES, TEXT_FRAME_IDS, STATIC_SEO, frameSeo, textFrameSeo } from '../data/site.js'

function useCatFilter(list) {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const cat = params.get('cat') || 'all'
  const filtered = useMemo(() => list.filter((f) => (cat === 'all' || f.category === cat) && (!q || f.title.includes(q) || f.sub.includes(q))), [list, cat, q])
  return { cat, q, setQ, filtered, setCat: (c) => setParams(c === 'all' ? {} : { cat: c }) }
}

function FilterBar({ cat, setCat, q, setQ }) {
  return (
    <div className="max-w-6xl mx-auto px-4 pt-6 space-y-3">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ফ্রেম খুঁজুন…" className="w-full border rounded-full px-5 py-3 bg-white" />
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={`chip shrink-0 ${cat === c.id ? 'active' : ''}`}>{c.label}</button>)}
      </div>
    </div>
  )
}

export function AllFrames() {
  const seo = STATIC_SEO['/all-frames']
  const f = useCatFilter(FRAMES)
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/all-frames" />
      <PageHero title="সকল ফটো ফ্রেম" sub="নিজের পছন্দের ফ্রেম খুঁজে ছবি বসিয়ে এখনই বানান — সম্পূর্ণ বিনামূল্যে।" />
      <FilterBar {...f} />
      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {f.filtered.map((fr) => <FrameCard key={fr.id} frame={fr} />)}
      </div>
      {f.filtered.length === 0 && <p className="text-center text-slate-500 pb-10">এই ক্যাটাগরিতে কোনো ফ্রেম পাওয়া যায়নি।</p>}
      <p className="text-center text-sm text-slate-500 pb-8">এই সংস্করণে ১০টি নিজস্ব ডিজাইনের ফ্রেম আছে — নতুন ফ্রেম নিয়মিত যোগ হবে।</p>
    </div>
  )
}

export function PopularFrames() {
  const seo = STATIC_SEO['/popular-frames']
  const popular = [...FRAMES].slice(0, 8)
  const editors = [...FRAMES].slice(2, 10)
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/popular-frames" />
      <PageHero title="জনপ্রিয় ফ্রেম" green="সবচেয়ে বেশি ব্যবহৃত" sub="এই ফ্রেমগুলো সবার আগে বেছে নেওয়া হয় — ছবি বসিয়ে এখনই বানান।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-4">সবচেয়ে বেশি ব্যবহৃত</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{popular.map((fr) => <FrameCard key={fr.id} frame={fr} />)}</div>
        <h2 className="text-xl font-bold mt-8 mb-4">এডিটর চয়েস</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{editors.map((fr) => <FrameCard key={fr.id} frame={fr} />)}</div>
        <Link to="/all-frames" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block mt-8">নিজের ফ্রেম তৈরি করুন</Link>
      </div>
    </div>
  )
}

export function TextFrames() {
  const seo = STATIC_SEO['/all_text_frames']
  const list = FRAMES.filter((f) => TEXT_FRAME_IDS.includes(f.id))
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/all_text_frames" />
      <PageHero title="টেক্সট ফ্রেম গ্যালারি" sub="নাম ও পদবি লিখে নিজের টেক্সট ফ্রেম বানান — মেম্বার, চেয়ারম্যান, সংবর্ধনা ও শুভেচ্ছা ফ্রেম।" />
      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {list.map((fr) => (
          <Link key={fr.id} to={`/text-frame/${fr.id}/${fr.slug}`} className="card overflow-hidden block hover:shadow-lg transition">
            <div className="p-4">
              <h3 className="font-bold">{fr.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{fr.sub}</p>
              <span className="inline-block mt-3 btn-green rounded-full px-4 py-1.5 text-sm font-bold">টেক্সট ফ্রেম বানান →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function FramePageBase({ isText }) {
  const { id } = useParams()
  const frame = FRAMES.find((f) => String(f.id) === String(id))
  if (!frame) return <NotFoundFrame />
  const seo = isText ? textFrameSeo(frame) : frameSeo(frame)
  const path = isText ? `/text-frame/${frame.id}/${frame.slug}` : `/frame/${frame.id}/${frame.slug}`
  const related = FRAMES.filter((f) => f.id !== frame.id && f.category === frame.category).concat(FRAMES.filter((f) => f.id !== frame.id && f.category !== frame.category)).slice(0, 4)
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Seo title={seo.title} description={seo.description} path={path} />
      <nav className="text-sm text-slate-500 mb-4"><Link to="/">হোম</Link> / <Link to="/all-frames">সকল ফ্রেম</Link> / <span className="text-slate-800 font-semibold">{frame.title}</span></nav>
      <h1 className="text-2xl md:text-3xl font-bold mb-1">{frame.title}</h1>
      <p className="text-slate-600 mb-6">{frame.sub} — ছবি আপলোড করে ফ্রেমে সাজান, তারপর PNG ডাউনলোড করুন।</p>
      <div className="mb-6">
        <p className="font-semibold text-sm mb-2">টেমপ্লেট বদলান — আপনার ছবি ও লেখা আগের মতোই থাকবে:</p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {FRAMES.map((f) => (
            <Link key={f.id} to={isText && TEXT_FRAME_IDS.includes(f.id) ? `/text-frame/${f.id}/${f.slug}` : `/frame/${f.id}/${f.slug}`} className={`shrink-0 w-20 rounded-2xl overflow-hidden border-4 ${f.id === frame.id ? 'border-[#0a6c2e]' : 'border-transparent'}`} title={f.title}>
              <div className="h-20 flex items-center justify-center text-white text-[11px] font-bold p-1 text-center" style={{ background: `linear-gradient(135deg, ${f.bg1}, ${f.bg2})` }}>{f.headline}</div>
            </Link>
          ))}
        </div>
      </div>
      <FrameEditor frame={frame} isText={isText} />
      <h2 className="text-xl font-bold mt-10 mb-4">সম্পর্কিত ডিজাইন</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{related.map((fr) => <FrameCard key={fr.id} frame={fr} />)}</div>
    </div>
  )
}

function NotFoundFrame() {
  return <div className="max-w-6xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-bold">ফ্রেমটি পাওয়া যায়নি</h1><p className="text-slate-600 mt-2">হয়তো লিংকটি ভুল, অথবা ফ্রেমটি সরিয়ে নেওয়া হয়েছে।</p><Link to="/all-frames" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block mt-5">সব ফ্রেম দেখুন</Link></div>
}

export function FramePage() { return <FramePageBase isText={false} /> }
export function TextFramePage() { return <FramePageBase isText={true} /> }
