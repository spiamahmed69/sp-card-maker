// Pro News Card Editor page — SSR-safe shell.
// The real Fabric editor is loaded with a dynamic import inside useEffect,
// so the prerender build only renders this static shell (never fabric).
import { useEffect, useState } from 'react'
import Seo from '../components/Seo.jsx'
import { STATIC_SEO } from '../data/site.js'
import { PRO_TEMPLATES } from '../lib/proTemplates.js'

export default function NewsEditorPage() {
  const seo = STATIC_SEO['/news-card/editor']
  const [Editor, setEditor] = useState(null)
  useEffect(() => {
    let dead = false
    import('../components/ProNewsEditor.jsx').then((m) => { if (!dead) setEditor(() => m.default) })
    return () => { dead = true }
  }, [])

  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/news-card/editor" />
      <section className="hero-pattern text-white" style={{ background: 'linear-gradient(135deg,#0a6c2e,#166534)', borderRadius: '0 0 32px 32px' }}>
        <div className="max-w-6xl mx-auto px-4 py-10 text-center">
          <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-sm font-semibold mb-3">প্রো এডিটর</span>
          <h1 className="text-3xl md:text-4xl font-bold">প্রো নিউজ কার্ড এডিটর</h1>
          <p className="text-green-100 mt-3 max-w-2xl mx-auto">
            পেশাদার নিউজ কার্ড বানান — ১০টি আলাদা ডিজাইনের টেমপ্লেট, ছবি আপলোড ও ফিল্টার, শিরোনামের ফন্ট-রং-ছায়া,
            লোগো ও ওয়াটারমার্ক, লেয়ার নিয়ন্ত্রণ, আর ১০৮০×১৩৫০ / ১০৮০×১০৮০ / ১৯২০×১০৮০ সাইজে PNG/JPG ডাউনলোড।
            সব কাজ আপনার ব্রাউজারেই হয় — ছবি কোথাও আপলোড হয় না।
          </p>
          <p className="text-green-100/80 text-sm mt-3">
            টেমপ্লেট: {PRO_TEMPLATES.map((t) => t.name).join(' • ')}
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-3 md:px-4 py-4">
        {Editor ? <Editor /> : <div className="card p-8 text-center font-bold text-[#0a6c2e]">প্রো এডিটর লোড হচ্ছে…</div>}
      </div>
    </div>
  )
}
