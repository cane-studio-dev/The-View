import { ART } from './art.js';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const num = n => Number(n || 0).toLocaleString('en-US');
export const egp = n => `${num(n)} ج`;
export const ls = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} }
};
export const uid = (p = 'x') => p + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);

export const STATUS = {
  new: { t: 'طلب جديد', i: '🆕', c: '#e8590c' },
  accepted: { t: 'تم قبول الطلب', i: '✅', c: '#1c7ed6' },
  preparing: { t: 'قيد التحضير', i: '👨‍🍳', c: '#f08c00' },
  out: { t: 'في الطريق إليك', i: '🛵', c: '#7048e8' },
  delivered: { t: 'تم التسليم', i: '🎉', c: '#2f9e44' },
  rejected: { t: 'مرفوض', i: '⛔', c: '#c92a2a' },
  cancelled: { t: 'ملغي', i: '✖️', c: '#868e96' }
};
export const FLOW = ['new', 'accepted', 'preparing', 'out', 'delivered'];
export const ACTIVE = ['new', 'accepted', 'preparing', 'out'];
export const FINAL = ['delivered', 'rejected', 'cancelled'];
export const NEXT = { new: 'accepted', accepted: 'preparing', preparing: 'out', out: 'delivered' };
export const NEXT_LABEL = { new: 'قبول الطلب', accepted: 'ابدأ التحضير', preparing: 'خرج للتوصيل', out: 'تم التسليم' };

export const prices = it => (it.prices && it.prices.length ? it.prices : [{ label: '', p: it.price }]);
export const minPrice = it => Math.min(...prices(it).map(x => x.p));


// صور افتراضية للأصناف (لو الصنف ملوش صورة مرفوعة من الداش): القسم + كلمات من الاسم → ملف الصورة
const PH = {
 c1:[[['كريسبي','سوبر كرنش'],28]],_c1:27,
 c2:[[['شيش','استربس','زنجر','بانيه','فاهيتا'],25],[['كبدة','سجق','هوت دوج'],26],[['شاورما'],24]],_c2:24,
 c3:[[['كفتة'],29],[['هوت دوج','سجق'],30],[['كبدة'],31],[['شاورما'],24]],
 c4:[[['شيش','صدور','جريل'],25]],
 c5:[[['جراند'],37],[['ذا فيو'],39],[['ماجنم','توستر'],38]],
 c6:[[['بولونيز','سادة'],20],[['نجرسكو'],21],[['مكس','كرانشي'],22],[['الفريدو'],23]],
 c7:[[['بانية','ايطاليانو'],10],[['كرسبي','ذا فيو','ميكس','استربس'],11],[['شيش','فاهيتا'],12],[['شاورما','شوي'],13],[['زنجر','سوبر','تكساس'],14],[['كوردن'],15]],
 c8:[[['سجق','كفتة'],16],[['هوت دوج'],17],[['شاورما','فاهيتا','مشكل'],18],[['جبنة'],19]],
 c9:[[[''],19]],
 c10:[[['كلاسيك'],32],[['جبنة'],33],[['تيستي','باربكيو','دبل'],34],[['مشروم'],35],[['ذا فيو','قنبلة'],36]],
 c11:[[['كريب','حلاوة'],43],[['وافل'],44]],
 c12:[[['كرانشي','مكس','ذا فيو'],1],[['شاورما'],2],[['بانيه','بانية','استريبس'],3],[['سادة'],4],[['فاهيتا','كبدة','شيش'],0]],
 c13:[[['التوفير','بروست'],6],[['العيلة'],7],[['الصحاب','الأكيل'],5]],
 c14:[[['مكس'],9],[['سناك','ديز'],8]],
 c15:[[['صوصات','صوص'],'g00'],[['مياه'],'g01'],[['مخلل'],'g02'],[['كول سلو'],42],[['موتزاريلا'],41],[['بطاطس'],40],[['كانز','بيبسي'],45]],
 c16:[[['صن شاين'],'g09'],[['شاي'],'g03'],[['قهوة'],'g04'],[['يانسون'],'g05'],[['نعناع'],'g06'],[['مانجو'],'g07'],[['جوافة'],'g08'],[['صن شاين'],'g09'],[['تلج'],'g10'],[['أوريو'],46],[['آيس','ليمون'],47]],
 c17:[[['شيش','استربس','زنجر','بانيه','فاهيتا'],25],[['كبدة','سجق','هوت دوج'],26],[['شاورما'],24]],_c17:24,
 c18:[[['كفتة','سجق'],29],[['كبدة'],31],[['برجر'],32],[['مكس'],33]],
 c19:[[['بانيه'],10],[['استربس','مكس'],11],[['شيش','فاهيتا'],12],[['شاورما'],13],[['كفتة','سجق'],16],[['بطاطس'],19]]
};
export function photoFor(catId, name = '') {
  if (name.startsWith('بطاطس') || name === 'بطاطس') return /موتزاريلا|سيدر|جبن|شاورما|شيش|فاهيتا|استربس|بانيه|كبدة|زنجر|سجق|هوت/.test(name) ? 'f41.jpg' : 'f40.jpg';
  for (const [kws, n] of (PH[catId] || [])) if (kws.some(k => name.includes(k))) return typeof n === 'string' ? n + '.jpg' : `f${String(n).padStart(2, '0')}.jpg`;
  const d = PH['_' + catId]; return d != null ? `f${String(d).padStart(2, '0')}.jpg` : '';
}
export const itemImg = (it, cat) => it.img || photoFor(cat?.id, it.name || '');

