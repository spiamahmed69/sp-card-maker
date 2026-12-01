import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import { TOOLS, GOVT_HOLIDAYS_2026, STATIC_SEO } from '../data/site.js'

export function ToolsIndex() {
  const seo = STATIC_SEO['/tools']
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path="/tools" />
      <PageHero title="ফ্রি টুলস" sub="দরকারি হিসাব আর তথ্য — সব এক জায়গায়, সম্পূর্ণ বিনামূল্যে।" />
      <div className="max-w-6xl mx-auto px-4 py-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOOLS.map((t) => (
          <Link key={t.slug} to={`/tools/${t.slug}`} className="card p-5 block hover:shadow-lg transition">
            <h3 className="font-bold">{t.name}</h3><p className="text-sm text-slate-500 mt-1">{t.desc}</p>
            <span className="inline-block mt-3 text-[#0a6c2e] font-bold text-sm">ব্যবহার করুন →</span>
          </Link>
        ))}
        <Link to="/namaz-time" className="card p-5 block hover:shadow-lg transition"><h3 className="font-bold">নামাজের সময়সূচি</h3><p className="text-sm text-slate-500 mt-1">৬৪ জেলার নামাজের আনুমানিক সময়।</p><span className="inline-block mt-3 text-[#0a6c2e] font-bold text-sm">দেখুন →</span></Link>
        <Link to="/tour" className="card p-5 block hover:shadow-lg transition"><h3 className="font-bold">৬৪ জেলার ট্যুর ম্যাপ</h3><p className="text-sm text-slate-500 mt-1">৮ বিভাগের ৬৪ জেলার ট্যুর তালিকা।</p><span className="inline-block mt-3 text-[#0a6c2e] font-bold text-sm">দেখুন →</span></Link>
      </div>
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <h2 className="text-xl font-bold mb-3">সচরাচর জিজ্ঞাসা</h2>
        <div className="card p-5 space-y-3 text-sm">
          <p><b>টুলসগুলো কি ফ্রি?</b> — হ্যাঁ, সব টুলস সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়।</p>
          <p><b>হিসাব কি সঠিক?</b> — ক্যালকুলেটরগুলো আসল হিসাব করে, তবে নামাজ ও রমজানের সময় আনুমানিক — স্থানীয় সময়সূচি মিলিয়ে নিন।</p>
        </div>
      </div>
    </div>
  )
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
export const toBn = (n) => String(n).replace(/\d/g, (d) => BN_DIGITS[d])

function AgeCalc() {
  const [dob, setDob] = useState('2005-01-01')
  const r = useMemo(() => {
    if (!dob) return null
    const b = new Date(dob), now = new Date()
    if (b > now) return { err: 'জন্মতারিখ ভবিষ্যতের হতে পারে না।' }
    let y = now.getFullYear() - b.getFullYear(), m = now.getMonth() - b.getMonth(), d = now.getDate() - b.getDate()
    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
    if (m < 0) { y--; m += 12 }
    const days = Math.floor((now - b) / 86400000)
    return { y, m, d, days }
  }, [dob])
  return (
    <div className="card p-5 space-y-3">
      <label className="font-semibold text-sm">জন্মতারিখ</label>
      <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="border rounded-xl px-4 py-2.5 w-full" />
      {r && !r.err && <p className="text-lg">আপনার বয়স: <b>{toBn(r.y)} বছর {toBn(r.m)} মাস {toBn(r.d)} দিন</b> (মোট {toBn(r.days)} দিন)</p>}
      {r?.err && <p className="text-red-600 text-sm">{r.err}</p>}
    </div>
  )
}

