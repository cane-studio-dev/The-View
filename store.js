import { SEED } from './seed.js';
let api, DEMO;
import { CONFIG } from './config.js';
import { invoiceImage, $, $$, esc, egp, num, ls, uid, STATUS, FLOW, ACTIVE, FINAL, prices, minPrice, imgHTML, artFor, totals, couponCheck, orderNo, toast, invoiceHTML, printHTML, ago, fmtDate } from './core.js';

const PREVIEW = new URLSearchParams(location.search).has('preview');
if (PREVIEW) document.body.classList.add('pv');
let pub = null, cats = [], user = null, profile = null, coupon = null, q = '';
let goNow = false, signupData = null, cart = ls.get('tv_cart', []), favs = ls.get('tv_favs', []), zoneId = ls.get('tv_zone', '');
let unwatch = null, lastOrder = null;

// ---------- الثيم ----------
const THEMES = [['light', 'كلاسيك', '#8c1425', '#d9a93a'], ['dark', 'ليلي', '#1f1b1a', '#f0cd7a'], ['royal', 'أخضر ملكي', '#0f5132', '#e0b84a'], ['navy', 'أزرق عميق', '#14305c', '#e8c26a'], ['noir', 'أسود ودهبي', '#161616', '#e6b800'], ['sunset', 'برتقالي دافي', '#c2410c', '#fbbf24']];
const applyTheme = (t, save) => { if (!THEMES.some(x => x[0] === t)) t = 'light'; document.documentElement.dataset.theme = t; $('#btnTheme').textContent = '🎨'; if (save) ls.set('tv_theme', t); };
applyTheme(ls.get('tv_theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
let snd = ls.get('tv_snd', true);
$('#btnTheme').onclick = () => {
  const cur = document.documentElement.dataset.theme;
  const m = modal(`<h2>🎨 مظهر المتجر</h2><p style="color:var(--mut);margin:0 0 10px">اختار الألوان اللي تعجبك</p><div class="thg">${THEMES.map(([k, n, a, b]) => `<button data-th="${k}" class="${k === cur ? 'on' : ''}"><span style="background:linear-gradient(135deg,${a} 55%,${b} 55%)"></span>${n}</button>`).join('')}</div>
  <button class="btn ghost block" id="sndb" style="margin-top:12px">${snd ? '🔊 صوت الإضافة: شغال' : '🔇 صوت الإضافة: مقفول'}</button>`, 'thModal');
  $$('[data-th]', m).forEach(b => b.onclick = () => { applyTheme(b.dataset.th, true); $$('[data-th]', m).forEach(x => x.classList.toggle('on', x === b)); });
  $('#sndb').onclick = e => { snd = !snd; ls.set('tv_snd', snd); e.target.textContent = snd ? '🔊 صوت الإضافة: شغال' : '🔇 صوت الإضافة: مقفول'; if (snd) blip(); };
};
// هيدر بيصغر + صوت/اهتزاز + طيران للسلة
addEventListener('scroll', () => document.querySelector('.top').classList.toggle('sm', scrollY > 50), { passive: true });
let ac; function blip() { if (!snd) return; try { navigator.vibrate?.(18); ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + .09); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .18); } catch {} }
let tapEl = null; document.addEventListener('pointerdown', e => { tapEl = e.target.closest('[data-act=add],#add,#now'); }, true);
function fly() {
  const from = tapEl; tapEl = null; const to = document.querySelector('#nav [data-nav=cart] i') || $('#btnCart'); if (!from || !to || !from.getBoundingClientRect) return;
  const host = from.closest('.card') || from.closest('.modal') || document.body, img = host.querySelector('img'), a = (img || from).getBoundingClientRect(), b = to.getBoundingClientRect();
  const d = document.createElement(img ? 'img' : 'div'); if (img) d.src = img.currentSrc || img.src; else d.textContent = '🍔';
  d.style.cssText = `position:fixed;z-index:200;left:${a.left + a.width / 2 - 36}px;top:${a.top + a.height / 2 - 36}px;width:72px;height:72px;border-radius:50%;object-fit:cover;background:#fff;border:3px solid #d6a83c;box-shadow:0 8px 24px #0006;pointer-events:none;font-size:40px;text-align:center;line-height:66px`; document.body.appendChild(d);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 70}px) scale(.8)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.15)`, opacity: .4 }], { duration: 650, easing: 'cubic-bezier(.5,0,.7,.4)' }).onfinish = () => { d.remove(); to.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 300 }); };
}
// ---------- تحميل ----------
$('#menu').innerHTML = '<div class="grid">' + '<div class="skel"></div>'.repeat(4) + '</div>';
async function load(force) {
  try { pub = await api.getPublic(force); } catch (e) { console.error(e); }
  if (!pub) { $('#menu').innerHTML = '<div class="empty"><h3>المتجر لسه بيتجهّز 🛠</h3><p>صاحب المطعم لازم يدخل لوحة التحكم ويضغط «تحميل المنيو الأساسي».</p></div>'; return; }
  cats = (pub.categories || []).map(c => ({ ...c, items: c.items || [] })); zones();
  try { render(); } catch (e) { console.error(e); $('#menu').innerHTML = '<div class="empty"><h3>حصل خطأ في عرض المنيو</h3><p dir="ltr" style="font-size:12px">' + esc(String(e && e.message || e)) + '</p></div>'; }
}
const zones = () => (pub?.zones || []).filter(z => z.active !== false);
const zoneObj = () => zones().find(z => z.id === zoneId) || null;
const allItems = () => cats.flatMap(c => c.items.map(i => ({ ...i, _c: c })));
const findItem = id => allItems().find(i => i.id === id);

function render() {
  const s = pub.store || {}; if (!ls.get('tv_theme') && s.theme) applyTheme(s.theme); $('#sname').textContent = s.name || 'ذا فيو'; document.title = `${s.name || 'ذا فيو'} — اطلب أونلاين`;
  $('#status').innerHTML = s.open ? `<div class="status open">🟢 مفتوح دلوقتي — التوصيل خلال ${esc(s.eta || '45')} دقيقة تقريباً</div>` : `<div class="status closed">🔴 المطعم مقفول حالياً — تقدر تتصفح المنيو وتطلب لما نفتح</div>`;
  $('#ann').innerHTML = s.announcement ? `<div class="ann">📢 ${esc(s.announcement)}</div>` : '';
  const bimg = b => b.img || (/العيلة|بوكس|وجبة/.test(b.title) ? 'f07.jpg' : /الطلبة|طلبة|سوري/.test(b.title) ? 'f24.jpg' : '');
  $('#hero').innerHTML = (pub.banners || []).filter(b => b.active !== false).map(b => { const im = bimg(b); return im ? `<div class="bn ph" style="--bg:url(${esc(im)})"><div class="tx"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div><img class="pic" src="${esc(im)}" alt="${esc(b.title)}" loading="eager" onerror="this.remove()"></div>` : `<div class="bn"><div><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div><div class="art">${artFor(b.icon)}</div></div>`; }).join('');
  $('#info').innerHTML = `<span>📍 ${esc(s.address || '')}</span>${s.phone ? `<a href="tel:${esc(s.phone)}">📞 ${esc(s.phone)}</a>` : ''}${s.whatsapp ? `<a href="https://wa.me/${esc(s.whatsapp)}" target="_blank" rel="noopener">💬 واتساب</a>` : ''}`;
  renderMenu(); renderBar();
}
function card(it, c) { try { return card0(it, c); } catch (e) { console.error('card', it && it.id, e); return ''; } }
function card0(it, c) {
  const ps = prices(it), multi = ps.length > 1, inCart = cart.filter(l => l.id === it.id);
  const tags = (it.soldOut ? '<span class="tag" style="background:#555">نفد</span>' : it.hot ? '<span class="tag">🔥 الأكثر طلباً</span>' : '');
  let act;
  if (multi) act = `<div class="sizes">${ps.map(p => `<button class="sz" data-act="add" data-id="${it.id}" data-size="${esc(p.label)}"><span>${esc(p.label)}</span><b>${num(p.p)} ج</b></button>`).join('')}</div>`;
  else { const l = inCart[0]; act = l ? `<div class="step"><button data-act="dec" data-key="${esc(l.key)}">−</button><b>${l.qty}</b><button data-act="inc" data-key="${esc(l.key)}">+</button></div>` : `<button class="add" data-act="add" data-id="${it.id}" data-size="">إضافة للسلة +</button>`; }
  return `<article class="card ${it.soldOut ? 'sold' : ''}" data-id="${it.id}">${tags}<button class="fav" data-act="fav" data-id="${it.id}">${favs.includes(it.id) ? '❤️' : '🤍'}</button><div class="im">${imgHTML(it, c)}</div>
  <div class="bd"><h3>${esc(it.name)}</h3>${it.desc ? `<div class="ds">${esc(it.desc)}</div>` : ''}<div class="pr">${multi ? '' : `<span class="price">${num(ps[0].p)} <small>جنيه</small></span>`}</div>${act}</div></article>`;
}
function renderMenu() {
  const term = q.trim(); let html = '', chips = '';
  const match = i => !term || i.name.includes(term) || (i.desc || '').includes(term);
  const hot = allItems().filter(i => i.hot && !i.soldOut && match(i));
  if (hot.length && !term) { html += `<section class="sec" id="s-hot"><h2>🔥 الأكثر طلباً</h2><div class="grid">${hot.map(i => card(i, i._c)).join('')}</div></section>`; chips += `<a class="chip" href="#s-hot">🔥 الأكثر طلباً</a>`; }
  const fv = allItems().filter(i => favs.includes(i.id) && match(i));
  if (fv.length && !term) { html += `<section class="sec" id="s-fav"><h2>❤️ المفضلة</h2><div class="grid">${fv.map(i => card(i, i._c)).join('')}</div></section>`; chips += `<a class="chip" href="#s-fav">❤️ المفضلة</a>`; }
  cats.forEach(c => { const items = c.items.filter(match); if (!items.length) return; chips += `<a class="chip" href="#s-${c.id}">${esc(c.name.replace('عروض الطلبة — ', '🎓 '))}</a>`; html += `<section class="sec" id="s-${c.id}"><h2>${esc(c.student ? '🎓 ' + c.name : c.name)}</h2><div class="grid">${items.map(i => card(i, c)).join('')}</div></section>`; });
  $('#menu').innerHTML = html || '<div class="empty">مفيش نتايج 🙈</div>'; $('#chips').innerHTML = chips;
}
$('#q').oninput = e => { q = e.target.value; renderMenu(); };
$('#chips').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); $$('.chip').forEach(x => x.classList.toggle('on', x === a)); document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

// ---------- تفاصيل الصنف ----------
function openItem(id) {
  const it = findItem(id); if (!it) return; const ps = prices(it); let sel = 0, qty = 1;
  const m = modal('', 'itemModal'); m.classList.add('dt');
  const draw = () => {
    m.innerHTML = `<button class="x" data-close>✕</button><h2>${esc(it.name)}</h2><div class="big">${imgHTML(it, it._c)}</div>${it.desc ? `<p style="color:var(--mut);margin:4px 0">${esc(it.desc)}</p>` : ''}
    ${ps.length > 1 ? `<div class="sizes">${ps.map((p, i) => `<button class="sz ${i === sel ? 'on' : ''}" data-s="${i}">${esc(p.label)}<b>${num(p.p)} ج</b></button>`).join('')}</div>` : ''}
    <div class="qty"><button data-q="-1">−</button><span>${qty}</span><button data-q="1">+</button></div>
    <button class="btn block" id="addd" ${it.soldOut ? 'disabled' : ''}>${it.soldOut ? 'نفد' : `إضافة للسلة — ${egp(ps[sel].p * qty)}`}</button>${it.soldOut ? '' : '<button class="btn gold block" id="now" style="margin-top:8px">⚡ اطلب الآن</button>'}`;
    $$('[data-s]', m).forEach(b => b.onclick = () => { sel = +b.dataset.s; draw(); }); $$('[data-q]', m).forEach(b => b.onclick = () => { qty = Math.max(1, qty + +b.dataset.q); draw(); });
    $('#addd').onclick = () => { closeModal('itemModal'); addLine(it.id, ps[sel].label, qty); };
    if ($('#now')) $('#now').onclick = () => { closeModal('itemModal'); goNow = true; addLine(it.id, ps[sel].label, qty); setTimeout(() => { if (goNow && ls.get('tv_cart', []).length) { goNow = false; openCart(); } }, 450); };
  }; draw();
}

// ---------- السلة ----------
const saveCart = () => { ls.set('tv_cart', cart); renderBar(); };
let pending = null;
function addLine(id, size, qty = 1) {
  if (!user) { pending = { id, size, qty }; toast('سجّل دخول الأول علشان تقدر تطلب', 'err'); return openAuth(); }
  const it = findItem(id); if (!it || it.soldOut) return; const p = prices(it).find(x => x.label === size) || prices(it)[0];
  const key = id + '|' + p.label; const l = cart.find(x => x.key === key);
  if (l) l.qty += qty; else cart.push({ key, id, name: it.name, size: p.label, price: p.p, qty });
  saveCart(); renderMenu(); toast('اتضاف للسلة ✓', 'good'); blip(); fly();
}
function chg(key, d) { const l = cart.find(x => x.key === key); if (!l) return; l.qty += d; if (l.qty <= 0) cart = cart.filter(x => x !== l); saveCart(); renderMenu(); if ($('#cartModal')) openCart(); }
function renderBar() {
  const n = cart.reduce((s, l) => s + l.qty, 0), sub = cart.reduce((s, l) => s + l.price * l.qty, 0);
  $('#cartN').hidden = !n; $('#cartN').textContent = n; $('#navN').hidden = !n; $('#navN').textContent = n;
  $('#bar').innerHTML = n ? `<div class="cartbar"><div class="c">${n}</div><span>عرض السلة</span><b>${egp(sub)}</b><button class="btn gold" data-act="cart">إتمام الطلب ←</button></div>` : '';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'add') addLine(b.dataset.id, b.dataset.size);
  else if (a === 'inc') chg(b.dataset.key, 1); else if (a === 'dec') chg(b.dataset.key, -1);
  else if (a === 'fav') { const id = b.dataset.id; favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]; ls.set('tv_favs', favs); renderMenu(); }
  else if (a === 'cart') openCart();
});
document.addEventListener('click', e => { const c = e.target.closest('.card[data-id]'); if (!c || e.target.closest('button')) return; openItem(c.dataset.id); });
$('#btnCart').onclick = openCart;

function modal(html, id = 'modal', wide = false) {
  closeModal(id); const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = id + 'Bg';
  bg.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" id="${id}"><button class="x" data-close>✕</button>${html}</div>`;
  bg.onclick = e => { if (e.target === bg || e.target.closest('[data-close]')) closeModal(id); }; document.body.appendChild(bg); return $('#' + id);
}
function closeModal(id = 'modal') { $('#' + id + 'Bg')?.remove(); }

