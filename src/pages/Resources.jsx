import { useState } from 'react'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import PaymentForm from '../components/PaymentForm.jsx'
import { uploadToImgBB } from '../lib/imgbb.js'
import { RESOURCES, STATIC_SEO } from '../data/site.js'

export default function Resources() {
  const seo = STATIC_SEO['/design-resources']
  const [filter, setFilter] = useState('সব')
  const [selected, setSelected] = useState(null)
  const [title, setTitle] = useState('')
  const [imgMsg, setImgMsg] = useState('')
  const [imgUrl, setImgUrl] = useState('')
  const filters = ['সব', 'PSD টেমপ্লেট', 'PNG', 'ভেক্টর', 'ফটো ফ্রেম', 'নিউজ কার্ড', 'সোশ্যাল মিডিয়া']
  const list = RESOURCES.filter((r) => filter === 'সব' || r.type === filter || (filter === 'ফটো ফ্রেম' && r.title.includes('ফ্রেম')) || (filter === 'নিউজ কার্ড' && r.title.includes('নিউজ')) || (filter === 'সোশ্যাল মিডিয়া' && r.title.includes('সোশ্যাল')))

  async function onDesignFile(e) {
    const f = e.target.files?.[0]
    if (!f) return
    setImgMsg('আপলোড হচ্ছে…')
    try {
      const r = await uploadToImgBB(f)
      setImgUrl(r.url)
      setImgMsg(r.provider === 'imgbb' ? 'ছবি ImgBB-তে আপলোড হয়েছে।' : 'ছবি বেছে নেওয়া হয়েছে (ImgBB key নেই — লোকাল প্রিভিউ)।')
    } catch (err) { setImgMsg(err.message) }
  }

  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/design-resources" />
      <PageHero title="প্রিমিয়াম ডিজাইন রিসোর্স" green="PSD, PNG, ভেক্টর ও টেমপ্লেট" sub="ডিজাইনারদের জন্য প্রিমিয়াম রিসোর্স — পছন্দের ফাইল আনলক করুন।" />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-6">
          {filters.map((x) => <button key={x} onClick={() => setFilter(x)} className={`chip shrink-0 ${filter === x ? 'active' : ''}`}>{x}</button>)}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((r) => (
            <div key={r.id} className="card p-5">
              <div className="h-28 rounded-2xl bg-gradient-to-br from-[#0a6c2e] to-[#166534] text-white flex items-center justify-center font-bold p-4 text-center mb-3">{r.title}</div>
              <div className="flex gap-2 text-xs">
                <span className="bg-[#dcfce7] text-[#0a6c2e] font-bold rounded-full px-2 py-0.5">{r.type}</span>
                {r.free ? <span className="bg-blue-100 text-blue-800 font-bold rounded-full px-2 py-0.5">ফ্রি</span> : <span className="bg-amber-100 text-amber-800 font-bold rounded-full px-2 py-0.5">PRO</span>}
              </div>
              <h3 className="font-bold mt-2">{r.title}</h3>
              <p className="text-sm text-slate-500">লাইফটাইম অ্যাক্সেস • সুরক্ষিত পেমেন্ট</p>
              <button onClick={() => setSelected(r)} className="btn-green rounded-full px-5 py-2 font-bold mt-3 w-full">
                {r.free ? 'ফ্রি ডাউনলোড' : `আনলক করুন — ৳${r.price}`}
              </button>
            </div>
          ))}
        </div>
        {list.length === 0 && <p className="text-center text-slate-500 py-8">এই ক্যাটাগরিতে কোনো রিসোর্স নেই।</p>}
        {selected && !selected.free && <div className="mt-6 max-w-xl mx-auto"><PaymentForm item={`রিসোর্স: ${selected.title}`} amount={selected.price} /></div>}
        {selected && selected.free && <p className="text-center mt-6 bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-3 max-w-xl mx-auto">এই রিসোর্সটি ফ্রি — ডাউনলোড লিংক অ্যাডমিন যাচাইয়ের পর দেওয়া হবে।</p>}

        <div className="card p-5 mt-10 max-w-xl mx-auto">
          <h2 className="font-bold text-lg">নিজের ডিজাইন জমা দিন</h2>
          <p className="text-sm text-slate-600 mt-1">আপনার ডিজাইনের ছবি আপলোড করুন — অনুমোদন পেলে রিসোর্স হাবে যুক্ত হবে।</p>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="ডিজাইনের নাম" className="w-full border rounded-xl px-4 py-2.5 mt-3" />
          <label className="btn-green rounded-full px-5 py-2.5 font-bold inline-block cursor-pointer mt-3">
            ছবি আপলোড করুন (ImgBB)
            <input type="file" accept="image/*" className="hidden" onChange={onDesignFile} />
          </label>
          {imgMsg && <p className="text-sm mt-2">{imgMsg}</p>}
          {imgUrl && <img src={imgUrl} alt="আপলোড করা ডিজাইনের প্রিভিউ" className="mt-3 rounded-2xl max-h-48 object-cover" />}
          <p className="text-xs text-slate-400 mt-2">জমা দেওয়ার আগে <a href="/designer_guidelines" className="text-[#0a6c2e] font-bold">ডিজাইনার গাইডলাইন</a> পড়ে নিন।</p>
        </div>
      </div>
    </div>
  )
}
