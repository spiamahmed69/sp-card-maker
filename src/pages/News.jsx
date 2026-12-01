import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import PaymentForm from '../components/PaymentForm.jsx'
import NewsLinkImporter from '../components/NewsLinkImporter.jsx'
import { drawNewsCard } from '../lib/frameDraw.js'
import { newsStore } from '../lib/editorStore.js'
import { NEWS_TEMPLATES, NEWS_PLANS, PORTAL_THEMES, STATIC_SEO } from '../data/site.js'

function NewsMaker() {
  const canvasRef = useRef(null)
  const [tplId, setTplId] = useState(1)
  // Edits live in newsStore: switching templates keeps headline, body,
  // photo, logo and plan — nothing is lost.
  const [headline, setHeadlineState] = useState(newsStore.headline)
  const [body, setBodyState] = useState(newsStore.body)
  const [category, setCategoryState] = useState(newsStore.category)
  const [size, setSizeState] = useState(newsStore.size)
  const [plan, setPlanState] = useState(newsStore.plan)
  const [logoText, setLogoTextState] = useState(newsStore.logoText)
  const [photo, setPhotoState] = useState(newsStore.photo)
  const [logoImg, setLogoImgState] = useState(newsStore.logoImg)
  const [msg, setMsg] = useState('')
  const tpl = NEWS_TEMPLATES.find((t) => t.id === tplId)

  const setHeadline = (v) => { newsStore.headline = v; setHeadlineState(v) }
  const setBody = (v) => { newsStore.body = v; setBodyState(v) }
  const setCategory = (v) => { newsStore.category = v; setCategoryState(v) }
  const setSize = (v) => { newsStore.size = v; setSizeState(v) }
  const setPlan = (v) => { newsStore.plan = v; setPlanState(v) }
  const setLogoText = (v) => { newsStore.logoText = v; setLogoTextState(v) }
  const setPhoto = (v) => { newsStore.photo = v; setPhotoState(v) }
  const setLogoImg = (v) => { newsStore.logoImg = v; setLogoImgState(v) }

  // Re-read the shared store (used after a news link auto-fills it).
  function syncFromStore() {
    setHeadlineState(newsStore.headline); setBodyState(newsStore.body)
    setCategoryState(newsStore.category); setSizeState(newsStore.size)
    setPlanState(newsStore.plan); setLogoTextState(newsStore.logoText)
    setPhotoState(newsStore.photo); setLogoImgState(newsStore.logoImg)
  }

  function onPhoto(e) {
    const f = e.target.files?.[0]
    if (!f || !f.type.startsWith('image/')) { setMsg('শুধু ছবির ফাইল আপলোড করুন।'); return }
    const img = new Image()
    img.onload = () => { setPhoto(img); setMsg('ছবি যোগ হয়েছে।') }
    img.src = URL.createObjectURL(f)
  }

  function onLogo(e) {
    const f = e.target.files?.[0]
    if (!f || !f.type.startsWith('image/')) { setMsg('শুধু ছবির ফাইল আপলোড করুন।'); return }
    const img = new Image()
    img.onload = () => { setLogoImg(img); setMsg('লোগো যোগ হয়েছে।') }
    img.src = URL.createObjectURL(f)
  }

  function download() {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = 1080; canvas.height = size === 'square' ? 1080 : 1350
    drawNewsCard(ctx, tpl, { headline, body, category, size, plan, photo, logoText, logoImg })
    const a = document.createElement('a')
    a.href = canvas.toDataURL('image/png')
    a.download = `sp-card-maker-news-${tpl.slug}.png`
    a.click()
    setMsg(plan === 'free' ? 'কার্ড ডাউনলোড হয়েছে (ফ্রি প্ল্যানে ওয়াটারমার্কসহ)।' : 'কার্ড ডাউনলোড হয়েছে।')
  }

  return (
    <div>
      <div className="mb-6"><NewsLinkImporter onApplied={syncFromStore} /></div>
      <div className="grid md:grid-cols-2 gap-6">
      <div>
        <div className="rounded-[24px] overflow-hidden border" style={{ background: tpl.bg }}>
          <div className="px-5 py-3 text-white font-bold flex justify-between items-center gap-2" style={{ background: tpl.accent }}>
            <span className="flex items-center gap-2">{logoImg && <span className="w-8 h-8 rounded bg-white/90 inline-block" />}<span>{logoText || 'SP Card Maker'}</span></span><span>{category}</span>
          </div>
          {tpl.style === 'breaking' && <div className="bg-red-700 text-white text-center font-bold py-2">ব্রেকিং নিউজ</div>}
          <div className="m-4 h-48 rounded-2xl flex items-center justify-center text-white font-bold text-xl" style={{ background: `linear-gradient(135deg, ${tpl.accent}, #0f172a)` }}>
            {photo ? 'ছবি যোগ হয়েছে' : 'ছবির জায়গা'}
          </div>
          <div className="px-5 pb-5">
            <h3 className="text-xl font-bold leading-snug">{headline || 'এখানে শিরোনাম লিখুন'}</h3>
            <p className="text-slate-600 text-sm mt-2">{body}</p>
            <div className="flex justify-between items-center mt-4 text-sm">
              <span className="font-bold">{logoText || 'SP Card Maker'}</span><span className="text-slate-400">QR</span>
            </div>
            {plan === 'free' && <p className="text-xs text-slate-400 mt-2 text-center">ফ্রি প্ল্যান — ওয়াটারমার্কসহ ডাউনলোড হবে</p>}
          </div>
        </div>
        <canvas ref={canvasRef} width={1080} height={1350} className="hidden" aria-hidden="true" />
      </div>
      <div className="space-y-4">
        <div>
          <label className="font-semibold text-sm">টেমপ্লেট</label>
          <p className="text-xs text-[#0a6c2e] font-semibold">টেমপ্লেট বদলালেও আপনার শিরোনাম, লেখা, ছবি ও লোগো থাকবে।</p>
          <div className="flex gap-2 flex-wrap mt-2">
            {NEWS_TEMPLATES.map((t) => (
              <button key={t.id} onClick={() => setTplId(t.id)} className={`chip ${tplId === t.id ? 'active' : ''}`}>{t.name}</button>
            ))}
          </div>
        </div>
        <input value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="শিরোনাম লিখুন" className="w-full border rounded-xl px-4 py-2.5" />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={3} placeholder="সংবাদের বিবরণ লিখুন" className="w-full border rounded-xl px-4 py-2.5" />
        <div className="grid grid-cols-2 gap-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-xl px-4 py-2.5 bg-white">
            {['জাতীয়', 'খেলাধুলা', 'রাজনীতি', 'শিক্ষা', 'ব্যবসা', 'স্বাস্থ্য', 'বিনোদন'].map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={size} onChange={(e) => setSize(e.target.value)} className="border rounded-xl px-4 py-2.5 bg-white">
            <option value="portrait">১০৮০×১৩৫০ (পোর্ট্রেট)</option>
            <option value="square">১০৮০×১০৮০ (বর্গ)</option>
          </select>
        </div>
        <label className="btn-green rounded-full px-6 py-2.5 font-bold inline-block cursor-pointer">
          ছবি যোগ করুন
          <input type="file" accept="image/*" className="hidden" onChange={onPhoto} />
        </label>
        <div className="card p-4 space-y-3">
          <h3 className="font-bold">লোগো বদলান</h3>
          <input value={logoText} onChange={(e) => setLogoText(e.target.value)} placeholder="লোগোর লেখা (যেমন: আপনার পত্রিকার নাম)" className="w-full border rounded-xl px-4 py-2.5" />
          <label className="chip cursor-pointer inline-block">
            লোগোর ছবি আপলোড করুন
            <input type="file" accept="image/*" className="hidden" onChange={onLogo} />
          </label>
          {logoImg && <button onClick={() => setLogoImg(null)} className="chip ml-2">লোগোর ছবি সরান</button>}
        </div>
        <div>
          <label className="font-semibold text-sm">প্ল্যান</label>
          <div className="flex gap-2 mt-2">
            <button onClick={() => setPlan('free')} className={`chip ${plan === 'free' ? 'active' : ''}`}>ফ্রি (ওয়াটারমার্কসহ)</button>
            <button onClick={() => setPlan('pro')} className={`chip ${plan === 'pro' ? 'active' : ''}`}>প্রো (ওয়াটারমার্ক ছাড়া)</button>
          </div>
          {plan === 'pro' && <p className="text-xs text-slate-500 mt-2">প্রো প্ল্যানে ওয়াটারমার্ক ছাড়া ডাউনলোড করতে প্যাকেজ কিনতে হয় — নিচে প্রাইসিং দেখুন।</p>}
        </div>
        <button onClick={download} className="btn-green w-full rounded-full py-3 font-bold text-lg">কার্ড ডাউনলোড করুন (PNG)</button>
        {msg && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2">{msg}</p>}
      </div>
      </div>
    </div>
  )
}

export function NewsHome() {
  const seo = STATIC_SEO['/news-card']
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Seo title={seo.title} description={seo.description} path="/news-card" />
      <h1 className="text-3xl font-bold">নিউজ কার্ড মেকার</h1>
      <p className="text-slate-600 mt-2 mb-6">শিরোনাম লিখে সুন্দর নিউজ কার্ড বানান — টেমপ্লেট বেছে নিন, ছবি যোগ করুন, ডাউনলোড করুন।</p>
      <NewsMaker />
      <div className="flex gap-3 mt-8 flex-wrap">
        <Link to="/news-card/editor" className="btn-green rounded-full px-6 py-2.5 font-bold">প্রো এডিটর খুলুন</Link>
        <Link to="/news-card/templates" className="btn-green rounded-full px-6 py-2.5 font-bold">সব টেমপ্লেট দেখুন</Link>
        <Link to="/news-card/pricing" className="bg-white border-2 border-[#0a6c2e] text-[#0a6c2e] rounded-full px-6 py-2.5 font-bold">প্যাকেজ ও দাম</Link>
      </div>
    </div>
  )
}

export function NewsTemplates() {
  const seo = STATIC_SEO['/news-card/templates']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/news-card/templates" />
      <PageHero title="নিউজ কার্ড টেমপ্লেট" sub="১০টি নিজস্ব ডিজাইনের নিউজ কার্ড টেমপ্লেট — পছন্দেরটা বেছে কার্ড বানান।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="card p-4 mb-6 flex flex-wrap items-center gap-3 justify-between">
          <p className="text-sm text-slate-600"><b className="text-slate-800">প্রো এডিটর</b> — ১০টি প্রো টেমপ্লেট, ছবির ফিল্টার ও ক্রপ, লেয়ার, ৩ সাইজে PNG/JPG ডাউনলোড।</p>
          <Link to="/news-card/editor" className="btn-green rounded-full px-5 py-2 font-bold text-sm">প্রো এডিটর খুলুন →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NEWS_TEMPLATES.map((t) => (
            <div key={t.id} className="card overflow-hidden">
              <div className="h-40 flex items-center justify-center text-white font-bold text-xl p-4 text-center" style={{ background: `linear-gradient(135deg, ${t.accent}, #0f172a)` }}>{t.name}</div>
              <div className="p-4">
                <h3 className="font-bold">{t.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  <Link to="/news-card" className="inline-block btn-green rounded-full px-4 py-1.5 text-sm font-bold">কার্ড বানান →</Link>
                  <Link to="/news-card/editor" className="inline-block bg-white border-2 border-[#0a6c2e] text-[#0a6c2e] rounded-full px-4 py-1.5 text-sm font-bold">প্রো এডিটরে খুলুন</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function NewsPricing() {
  const seo = STATIC_SEO['/news-card/pricing']
  const [cycle, setCycle] = useState('monthly')
  const [selected, setSelected] = useState(null)
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/news-card/pricing" />
      <PageHero title="নিউজ কার্ড মেকার প্যাকেজ ও দাম" green="৳২৯৯ থেকে শুরু" sub="মাসিক, ত্রৈমাসিক বা বার্ষিক — নিজের দরকার মতো প্যাকেজ নিন। পেমেন্ট: বিকাশ / নগদ / রকেট (ম্যানুয়াল)।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 justify-center mb-6">
          {[['monthly', 'মাসিক'], ['quarterly', 'ত্রৈমাসিক'], ['yearly', 'বার্ষিক']].map(([k, l]) => (
            <button key={k} onClick={() => setCycle(k)} className={`chip ${cycle === k ? 'active' : ''}`}>{l}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NEWS_PLANS.map((p) => (
            <div key={p.name} className="card p-5 flex flex-col">
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-xs text-slate-500">{p.note}</p>
              <p className="text-3xl font-bold mt-3">৳{p[cycle].toLocaleString('bn-BD')}<span className="text-sm font-normal text-slate-500">/{cycle === 'monthly' ? 'মাস' : cycle === 'quarterly' ? '৩ মাস' : 'বছর'}</span></p>
              <ul className="text-sm space-y-2 mt-4 flex-1">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <button onClick={() => setSelected(p)} className="btn-green rounded-full py-2.5 font-bold mt-5">{p.monthly === 0 ? 'ফ্রি শুরু করুন' : 'প্যাকেজ নিন'}</button>
            </div>
          ))}
        </div>
        {selected && <div className="mt-6 max-w-xl mx-auto"><PaymentForm item={`নিউজ কার্ড ${selected.name} প্যাকেজ (${cycle === 'monthly' ? 'মাসিক' : cycle === 'quarterly' ? 'ত্রৈমাসিক' : 'বার্ষিক'})`} amount={selected[cycle]} /></div>}
        <p className="text-center text-sm text-slate-500 mt-6">পেমেন্ট গেটওয়ে এখনো যুক্ত হয়নি — ম্যানুয়াল পেমেন্টে ট্রানজ্যাকশন আইডি জমা দিলে অ্যাডমিন অনুমোদন দেবেন।</p>
      </div>
    </div>
  )
}

export function NewsAutomation() {
  const seo = STATIC_SEO['/news-card/automation']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/news-card/automation" />
      <PageHero title="নিউজ অটোমেশন" green="নিউজ পাইলট" sub="পোর্টালের খবর থেকে নিজে নিজে নিউজ কার্ড বানিয়ে ফেসবুক পেজে পোস্ট করুন — ৩ ধাপে।" />
      <div className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-4">
        {[
          { n: 1, t: 'পোর্টাল যুক্ত করুন', d: 'আপনার নিউজ পোর্টালের RSS লিংক যুক্ত করুন।' },
          { n: 2, t: 'অটো কার্ড তৈরি', d: 'নতুন খবর এলেই টেমপ্লেটে কার্ড তৈরি হবে।' },
          { n: 3, t: 'ফেসবুকে পোস্ট', d: 'কার্ডটি আপনার ফেসবুক পেজে পোস্ট হয়ে যাবে।' },
        ].map((s) => (
          <div key={s.n} className="card p-5">
            <span className="w-10 h-10 rounded-full btn-green flex items-center justify-center font-bold">{s.n}</span>
            <h3 className="font-bold mt-3">{s.t}</h3><p className="text-sm text-slate-600 mt-1">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="max-w-3xl mx-auto px-4 pb-6">
        <NewsLinkImporter />
        <p className="text-sm text-slate-600 mt-3 text-center">লিংক থেকে আনা শিরোনাম-বিবরণ দিয়ে কার্ড বানাতে নিচের বাটনে যান — টেমপ্লেট বদলালেও লেখা ও ছবি থাকবে।</p>
        <div className="text-center mt-3"><Link to="/news-card" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block">নিউজ কার্ড মেকারে যান →</Link></div>
      </div>
      <p className="text-center text-sm text-slate-500 pb-8">অটোমেশন চালু করতে বিজনেস প্যাকেজ লাগে — <Link to="/news-card/pricing" className="text-[#0a6c2e] font-bold">প্রাইসিং দেখুন</Link></p>
    </div>
  )
}

export function NewsPortal() {
  const seo = STATIC_SEO['/news-portal']
  const [f, setF] = useState('সব থিম')
  const filters = ['সব থিম', 'ক্লাসিক', 'ম্যাগাজিন', 'টিভি/ভিডিও', 'মিনিমাল']
  const list = PORTAL_THEMES.filter((t) => f === 'সব থিম' || t.style === f)
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/news-portal" />
      <PageHero title="নিউজ পোর্টাল থিম" sub="আপনার নিউজ পোর্টালের জন্য ১০টি থিম — পছন্দের থিম বেছে নিন।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 flex-wrap mb-6">{filters.map((x) => <button key={x} onClick={() => setF(x)} className={`chip ${f === x ? 'active' : ''}`}>{x}</button>)}</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((t) => (
            <div key={t.name} className="card p-5">
              <div className="h-28 rounded-2xl bg-[#0f172a] text-white flex items-center justify-center font-bold text-lg mb-3">{t.name}</div>
              <h3 className="font-bold">{t.name}</h3><p className="text-sm text-slate-500 mt-1">{t.desc}</p>
              <span className="inline-block mt-2 text-xs bg-[#dcfce7] text-[#0a6c2e] font-bold rounded-full px-2 py-0.5">{t.style}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DailyCard() {
  const seo = STATIC_SEO['/daily-card']
  const today = new Date()
  const dateStr = today.toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/daily-card" />
      <PageHero title="ডেইলি কার্ড" sub="প্রতিদিনের রেডি কার্ড — আজকের তারিখ ও নামাজের সময়সহ।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="card p-6 max-w-xl mx-auto text-center">
          <p className="text-[#0a6c2e] font-bold">আজকের কার্ড</p>
          <h2 className="text-2xl font-bold mt-2">{dateStr}</h2>
          <p className="text-slate-600 mt-2">ফজর ৫:০৪ • যোহর ১২:০৩ • আসর ৪:০২ • মাগরিব ৫:৩২ • এশা ৬:৫০</p>
          <p className="text-xs text-slate-400 mt-2">নামাজের সময় ঢাকার জন্য আনুমানিক।</p>
          <Link to="/news-card" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block mt-5">এই কার্ড বানান</Link>
        </div>
        <div className="flex gap-2 justify-center mt-6 flex-wrap">
          {['টেমপ্লেট', 'বানান', 'ভিডিও', 'আজকের', 'আমার', 'সেটআপ', 'প্যাকেজ'].map((x) => (
            <Link key={x} to={x === 'প্যাকেজ' ? '/news-card/pricing' : '/news-card'} className="chip">{x}</Link>
          ))}
        </div>
      </div>
    </div>
  )
}