async function openCart() {
  if (!cart.length) { toast('السلة فاضية'); return; }
  const m = modal('', 'cartModal'); const z = zoneObj(); const tt = totals(cart, z, coupon);
  const zs = zones();
  m.innerHTML = `<button class="x" data-close>✕</button><h2>🛒 سلتك</h2>
  ${cart.map(l => `<div class="line"><div class="t"><b>${esc(l.name)}</b>${l.size ? `<small>${esc(l.size)}</small>` : ''}<small>${num(l.price)} ج</small></div><div class="step"><button data-act="dec" data-key="${esc(l.key)}">−</button><b>${l.qty}</b><button data-act="inc" data-key="${esc(l.key)}">+</button></div><b style="min-width:62px;text-align:left">${num(l.price * l.qty)}</b></div>`).join('')}
  <label class="f">منطقة التوصيل</label><select class="inp" id="zsel"><option value="">اختار منطقتك…</option>${zs.map(x => `<option value="${x.id}" ${x.id === zoneId ? 'selected' : ''}>${esc(x.name)} — توصيل ${egp(x.fee)}</option>`).join('')}</select>
  <label class="f">كوبون خصم</label><div class="cp"><input class="inp" id="cpn" placeholder="اكتب الكود" value="${esc(coupon?.code || '')}"><button class="btn gold" id="cpb">تطبيق</button></div><div id="cpm" style="font-size:13px;margin-top:4px"></div>
  <label class="f">ملاحظات على الطلب (اختياري)</label><textarea class="inp" id="note" rows="2" placeholder="مثلاً: من غير بصل">${esc(ls.get('tv_note', ''))}</textarea>
  <div class="tot"><div><span>المجموع</span><span>${egp(tt.subtotal)}</span></div>${tt.discount ? `<div style="color:var(--ok)"><span>خصم (${esc(coupon.code)})</span><span>-${egp(tt.discount)}</span></div>` : ''}<div><span>التوصيل</span><span>${z ? egp(z.fee) : 'اختار المنطقة'}</span></div><div class="g"><span>الإجمالي</span><span>${egp(tt.total)}</span></div></div>
  <button class="btn block" id="go">${user ? 'تأكيد الطلب ✓ (الدفع كاش عند الاستلام)' : 'سجّل دخول وكمّل الطلب'}</button>`;
  $('#zsel').onchange = e => { zoneId = e.target.value; ls.set('tv_zone', zoneId); openCart(); };
  $('#note').oninput = e => ls.set('tv_note', e.target.value);
  $('#cpb').onclick = async () => {
    const code = $('#cpn').value.trim().toUpperCase(); if (!code) { coupon = null; return openCart(); }
    const c = await api.getCoupon(code); const r = couponCheck(c, tt.subtotal);
    if (r.ok) { coupon = c; toast(r.msg, 'good'); openCart(); } else { coupon = null; $('#cpm').innerHTML = `<span style="color:var(--red)">${r.msg}</span>`; }
  };
  $('#go').onclick = async () => { if (!user) return openAuth(true); checkout(); };
}

