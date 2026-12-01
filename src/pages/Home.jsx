import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { FrameCard } from '../components/FramePreview.jsx'
import { FRAMES, CATEGORIES, TUTORIALS, NEWS_TEMPLATES, STATIC_SEO } from '../data/site.js'

export default function Home() {
  const seo = STATIC_SEO['/']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/" />
      <section className="max-w-6xl mx-auto px-4 pt-8 pb-6">
        <div className="text-center">
          <span className="inline-block bg-[#dcfce7] text-[#0a6c2e] rounded-full px-4 py-1 text-sm font-bold">ফ্রি ফটো ফ্রেম মেকার</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">আপনার পছন্দের ফটো ফ্রেম<br /><span className="text-[#0a6c2e]">তৈরি করুন</span></h1>
          <p className="text-slate-600 mt-3 max-w-xl mx-auto">নিজের ছবি দিয়ে ঈদ, জন্মদিন, নির্বাচন ও ইসলামিক ফ্রেম বানান — একদম বিনামূল্যে, কোনো অ্যাপ লাগবে না।</p>
          <div className="flex gap-3 justify-center mt-5 flex-wrap">
            <Link to="/all-frames" className="btn-green rounded-full px-8 py-3 font-bold">তৈরি করুন</Link>
            <Link to="/all-frames" className="bg-white border-2 border-[#0a6c2e] text-[#0a6c2e] rounded-full px-8 py-3 font-bold">সকল দেখুন →</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {FRAMES.slice(0, 4).map((f) => <FrameCard key={f.id} frame={f} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold">ক্যাটাগরি</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
          {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
            <Link key={c.id} to={`/all-frames?cat=${c.id}`} className="card p-5 font-bold hover:shadow-lg transition flex justify-between items-center">
              {c.label}<span>→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex justify-between items-end">
          <div><p className="text-[#0a6c2e] font-bold text-sm">আমাদের কালেকশন</p><h2 className="text-2xl font-bold">সকল ফটো ফ্রেম</h2></div>
          <Link to="/all-frames" className="font-bold text-[#0a6c2e]">সব দেখুন →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {FRAMES.slice(0, 8).map((f) => <FrameCard key={f.id} frame={f} />)}
        </div>
        <div className="flex gap-3 mt-6 flex-wrap">
          <Link to="/all-frames" className="btn-green rounded-full px-6 py-2.5 font-bold">ফটো ফ্রেম গ্যালারি</Link>
          <Link to="/all_text_frames" className="bg-white border-2 border-[#0a6c2e] text-[#0a6c2e] rounded-full px-6 py-2.5 font-bold">টেক্সট ফ্রেম গ্যালারি</Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold">কীভাবে ডিজাইন তৈরি করবেন?</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {TUTORIALS.map((t, i) => (
            <div key={t.id} className="card p-5">
              <span className="w-10 h-10 rounded-full btn-green flex items-center justify-center font-bold">{i + 1}</span>
              <h3 className="font-bold mt-3">{t.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{t.desc}</p>
              <p className="text-xs text-slate-400 mt-2">{t.minutes} • টিউটোরিয়াল</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <p className="text-[#0a6c2e] font-bold text-sm">হট কালেকশন</p>
        <h2 className="text-2xl font-bold">জনপ্রিয় ডিজাইন</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {NEWS_TEMPLATES.slice(0, 4).map((t) => (
            <Link key={t.id} to="/news-card/templates" className="card p-5 block hover:shadow-lg transition">
              <div className="h-24 rounded-2xl mb-3" style={{ background: `linear-gradient(135deg, ${t.accent}, #0f172a)` }} />
              <h3 className="font-bold">{t.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="rounded-[28px] p-8 text-white text-center hero-pattern" style={{ background: 'linear-gradient(135deg,#0a6c2e,#166534)' }}>
          <h2 className="text-2xl md:text-3xl font-bold">নিজের ফ্রেম যুক্ত করতে চান?</h2>
          <p className="text-green-100 mt-2">ডিজাইনার হিসেবে যোগ দিন — আপনার ফ্রেম জমা দিন, অনুমোদন পেলে সবাই ব্যবহার করবে।</p>
          <div className="flex gap-3 justify-center mt-5 flex-wrap">
            <Link to="/user-register" className="bg-white text-[#0a6c2e] rounded-full px-6 py-2.5 font-bold">ক্রিয়েটর হোন</Link>
            <Link to="/designer_guidelines" className="border-2 border-white rounded-full px-6 py-2.5 font-bold">গাইডলাইন দেখুন</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
