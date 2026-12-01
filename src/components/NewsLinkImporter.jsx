import { useState } from 'react'
import { applyNewsLink } from '../lib/fetchNews.js'
import { newsStore } from '../lib/editorStore.js'

// Paste a news link -> headline/body/photo auto-fill into the shared store.
// onApplied() lets the parent re-read the store into its own state.
export default function NewsLinkImporter({ onApplied }) {
  const [url, setUrl] = useState(newsStore.sourceUrl || '')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  async function run(e) {
    e.preventDefault()
    if (!url.trim()) { setMsg('প্রথমে নিউজের লিংক পেস্ট করুন।'); return }
    setBusy(true); setMsg('লিংক থেকে খবর আনা হচ্ছে…')
    try {
      const m = await applyNewsLink(url)
      setMsg(m)
      onApplied && onApplied()
    } catch (err) {
      setMsg(err.message || 'লিংক থেকে আনা যায়নি — হাতে শিরোনাম, বিবরণ ও ছবি লিখে নিন।')
    } finally { setBusy(false) }
  }

  return (
    <form onSubmit={run} className="card p-4 space-y-3">
      <h3 className="font-bold">নিউজ লিংক থেকে অটো কার্ড</h3>
      <p className="text-sm text-slate-600">নিউজের লিংক পেস্ট করুন — শিরোনাম, বিবরণ ও ছবি নিজে নিজে ভরে যাবে। লিংক থেকে আনতে না পারলে হাতে লিখে নিতে পারবেন।</p>
      <div className="flex gap-2">
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… নিউজ লিংক পেস্ট করুন" className="flex-1 border rounded-xl px-4 py-2.5 min-w-0" />
        <button disabled={busy} className="btn-green rounded-full px-5 py-2.5 font-bold shrink-0 disabled:opacity-50">{busy ? 'আনা হচ্ছে…' : 'অটো আনুন'}</button>
      </div>
      {msg && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2">{msg}</p>}
    </form>
  )
}