async function checkout() {
  closeModal('cartModal'); const s = pub.store || {}; if (!zoneObj()) return toast('اختار منطقة التوصيل الأول', 'err');
  const tt = totals(cart, zoneObj(), coupon);
  if (s.minOrder && tt.subtotal < s.minOrder) return toast(`الحد الأدنى للطلب ${egp(s.minOrder)}`, 'err');
  profile = profile || (await api.getProfile()) || {};
  const ad = profile.addr || {};
  const m = modal(`<h2>بيانات التوصيل</h2><label class="f">الاسم</label><input class="inp" id="n" value="${esc(profile.name || '')}"><label class="f">رقم الموبايل</label><input class="inp" id="p" type="tel" inputmode="tel" value="${esc(profile.phone || '')}" placeholder="01xxxxxxxxx">
  <label class="f">الشارع / المنطقة بالتفصيل *</label><input class="inp" id="a1" value="${esc(ad.street || '')}" placeholder="مثال: شارع الجمهورية - بجوار مسجد الرحمن">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label class="f">رقم العمارة / البيت *</label><input class="inp" id="a2" value="${esc(ad.bld || '')}"></div><div><label class="f">الدور / الشقة *</label><input class="inp" id="a3" value="${esc(ad.flat || '')}"></div></div>
  <label class="f">علامة مميزة قريبة (اختياري)</label><input class="inp" id="a4" value="${esc(ad.mark || '')}" placeholder="مثال: أمام صيدلية الشفاء">
  <div class="loc"><button class="btn gold sm" id="gps" type="button">📍 شارك موقعي الحالي</button><small id="gpsm">اختياري — بيساعد المندوب يوصلك أسرع</small></div>
  <div class="tot"><div class="g"><span>الإجمالي (${esc(zoneObj().name)})</span><span>${egp(tt.total)}</span></div></div><button class="btn block" id="ok">✓ ابعت الطلب</button>`, 'coModal');
  let mapLink = ad.mapLink || '';
  $('#gps').onclick = () => { if (!navigator.geolocation) return toast('الموبايل مش بيدعم تحديد الموقع', 'err'); $('#gpsm').textContent = 'جاري تحديد الموقع…'; navigator.geolocation.getCurrentPosition(p => { mapLink = `https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`; $('#gpsm').textContent = '✓ تم تحديد موقعك'; }, () => { $('#gpsm').textContent = 'مقدرناش نحدد موقعك — كمّل بالعنوان'; }, { enableHighAccuracy: true, timeout: 10000 }); };
  $('#ok').onclick = async () => {
    const name = $('#n').value.trim(), phone = $('#p').value.trim(), addr = { street: $('#a1').value.trim(), bld: $('#a2').value.trim(), flat: $('#a3').value.trim(), mark: $('#a4').value.trim(), mapLink };
    if (!name || !/^\+?\d{9,15}$/.test(phone.replace(/\s/g, ''))) return toast('اكتب الاسم ورقم موبايل صحيح', 'err');
    if (addr.street.length < 4 || !addr.bld || !addr.flat) return toast('اكتب العنوان بالتفصيل: الشارع ورقم العمارة والدور', 'err');
    const address = `${addr.street} — عمارة/بيت ${addr.bld} — دور/شقة ${addr.flat}${addr.mark ? ' — ' + addr.mark : ''}`;
    $('#ok').disabled = true;
    try {
      profile = { ...profile, name, phone, address, addr, zoneId }; await api.saveProfile({ name, phone, address, addr, zoneId });
      const z = zoneObj(); const o = { no: orderNo(), name, phone, address, mapLink, zoneId: z.id, zoneName: z.name,
        items: cart.map(l => ({ id: l.id, name: l.name, size: l.size, price: l.price, qty: l.qty })), subtotal: tt.subtotal, discount: tt.discount, coupon: tt.couponOk ? coupon.code : '', delivery: tt.delivery, total: tt.total, note: ls.get('tv_note', ''), pay: 'cash', courierNote: '' };
      const id = await api.createOrder(o); cart = []; coupon = null; ls.del('tv_note'); saveCart(); renderMenu(); closeModal('coModal'); closeModal('cartModal');
      ls.set('tv_last', id); try { Notification.requestPermission?.(); } catch {} watchLast(); openTrack(id); toast('وصلنا طلبك 🎉', 'good');
    } catch (e) { toast(e.message, 'err'); $('#ok').disabled = false; }
  };
}