export function artFor(icon) { return ART[icon] || ART.box; }
export function imgHTML(it, cat) {
  const src = itemImg(it, cat);
  if (src) return `<img src="${esc(src)}" alt="${esc(it.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='ph.jpg'">`;
  return `<div class="art">${artFor(cat?.icon)}</div>`;
}

export function couponCheck(c, subtotal, now = Date.now()) {
  if (!c) return { ok: false, msg: 'الكوبون غير صحيح' };
  if (!c.active) return { ok: false, msg: 'الكوبون غير مفعّل' };
  if (c.expires && now > new Date(c.expires + 'T23:59:59').getTime()) return { ok: false, msg: 'الكوبون منتهي' };
  if (c.maxUses && (c.uses || 0) >= c.maxUses) return { ok: false, msg: 'الكوبون خلص عدد استخداماته' };
  if (c.min && subtotal < c.min) return { ok: false, msg: `الحد الأدنى للكوبون ${egp(c.min)}` };
  const d = c.type === 'percent' ? Math.floor(subtotal * c.value / 100) : Math.min(c.value, subtotal);
  return { ok: true, discount: d, msg: `تم تطبيق الخصم ${egp(d)}` };
}
export function totals(lines, zone, coupon) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const chk = coupon ? couponCheck(coupon, subtotal) : { ok: false, discount: 0 };
  const discount = chk.ok ? chk.discount : 0;
  const delivery = zone ? zone.fee : 0;
  return { subtotal, discount, delivery, total: Math.max(0, subtotal - discount) + delivery, couponOk: chk.ok };
}
export const orderNo = () => String(Date.now()).slice(-6);

export function fmtDate(t) {
  const d = new Date(t || Date.now());
  return d.toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
}
export function ago(t) {
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return 'الآن';
  if (m < 60) return `من ${m} دقيقة`;
  const h = Math.round(m / 60);
  return h < 24 ? `من ${h} ساعة` : `من ${Math.round(h / 24)} يوم`;
}
export function toast(msg, kind = '') {
  let box = $('#toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; box.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3000);
}
let actx, master;
export function unlockAudio() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (!master) { const c = actx.createDynamicsCompressor(); c.threshold.value = -24; c.ratio.value = 12; master = actx.createGain(); master.gain.value = 1; master.connect(c); c.connect(actx.destination); }
    actx.resume();
  } catch {}
  return actx && actx.state === 'running';
}
export const audioReady = () => !!actx && actx.state === 'running';
// جرس عالي: موجتين مربعتين متتاليتين بأعلى مستوى + اهتزاز
export function bell(rings = 4) {
  if (!unlockAudio()) return false;
  const t0 = actx.currentTime + 0.02;
  for (let i = 0; i < rings * 2; i++) {
    [1318, 1976].forEach((f, k) => {
      const o = actx.createOscillator(), g = actx.createGain(); o.type = k ? 'square' : 'sawtooth'; o.frequency.value = i % 2 ? f * 0.75 : f; o.connect(g); g.connect(master);
      const t = t0 + i * 0.2; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1, t + 0.01); g.gain.setValueAtTime(1, t + 0.14); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19); o.start(t); o.stop(t + 0.2);
    });
  }
  try { navigator.vibrate && navigator.vibrate([300, 120, 300, 120, 500]); } catch {}
  return true;
}
export const beep = bell;

