import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/Layout.jsx'
import { STATIC_SEO } from '../data/site.js'

function TextPage({ seoKey, path, title, green, children }) {
  const seo = STATIC_SEO[seoKey]
  return (
    <div>
      <Seo title={seo.title} description={seo.description} path={path} />
      <PageHero title={title} green={green} />
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="card p-6 space-y-4 text-[15px] leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

export function Guidelines() {
  return (
    <TextPage seoKey="/designer_guidelines" path="/designer_guidelines" title="ডিজাইনার গাইডলাইন" green="ফ্রেম জমা দেওয়ার নিয়ম">
      <p>SP Card Maker-এ ফ্রেম জমা দিতে চাইলে নিচের নিয়মগুলো মানতে হবে।</p>
      <h2 className="font-bold text-lg">ডিজাইনের মান</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>ফ্রেম নিজের ডিজাইন হতে হবে — অন্যের ছবি বা ডিজাইন কপি করা যাবে না।</li>
        <li>ছবির জায়গা (ফটো উইন্ডো) পরিষ্কার থাকতে হবে, যাতে ব্যবহারকারীর ছবি ঠিকমতো বসে।</li>
        <li>লেখা বাংলা ও ইংরেজি — দুটোই পরিষ্কার ও পড়ার মতো হতে হবে।</li>
      </ul>
      <h2 className="font-bold text-lg">অনুমোদন প্রক্রিয়া</h2>
      <p>জমা দেওয়ার পর ফ্রেমটি প্রথমে <b>যাচাইাধীন</b> থাকে। অ্যাডমিন দেখে <b>অনুমোদন</b> দিলে সবার জন্য প্রকাশিত হয়, আর নিয়ম না মানলে <b>বাতিল</b> করা হয়।</p>
      <h2 className="font-bold text-lg">টেক্সট ফ্রেমের বিশেষ নিয়ম</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>নাম ও পদবির জায়গা আলাদা রাখতে হবে, যাতে লম্বা নামও ঠিকমতো বসে।</li>
        <li>কোনো ব্যক্তির নাম-ছবি তার অনুমতি ছাড়া ব্যবহার করা যাবে না।</li>
      </ul>
      <p>প্রশ্ন থাকলে <Link to="/user-register" className="text-[#0a6c2e] font-bold">অ্যাকাউন্ট খুলে</Link> ক্রিয়েটর হোন, তারপর ফ্রেম জমা দিন।</p>
    </TextPage>
  )
}

export function Terms() {
  return (
    <TextPage seoKey="/terms" path="/terms" title="ব্যবহার শর্তাবলী">
      <p>SP Card Maker ব্যবহার করলে আপনি নিচের শর্তগুলো মেনে নিচ্ছেন।</p>
      <h2 className="font-bold text-lg">সেবার ব্যবহার</h2>
      <p>ফ্রেম ও নিউজ কার্ড ব্যক্তিগত ও সামাজিক কাজে বিনামূল্যে ব্যবহার করা যায়। অন্যের ছবি বা ডিজাইন কপি করে জমা দেওয়া যাবে না।</p>
      <h2 className="font-bold text-lg">মেধাস্বত্ব</h2>
      <p>সাইটের নিজস্ব ডিজাইন ও লেখা SP Card Maker-এর। ব্যবহারকারীর আপলোড করা ছবির দায়িত্ব ব্যবহারকারীর নিজের।</p>
      <h2 className="font-bold text-lg">পেমেন্ট</h2>
      <p>পেইড প্যাকেজ ও রিসোর্সের পেমেন্ট ম্যানুয়াল — বিকাশ / নগদ / রকেটে টাকা পাঠিয়ে ট্রানজ্যাকশন আইডি জমা দিতে হয়। অ্যাডমিন যাচাই করে অনুমোদন দেন। ভুল তথ্য দিলে অনুমোদন বাতিল হতে পারে।</p>
      <h2 className="font-bold text-lg">মিউজিক লাইসেন্স</h2>
      <p>মিউজিক ট্র্যাকগুলো শুধু এই সাইটের কার্ডে ব্যবহারের জন্য লাইসেন্সকৃত।</p>
    </TextPage>
  )
}

export function Privacy() {
  return (
    <TextPage seoKey="/privacy_policy" path="/privacy_policy" title="গোপনীয়তা নীতি">
      <p>আপনার তথ্য কীভাবে ব্যবহৃত হয়, তা এখানে বলা আছে।</p>
      <h2 className="font-bold text-lg">কী তথ্য নেওয়া হয়</h2>
      <p>অ্যাকাউন্ট খুললে নাম, ইমেইল ও মোবাইল নম্বর নেওয়া হয়। ফ্রেম বানাতে আপলোড করা ছবি আপনার ব্রাউজারেই থাকে — ImgBB key থাকলে ছবি ImgBB-তে সংরক্ষণ হয়।</p>
      <h2 className="font-bold text-lg">পেমেন্টের তথ্য</h2>
      <p>ম্যানুয়াল পেমেন্টে দেওয়া ট্রানজ্যাকশন আইডি ও মোবাইল নম্বর শুধু পেমেন্ট যাচাইয়ের জন্য ব্যবহৃত হয়। কোনো পেমেন্ট গেটওয়ে এখনো যুক্ত হয়নি।</p>
      <h2 className="font-bold text-lg">রিফান্ড নীতি</h2>
      <p>প্যাকেজ কেনার পর ভুল পেমেন্ট হলে অ্যাডমিনের সঙ্গে যোগাযোগ করুন — যাচাই করে সিদ্ধান্ত জানানো হবে।</p>
      <h2 className="font-bold text-lg">তথ্য মুছে ফেলা</h2>
      <p>অ্যাকাউন্ট মুছতে চাইলে অ্যাডমিনকে জানান — আপনার অ্যাকাউন্টের তথ্য মুছে দেওয়া হবে।</p>
    </TextPage>
  )
}

export function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <div className="card p-10">
        <p className="text-7xl font-bold text-[#0a6c2e]">404</p>
        <p className="text-xl font-bold mt-2">পেজটি পাওয়া যায়নি</p>
        <p className="text-slate-600 mt-2">হয়তো লিংকটি ভুল, অথবা পেজটি সরিয়ে নেওয়া হয়েছে।</p>
        <Link to="/" className="btn-green rounded-full px-6 py-2.5 font-bold inline-block mt-5">হোম পেজে যান</Link>
      </div>
    </div>
  )
}