// ---------- تتبع الطلب ----------
function timeline(o) {
  if (FINAL.includes(o.status) && o.status !== 'delivered') return `<div class="status closed">${STATUS[o.status].i} ${STATUS[o.status].t}</div>`;
  const cur = FLOW.indexOf(o.status);
  return `<div class="tl">${FLOW.map((s, i) => `<div class="s ${i < cur || o.status === 'delivered' ? 'done' : ''} ${i === cur && o.status !== 'delivered' ? 'cur' : ''}"><i>${STATUS[s].i}</i>${STATUS[s].t.replace('تم قبول الطلب', 'تم القبول').replace(' إليك', '')}</div>`).join('')}</div>`;
}
function orderView(o) {
  return `<h2>طلب #${esc(o.no)}</h2><div style="color:var(--mut);font-size:13px">${fmtDate(o.createdAtMs)}</div>${timeline(o)}
  <div class="status ${o.status === 'delivered' ? 'open' : ''}" style="background:var(--line);justify-content:center">${STATUS[o.status].i} ${STATUS[o.status].t}${o.status === 'out' || o.status === 'preparing' ? ' — ' + esc(pub?.store?.eta || '') + ' دقيقة تقريباً' : ''}</div>
  ${o.status === 'out' ? '<button class="btn block" id="recv" style="margin:12px 0 2px;background:#2f9e44;background-image:none;font-size:18px;padding:14px">✅ استلمت الطلب</button><p style="text-align:center;color:var(--mut);font-size:13px;margin:4px 0 8px">اضغط الزرار لما المندوب يوصلك ويسلّمك الأكل</p>' : ''}
  ${o.courierNote ? `<div class="ann">🛵 ملاحظة من المطعم: ${esc(o.courierNote)}</div>` : ''}
  ${o.items.map(i => `<div class="line"><div class="t"><b>${esc(i.name)}</b>${i.size ? ` <small style="display:inline">(${esc(i.size)})</small>` : ''}</div><span>× ${i.qty}</span><b>${num(i.price * i.qty)}</b></div>`).join('')}
  <div class="tot"><div><span>المجموع</span><span>${egp(o.subtotal)}</span></div>${o.discount ? `<div><span>خصم</span><span>-${egp(o.discount)}</span></div>` : ''}<div><span>التوصيل</span><span>${egp(o.delivery)}</span></div><div class="g"><span>الإجمالي</span><span>${egp(o.total)}</span></div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold sm" id="inv">🧾 الفاتورة / PDF</button><button class="btn ghost sm" id="reorder">🔁 اطلب تاني</button></div>${o.status === 'new' ? '<button class="btn block" id="cancel" style="margin-top:12px;background:#c92a2a;background-image:none">❌ إلغاء الطلب</button><p style="text-align:center;color:var(--mut);font-size:13px;margin:6px 0 0">تقدر تلغي الطلب طالما المطعم لسه ما قبلوش</p>' : ACTIVE.includes(o.status) ? `<p style="text-align:center;color:var(--mut);font-size:13px;margin:12px 0 0">الطلب اتقبل وبيتجهز، فمش هينفع تلغيه من هنا.${pub?.store?.phone ? ` لو محتاج تعدّل كلّم المطعم: <a href="tel:${esc(pub.store.phone)}" style="color:var(--red);font-weight:800">${esc(pub.store.phone)}</a>` : ''}</p>` : ''}`;
}
let trackUn = null;
function openTrack(id) {
  const m = modal('<p class="empty">جاري التحميل…</p>', 'trkModal'); trackUn?.();
  trackUn = api.watchOrder(id, o => {
    if (!$('#trkModal') || !o) return; m.innerHTML = `<button class="x" data-close>✕</button>` + orderView(o);
    $('#inv').onclick = () => { const w = modal(`<h2>الفاتورة</h2><iframe id="ifr" style="width:100%;height:60vh;border:1px solid var(--line);border-radius:12px"></iframe><div style="display:flex;gap:8px;margin-top:10px"><button class="btn block" id="pr">🖨 طباعة / PDF</button><button class="btn gold block" id="pim">📷 حفظ كصورة / مشاركة</button></div>`, 'invModal', true); const h = invoiceHTML(o, pub.store || {}); $('#ifr').srcdoc = h; $('#pr').onclick = () => printHTML(h);
      $('#pim').onclick = async () => { try { const b = await invoiceImage(h), file = new File([b], `فاتورة-${o.no}.png`, { type: 'image/png' }); if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: 'فاتورة ذا فيو' }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file.name; a.click(); toast('اتحفظت الصورة ✓', 'good'); } } catch (e) { if (e?.name !== 'AbortError') toast('مقدرتش أعمل صورة، استخدم الطباعة', 'err'); } }; };
    $('#reorder').onclick = () => { o.items.forEach(i => { const key = i.id + '|' + i.size; const l = cart.find(x => x.key === key); l ? l.qty += i.qty : cart.push({ key, id: i.id, name: i.name, size: i.size, price: (findItem(i.id) ? (prices(findItem(i.id)).find(p => p.label === i.size) || prices(findItem(i.id))[0]).p : i.price), qty: i.qty }); }); saveCart(); renderMenu(); closeModal('trkModal'); openCart(); };
    $('#recv')?.addEventListener('click', () => {
      const c = modal(`<h2>استلمت الطلب #${esc(o.no)}؟</h2><p style="color:var(--mut)">اتأكد إن الأكل وصلك قبل ما تضغط.</p><button class="btn block" id="rok" style="background:#2f9e44;background-image:none">أيوه، استلمته ✅</button><button class="btn ghost block" id="rno" style="margin-top:8px">لسه</button>`, 'rcvModal');
      $('#rno').onclick = () => closeModal('rcvModal');
      $('#rok').onclick = async () => { try { await api.confirmReceived(id); closeModal('rcvModal'); toast('بالهنا والشفا ❤️ شكراً ليك', 'good'); } catch (e) { closeModal('rcvModal'); toast(e.message || 'حصل خطأ', 'err'); } };
    });
    $('#cancel')?.addEventListener('click', () => {
      const c = modal(`<h2>تلغي الطلب #${esc(o.no)}؟</h2><p style="color:var(--mut)">اختار السبب (اختياري):</p><div class="thg" style="grid-template-columns:1fr">${['غيّرت رأيي', 'غلطت في الطلب', 'التوصيل هيتأخر عليّا', 'سبب تاني'].map(r => `<button data-r="${r}">${r}</button>`).join('')}</div><button class="btn ghost block" id="keep" style="margin-top:10px">لأ، سيب الطلب</button>`, 'cnfModal');
      $('#keep').onclick = () => closeModal('cnfModal');
      $$('[data-r]', c).forEach(b => b.onclick = async () => { try { await api.cancelOrder(id, b.dataset.r); closeModal('cnfModal'); toast('تم إلغاء الطلب ✓', 'good'); } catch (e) { closeModal('cnfModal'); toast('الطلب اتقبل خلاص ومينفعش يتلغى، كلّم المطعم', 'err'); } });
    });
  });
}
let lastSt = {};
function notify(o) { if (lastSt[o.id] && lastSt[o.id] !== o.status) { const t = `طلبك #${o.no}: ${STATUS[o.status].t}`; toast(STATUS[o.status].i + ' ' + t, 'good'); try { navigator.vibrate?.(200); if (Notification.permission === 'granted') new Notification('ذا فيو', { body: t, icon: 'icon-192.png' }); } catch {} } lastSt[o.id] = o.status; }
function watchLast() {
  unwatch?.(); const id = ls.get('tv_last'); if (!id || !user) { $('#track').innerHTML = ''; return; }
  unwatch = api.watchOrder(id, o => {
    if (o) notify(o);
    if (!o || FINAL.includes(o.status)) { $('#track').innerHTML = ''; if (o?.status === 'delivered' && sessionStorage.getItem('tv_done') !== id) { sessionStorage.setItem('tv_done', id); toast('بالهنا والشفا 🎉 تم تسليم طلبك', 'good'); } return; }
    $('#track').innerHTML = `<div class="status" style="background:var(--gold);color:#2b1a00;cursor:pointer" id="trk">${STATUS[o.status].i} طلبك #${esc(o.no)}: ${STATUS[o.status].t} — ${o.status === 'out' ? 'اضغط هنا لما تستلمه ✅' : 'اضغط للتفاصيل'}</div>`; $('#trk').onclick = () => openTrack(id);
  });
}

