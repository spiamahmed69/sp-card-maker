import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { loginEmail, registerEmail, firebaseConfigured } from '../lib/firebase.js'
import { uploadToImgBB } from '../lib/imgbb.js'
import { STATIC_SEO } from '../data/site.js'

function AuthShell({ seo, path, children }) {
  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <Seo title={seo.title} description={seo.description} path={path} />
      <div className="hero-pattern rounded-t-[28px] p-8 text-center text-white" style={{ background: 'linear-gradient(135deg,#0a6c2e,#166534)' }}>
        <span className="inline-block bg-white text-[#0a6c2e] w-14 h-14 rounded-2xl text-2xl font-bold leading-[3.5rem]">S</span>
        <h1 className="text-2xl font-bold mt-3">SP Card Maker</h1>
      </div>
      <div className="bg-white rounded-b-[28px] shadow-lg p-6 -mt-2">{children}</div>
    </div>
  )
}

export function Login() {
  const seo = STATIC_SEO['/user-login']
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [remember, setRemember] = useState(true)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    setBusy(true); setMsg('')
    try { await loginEmail(email, password); setMsg('লগইন সফল হয়েছে।') }
    catch (err) { setMsg(err.message || 'লগইন করা যায়নি — ইমেইল ও পাসওয়ার্ড মিলিয়ে দেখুন।') }
    finally { setBusy(false) }
  }
  return (
    <AuthShell seo={seo} path="/user-login">
      <h2 className="font-bold text-xl text-center">লগইন করুন</h2>
      {!firebaseConfigured && <p className="text-xs bg-amber-50 text-amber-800 rounded-lg px-3 py-2 mt-3 text-center">ডেমো নোট: Firebase এখনো যুক্ত হয়নি — লগইন এখন কাজ করবে না।</p>}
      <form onSubmit={submit} className="space-y-3 mt-4">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ইমেইল বা ফোন নম্বর" className="w-full border rounded-xl px-4 py-2.5" />
        <div className="relative">
          <input type={show ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="পাসওয়ার্ড" className="w-full border rounded-xl px-4 py-2.5 pr-12" />
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-2.5 text-sm text-slate-500">{show ? 'লুকান' : 'দেখুন'}</button>
        </div>
        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-1"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> মনে রাখুন</label>
          <span className="text-[#0a6c2e] font-semibold cursor-pointer">পাসওয়ার্ড ভুলে গেছেন?</span>
        </div>
        <button disabled={busy} className="btn-green w-full rounded-full py-3 font-bold disabled:opacity-50">{busy ? 'লগইন হচ্ছে…' : 'লগইন'}</button>
      </form>
      {msg && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2 mt-3">{msg}</p>}
      <p className="text-center text-sm mt-4">অ্যাকাউন্ট নেই? <Link to="/user-register" className="text-[#0a6c2e] font-bold">সাইন আপ করুন</Link></p>
    </AuthShell>
  )
}

export function Register() {
  const seo = STATIC_SEO['/user-register']
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [terms, setTerms] = useState(false)
  const [avatar, setAvatar] = useState('')
  const [imgMsg, setImgMsg] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function onAvatar(e) {
    const f = e.target.files?.[0]
    if (!f) return
    setImgMsg('আপলোড হচ্ছে…')
    try {
      const r = await uploadToImgBB(f)
      setAvatar(r.url)
      setImgMsg(r.provider === 'imgbb' ? 'প্রোফাইল ছবি ImgBB-তে আপলোড হয়েছে।' : 'ছবি বেছে নেওয়া হয়েছে (ImgBB key নেই — লোকাল প্রিভিউ)।')
    } catch (err) { setImgMsg(err.message) }
  }

  async function submit(e) {
    e.preventDefault()
    if (password !== confirm) { setMsg('পাসওয়ার্ড দুটো মিলছে না।'); return }
    if (!terms) { setMsg('শর্তাবলীতে সম্মত হতে হবে।'); return }
    setBusy(true); setMsg('')
    try { await registerEmail(email, password); setMsg(`অ্যাকাউন্ট তৈরি হয়েছে — স্বাগতম, ${name || 'ক্রিয়েটর'}!`) }
    catch (err) { setMsg(err.message || 'রেজিস্টার করা যায়নি — আবার চেষ্টা করুন।') }
    finally { setBusy(false) }
  }
  return (
    <AuthShell seo={seo} path="/user-register">
      <h2 className="font-bold text-xl text-center">ফ্রি অ্যাকাউন্ট খুলুন</h2>
      {!firebaseConfigured && <p className="text-xs bg-amber-50 text-amber-800 rounded-lg px-3 py-2 mt-3 text-center">ডেমো নোট: Firebase এখনো যুক্ত হয়নি — রেজিস্টার এখন কাজ করবে না।</p>}
      <form onSubmit={submit} className="space-y-3 mt-4">
        <div className="flex items-center gap-3">
          {avatar ? <img src={avatar} alt="প্রোফাইল ছবি" className="w-14 h-14 rounded-full object-cover" /> : <span className="w-14 h-14 rounded-full bg-[#dcfce7] flex items-center justify-center text-xl font-bold text-[#0a6c2e]">{name ? name[0] : '?'}</span>}
          <label className="chip cursor-pointer">প্রোফাইল ছবি আপলোড<input type="file" accept="image/*" className="hidden" onChange={onAvatar} /></label>
        </div>
        {imgMsg && <p className="text-xs text-slate-500">{imgMsg}</p>}
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" className="w-full border rounded-xl px-4 py-2.5" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="মোবাইল নম্বর" className="w-full border rounded-xl px-4 py-2.5" />
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ইমেইল" className="w-full border rounded-xl px-4 py-2.5" />
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="পাসওয়ার্ড" className="w-full border rounded-xl px-4 py-2.5" />
        <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="পাসওয়ার্ড আবার লিখুন" className="w-full border rounded-xl px-4 py-2.5" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> <span><Link to="/terms" className="text-[#0a6c2e] font-bold">শর্তাবলী</Link> মেনে নিচ্ছি</span></label>
        <button disabled={busy} className="btn-green w-full rounded-full py-3 font-bold disabled:opacity-50">{busy ? 'অ্যাকাউন্ট তৈরি হচ্ছে…' : 'সাইন আপ করুন'}</button>
      </form>
      {msg && <p className="text-sm bg-[#dcfce7] text-[#14532d] rounded-xl px-4 py-2 mt-3">{msg}</p>}
      <p className="text-center text-sm mt-4">অ্যাকাউন্ট আছে? <Link to="/user-login" className="text-[#0a6c2e] font-bold">লগইন করুন</Link></p>
    </AuthShell>
  )
}