const ONES = ['', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'ঊনিশ', 'বিশ', 'একুশ', 'বাইশ', 'তেইশ', 'চব্বিশ', 'পঁচিশ', 'ছাব্বিশ', 'সাতাশ', 'আঠাশ', 'ঊনত্রিশ', 'ত্রিশ', 'একত্রিশ', 'বত্রিশ', 'তেত্রিশ', 'চৌত্রিশ', 'পঁয়ত্রিশ', 'ছত্রিশ', 'সাঁইত্রিশ', 'আটত্রিশ', 'ঊনচল্লিশ', 'চল্লিশ', 'একচল্লিশ', 'বিয়াল্লিশ', 'তেতাল্লিশ', 'চুয়াল্লিশ', 'পঁয়তাল্লিশ', 'ছেচল্লিশ', 'সাতচল্লিশ', 'আটচল্লিশ', 'ঊনপঞ্চাশ', 'পঞ্চাশ', 'একান্ন', 'বায়ান্ন', 'তিপ্পান্ন', 'চুয়ান্ন', 'পঞ্চান্ন', 'ছাপ্পান্ন', 'সাতান্ন', 'আটান্ন', 'ঊনষাট', 'ষাট', 'একষট্টি', 'বাষট্টি', 'তেষট্টি', 'চৌষট্টি', 'পঁয়ষট্টি', 'ছেষট্টি', 'সাতষট্টি', 'আটষট্টি', 'ঊনসত্তর', 'সত্তর', 'একাত্তর', 'বাহাত্তর', 'তিয়াত্তর', 'চুয়াত্তর', 'পঁচাত্তর', 'ছিয়াত্তর', 'সাতাত্তর', 'আটাত্তর', 'ঊনআশি', 'আশি', 'একাশি', 'বিরাশি', 'তিরাশি', 'চুরাশি', 'পঁচাশি', 'ছিয়াশি', 'সাতাশি', 'আটাশি', 'ঊননব্বই', 'নব্বই', 'একানব্বই', 'বিরানব্বই', 'তিরানব্বই', 'চুরানব্বই', 'পঁচানব্বই', 'ছিয়ানব্বই', 'সাতানব্বই', 'আটানব্বই', 'নিরানব্বই']
function bnWords(n) {
  if (n === 0) return 'শূন্য'
  if (n < 0) return 'ঋণাত্মক ' + bnWords(-n)
  let out = ''
  const crore = Math.floor(n / 10000000)
  if (crore) { out += bnWords(crore) + ' কোটি '; n %= 10000000 }
  const lakh = Math.floor(n / 100000)
  if (lakh) { out += bnWords(lakh) + ' লক্ষ '; n %= 100000 }
  const thousand = Math.floor(n / 1000)
  if (thousand) { out += bnWords(thousand) + ' হাজার '; n %= 1000 }
  const hundred = Math.floor(n / 100)
  if (hundred) { out += ONES[hundred] + ' শত '; n %= 100 }
  if (n) out += ONES[n]
  return out.trim()
}
function MoneyWords() {
  const [amt, setAmt] = useState('12500')
  const n = parseInt(amt, 10)
  return (
    <div className="card p-5 space-y-3">
      <label className="font-semibold text-sm">টাকার পরিমাণ (সংখ্যায়)</label>
      <input type="number" min="0" max="999999999" value={amt} onChange={(e) => setAmt(e.target.value)} className="border rounded-xl px-4 py-2.5 w-full" />
      {!isNaN(n) && n >= 0 && <p className="text-lg leading-relaxed">কথায়: <b>{bnWords(n)} টাকা মাত্র</b></p>}
      <p className="text-xs text-slate-400">৯৯ কোটি পর্যন্ত লেখা যায়।</p>
    </div>
  )
}

