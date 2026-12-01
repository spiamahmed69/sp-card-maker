import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'হোম' },
  { to: '/popular-frames', label: 'জনপ্রিয় ফ্রেম' },
  { to: '/all_text_frames', label: 'টেক্সট ফ্রেম' },
  { to: '/all-frames', label: 'সকল ফ্রেম' },
  { to: '/design-resources', label: 'রিসোর্স হাব' },
  { to: '/news-card', label: 'নিউজ কার্ড', badge: 'নতুন' },
  { to: '/creators', label: 'ক্রিয়েটর' },
  { to: '/campaigns', label: 'ক্যাম্পেইন' },
  { to: '/tools', label: 'ফ্রি টুলস' },
]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="w-10 h-10 rounded-2xl btn-green flex items-center justify-center text-xl font-bold">S</span>
      <span className="leading-tight">
        <span className="block font-bold text-lg text-[#0a6c2e]">SP Card Maker</span>
        <span className="block text-xs text-slate-500">ফটো ফ্রেম ও নিউজ কার্ড</span>
      </span>
    </Link>
  )
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />
          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
            {NAV.slice(0, 7).map((n) => (
              <Link key={n.to} to={n.to} className={pathname === n.to ? 'text-[#0a6c2e]' : 'text-slate-700 hover:text-[#0a6c2e]'}>{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/user-login" className="hidden sm:inline-block btn-green rounded-full px-5 py-2 text-sm font-bold">লগইন</Link>
            <button onClick={() => setOpen(true)} aria-label="মেনু খুলুন" className="w-11 h-11 rounded-full bg-[#dcfce7] flex flex-col items-center justify-center gap-1">
              <span className="w-5 h-0.5 bg-[#0a6c2e]" /><span className="w-5 h-0.5 bg-[#0a6c2e]" /><span className="w-5 h-0.5 bg-[#0a6c2e]" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#0a6c2e]/20" onClick={() => setOpen(false)}>
          <div className="absolute inset-x-3 top-3 bg-white rounded-[28px] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="মেনু বন্ধ করুন" className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 font-bold text-xl">✕</button>
            </div>
            <nav className="flex flex-col text-center">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 text-lg font-semibold border-b border-slate-100 last:border-0">
                  {n.label} {n.badge && <span className="ml-1 text-xs bg-yellow-300 text-yellow-900 px-2 py-0.5 rounded-full font-bold">{n.badge}</span>}
                </Link>
              ))}
              <Link to="/user-login" onClick={() => setOpen(false)} className="btn-green rounded-full py-3 mt-4 font-bold">লগইন</Link>
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-[#052e16] text-white mt-10">
        <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-10 rounded-2xl btn-green flex items-center justify-center text-xl font-bold">S</span>
              <span className="font-bold text-lg">SP Card Maker</span>
            </div>
            <p className="text-sm text-green-100/80">ফ্রি বাংলা ফটো ফ্রেম ও নিউজ কার্ড মেকার। নিজের ছবি দিয়ে ফ্রেম বানান, নাম-পদবি লিখে টেক্সট ফ্রেম তৈরি করুন, আর নিউজ কার্ড ডিজাইন করুন।</p>
            <p className="text-xs text-green-100/60 mt-3">যোগাযোগ: ফুটারের লিংক থেকে বার্তা পাঠান। পেমেন্ট: বিকাশ / নগদ / রকেট (ম্যানুয়াল)।</p>
          </div>
          <div>
            <h3 className="font-bold mb-3">নিউজ কার্ড</h3>
            <ul className="space-y-2 text-sm text-green-100/80">
              <li><Link to="/news-card">নিউজ কার্ড মেকার</Link></li>
              <li><Link to="/news-card/editor">প্রো নিউজ এডিটর</Link></li>
              <li><Link to="/news-card/automation">নিউজ অটোমেশন</Link></li>
              <li><Link to="/news-portal">নিউজ পোর্টাল</Link></li>
              <li><Link to="/news-card/templates">নিউজ কার্ড টেমপ্লেট</Link></li>
              <li><Link to="/photo-card-bd-app">অ্যাপ ডাউনলোড</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3">ফ্রি টুলস</h3>
            <ul className="space-y-2 text-sm text-green-100/80">
              <li><Link to="/daily-card">ডেইলি কার্ড</Link></li>
              <li><Link to="/namaz-time">নামাজের সময়সূচি</Link></li>
              <li><Link to="/tour">৬৪ জেলার ট্যুর</Link></li>
              <li><Link to="/tools">সব টুলস দেখুন</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3">প্রয়োজনীয় লিংক</h3>
            <ul className="space-y-2 text-sm text-green-100/80">
              <li><Link to="/">হোম পেজ</Link></li>
              <li><Link to="/designer_guidelines">ডিজাইনার গাইডলাইন</Link></li>
              <li><Link to="/terms">ব্যবহার শর্তাবলী</Link></li>
              <li><Link to="/privacy_policy">গোপনীয়তা নীতি</Link></li>
              <li><Link to="/campaigns">ক্যাম্পেইন ও পোলিং</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-green-100/60">© ২০২৬ SP Card Maker — সর্বস্বত্ব সংরক্ষিত। ডেভেলপার: SP Siam Ahmed</div>
      </footer>
    </div>
  )
}

export function PageHero({ badge, title, green, sub }) {
  return (
    <section className="hero-pattern text-white" style={{ background: 'linear-gradient(135deg,#0a6c2e,#166534)', borderRadius: '0 0 32px 32px' }}>
      <div className="max-w-6xl mx-auto px-4 py-10 text-center">
        {badge && <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-sm font-semibold mb-3">{badge}</span>}
        <h1 className="text-3xl md:text-4xl font-bold">{title} {green && <span className="block text-[#f5c542]">{green}</span>}</h1>
        {sub && <p className="text-green-100 mt-3 max-w-2xl mx-auto">{sub}</p>}
      </div>
    </section>
  )
}
