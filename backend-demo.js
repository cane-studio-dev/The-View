// وضع التجربة: كل حاجة بتتخزن في المتصفح (localStorage) — للتجربة قبل ربط Firebase.
import { CONFIG } from './config.js';
import { SEED } from './seed.js';
import { ls, uid, FINAL, ACTIVE, compressImage, blobToDataURL } from './core.js';
const K = 'tv_demo_db';
const bc = 'BroadcastChannel' in window ? new BroadcastChannel('tv_demo') : null;
const subs = new Set();
const init = () => {
  const d = { public: JSON.parse(JSON.stringify(SEED)), users: {}, orders: {}, coupons: {
    VIEW10: { code: 'VIEW10', type: 'percent', value: 10, min: 100, active: true, uses: 0, maxUses: 0, expires: '' },
    HELLO15: { code: 'HELLO15', type: 'fixed', value: 15, min: 0, active: true, uses: 0, maxUses: 0, expires: '' } },
    messages: [], stats: {}, customers: {}, settings: { commission: 5, sound: true, autoPrint: false },
    users_admin: { email: CONFIG.adminEmail, pw: 'the view 2' } };
  ls.set(K, d); return d;
};
let db = ls.get(K) || init();
const load = () => (db = ls.get(K) || init());
const save = () => { ls.set(K, db); subs.forEach(f => f()); bc && bc.postMessage(1); };
if (bc) bc.onmessage = () => { load(); subs.forEach(f => f()); };
addEventListener('storage', e => { if (e.key === K) { load(); subs.forEach(f => f()); } });
const watch = fn => { subs.add(fn); fn(); return () => subs.delete(fn); };
const sess = () => { try { return JSON.parse(sessionStorage.getItem('tv_demo_sess')); } catch { return null; } };
const authSubs = new Set();
const setSess = s => { s ? sessionStorage.setItem('tv_demo_sess', JSON.stringify(s)) : sessionStorage.removeItem('tv_demo_sess'); authSubs.forEach(f => f(s)); };
const userOf = s => s && { uid: s.uid, email: s.email, isAdmin: s.email === CONFIG.adminEmail };
const month = t => new Date(t).toISOString().slice(0, 7);
const alias = v => { v = String(v).trim().toLowerCase(); return ['theview', 'the view', 'ذا فيو', 'ذافيو'].includes(v) ? CONFIG.adminEmail : v; };