const LAND_UNITS = { শতক: 1, কাঠা: 1.65, বিঘা: 33, একর: 100, 'বর্গফুট': 1 / 435.6, হেক্টর: 247.105 }
function LandCalc() {
  const [val, setVal] = useState('10')
  const [unit, setUnit] = useState('শতক')
  const v = parseFloat(val) || 0
  const inShotok = v * LAND_UNITS[unit]
  return (
    <div className="card p-5 space-y-3">
      <div className="flex gap-2">
        <input type="number" min="0" value={val} onChange={(e) => setVal(e.target.value)} className="border rounded-xl px-4 py-2.5 flex-1 min-w-0" />
        <select value={unit} onChange={(e) => setUnit(e.target.value)} className="border rounded-xl px-3 py-2.5 bg-white">
          {Object.keys(LAND_UNITS).map((u) => <option key={u}>{u}</option>)}
        </select>
      </div>
      <table className="w-full text-sm">
        <tbody>
          {Object.keys(LAND_UNITS).map((u) => (
            <tr key={u} className="border-b border-slate-100"><td className="py-2 font-semibold">{u}</td><td className="py-2 text-right">{(inShotok / LAND_UNITS[u]).toLocaleString('bn-BD', { maximumFractionDigits: 2 })}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-slate-400">১ শতক = ৪৩৫.৬ বর্গফুট ধরে হিসাব করা হয়। এলাকাভেদে কাঠা/বিঘার মাপ আলাদা হতে পারে।</p>
    </div>
  )
}

const GRADES = { 'A+': 5, A: 4, 'A-': 3.5, B: 3, C: 2, D: 1, F: 0 }
function GpaCalc() {
  const [rows, setRows] = useState([{ grade: 'A+', credit: 3 }, { grade: 'A', credit: 3 }, { grade: 'B', credit: 2 }])
  const total = rows.reduce((a, r) => a + r.credit, 0)
  const gpa = total ? rows.reduce((a, r) => a + GRADES[r.grade] * r.credit, 0) / total : 0
  return (
    <div className="card p-5 space-y-3">
      {rows.map((r, i) => (
        <div key={i} className="flex gap-2">
          <select value={r.grade} onChange={(e) => setRows(rows.map((x, j) => j === i ? { ...x, grade: e.target.value } : x))} className="border rounded-xl px-3 py-2 bg-white flex-1">
            {Object.keys(GRADES).map((g) => <option key={g}>{g}</option>)}
          </select>
          <input type="number" min="0" max="10" value={r.credit} onChange={(e) => setRows(rows.map((x, j) => j === i ? { ...x, credit: Number(e.target.value) || 0 } : x))} placeholder="ক্রেডিট" className="border rounded-xl px-3 py-2 w-24" />
        </div>
      ))}
      <button onClick={() => setRows([...rows, { grade: 'A', credit: 3 }])} className="chip">+ বিষয় যোগ করুন</button>
      <p className="text-lg">জিপিএ: <b>{gpa.toFixed(2)}</b> <span className="text-sm text-slate-500">(৫.০০ স্কেলে)</span></p>
    </div>
  )
}

function ZakatCalc() {
  const [cash, setCash] = useState('100000')
  const [gold, setGold] = useState('0')
  const goldPrice = 150000 // per bhori, approximate — labelled below
  const total = (parseFloat(cash) || 0) + (parseFloat(gold) || 0) * goldPrice
  const nisab = 60000
  const zakat = total >= nisab ? total * 0.025 : 0
  return (
    <div className="card p-5 space-y-3">
      <label className="font-semibold text-sm">নগদ টাকা ও ব্যাংক জমা (৳)</label>
      <input type="number" min="0" value={cash} onChange={(e) => setCash(e.target.value)} className="border rounded-xl px-4 py-2.5 w-full" />
      <label className="font-semibold text-sm">সোনা (ভরি)</label>
      <input type="number" min="0" value={gold} onChange={(e) => setGold(e.target.value)} className="border rounded-xl px-4 py-2.5 w-full" />
      <p>মোট সম্পদ: <b>৳{total.toLocaleString('bn-BD')}</b></p>
      <p className="text-lg">যাকাত: <b>৳{zakat.toLocaleString('bn-BD', { maximumFractionDigits: 0 })}</b> {total < nisab && '(নিসাব পরিমাণ হয়নি, তাই যাকাত ফরজ নয়)'}</p>
      <p className="text-xs text-slate-400">সোনার দাম প্রতি ভরি ৳১,৫০,০০০ আনুমানিক ধরা হয়েছে এবং নিসাব ৳৬০,০০০ আনুমানিক — সঠিক সিদ্ধান্তের জন্য আলেমের পরামর্শ নিন।</p>
    </div>
  )
}

const FESTIVALS = [
  { name: 'ঈদুল ফিতর', date: '2027-03-20' },
  { name: 'ঈদুল আজহা', date: '2027-05-27' },
  { name: 'স্বাধীনতা দিবস', date: '2027-03-26' },
  { name: 'বাংলা নববর্ষ', date: '2027-04-14' },
  { name: 'বিজয় দিবস', date: '2026-12-16' },
]
function Festivals() {
  const now = new Date()
  const list = FESTIVALS.map((f) => {
    let d = new Date(f.date)
    if (d < now) d = new Date(d.getFullYear() + 1, d.getMonth(), d.getDate())
    return { ...f, days: Math.ceil((d - now) / 86400000), dateStr: d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }) }
  }).sort((a, b) => a.days - b.days)
  return (
    <div className="space-y-3">
      {list.map((f) => (
        <div key={f.name} className="card p-5 flex justify-between items-center">
          <div><h3 className="font-bold">{f.name}</h3><p className="text-sm text-slate-500">{f.dateStr}</p></div>
          <span className="btn-green rounded-full px-4 py-1.5 font-bold text-sm">আর {toBn(f.days)} দিন</span>
        </div>
      ))}
      <p className="text-xs text-slate-400">ঈদের তারিখ চাঁদ দেখার উপর নির্ভর করে — তারিখ আনুমানিক।</p>
    </div>
  )
}

const BN_MONTHS = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র']
const BN_MONTH_DAYS = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30]
function BanglaCalendar() {
  const now = new Date()
  // Reference: 14 Apr 2026 = 1 Boishakh 1433 (approx, fixed month lengths).
  const ref = new Date(2026, 3, 14)
  let diff = Math.floor((now - ref) / 86400000)
  let year = 1433
  while (diff >= 365) { diff -= 365; year++ }
  while (diff < 0) { diff += 365; year-- }
  let m = 0
  while (diff >= BN_MONTH_DAYS[m]) { diff -= BN_MONTH_DAYS[m]; m++ }
  return (
    <div className="card p-5 text-center">
      <p className="text-slate-500">আজকের ইংরেজি তারিখ</p>
      <p className="font-bold text-lg">{now.toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <p className="text-slate-500 mt-4">আনুমানিক বাংলা তারিখ</p>
      <p className="font-bold text-2xl text-[#0a6c2e]">{toBn(diff + 1)} {BN_MONTHS[m]} {toBn(year)}</p>
      <p className="text-xs text-slate-400 mt-2">বাংলা তারিখ আনুমানিক — সরকারি ক্যালেন্ডারের সঙ্গে মিলিয়ে নিন।</p>
    </div>
  )
}

function GovtHolidays() {
  return (
    <div className="card p-5">
      <p className="text-xs text-slate-400 mb-3">২০২৬ সালের প্রধান সরকারি ছুটির নমুনা তালিকা — পূর্ণাঙ্গ তালিকার জন্য সরকারি প্রজ্ঞাপন দেখুন।</p>
      <table className="w-full text-sm">
        <tbody>{GOVT_HOLIDAYS_2026.map((h) => <tr key={h.name} className="border-b border-slate-100"><td className="py-2 font-semibold">{h.name}{h.note ? <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-normal text-amber-700">{h.note}</span> : null}</td><td className="py-2">{h.date}</td><td className="py-2 text-right text-slate-500">{h.day}</td></tr>)}</tbody>
      </table>
    </div>
  )
}

function RamadanCalendar() {
  const rows = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(2027, 1, 7 + i)
    const sehriMin = 5 * 60 + 5 - Math.floor(i * 0.7)
    const iftarMin = 18 * 60 + 5 + Math.floor(i * 0.5)
    const fmt = (m) => `${toBn(Math.floor(m / 60))}:${toBn(String(m % 60).padStart(2, '0'))}`
    return { day: i + 1, date: d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' }), sehri: fmt(sehriMin), iftar: fmt(iftarMin) }
  })
  return (
    <div className="card p-5">
      <p className="text-xs text-slate-400 mb-3">রমজান ২০২৭ (আনুমানিক, ঢাকা) — চাঁদ দেখার উপর তারিখ বদলাতে পারে। সেহরি ও ইফতারের সময় আনুমানিক।</p>
      <div className="max-h-96 overflow-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b"><th className="py-2">রোজা</th><th>তারিখ</th><th>সেহরি</th><th className="text-right">ইফতার</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.day} className="border-b border-slate-100"><td className="py-2 font-semibold">{toBn(r.day)}</td><td>{r.date}</td><td>{r.sehri}</td><td className="text-right">{r.iftar}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}

function ExamRoutine() {
  const rows = [
    { date: '১ ডিসেম্বর', subject: 'বাংলা ১ম পত্র', time: 'সকাল ১০টা' },
    { date: '৩ ডিসেম্বর', subject: 'বাংলা ২য় পত্র', time: 'সকাল ১০টা' },
    { date: '৫ ডিসেম্বর', subject: 'ইংরেজি ১ম পত্র', time: 'সকাল ১০টা' },
    { date: '৭ ডিসেম্বর', subject: 'গণিত', time: 'সকাল ১০টা' },
    { date: '৯ ডিসেম্বর', subject: 'পদার্থবিজ্ঞান', time: 'সকাল ১০টা' },
    { date: '১১ ডিসেম্বর', subject: 'রসায়ন', time: 'সকাল ১০টা' },
  ]
  return (
    <div className="space-y-4">
      <div className="card p-5">
        <p className="text-xs text-slate-400 mb-3">নমুনা রুটিন — আসল রুটিনের জন্য শিক্ষা বোর্ডের বিজ্ঞপ্তি দেখুন।</p>
        <table className="w-full text-sm">
          <tbody>{rows.map((r) => <tr key={r.subject} className="border-b border-slate-100"><td className="py-2 font-semibold">{r.subject}</td><td>{r.date}</td><td className="text-right text-slate-500">{r.time}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="card p-5">
        <h3 className="font-bold mb-2">প্রস্তুতির চেকলিস্ট</h3>
        <ul className="text-sm space-y-1 list-disc pl-5"><li>প্রবেশপত্র ও কলম আগের রাতে গুছিয়ে রাখুন</li><li>পরীক্ষার ৩০ মিনিট আগে কেন্দ্রে পৌঁছান</li><li>রোল ও রেজিস্ট্রেশন নম্বর মিলিয়ে লিখুন</li></ul>
      </div>
    </div>
  )
}

const TOOL_COMPONENTS = {
  'age-calculator': AgeCalc, 'money-in-words': MoneyWords, 'land-calculator': LandCalc,
  'gpa-calculator': GpaCalc, 'zakat-calculator': ZakatCalc, 'festivals-countdown': Festivals,
  'bangla-calendar': BanglaCalendar, 'govt-holidays': GovtHolidays, 'ramadan-calendar': RamadanCalendar,
  'exam-routine': ExamRoutine,
}

export function ToolPage() {
  const { slug } = useParams()
  const tool = TOOLS.find((t) => t.slug === slug)
  const seo = STATIC_SEO[`/tools/${slug}`]
  if (!tool || !seo) return <div className="max-w-6xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-bold">টুলটি পাওয়া যায়নি</h1><Link to="/tools" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block mt-5">সব টুলস দেখুন</Link></div>
  const Comp = TOOL_COMPONENTS[slug]
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <Seo title={seo.title} description={seo.description} path={`/tools/${slug}`} />
      <nav className="text-sm text-slate-500 mb-4"><Link to="/">হোম</Link> / <Link to="/tools">ফ্রি টুলস</Link> / <span className="text-slate-800 font-semibold">{tool.name}</span></nav>
      <h1 className="text-2xl md:text-3xl font-bold">{tool.name}</h1>
      <p className="text-slate-600 mt-1 mb-6">{tool.desc}</p>
      <Comp />
      <Link to="/tools" className="inline-block mt-6 font-bold text-[#0a6c2e]">← সব টুলস</Link>
    </div>
  )
}
