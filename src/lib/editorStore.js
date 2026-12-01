// Shared editor state — survives template switches and route changes.
// When the user picks another frame/news template, the photo, position,
// zoom, name, designation, headline and body they already edited must NOT
// be lost. The store lives at module scope, outside any component.
export const frameStore = {
  photo: null, // { img, url }
  remoteUrl: '',
  pos: { x: 0, y: 0 },
  scale: 1,
  name: '',
  designation: '',
}

export const newsStore = {
  headline: 'ঢাকায় নতুন ফটো ফ্রেম উৎসব শুরু',
  body: 'আজ থেকে শুরু হলো দেশের সবচেয়ে বড় ফটো ফ্রেম উৎসব — নিজের ছবি দিয়ে ফ্রেম বানান সম্পূর্ণ বিনামূল্যে।',
  category: 'জাতীয়',
  size: 'portrait',
  plan: 'free',
  logoText: 'SP Card Maker',
  photo: null, // Image
  logoImg: null, // Image
  sourceUrl: '',
}