// ===== الفاتورة (فخمة) — copy: customer | rest | courier | both =====
const LOGO = '<svg viewBox="0 0 64 64" width="54" height="54"><circle cx="32" cy="32" r="30" fill="#d6a83c"/><circle cx="32" cy="32" r="25" fill="#5c0a14"/><path d="M10 32c8-12 36-12 44 0-8 12-36 12-44 0z" fill="#f7ecd6"/><circle cx="32" cy="32" r="8" fill="#d6a83c"/><circle cx="32" cy="32" r="4" fill="#5c0a14"/></svg>';
export function invoiceHTML(o, store, { thermal = false, kitchen = false, copy = 'customer' } = {}) {
  const T = thermal, G = T ? '#000' : '#b8892b', M = T ? '#000' : '#5c0a14';
  const css = `*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Cairo,Tahoma,Arial,sans-serif;margin:0;padding:${T ? '2mm' : '18px'};color:#1b1412;direction:rtl;${T ? 'width:74mm;font-size:12px' : 'max-width:720px;margin:auto;font-size:14px;background:#fff'}}
.fr{border:${T ? 2 : 3}px double ${G};border-radius:${T ? 4 : 18}px;padding:${T ? '6px' : '22px 24px'};position:relative}${T ? '' : '.fr::before{content:"";position:absolute;inset:6px;border:1px solid #d6a83c88;border-radius:13px;pointer-events:none}'}
.hd{text-align:center}.hd svg{display:${T ? 'none' : 'block'};margin:0 auto 4px}h1{margin:0;font-size:${T ? 20 : 30}px;color:${M};letter-spacing:.5px}.sub{color:#6b5b52;font-size:${T ? 11 : 13}px;margin:1px 0}
.bdg{display:inline-block;margin:8px 0 2px;padding:3px 16px;border:1.5px solid ${G};border-radius:20px;font-weight:800;color:${M};font-size:${T ? 12 : 14}px;${T ? '' : 'background:#fbf3df'}}
.rule{height:${T ? 0 : 2}px;margin:10px 0;border-top:${T ? '1px dashed #000' : '0'};${T ? '' : 'background:linear-gradient(90deg,transparent,#d6a83c,transparent)'}}
.mg{display:grid;grid-template-columns:${T ? '1fr' : '1fr 1fr'};gap:3px 14px}.mg div{margin:1px 0}.mg b{color:${M}}.full{grid-column:1/-1}
table{width:100%;border-collapse:collapse}th{text-align:right;padding:6px 4px;font-size:${T ? 12 : 13}px;${T ? 'border-bottom:1px solid #000' : `background:${M};color:#f5deaa`}}td{padding:5px 4px;border-bottom:1px ${T ? 'dashed #999' : 'solid #eadfce'};vertical-align:top}.c{text-align:center;width:44px}.n{text-align:left;width:76px;white-space:nowrap}
.tot td{border:0;padding:2px 4px}.big td{font-size:${T ? 16 : 20}px;font-weight:900;color:${M};border-top:2px solid ${G};padding-top:7px}
.cash{margin:10px 0;border:2px solid ${M};border-radius:14px;text-align:center;padding:8px;${T ? '' : 'background:#fbf3df'}}.cash small{display:block;font-weight:700}.cash b{font-size:${T ? 24 : 34}px;color:${M}}
.bigline{font-size:${T ? 15 : 19}px;font-weight:800}.note{border:1px dashed ${G};border-radius:10px;padding:6px 10px;margin-top:8px}
.ft{text-align:center;margin-top:12px;color:${M};font-weight:700}.ft small{display:block;color:#7a6b61;font-weight:400;font-size:11px;margin-top:2px}.pb{page-break-after:always;margin-bottom:${T ? '8mm' : '0'}}`;
  const items = o.items.map(i => `<tr><td>${esc(i.name)}${i.size ? ` <small>(${esc(i.size)})</small>` : ''}</td><td class="c">${i.qty}</td>${kitchen ? '' : `<td class="n">${num(i.price * i.qty)}</td>`}</tr>`).join('');
  const dt = fmtDate(o.createdAtMs || o.createdAt);
  const head = badge => `<div class="hd">${LOGO}<h1>${esc(store.name || 'ذا فيو')}</h1><div class="sub">${esc(store.tagline || '')}</div><div class="sub">${esc(store.address || '')}${store.phone ? ' — ' + esc(store.phone) : ''}</div><span class="bdg">${badge}</span></div><div class="rule"></div>`;
  const tbl = `<table><tr><th>الصنف</th><th class="c">الكمية</th>${kitchen ? '' : '<th class="n">السعر</th>'}</tr>${items}</table>`;
  const tots = kitchen ? '' : `<div class="rule"></div><table class="tot"><tr><td>المجموع</td><td class="n">${num(o.subtotal)}</td></tr>${o.discount ? `<tr><td>خصم ${o.coupon ? '(' + esc(o.coupon) + ')' : ''}</td><td class="n">-${num(o.discount)}</td></tr>` : ''}<tr><td>التوصيل</td><td class="n">${num(o.delivery)}</td></tr><tr class="big"><td>الإجمالي</td><td class="n">${num(o.total)} ج</td></tr></table>`;
  const notes = (o.note ? `<div class="note"><b>ملاحظة العميل:</b> ${esc(o.note)}</div>` : '') + (o.courierNote ? `<div class="note"><b>ملاحظة المندوب:</b> ${esc(o.courierNote)}</div>` : '');
  const sec = kind => {
    if (kind === 'courier') return `<div class="fr">${head('🛵 نسخة الدليفري')}
      <div class="mg"><div class="full bigline">👤 ${esc(o.name || '')}</div><div class="full bigline" dir="ltr" style="text-align:right">📞 ${esc(o.phone || '')}</div><div class="full bigline">📍 ${esc(o.address || '')}</div><div><b>المنطقة:</b> ${esc(o.zoneName || '')}</div><div><b>طلب:</b> #${esc(o.no)}</div>${o.mapLink ? `<div class="full"><b>الموقع:</b> ${esc(o.mapLink)}</div>` : ''}</div>
      <div class="rule"></div>${tbl}<div class="cash"><small>المطلوب تحصيله من العميل (كاش)</small><b>${num(o.total)} ج</b></div>${notes}<div class="ft">رقم المطعم: ${esc(store.phone || '')}<small>${dt}</small></div></div>`;
    const badge = kind === 'rest' ? '🏪 نسخة المطعم' : kitchen ? '🍳 طلب للمطبخ' : 'فاتورة';
    return `<div class="fr">${head(badge)}<div class="mg"><div><b>رقم الطلب:</b> #${esc(o.no)}</div><div><b>التاريخ:</b> ${dt}</div><div><b>العميل:</b> ${esc(o.name || '')}</div><div><b>الموبايل:</b> ${esc(o.phone || '')}</div><div><b>المنطقة:</b> ${esc(o.zoneName || '')}</div><div><b>الدفع:</b> كاش عند الاستلام</div><div class="full"><b>العنوان:</b> ${esc(o.address || '')}</div>${o.mapLink ? `<div class="full"><b>الموقع:</b> ${esc(o.mapLink)}</div>` : ''}</div>
      <div class="rule"></div>${tbl}${tots}${notes}<div class="ft">شكراً لثقتكم في ${esc(store.name || 'ذا فيو')} ❤️<small>نتمنى لكم وجبة شهية</small></div></div>`;
  };
  const kinds = copy === 'both' ? ['rest', 'courier'] : [copy];
  return `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>فاتورة #${esc(o.no)}</title><style>${css}@page{margin:${T ? 0 : '10mm'}}</style><body>${kinds.map((k, i) => `<div class="${i < kinds.length - 1 ? 'pb' : ''}">${sec(k)}</div>`).join('')}</body></html>`;
}
// الفاتورة كصورة PNG (من غير مكتبات خارجية)
export async function invoiceImage(html) {
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:-9999px;top:0;width:760px;height:10px;border:0'; document.body.appendChild(f);
  const d = f.contentWindow.document; d.open(); d.write(html); d.close(); await new Promise(r => setTimeout(r, 300));
  const w = 760, h = d.documentElement.scrollHeight + 8, ser = new XMLSerializer();
  const xml = ser.serializeToString(d.querySelector('style')) + ser.serializeToString(d.body).replace('<body', '<div').replace('</body>', '</div>'); f.remove();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}"><foreignObject width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="background:#fff;width:${w}px">${xml}</div></foreignObject></svg>`;
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  const cv = document.createElement('canvas'); cv.width = w * 2; cv.height = h * 2; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(img, 0, 0);
  return new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error('img')), 'image/png'));
}
export function printHTML(html) {
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(f); const d = f.contentWindow.document; d.open(); d.write(html); d.close();
  setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch {} setTimeout(() => f.remove(), 4000); }, 350);
}
export function compressImage(file, max = 640, q = 0.78) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas');
      c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => b ? res(b) : rej(new Error('compress')), 'image/jpeg', q);
    };
    img.onerror = rej; img.src = url;
  });
}
export const blobToDataURL = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });

// منع الزووم (قرص/دبل تاب/ctrl+scroll) عشان يبان زي تطبيق
['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => e.preventDefault()));
document.addEventListener('touchmove', e => { if (e.scale && e.scale !== 1) e.preventDefault(); }, { passive: false });
addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0'].includes(e.key)) e.preventDefault(); });
document.addEventListener('contextmenu', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