// ---------- الحساب ----------
function openAuth(thenCheckout) {
  const zs = zones(); let mode = 'in';
  const m = modal('', 'authModal');
  const draw = () => {
    m.innerHTML = `<button class="x" data-close>✕</button><h2>${mode === 'in' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2><div class="tabs"><button data-m="in" class="${mode === 'in' ? 'on' : ''}">دخول</button><button data-m="up" class="${mode === 'up' ? 'on' : ''}">حساب جديد</button></div>
    <label class="f">الإيميل</label><input class="inp" id="em" type="email" autocomplete="email" dir="ltr" placeholder="name@email.com"><label class="f">كلمة المرور</label><input class="inp" id="pw" type="password" autocomplete="${mode === 'in' ? 'current-password' : 'new-password'}" dir="ltr">
    ${mode === 'up' ? `<label class="f">الاسم</label><input class="inp" id="nm" autocomplete="name" placeholder="اسمك"><label class="f">رقم الموبايل</label><input class="inp" id="ph" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx"><label class="f">منطقتك (علشان سعر التوصيل يظهر على طول)</label><select class="inp" id="zs"><option value="">اختار منطقتك…</option>${zs.map(z => `<option value="${z.id}" ${z.id === zoneId ? 'selected' : ''}>${esc(z.name)} — ${egp(z.fee)}</option>`).join('')}</select>` : ''}
    <button class="btn block" id="sub" style="margin-top:16px">${mode === 'in' ? 'دخول' : 'إنشاء الحساب'}</button>`;
    $$('[data-m]', m).forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    $('#sub').onclick = async () => {
      try {
        if (mode === 'up') { const z = $('#zs').value; if (!z) return toast('اختار منطقتك', 'err'); zoneId = z; ls.set('tv_zone', z); const nm = $('#nm').value.trim(), ph = $('#ph').value.trim(); if (!nm) return toast('اكتب اسمك', 'err'); if (!/^01\d{9}$/.test(ph.replace(/\s/g, ''))) return toast('اكتب رقم موبايل صحيح (11 رقم)', 'err'); signupData = { name: nm, phone: ph.replace(/\s/g, ''), zoneId: z }; await api.signUp($('#em').value, $('#pw').value, z, signupData); profile = { ...(profile || {}), name: nm, phone: ph.replace(/\s/g, ''), zoneId: z }; try { await api.saveProfile({ name: nm, phone: profile.phone, zoneId: z }); } catch (_) {} signupData = null; }
        else await api.signIn($('#em').value, $('#pw').value);
        closeModal('authModal'); toast('أهلاً بيك 👋', 'good'); if (pending) { const p = pending; pending = null; setTimeout(() => addLine(p.id, p.size, p.qty), 400); if (goNow) setTimeout(() => { goNow = false; openCart(); }, 900); } else if (thenCheckout) setTimeout(openCart, 300);
      } catch (e) { toast(e.message, 'err'); }
    };
  }; draw();
}
$('#btnUser').onclick = openProfile;
function openProfile() {
  if (!user) return openAuth();
  const zs = zones(), p = profile || {}, nm = p.name || '';
  const m = modal(`<div class="pf"><i>${esc((nm || user.email || '👤').trim().charAt(0).toUpperCase())}</i><div><b>${esc(nm || 'أهلاً بيك')}</b><small dir="ltr">${esc(user.email)}</small></div></div>
  <div class="mlist">
    <button id="pf-o"><i>📦</i><span>طلباتي</span><em>›</em></button>
    <button id="pf-s"><i>💬</i><span>تواصل مع الدعم</span><em>›</em></button>
    ${pub?.store?.phone ? `<a href="tel:${esc(pub.store.phone)}"><i>📞</i><span>اتصل بالمطعم</span><em>›</em></a>` : ''}
    <button id="pf-sh"><i>📤</i><span>شارك المتجر مع صحابك</span><em>›</em></button>
    <button id="pf-in"><i>📲</i><span>طريقة تثبيت التطبيق على موبايلك</span><em>›</em></button>
  </div>
  <h3 style="margin:16px 0 4px">بياناتي</h3>
  <label class="f">الاسم</label><input class="inp" id="pn" value="${esc(nm)}">
  <label class="f">رقم الموبايل</label><input class="inp" id="pp" type="tel" dir="ltr" value="${esc(p.phone || '')}" placeholder="01xxxxxxxxx">
  <label class="f">العنوان بالتفصيل</label><input class="inp" id="pa" value="${esc(p.address || '')}" placeholder="الشارع – العمارة – الدور – علامة مميزة">
  <label class="f">المنطقة</label><select class="inp" id="pz"><option value="">اختار…</option>${zs.map(z => `<option value="${z.id}" ${z.id === (p.zoneId || zoneId) ? 'selected' : ''}>${esc(z.name)} — ${egp(z.fee)}</option>`).join('')}</select>
  <button class="btn block" id="ps" style="margin-top:12px">حفظ بياناتي</button>
  <button class="btn ghost block" id="lo" style="margin-top:8px">تسجيل خروج</button>`, 'usrModal');
  $('#pf-o').onclick = () => { closeModal('usrModal'); myOrders(); };
  $('#pf-s').onclick = () => { closeModal('usrModal'); openSupport(); };
  $('#pf-sh').onclick = () => $('#btnShare').click();
  $('#pf-in').onclick = () => { closeModal('usrModal'); installGuide(); };
  $('#ps').onclick = async () => {
    const d = { name: $('#pn').value.trim(), phone: $('#pp').value.trim().replace(/\s/g, ''), address: $('#pa').value.trim(), zoneId: $('#pz').value };
    if (d.phone && !/^01\d{9}$/.test(d.phone)) return toast('رقم الموبايل لازم يبدأ بـ 01 ويكون 11 رقم', 'err');
    try { await api.saveProfile(d); profile = { ...(profile || {}), ...d }; if (d.zoneId) { zoneId = d.zoneId; ls.set('tv_zone', zoneId); } renderBar(); closeModal('usrModal'); toast('اتحفظت بياناتك ✓', 'good'); } catch (e) { toast(e.message, 'err'); }
  };
  $('#lo').onclick = async () => { await api.signOut(); closeModal('usrModal'); toast('تم تسجيل الخروج'); };
}
async function myOrders(tab) {
  if (!user) return openAuth(); const m = modal('<p class="empty">جاري التحميل…</p>', 'ordModal', true);
  let os = []; try { os = await api.myOrders(); } catch (e) { toast(e.message, 'err'); }
  const act = os.filter(o => ACTIVE.includes(o.status)); tab = tab || (act.length ? 'act' : 'old');
  const row = o => { const cur = FLOW.indexOf(o.status), on = ACTIVE.includes(o.status), names = o.items.slice(0, 2).map(i => esc(i.name)).join('، ') + (o.items.length > 2 ? ` +${o.items.length - 2}` : '');
    return `<div class="ord"><div class="h"><b>#${esc(o.no)}</b><span class="pill" style="background:${STATUS[o.status].c}22;color:${STATUS[o.status].c}">${STATUS[o.status].i} ${STATUS[o.status].t}</span></div>
    <div style="color:var(--mut);font-size:13px;margin:4px 0">${fmtDate(o.createdAtMs)}</div><div style="font-weight:700">${names}</div>
    ${on ? `<div class="mp">${FLOW.map((s, i) => `<span class="${i <= cur ? 'd' : ''}"></span>`).join('')}</div>` : ''}
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><b>${egp(o.total)}</b><span style="display:flex;gap:6px"><button class="btn gold sm" data-o="${o.id}">${on ? '📍 تتبع الطلب' : 'التفاصيل'}</button>${o.status === 'new' ? `<button class="btn ghost sm" data-o="${o.id}" style="color:#c92a2a">❌ إلغاء</button>` : ''}</span></div></div>`; };
  const draw = t => {
    const list = os.filter(o => (t === 'act') === ACTIVE.includes(o.status));
    m.innerHTML = `<button class="x" data-close>✕</button><h2>📦 طلباتي</h2><div class="tabs"><button data-t="act" class="${t === 'act' ? 'on' : ''}">الحالية (${act.length})</button><button data-t="old" class="${t === 'old' ? 'on' : ''}">السابقة (${os.length - act.length})</button></div>` + (list.length ? list.map(row).join('') : `<p class="empty">${t === 'act' ? 'مفيش طلبات شغالة دلوقتي' : 'لسه مفيش طلبات سابقة'}</p>`);
    $$('[data-t]', m).forEach(b => b.onclick = () => draw(b.dataset.t));
    $$('[data-o]', m).forEach(b => b.onclick = () => { closeModal('ordModal'); openTrack(b.dataset.o); });
  }; draw(tab);
}
// ---------- الشريط السفلي ----------
$('#nav').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const a = b.dataset.nav;
  if (a !== 'cart') $$('#nav button').forEach(x => x.classList.toggle('on', x === b && (a === 'home' || a === 'offers')));
  if (a === 'home') scrollTo({ top: 0, behavior: 'smooth' });
  else if (a === 'offers') ([...$$('#menu .sec')].find(x => x.querySelector('h2')?.textContent.includes('عروض')) || $('#hero')).scrollIntoView({ behavior: 'smooth', block: 'start' });
  else if (a === 'orders') myOrders();
  else if (a === 'cart') openCart();
  else if (a === 'me') openProfile();
};
function openSupport() {
  const s = pub?.store || {}; const m = modal(`<h2>💬 تواصل معانا</h2><p style="color:var(--mut)">اكتب مشكلتك أو اقتراحك وهنرد عليك.</p><textarea class="inp" id="mt" rows="4" placeholder="رسالتك…"></textarea>
  <button class="btn block" id="ms" style="margin-top:10px">إرسال</button>${s.whatsapp ? `<a class="btn gold block" style="margin-top:8px;text-decoration:none" href="https://wa.me/${esc(s.whatsapp)}" target="_blank" rel="noopener">أو كلمنا على واتساب</a>` : ''}`, 'supModal');
  $('#ms').onclick = async () => { const t = $('#mt').value.trim(); if (!t) return; if (!user) { closeModal('supModal'); return openAuth(); } try { await api.sendMessage({ text: t, name: profile?.name || '', phone: profile?.phone || '' }); closeModal('supModal'); toast('وصلت رسالتك ✓', 'good'); } catch (e) { toast(e.message, 'err'); } };
}

// ---------- مشاركة + تثبيت ----------
const shareURL = () => CONFIG.storeUrl || (location.origin + location.pathname.replace(/[^/]*$/, ''));
$('#btnCopy').onclick = async () => { try { await navigator.clipboard.writeText(shareURL()); toast('تم نسخ الرابط ✓', 'good'); } catch { prompt('انسخ الرابط', shareURL()); } };
$('#btnShare').onclick = () => navigator.share ? navigator.share({ title: 'ذا فيو', text: 'اطلب من ذا فيو أونلاين 🍔', url: shareURL() }).catch(() => {}) : $('#btnCopy').click();
let dip; addEventListener('beforeinstallprompt', e => { e.preventDefault(); dip = e; });
$('#btnInstall').onclick = () => installGuide();
// ---------- دليل التثبيت (قصص بتتحرك لوحدها) ----------
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
function installGuide() {
  if ($('#gd')) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); let plat = ios ? 'ios' : 'and', i = 0, tm, paused = false;
  const S = {
    and: [{ vid: 'how.mp4', t: 'ثبّت ذا فيو على موبايلك', d: 'شوف الفيديو واتبع الخطوات', last: 1 }],
    ios: [
      { t: 'ثبّت ذا فيو على موبايلك 📲', d: 'هيفتح زي أي تطبيق، وأسرع في الطلب. 3 خطوات بس!', icon: 1 },
      { t: '1) افتح الموقع من Safari', d: 'لازم يكون المتصفح Safari (البوصلة الزرقا)، مش كروم', big: '🧭' },
      { t: '2) اضغط زرار المشاركة', d: 'السهم اللي طالع لفوق ⬆️ تحت في النص، وبعدين اسحب لحد ما تلاقي «إضافة إلى الشاشة الرئيسية»', big: '⬆️' },
      { t: '3) اضغط «إضافة» وخلاص 🎉', d: 'هتلاقي أيقونة ذا فيو على شاشتك الرئيسية', icon: 1, last: 1 }]
  };
  const g = document.createElement('div'); g.id = 'gd'; document.body.appendChild(g);
  const close = () => { clearTimeout(tm); g.remove(); ls.set('tv_guide', 1); };
  const draw = () => {
    const sl = S[plat], c = sl[i];
    g.innerHTML = `<div class="gbox"><div class="gtop"><div class="gseg">${sl.map((_, k) => `<span class="${k < i ? 'd' : k === i ? 'a' : ''}"><b></b></span>`).join('')}</div>
      <div class="gtabs"><button data-p="and" class="${plat === 'and' ? 'on' : ''}">🤖 أندرويد</button><button data-p="ios" class="${plat === 'ios' ? 'on' : ''}">🍎 آيفون</button><button id="gskip">تخطي ✕</button></div></div>
      <div class="gbody" key="${plat}${i}">${c.vid ? `<video class="gvid" src="${c.vid}" poster="icon-192.png" autoplay muted playsinline controls loop></video>` : c.img ? `<div class="gimg"><img src="${c.img}" alt=""></div>` : c.icon ? '<img class="gico" src="icon-192.png" alt="">' : `<div class="gbig">${c.big}</div>`}
      ${c.vid ? '' : `<h2>${c.t}</h2>`}<p>${c.d}</p>${c.last ? `<button class="btn gold block" id="gdone">${dip ? '📲 ثبّت الآن' : 'فهمت ✓'}</button>` : ''}</div>
      <div class="gnav"><button id="gp" ${i ? '' : 'disabled'}>›</button><button id="gn">${i < sl.length - 1 ? 'التالي ‹' : 'تم'}</button></div></div>`;
    const ab = g.querySelector('.gseg .a b'); if (ab) ab.style.animationDuration = c.vid ? '23s' : '6.5s';
    $$('[data-p]', g).forEach(b => b.onclick = () => { plat = b.dataset.p; i = 0; draw(); });
    $('#gskip', g).onclick = close; $('#gp', g).onclick = () => { i = Math.max(0, i - 1); draw(); };
    $('#gn', g).onclick = next; const dn = $('#gdone', g); if (dn) dn.onclick = async () => { if (dip) { const e = dip; dip = null; e.prompt(); } close(); };
    clearTimeout(tm); if (!c.vid) tm = setTimeout(() => { if (!paused) next(); }, 6500);
  };
  const next = () => { if (i < S[plat].length - 1) { i++; draw(); } else close(); };
  g.addEventListener('pointerdown', e => { if (e.target.closest('video')) return; paused = true; g.classList.add('hold'); }); g.addEventListener('pointerup', () => { if (!g.classList.contains('hold')) return; paused = false; g.classList.remove('hold'); clearTimeout(tm); if (!S[plat][i].vid) tm = setTimeout(() => { if (!paused) next(); }, 6500); });
  draw();
}
// أول ما يفتح المتجر (لو مش متثبّت ومشافش الدليل قبل كده)
setTimeout(() => { if (!isStandalone() && !ls.get('tv_guide')) installGuide(); }, 2500);
$('#qr').innerHTML = '<img src="qr.svg" alt="QR" style="width:120px;height:120px;background:#fff;padding:6px;border-radius:12px">';

// ---------- تشغيل ----------
// رسم فوري من الكاش/المنيو الأساسي (من غير ما نستنى Firebase يتحمّل) وبعدها بيتحدّث
try { pub = ls.get('tv_pub')?.d || SEED; cats = (pub.categories || []).map(c => ({ ...c, items: c.items || [] })); render(); } catch (e) { console.error(e); }
({ api, DEMO } = await import('./data.js'));
{ const nrm = o => (o && o.status === 'out' && o.receivedAt ? { ...o, status: 'delivered' } : o), _w = api.watchOrder.bind(api), _m = api.myOrders.bind(api);
  api.watchOrder = (id, cb) => _w(id, o => cb(nrm(o))); api.myOrders = async () => (await _m()).map(nrm); }
api.onAuth(async u => { user = u; profile = null; if (u) { profile = { ...((await api.getProfile().catch(() => null)) || {}), ...(signupData || {}) }; if (profile?.zoneId && !zoneId) { zoneId = profile.zoneId; ls.set('tv_zone', zoneId); } } $('#btnUser').textContent = u ? '😊' : '👤'; watchLast(); });
await load(); if (!PREVIEW && matchMedia('(display-mode: standalone)').matches === false) {}
if ('serviceWorker' in navigator && !DEMO && !PREVIEW) navigator.serviceWorker.register('sw.js').catch(() => {});
if ('serviceWorker' in navigator && DEMO && !PREVIEW) navigator.serviceWorker.register('sw.js').catch(() => {});
setInterval(() => { if (!document.hidden && !$('.modal-bg')) load(); }, (CONFIG.cacheMinutes || 3) * 60000 + 1000);
