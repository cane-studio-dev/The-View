// الربط الحقيقي مع Firebase (الخطة المجانية Spark) — مصمم لأقل عدد قراءات.
import { CONFIG } from './config.js';
import { ls, FINAL, ACTIVE, compressImage, blobToDataURL } from './core.js';
const V = '10.14.1', B = `https://www.gstatic.com/firebasejs/${V}/`;
const [{ initializeApp }, A, F] = await Promise.all([
  import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]);
const app = initializeApp(CONFIG.firebase);
const auth = A.getAuth(app);
let db;
try { db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
catch { db = F.getFirestore(app); }
const { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, orderBy, limit, startAfter, onSnapshot, getDocs, runTransaction, increment, addDoc } = F;
const month = t => new Date(t).toISOString().slice(0, 7);
const alias = v => { v = String(v).trim().toLowerCase(); return ['theview', 'the view', 'ذا فيو', 'ذافيو'].includes(v) ? CONFIG.adminEmail : v; };
const userOf = u => u && { uid: u.uid, email: u.email, isAdmin: u.email === CONFIG.adminEmail };
const ERR = { 'auth/invalid-credential': 'الإيميل أو كلمة المرور غلط', 'auth/wrong-password': 'كلمة المرور غلط', 'auth/user-not-found': 'الإيميل ده مش مسجّل',
  'auth/email-already-in-use': 'الإيميل ده مسجّل قبل كده', 'auth/weak-password': 'كلمة المرور لازم 6 حروف على الأقل', 'auth/invalid-email': 'اكتب إيميل صحيح',
  'auth/too-many-requests': 'محاولات كتير، جرّب بعد شوية', 'auth/network-request-failed': 'مفيش إنترنت' };
const wrap = async fn => { try { return await fn(); } catch (e) { throw new Error(ERR[e.code] || (e.code === 'permission-denied' ? 'غير مسموح' : e.message)); } };
const TTL = () => (CONFIG.cacheMinutes || 3) * 60000;

export const api = {
  mode: 'firebase',
  // قراءة واحدة فقط: مستند المنيو + الإعدادات + المناطق + العروض، ويتخزن في الكاش
  async getPublic(force = false) {
    const c = ls.get('tv_pub');
    if (!force && c && Date.now() - c.t < TTL()) return c.d;
    try {
      const s = await getDoc(doc(db, 'config', 'public'));
      if (s.exists()) { ls.set('tv_pub', { t: Date.now(), d: s.data() }); return s.data(); }
    } catch (e) { if (c) return c.d; throw e; }
    return c ? c.d : null;
  },
  async savePublic(d) { await wrap(() => setDoc(doc(db, 'config', 'public'), d)); ls.set('tv_pub', { t: Date.now(), d }); },
  onAuth(cb) { return A.onAuthStateChanged(auth, u => cb(userOf(u))); },
  signUp: (email, pw, zoneId, extra = {}) => wrap(async () => {
    if (email.trim().toLowerCase() === CONFIG.adminEmail) throw new Error('الإيميل ده غير متاح');
    const r = await A.createUserWithEmailAndPassword(auth, email.trim(), pw);
    await setDoc(doc(db, 'users', r.user.uid), { email: r.user.email, zoneId, name: extra.name || '', phone: extra.phone || '', address: '' }); return userOf(r.user);
  }),
  // أول دخول بـ "the view": لو حساب الأدمن لسه مش موجود بيتعمل تلقائياً بكلمة المرور اللي اتكتبت (ادخل أنت الأول بعد النشر مباشرة!)
  signIn: (e, pw) => wrap(async () => {
    const email = alias(e);
    try { return userOf((await A.signInWithEmailAndPassword(auth, email, pw)).user); }
    catch (err) {
      if (email === CONFIG.adminEmail && ['auth/invalid-credential', 'auth/user-not-found'].includes(err.code)) {
        try { return userOf((await A.createUserWithEmailAndPassword(auth, email, pw)).user); }
        catch (e2) { if (e2.code === 'auth/email-already-in-use') throw Object.assign(new Error('كلمة المرور غلط'), { code: 'auth/wrong-password' }); throw e2; }
      }
      throw err;
    }
  }),
  signOut: () => A.signOut(auth),
  async getProfile() { if (!auth.currentUser) return null; const s = await getDoc(doc(db, 'users', auth.currentUser.uid)); return s.exists() ? s.data() : null; },
  async saveProfile(p) { await setDoc(doc(db, 'users', auth.currentUser.uid), p, { merge: true }); },
  createOrder: o => wrap(async () => {
    const u = auth.currentUser; const ref = doc(collection(db, 'orders'));
    await setDoc(ref, { ...o, uid: u.uid, email: u.email, status: 'new', history: [{ s: 'new', t: Date.now() }], createdAtMs: Date.now() }); return ref.id;
  }),
  watchOrder: (id, cb) => onSnapshot(doc(db, 'orders', id), s => cb(s.exists() ? { id: s.id, ...s.data() } : null), () => cb(null)),
  async myOrders() {
    const s = await getDocs(query(collection(db, 'orders'), where('uid', '==', auth.currentUser.uid), limit(30)));
    return s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.createdAtMs - a.createdAtMs);
  },
  confirmReceived: id => wrap(async () => {
    const r = doc(db, 'orders', id), s = await getDoc(r);
    if (!s.exists() || s.data().status !== 'out') throw new Error('الطلب لسه مخرجش للتوصيل');
    if (!s.data().receivedAt) await updateDoc(r, { receivedAt: Date.now(), receivedBy: 'customer', history: [...s.data().history, { s: 'received', t: Date.now() }] });
  }),
  cancelOrder: (id, reason) => wrap(async () => {
    const r = doc(db, 'orders', id); const s = await getDoc(r);
    if (s.exists() && s.data().status === 'new') await updateDoc(r, { status: 'cancelled', cancelReason: reason || '', history: [...s.data().history, { s: 'cancelled', t: Date.now() }] });
    else throw new Error('not new');
  }),
  async getCoupon(code) { try { const s = await getDoc(doc(db, 'coupons', String(code).trim().toUpperCase())); return s.exists() ? s.data() : null; } catch { return null; } },
  sendMessage: m => wrap(() => addDoc(collection(db, 'messages'), { ...m, uid: auth.currentUser.uid, email: auth.currentUser.email, read: false, createdAtMs: Date.now() })),
  // ---- الإدارة ----
  // مستمع واحد فقط على الطلبات النشطة (مش على كل الطلبات)
  watchActive: cb => {
    const q = query(collection(db, 'orders'), where('status', 'in', ACTIVE)); let un, dead = false, last = '';
    const emit = docs => { const os = docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => a.createdAtMs - b.createdAtMs); const sig = JSON.stringify(os.map(o => [o.id, o.status, o.courierNote, o.total, o.note])); if (sig === last) return; last = sig; cb(os); };
    const start = () => { try { un?.(); } catch {} un = onSnapshot(q, s => emit(s.docs), e => { console.error(e); if (!dead) setTimeout(start, 3000); }); };
    const poll = async () => { if (dead || document.hidden) return; try { emit((await getDocs(q)).docs); } catch (e) { console.error(e); } };
    start(); const iv = setInterval(poll, 12000), vis = () => { if (!document.hidden) { start(); poll(); } };
    document.addEventListener('visibilitychange', vis); addEventListener('online', vis);
    return () => { dead = true; clearInterval(iv); try { un?.(); } catch {} document.removeEventListener('visibilitychange', vis); removeEventListener('online', vis); };
  },
  async historyOrders(n = 30, cursor = null) {
    const q = cursor ? query(collection(db, 'orders'), orderBy('createdAtMs', 'desc'), startAfter(cursor), limit(n)) : query(collection(db, 'orders'), orderBy('createdAtMs', 'desc'), limit(n));
    const s = await getDocs(q); return { orders: s.docs.map(d => ({ id: d.id, ...d.data() })), cursor: s.docs.at(-1)?.data().createdAtMs ?? cursor, done: s.docs.length < n };
  },
  // تغيير الحالة؛ عند "تم التسليم" بتتسجل الإحصائيات والعمولة في نفس العملية (transaction)
  setStatus: (order, status, courierNote) => wrap(async () => {
    const ref = doc(db, 'orders', order.id);
    if (status !== 'delivered') {
      const patch = { status, history: [...(order.history || []), { s: status, t: Date.now() }] }; if (courierNote != null) patch.courierNote = courierNote;
      return updateDoc(ref, patch);
    }
    await runTransaction(db, async tx => {
      const [os, st] = await Promise.all([tx.get(ref), tx.get(doc(db, 'admin', 'settings'))]);
      const o = os.data(); if (FINAL.includes(o.status)) throw new Error('الطلب منتهي');
      const c = st.exists() ? (st.data().commission || 0) : 0; const now = Date.now(); const d = String(new Date(now).getDate());
      const items = {}; o.items.forEach(i => { items[i.id] = { n: i.name, q: increment(i.qty) }; });
      tx.update(ref, { status, commission: c, deliveredAtMs: now, history: [...o.history, { s: status, t: now }], ...(courierNote != null ? { courierNote } : {}) });
      tx.set(doc(db, 'stats', month(now)), { orders: increment(1), sales: increment(o.total), commission: increment(c), days: { [d]: { o: increment(1), s: increment(o.total) } }, items }, { merge: true });
      tx.set(doc(db, 'stats', 'customers'), { [o.uid]: { n: o.name, p: o.phone, c: increment(1), t: increment(o.total) } }, { merge: true });
      if (o.coupon) tx.set(doc(db, 'coupons', o.coupon), { uses: increment(1) }, { merge: true });
    });
  }),
  saveOrderNote: (id, note) => updateDoc(doc(db, 'orders', id), { courierNote: note }),
  async getStats(key) { const s = await getDoc(doc(db, 'stats', key)); return s.exists() ? s.data() : { orders: 0, sales: 0, commission: 0, days: {}, items: {} }; },
  async getCustomers() { const s = await getDoc(doc(db, 'stats', 'customers')); return s.exists() ? s.data() : {}; },
  async listCoupons() { const s = await getDocs(collection(db, 'coupons')); return s.docs.map(d => d.data()); },
  saveCoupon: c => setDoc(doc(db, 'coupons', c.code), c),
  deleteCoupon: code => deleteDoc(doc(db, 'coupons', code)),
  watchMessages: cb => { let un, dead = false; const start = () => { try { un?.(); } catch {} un = onSnapshot(query(collection(db, 'messages'), orderBy('createdAtMs', 'desc'), limit(40)), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), e => { console.error(e); if (!dead) setTimeout(start, 4000); }); }; start(); return () => { dead = true; try { un?.(); } catch {} }; },
  markMessage: (id, read) => updateDoc(doc(db, 'messages', id), { read }),
  async getSettings() { const s = await getDoc(doc(db, 'admin', 'settings')); return s.exists() ? s.data() : { commission: 5, sound: true, autoPrint: false }; },
  saveSettings: s => setDoc(doc(db, 'admin', 'settings'), s),
  async uploadImage(file) {
    const cl = CONFIG.cloudinary;
    const blob = await compressImage(file, cl.cloudName ? 900 : 360, cl.cloudName ? .82 : .6);
    if (cl.cloudName && cl.uploadPreset) {
      const fd = new FormData(); fd.append('file', blob); fd.append('upload_preset', cl.uploadPreset);
      const r = await fetch(`https://api.cloudinary.com/v1_1/${cl.cloudName}/image/upload`, { method: 'POST', body: fd });
      const j = await r.json(); if (!j.secure_url) throw new Error('فشل رفع الصورة'); return j.secure_url.replace('/upload/', '/upload/f_auto,q_auto,w_600/');
    }
    return blobToDataURL(blob);
  }
};
