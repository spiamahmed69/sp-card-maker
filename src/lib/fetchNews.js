// Fetch a news article from a pasted link and extract headline, description
// and cover image. News sites block cross-origin reads, so the page is
// fetched through the public allorigins proxy with an 8s timeout.
// Anything that fails here falls back to manual entry — the maker always
// works by hand. Cover images are re-fetched through the proxy as a blob
// so the canvas export is never tainted by a cross-origin image.
import { newsStore } from './editorStore.js'

function fetchWithTimeout(url, ms = 8000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), ms)
  return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(timer))
}

function pick(doc, selectors) {
  for (const [sel, attr] of selectors) {
    const el = doc.querySelector(sel)
    const v = el && (attr ? el.getAttribute(attr) : el.textContent)
    if (v && v.trim()) return v.trim()
  }
  return ''
}

export async function fetchNewsFromUrl(rawUrl) {
  let url = rawUrl.trim()
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url
  let u
  try { u = new URL(url) } catch { throw new Error('লিংকটি সঠিক নয় — পুরো লিংক পেস্ট করুন।') }
  const proxy = `https://api.allorigins.win/get?url=${encodeURIComponent(u.href)}`
  let res
  try { res = await fetchWithTimeout(proxy, 8000) } catch { throw new Error('লিংকটি খোলা যায়নি — নেটওয়ার্ক বা সাইটটি ব্লক করেছে। হাতে লিখে নিন।') }
  if (!res.ok) throw new Error('লিংকটি খোলা যায়নি — সাইটটি হয়তো ব্লক করেছে। হাতে লিখে নিন।')
  const json = await res.json()
  const html = json?.contents || ''
  if (!html) throw new Error('লিংক থেকে খবর পড়া যায়নি — হাতে শিরোনাম ও বিবরণ লিখে নিন।')
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const headline = pick(doc, [['meta[property="og:title"]', 'content'], ['title', null]])
  const body = pick(doc, [['meta[property="og:description"]', 'content'], ['meta[name="description"]', 'content']])
  const imageUrl = pick(doc, [['meta[property="og:image"]', 'content'], ['meta[name="twitter:image"]', 'content']])
  if (!headline && !body) throw new Error('এই লিংক থেকে শিরোনাম পাওয়া যায়নি — হাতে লিখে নিন।')
  let photo = null
  if (imageUrl) {
    try {
      const imgRes = await fetchWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(new URL(imageUrl, u.href).href)}`, 10000)
      if (imgRes.ok) {
        const blob = await imgRes.blob()
        if (blob.type.startsWith('image/')) {
          const img = new Image()
          await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = URL.createObjectURL(blob) })
          photo = img
        }
      }
    } catch { photo = null } // image is optional — headline/body are enough
  }
  return { headline, body, imageUrl, photo, sourceUrl: u.href }
}

// Fill the shared news store from a link; returns a status message.
export async function applyNewsLink(rawUrl) {
  const data = await fetchNewsFromUrl(rawUrl)
  if (data.headline) newsStore.headline = data.headline
  if (data.body) newsStore.body = data.body
  if (data.photo) newsStore.photo = data.photo
  newsStore.sourceUrl = data.sourceUrl
  return data.photo
    ? 'লিংক থেকে শিরোনাম, বিবরণ ও ছবি আনা হয়েছে।'
    : 'লিংক থেকে শিরোনাম ও বিবরণ আনা হয়েছে — ছবি হাতে যোগ করুন।'
}
