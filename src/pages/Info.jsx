import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import { DIVISIONS, ALL_DISTRICTS, NAMAZ_BASE, NAMAZ_OFFSET, MUSIC_TRACKS, STATIC_SEO } from '../data/site.js'
import { toBn } from './Tools.jsx'

function shiftTime(t, mins) {
  const [h, m] = t.split(':').map(Number)
  const total = h * 60 + m + mins
  return `${toBn(Math.floor(total / 60))}:${toBn(String(total % 60).padStart(2, '0'))}`
}

export function NamazTime() {
  const seo = STATIC_SEO['/namaz-time']
  const [district, setDistrict] = useState('ঢাকা')
  const div = ALL_DISTRICTS.find((d) => d.name === district)?.division || 'ঢাকা'
  const offset = NAMAZ_OFFSET[div] || 0
  const times = useMemo(() => Object.fromEntries(Object.entries(NAMAZ_BASE).map(([k, v]) => [k, shiftTime(v, offset)])), [offset])
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/namaz-time" />
      <PageHero title="নামাজের সময়সূচি" sub="৬৪ জেলার নামাজের আনুমানিক সময় — জেলা বেছে নিন।" />
      <div className="max-w-3xl mx-auto px-4 py-6">
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full border rounded-xl px-4 py-3 bg-white font-semibold">
          {DIVISIONS.map((d) => (
            <optgroup key={d.name} label={`${d.name} বিভাগ`}>
              {d.districts.map((x) => <option key={x}>{x}</option>)}
            </optgroup>
          ))}
        </select>
        <p className="text-sm text-slate-500 mt-2">{district} ({div} বিভাগ) — আজকের আনুমানিক সময়</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4">
          {Object.entries(times).map(([k, v]) => (
            <div key={k} className="card p-4 text-center"><p className="font-bold">{k}</p><p className="text-xl font-bold text-[#0a6c2e] mt-1">{v}</p></div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-4">সময় আনুমানিক — ঢাকার সময় থেকে বিভাগভেদে কয়েক মিনিটের ব্যবধান ধরা হয়েছে। স্থানীয় মসজিদের সময়সূচি মিলিয়ে নিন।</p>
      </div>
    </div>
  )
}

export function Tour() {
  const seo = STATIC_SEO['/tour']
  const [q, setQ] = useState('')
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/tour" />
      <PageHero title="৬৪ জেলার ট্যুর গাইড" sub="বাংলাদেশের ৮ বিভাগের ৬৪ জেলা — কোথায় ঘুরতে যাবেন দেখে নিন।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="জেলা খুঁজুন…" className="w-full border rounded-full px-5 py-3 bg-white mb-6" />
        {DIVISIONS.map((d) => {
          const list = d.districts.filter((x) => !q || x.includes(q))
          if (!list.length) return null
          return (
            <div key={d.name} className="mb-6">
              <h2 className="text-xl font-bold mb-3">{d.name} বিভাগ <span className="text-sm font-normal text-slate-500">({toBn(list.length)}টি জেলা)</span></h2>
              <div className="flex flex-wrap gap-2">
                {list.map((x) => <span key={x} className="card px-4 py-2 font-semibold text-sm">{x}</span>)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function AppPage() {
  const seo = STATIC_SEO['/photo-card-bd-app']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/photo-card-bd-app" />
      <PageHero title="SP Card Maker অ্যাপ" sub="ফোনেই ফটো ফ্রেম ও নিউজ কার্ড বানান — অ্যান্ড্রয়েড অ্যাপ আসছে।" />
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="card p-6 grid sm:grid-cols-3 gap-4 text-center">
          {['ফটো ফ্রেম', 'নিউজ কার্ড', 'রিল ভিডিও'].map((x) => (
            <div key={x} className="bg-[#f0fdf4] rounded-2xl p-5 font-bold">{x}</div>
          ))}
        </div>
        <p className="text-center text-slate-600 mt-6">অ্যান্ড্রয়েড অ্যাপটি এখনো তৈরি হচ্ছে — আপাতত এই ওয়েবসাইট থেকেই সব কাজ করা যাবে। অ্যাপ এলে এখানেই ডাউনলোড লিংক দেওয়া হবে।</p>
        <div className="text-center mt-4"><Link to="/all-frames" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block">ওয়েবেই ফ্রেম বানান</Link></div>
      </div>
    </div>
  )
}

export function MusicLicense() {
  const seo = STATIC_SEO['/music-license']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/music-license" />
      <PageHero title="মিউজিক লাইসেন্স" sub="ভিডিও কার্ডে ব্যবহারের জন্য লাইসেন্সকৃত মিউজিক ট্র্যাকের তালিকা।" />
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-3">
        {MUSIC_TRACKS.map((t) => (
          <div key={t.id} className="card p-4 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full btn-green flex items-center justify-center font-bold shrink-0">♪</span>
            <div className="flex-1"><p className="font-bold">{t.title}</p><p className="text-sm text-slate-500">{t.mood} • লাইসেন্সকৃত ট্র্যাক</p></div>
            <span className="text-sm text-slate-500">{t.duration}</span>
          </div>
        ))}
        <p className="text-xs text-slate-400">ট্র্যাকের নামগুলো এই সাইটের নিজস্ব তালিকার — ব্যবহারের আগে লাইসেন্সের শর্ত দেখে নিন।</p>
      </div>
    </div>
  )
}
