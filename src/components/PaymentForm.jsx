import { useState } from 'react'
import { submitPayment, firebaseConfigured } from '../lib/firebase.js'

// Manual payment: bKash / Nagad / Rocket + Transaction ID, admin approves.
// No gateway. Payment numbers are placeholders until the owner adds real ones.
export default function PaymentForm({ item, amount }) {
  const [method, setMethod] = useState('bKash')
  const [trx, setTrx] = useState('')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!trx.trim() || !phone.trim()) { setMsg('ট্রানজ্যাকশন আইডি ও আপনার মোবাইল নম্বর দুটোই লিখুন।'); return }
    setBusy(true); setMsg('')
    try {
      await submitPayment({ item, amount, method, trxId: trx.trim(), phone: phone.trim() })
      setMsg('জমা হয়েছে — অ্যাডমিন যাচাই করে অনুমোদন দেবেন।')
    } catch (err) {
      setMsg(err.message || 'জমা দেওয়া যায়নি — আবার চেষ্টা করুন।')
    } finally { setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="card p-5 space-y-3">
      <h3 className="font-bold text-lg">ম্যানুয়াল পেমেন্ট — {item} {amount > 0 ? `(৳${amount})` : '(ফ্রি)'}</h3>
      <p className="text-sm text-slate-600">বিকাশ / নগদ / রকেট নম্বরে টাকা পাঠিয়ে নিচে ট্রানজ্যাকশন আইডি জমা দিন। অ্যাডমিন যাচাই করে অনুমোদন দেবেন।</p>
      <div className="bg-[#f0fdf4] rounded-xl p-3 text-sm">
        <p>বিকাশ (পার্সোনাল): <b>০১XXXXXXXXX</b> <span className="text-slate-500">— আসল নম্বর অ্যাডমিন বসাবেন</span></p>
        <p>নগদ (পার্সোনাল): <b>০১XXXXXXXXX</b> <span className="text-slate-500">— আসল নম্বর অ্যাডমিন বসাবেন</span></p>
        <p>রকেট (পার্সোনাল): <b>০১XXXXXXXXX-X</b> <span className="text-slate-500">— আসল নম্বর অ্যাডমিন বসাবেন</span></p>
      </div>
      {!firebaseConfigured && <p className="text-xs bg-amber-50 text-amber-800 rounded-lg px-3 py-2">ডেমো নোট: Firebase এখনো যুক্ত হয়নি, তাই জমা দেওয়া তথ্য এখন সংরক্ষণ হবে না।</p>}
      <div className="flex gap-2">
        {['bKash', 'Nagad', 'Rocket'].map((m) => (
          <button type="button" key={m} onClick={() => setMethod(m)} className={`chip ${method === m ? 'active' : ''}`}>{m}</button>
        ))}
      </div>
      <input value={trx} onChange={(e) => setTrx(e.target.value)} placeholder="ট্রানজ্যাকশন আইডি (TrxID)" className="w-full border rounded-xl px-4 py-2.5" />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="আপনার মোবাইল নম্বর" className="w-full border rounded-xl px-4 py-2.5" />
      <button disabled={busy} className="btn-green w-full rounded-full py-3 font-bold disabled:opacity-50">{busy ? 'জমা দেওয়া হচ্ছে…' : 'জমা দিন'}</button>
      {msg && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2">{msg}</p>}
    </form>
  )
}
