import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import { CREATORS, CAMPAIGNS, STATIC_SEO } from '../data/site.js'

export function Creators() {
  const seo = STATIC_SEO['/creators']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/creators" />
      <PageHero title="শীর্ষ ক্রিয়েটর র‍্যাংকিং" sub="যাদের ফ্রেম সবাই বেশি ব্যবহার করে — তারাই শীর্ষে। নিচের তালিকাটি নমুনা হিসেবে দেখানো হয়েছে।" />
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-3">
        {CREATORS.map((c) => (
          <div key={c.rank} className="card p-4 flex items-center gap-4">
            <span className="w-10 h-10 rounded-full btn-green flex items-center justify-center font-bold shrink-0">{c.rank}</span>
            <span className="w-11 h-11 rounded-full bg-[#dcfce7] flex items-center justify-center text-xl font-bold text-[#0a6c2e] shrink-0">{c.name[0]}</span>
            <div className="flex-1">
              <p className="font-bold">{c.name} <span className="text-xs text-slate-400 font-normal">নমুনা</span></p>
              <p className="text-sm text-slate-500">{c.frames}টি ফ্রেম • {c.points} পয়েন্ট</p>
            </div>
          </div>
        ))}
        <Link to="/user-register" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block mt-4">ক্রিয়েটর হোন</Link>
      </div>
    </div>
  )
}

export function Campaigns() {
  const seo = STATIC_SEO['/campaigns']
  const [votes, setVotes] = useState({})
  const [filter, setFilter] = useState('সব')
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/campaigns" />
      <PageHero title="ক্যাম্পেইন ও পোলিং" sub="চলমান পোলে ভোট দিন — আপনার মতামতই নতুন ফিচার ঠিক করবে।" />
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6">
          {['সব', 'চলমান', 'শেষ হওয়া'].map((x) => <button key={x} onClick={() => setFilter(x)} className={`chip ${filter === x ? 'active' : ''}`}>{x}</button>)}
        </div>
        <p className="text-xs text-slate-400 mb-4">নিচের ভোটের ফলাফল নমুনা হিসেবে দেখানো হয়েছে — আপনার ভোট শুধু এই ব্রাউজারে গোনা হবে।</p>
        {CAMPAIGNS.map((c) => {
          const total = c.options.reduce((a, o) => a + o.v, 0)
          const voted = votes[c.id]
          return (
            <div key={c.id} className="card p-5 mb-4">
              <h3 className="font-bold text-lg">{c.q}</h3>
              <div className="space-y-3 mt-4">
                {c.options.map((o) => {
                  const pct = Math.round((o.v / total) * 100)
                  return (
                    <div key={o.t}>
                      <div className="flex justify-between text-sm font-semibold"><span>{o.t}</span><span>{pct}%</span></div>
                      <div className="h-3 bg-slate-100 rounded-full mt-1 overflow-hidden"><div className="h-full bg-[#0a6c2e] rounded-full" style={{ width: `${pct}%` }} /></div>
                      {!voted && <button onClick={() => setVotes({ ...votes, [c.id]: o.t })} className="chip mt-2">ভোট দিন</button>}
                    </div>
                  )
                })}
              </div>
              {voted && <p className="text-sm text-[#0a6c2e] font-bold mt-3">ধন্যবাদ — আপনার ভোট “{voted}”-এ গোনা হয়েছে।</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
