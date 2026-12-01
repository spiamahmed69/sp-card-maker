// ImgBB image upload — key ONLY from env VITE_IMGBB_API_KEY, never hardcoded.
// No key => local/demo fallback (object URL) so the build and the editor
// keep working. The canvas editor always draws from the local file image
// (cross-origin images would taint the canvas and break PNG download);
// the ImgBB URL is kept for storing/sharing the uploaded photo.
export const imgbbConfigured = Boolean(import.meta.env.VITE_IMGBB_API_KEY)

export async function uploadToImgBB(file) {
  if (!imgbbConfigured) {
    return { url: URL.createObjectURL(file), provider: 'local', note: 'ImgBB key নেই — ছবি শুধু এই ব্রাউজারেই থাকবে।' }
  }
  const form = new FormData()
  form.append('image', file)
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 20000)
  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`, {
      method: 'POST', body: form, signal: ctrl.signal,
    })
    if (!res.ok) throw new Error(`ImgBB আপলোড ব্যর্থ হয়েছে (${res.status})`)
    const json = await res.json()
    if (!json?.data?.url) throw new Error('ImgBB থেকে ছবির লিংক পাওয়া যায়নি।')
    return { url: json.data.url, deleteUrl: json.data.delete_url || '', provider: 'imgbb', note: 'ImgBB-তে আপলোড হয়েছে।' }
  } catch (err) {
    if (err.name === 'AbortError') throw new Error('আপলোডে সময় শেষ হয়ে গেছে — আবার চেষ্টা করুন।')
    throw err
  } finally {
    clearTimeout(timer)
  }
}