export const api = {
  mode: 'demo',
  async getPublic() { load(); return db.public; },
  async savePublic(doc) { load(); db.public = doc; save(); },
  onAuth(cb) { authSubs.add(cb); cb(userOf(sess())); const f = s => cb(userOf(s)); authSubs.delete(cb); authSubs.add(f); return () => authSubs.delete(f); },
  async signUp(email, pw, zoneId, extra = {}) {
    load(); email = email.trim().toLowerCase();
    if (email === CONFIG.adminEmail) throw new Error('الإيميل ده غير متاح');
    if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('اكتب إيميل صحيح');
    if (pw.length < 6) throw new Error('كلمة المرور لازم 6 حروف على الأقل');
    if (Object.values(db.users).some(u => u.email === email)) throw new Error('الإيميل ده مسجّل قبل كده');
    const id = uid('u'); db.users[id] = { email, pw, profile: { zoneId, name: extra.name || '', phone: extra.phone || '', address: '' } }; save();
    setSess({ uid: id, email }); return userOf({ uid: id, email });
  },
  async signIn(e, pw) {
    load(); const email = alias(e);
    if (email === CONFIG.adminEmail) { if (pw !== db.users_admin.pw) throw new Error('كلمة المرور غلط'); setSess({ uid: 'admin', email }); return userOf({ uid: 'admin', email }); }
    const [id, u] = Object.entries(db.users).find(([, u]) => u.email === email) || [];
    if (!u || u.pw !== pw) throw new Error('الإيميل أو كلمة المرور غلط');
    setSess({ uid: id, email }); return userOf({ uid: id, email });
  },
  async signOut() { setSess(null); },
  async getProfile() { load(); const s = sess(); return s && db.users[s.uid] ? db.users[s.uid].profile : null; },
  async saveProfile(p) { load(); const s = sess(); if (s && db.users[s.uid]) { Object.assign(db.users[s.uid].profile, p); save(); } },
  async createOrder(o) {
    load(); const s = sess(); const id = uid('o');
    db.orders[id] = { ...o, id, uid: s.uid, email: s.email, status: 'new', history: [{ s: 'new', t: Date.now() }], createdAtMs: Date.now() };
    save(); return id;
  },
  watchOrder(id, cb) { return watch(() => { load(); cb(db.orders[id] || null); }); },
  async myOrders() { load(); const s = sess(); return Object.values(db.orders).filter(o => o.uid === s?.uid).sort((a, b) => b.createdAtMs - a.createdAtMs).slice(0, 30); },
  async confirmReceived(id) { load(); const o = db.orders[id]; if (!o || o.status !== 'out') throw new Error('الطلب لسه مخرجش للتوصيل'); if (!o.receivedAt) { o.receivedAt = Date.now(); o.history.push({ s: 'received', t: Date.now() }); save(); } },
  async cancelOrder(id, reason) { load(); const o = db.orders[id]; if (!o || o.status !== 'new') throw new Error('not new'); if (o && o.status === 'new') { o.status = 'cancelled'; o.cancelReason = reason || ''; o.history.push({ s: 'cancelled', t: Date.now() }); save(); } },
  async getCoupon(code) { load(); return db.coupons[String(code).trim().toUpperCase()] || null; },
  async sendMessage(m) { load(); const s = sess(); const id = uid('m'); db.messages.unshift({ id, ...m, uid: s?.uid, email: s?.email, read: false, createdAtMs: Date.now() }); save(); },
  // ---- الإدارة ----
  watchActive(cb) { return watch(() => { load(); cb(Object.values(db.orders).filter(o => ACTIVE.includes(o.status)).sort((a, b) => a.createdAtMs - b.createdAtMs)); }); },
  async historyOrders(n = 30, cursor = Infinity) {
    load(); const all = Object.values(db.orders).sort((a, b) => b.createdAtMs - a.createdAtMs).filter(o => o.createdAtMs < cursor);
    const page = all.slice(0, n); return { orders: page, cursor: page.length ? page.at(-1).createdAtMs : cursor, done: all.length <= n };
  },
  async setStatus(order, status, courierNote) {
    load(); const o = db.orders[order.id]; if (!o || FINAL.includes(o.status)) throw new Error('الطلب منتهي');
    o.status = status; o.history.push({ s: status, t: Date.now() }); if (courierNote != null) o.courierNote = courierNote;
    if (status === 'delivered') {
      const c = db.settings.commission || 0; o.commission = c; o.deliveredAtMs = Date.now();
      const m = (db.stats[month(Date.now())] ||= { orders: 0, sales: 0, commission: 0, days: {}, items: {} });
      m.orders++; m.sales += o.total; m.commission += c; const d = new Date().getDate();
      m.days[d] ||= { o: 0, s: 0 }; m.days[d].o++; m.days[d].s += o.total;
      o.items.forEach(i => { const e = (m.items[i.id] ||= { n: i.name, q: 0 }); e.q += i.qty; });
      const cu = (db.customers[o.uid] ||= { n: o.name, p: o.phone, c: 0, t: 0 }); cu.c++; cu.t += o.total; cu.n = o.name; cu.p = o.phone;
      if (o.coupon && db.coupons[o.coupon]) db.coupons[o.coupon].uses = (db.coupons[o.coupon].uses || 0) + 1;
    }
    save();
  },
  async saveOrderNote(id, note) { load(); db.orders[id].courierNote = note; save(); },
  async getStats(key) { load(); return db.stats[key] || { orders: 0, sales: 0, commission: 0, days: {}, items: {} }; },
  async getCustomers() { load(); return db.customers; },
  async listCoupons() { load(); return Object.values(db.coupons); },
  async saveCoupon(c) { load(); db.coupons[c.code] = c; save(); },
  async deleteCoupon(code) { load(); delete db.coupons[code]; save(); },
  watchMessages(cb) { return watch(() => { load(); cb(db.messages.slice(0, 40)); }); },
  async markMessage(id, read) { load(); const m = db.messages.find(x => x.id === id); if (m) { m.read = read; save(); } },
  async getSettings() { load(); return db.settings; },
  async saveSettings(s) { load(); db.settings = s; save(); },
  async uploadImage(file) {
    const cl = CONFIG.cloudinary;
    const blob = await compressImage(file, cl.cloudName ? 900 : 360, cl.cloudName ? .82 : .6);
    if (cl.cloudName && cl.uploadPreset) {
      const fd = new FormData(); fd.append('file', blob); fd.append('upload_preset', cl.uploadPreset);
      const r = await fetch(`https://api.cloudinary.com/v1_1/${cl.cloudName}/image/upload`, { method: 'POST', body: fd });
      const j = await r.json(); if (!j.secure_url) throw new Error('فشل رفع الصورة'); return j.secure_url.replace('/upload/', '/upload/f_auto,q_auto,w_600/');
    }
    return blobToDataURL(blob);
  },
  resetDemo() { ls.del(K); sessionStorage.clear(); location.reload(); }
};
