// Firebase — env-gated. No real keys in code.
// Set the 6 VITE_FIREBASE_* vars in Vercel when the project exists.
// Without them the site runs in local demo mode and every auth/payment
// action says so plainly instead of pretending to work.
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseConfigured = Boolean(cfg.apiKey && cfg.projectId)

let app = null
let auth = null
let db = null
if (firebaseConfigured) {
  try {
    app = initializeApp(cfg)
    auth = getAuth(app)
    db = getFirestore(app)
  } catch (e) {
    console.warn('Firebase init failed:', e.message)
  }
}

export { auth, db }
export const googleProvider = new GoogleAuthProvider()

export async function loginEmail(email, password) {
  if (!auth) throw new Error('Firebase এখনো যুক্ত হয়নি — Vercel-এ VITE_FIREBASE_* ভেরিয়েবল বসাতে হবে।')
  return signInWithEmailAndPassword(auth, email, password)
}
export async function registerEmail(email, password) {
  if (!auth) throw new Error('Firebase এখনো যুক্ত হয়নি — Vercel-এ VITE_FIREBASE_* ভেরিয়েবল বসাতে হবে।')
  return createUserWithEmailAndPassword(auth, email, password)
}
export async function logout() {
  if (auth) await signOut(auth)
}

// Submit a manual-payment record. 8s timeout, then a plain error.
export async function submitPayment(record) {
  if (!db) throw new Error('Firebase এখনো যুক্ত হয়নি — পেমেন্টের তথ্য এখন সংরক্ষণ করা যাচ্ছে না। অ্যাডমিনকে সরাসরি জানান।')
  const p = addDoc(collection(db, 'payments'), { ...record, status: 'pending', createdAt: serverTimestamp() })
  const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('সময় শেষ হয়ে গেছে — আবার চেষ্টা করুন।')), 8000))
  return Promise.race([p, timeout])
}
