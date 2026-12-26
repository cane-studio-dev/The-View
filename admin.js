import { api, DEMO } from './data.js';
import { CONFIG } from './config.js';
import { SEED } from './seed.js';
import { ART } from './art.js';
import { $, $$, esc, egp, num, ls, uid, STATUS, ACTIVE, FINAL, NEXT, NEXT_LABEL, prices, artFor, itemImg, toast, bell, unlockAudio, audioReady, invoiceHTML, printHTML, ago, fmtDate } from './core.js';

const app = $('#app'); let user = null, pub = null, settings = { commission: 5, sound: true, autoPrint: false };
let tab = ls.get('tva_tab', 'orders'), active = [], unwatchA = null, unwatchM = null, msgs = [], beepT = null, saveT = null, known = new Set(), first = true;
const TABS = [['orders', '🧾', 'الطلبات'], ['home', '📊', 'الرئيسية'], ['history', '🗂', 'كل الطلبات'], ['menu', '🍔', 'المنيو والأسعار'], ['zones', '🛵', 'مناطق التوصيل'], ['offers', '🎁', 'العروض والبانرات'], ['coupons', '🏷', 'الكوبونات'], ['msgs', '💬', 'الرسائل'], ['settings', '⚙️', 'الإعدادات'], ['preview', '📱', 'معاينة المتجر'], ['share', '🔗', 'مشاركة / QR']];

api.onAuth(async u => {
  user = u; unwatchA?.(); unwatchM?.(); clearInterval(beepT);
  if (!u) return login();
  if (!u.isAdmin) return login('الحساب ده مش حساب صاحب المطعم');
  settings = { ...settings, ...(await api.getSettings().catch(() => ({}))) };
  try { pub = await api.getPublic(true); } catch (e) { console.error(e); }
  first = true; known = new Set();
  unwatchA = api.watchActive(os => { active = os; onActive(); });
  unwatchM = api.watchMessages(ms => { msgs = ms; if (tab === 'msgs') draw(); badges(); });
  shell();
});

function login(err = '') {
  app.innerHTML = `${DEMO ? '<div class="demo" style="position:fixed;top:0;left:0;right:0;z-index:5">وضع التجربة: مش متوصل بـ Firebase — الدخول: the view / the view 2</div>' : ''}<div class="login"><form class="box" id="f"><h1>👁 ذا فيو</h1><p>لوحة تحكم صاحب المطعم</p>${err ? `<div class="warn">${err}</div>` : ''}
  <label class="f">الإيميل</label><input class="inp" id="u" placeholder="اكتب: the view" autocomplete="username" required><label class="f">كلمة المرور</label><input class="inp" id="p" type="password" autocomplete="current-password" required>
  <button class="btn block" style="margin-top:16px">دخول</button>${user ? '<button type="button" class="btn ghost block" style="margin-top:8px" id="lo">خروج</button>' : ''}</form></div>`;
  $('#lo')?.addEventListener('click', () => api.signOut());
  $('#f').onsubmit = async e => { e.preventDefault(); try { await api.signIn($('#u').value, $('#p').value); } catch (x) { toast(x.message, 'err'); } };
}

function shell() {
  const nNew = active.filter(o => o.status === 'new').length, unread = msgs.filter(m => !m.read).length;
  app.innerHTML = `${DEMO ? '<div class="demo">وضع التجربة — البيانات على جهازك بس. اربط Firebase من ملف config.js</div>' : ''}<div class="shell"><aside class="side"><div class="brand"><i>👁</i>ذا فيو</div>
  ${TABS.map(([k, i, t]) => `<button class="nav ${tab === k ? 'on' : ''}" data-tab="${k}"><span>${i}</span>${t}${k === 'orders' && nNew ? `<span class="bd" id="bdO">${nNew}</span>` : ''}${k === 'msgs' && unread ? `<span class="bd" id="bdM">${unread}</span>` : ''}</button>`).join('')}
  <div style="flex:1"></div><div class="foot" style="font-size:11px;color:#a89d93;text-align:center;padding:8px">Design &amp; Cashier Systems by<br><b style="color:var(--gold)">Marwan Dev</b></div><button class="nav" id="lo"><span>🚪</span>خروج</button></aside><main class="main" id="main"></main></div>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; ls.set('tva_tab', tab); $$('.nav').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('#lo').onclick = () => api.signOut(); draw();
}
function badges() {
  const n = active.filter(o => o.status === 'new').length, u = msgs.filter(m => !m.read).length;
  const set = (id, v, tabk) => { let el = $('#' + id); if (!v) return el?.remove(); if (!el) { el = document.createElement('span'); el.className = 'bd'; el.id = id; $(`[data-tab=${tabk}]`)?.appendChild(el); } el.textContent = v; };
  set('bdO', n, 'orders'); set('bdM', u, 'msgs');
}
const bar = (title, extra = '') => `<div class="bar"><h1>${title}</h1>${extra}</div>`;
const openSwitch = () => `<div class="sw ${pub?.store?.open ? 'on' : ''}" id="sw"><span>${pub?.store?.open ? 'استقبال الطلبات: مفتوح' : 'استقبال الطلبات: مقفول'}</span><i></i></div>`;
function draw() {
  const m = $('#main'); if (!m) return;
  if (!pub && tab !== 'settings') { m.innerHTML = bar('أهلاً بيك 👋') + `<div class="panel"><h3>أول مرة؟ خلّينا نجهّز المتجر</h3><p>هنحمّل المنيو بالأسعار الحالية ومناطق توصيل مبدئية، وبعدها تعدّل أي حاجة.</p><button class="btn" id="seed">📥 تحميل المنيو الأساسي</button></div>`; $('#seed').onclick = seed; return; }
  ({ orders: vOrders, home: vHome, history: vHistory, menu: vMenu, zones: vZones, offers: vOffers, coupons: vCoupons, msgs: vMsgs, settings: vSettings, preview: vPreview, share: vShare })[tab](m);
  const sw = $('#sw'); if (sw) sw.onclick = () => { pub.store.open = !pub.store.open; touch(); draw(); };
}
async function seed() { pub = JSON.parse(JSON.stringify(SEED)); await api.savePublic(pub); toast('تم تحميل المنيو ✓', 'good'); draw(); }
function touch() { clearTimeout(saveT); saveT = setTimeout(async () => { pub.version = (pub.version || 0) + 1; try { await api.savePublic(pub); toast('تم الحفظ ✓', 'good'); } catch (e) { toast('فشل الحفظ: ' + e.message, 'err'); } }, 700); }

// ===== الطلبات الحية =====
document.addEventListener('click', () => { unlockAudio(); $('#audioBar')?.remove(); });
function ring() { if (!settings.sound || !active.some(o => o.status === 'new')) return; if (!bell()) audioBar(); }
function audioBar() { if ($('#audioBar') || !$('.shell')) return; const d = document.createElement('div'); d.id = 'audioBar'; d.textContent = '🔔 اضغط هنا لتفعيل صوت الجرس (المتصفح بيمنع الصوت لحد أول ضغطة)'; d.onclick = () => { unlockAudio(); bell(2); d.remove(); }; $('.shell').before(d); }
function alertBar(n) {
  let b = $('#alertBar');
  document.body.classList.toggle('al', !!n);
  if (!n) return b?.remove();
  if (!b) { b = document.createElement('div'); b.id = 'alertBar'; b.onclick = () => { tab = 'orders'; ls.set('tva_tab', tab); $$('.nav').forEach(x => x.classList.toggle('on', x.dataset.tab === 'orders')); draw(); window.scrollTo(0, 0); }; document.body.appendChild(b); }
  b.innerHTML = `🔔 ${n} طلب جديد بيستنى — اضغط هنا<small>الجرس هيفضل شغال لحد ما تقبل أو ترفض الطلب</small>`;
}
const ownRej = new Set(), autoDone = new Set(); let prevNew = new Set();
function onActive() {
  active.filter(o => o.status === 'out' && o.receivedAt && !autoDone.has(o.id)).forEach(o => { autoDone.add(o.id); api.setStatus(o, 'delivered', null).then(() => { toast(`✅ العميل أكد استلام طلب #${o.no}`, 'good'); try { bell?.(); } catch {} }).catch(e => { autoDone.delete(o.id); console.error(e); }); });
  { const now = new Set(active.map(o => o.id)); prevNew.forEach(id => { if (!now.has(id) && !ownRej.has(id)) toast('❌ العميل ألغى طلب قبل ما يتقبل', 'err'); }); prevNew = new Set(active.filter(o => o.status === 'new').map(o => o.id)); }
  const fresh = active.filter(o => o.status === 'new' && !known.has(o.id));
  active.forEach(o => known.add(o.id));
  if (fresh.length) { if (!first) toast(`🔔 طلب جديد #${fresh[0].no}`, 'good'); ring(); if (!first && settings.autoPrint) fresh.forEach(o => { printHTML(invoiceHTML(o, pub?.store || {}, { thermal: true, kitchen: true })); setTimeout(() => printHTML(invoiceHTML(o, pub?.store || {}, { thermal: true, copy: 'both' })), 2500); }); }
  first = false; clearInterval(beepT); beepT = setInterval(ring, 2600);
  const nNew = active.filter(o => o.status === 'new').length;
  alertBar(nNew); document.title = nNew ? `🔔 (${nNew}) طلب جديد — ذا فيو` : 'لوحة تحكم ذا فيو';
  if ($('#main')) { badges(); if (tab === 'orders') vOrders($('#main')); if (tab === 'home') vHome($('#main')); if (tab === 'history') { hist = []; vHistory($('#main')); } }
}
function priceMismatch(o) {
  if (!pub) return false;
  const all = pub.categories.flatMap(c => c.items);
  return o.items.some(i => { const it = all.find(x => x.id === i.id); if (!it) return false; const p = prices(it).find(x => x.label === i.size) || prices(it)[0]; return p.p !== i.price; });
}
function orderCard(o, hist = false) {
  const st = STATUS[o.status], fin = FINAL.includes(o.status);
  return `<div class="oc ${o.status === 'new' ? 'new' : ''}" data-id="${o.id}"><div class="h"><b>#${esc(o.no)}</b><span class="pill" style="background:${st.c}22;color:${st.c}">${st.i} ${st.t}</span><small style="color:var(--mut)">${ago(o.createdAtMs)}</small></div>
  <div class="who">👤 ${esc(o.name)} — <a href="tel:${esc(o.phone)}">📞 ${esc(o.phone)}</a><br>📍 ${esc(o.zoneName)} — ${esc(o.address)}${o.mapLink ? ` <a href="${esc(o.mapLink)}" target="_blank" rel="noopener">🗺 افتح الخريطة</a>` : ''}</div>
  <ul>${o.items.map(i => `<li><span>${esc(i.name)}${i.size ? ` (${esc(i.size)})` : ''} × ${i.qty}</span><b>${num(i.price * i.qty)}</b></li>`).join('')}</ul>
  ${o.note ? `<div class="nt">📝 ملاحظة العميل: ${esc(o.note)}</div>` : ''}${priceMismatch(o) ? '<div class="warn">⚠️ السعر في الطلب مختلف عن المنيو الحالي</div>' : ''}
  <div class="h" style="margin:6px 0"><span>توصيل ${egp(o.delivery)}${o.discount ? ` · خصم ${egp(o.discount)}` : ''}</span><b style="font-size:20px;color:var(--red)">${egp(o.total)}</b></div>
  ${fin ? '' : `<textarea class="inp cn" rows="1" placeholder="ملاحظة عن المندوب / الدليفري (اختياري)">${esc(o.courierNote || '')}</textarea>`}${fin && o.courierNote ? `<div class="nt">🛵 ${esc(o.courierNote)}</div>` : ''}
  <div class="acts">${fin ? '' : o.status === 'out' ? (o.receivedAt ? '<span class="pill" style="background:#2f9e4422;color:#2f9e44;padding:8px 12px;font-weight:800">✅ العميل أكد الاستلام</span>' : '<span class="pill" style="background:#7048e822;color:#7048e8;padding:8px 12px;font-weight:800">⏳ بانتظار تأكيد العميل</span><button class="btn ghost sm" data-a="next">تأكيد التسليم يدوياً</button>') : `<button class="btn" data-a="next">${NEXT_LABEL[o.status]} ←</button>`}${o.status === 'new' ? '<button class="btn ghost sm" data-a="rej" style="color:var(--red)">رفض</button>' : ''}<button class="btn ghost sm" data-a="pk">🖨 مطبخ</button><button class="btn ghost sm" data-a="pi">🧾 المطعم</button><button class="btn ghost sm" data-a="pd">🛵 الدليفري</button><button class="btn ghost sm" data-a="pb">🖨 الاتنين</button></div></div>`;
}
function bindOrders(root, list) {
  root.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const card = b.closest('[data-id]'); const o = list().find(x => x.id === card.dataset.id); if (!o) return; const a = b.dataset.a;
    const note = card.querySelector('.cn')?.value.trim();
    try {
      if (a === 'next') { if (o.status === 'out' && !confirm(`تأكيد: الطلب #${o.no} اتسلّم للعميل؟`)) return; b.disabled = true; await api.setStatus(o, NEXT[o.status], note ?? null); toast(o.status === 'out' ? 'تم التسليم 🎉' : 'تم ✓', 'good'); }
      else if (a === 'rej') { if (confirm('تأكيد رفض الطلب؟')) { ownRej.add(o.id); await api.setStatus(o, 'rejected', note ?? null); } }
      else if (a === 'pk') printHTML(invoiceHTML(o, pub?.store || {}, { thermal: true, kitchen: true }));
      else if (a === 'pi') printHTML(invoiceHTML(o, pub?.store || {}, { thermal: true, copy: 'rest' }));
      else if (a === 'pd') printHTML(invoiceHTML(o, pub?.store || {}, { thermal: true, copy: 'courier' }));
      else if (a === 'pb') printHTML(invoiceHTML(o, pub?.store || {}, { thermal: true, copy: 'both' }));
    } catch (x) { toast(x.message, 'err'); b.disabled = false; }
  };
  root.onchange = async e => { const t = e.target.closest('.cn'); if (t) { const id = t.closest('[data-id]').dataset.id; try { await api.saveOrderNote(id, t.value.trim()); toast('تم حفظ الملاحظة ✓', 'good'); } catch (x) { toast(x.message, 'err'); } } };
}
function vOrders(m) {
  const keep = document.activeElement?.classList?.contains('cn') ? null : 1;
  if (!keep) return;
  const c1 = active.filter(o => o.status === 'new'), c2 = active.filter(o => o.status === 'accepted' || o.status === 'preparing'), c3 = active.filter(o => o.status === 'out');
  m.innerHTML = bar('الطلبات الحية', `<button class="btn ghost sm" id="snd">${settings.sound ? '🔔 الصوت شغال' : '🔕 الصوت مقفول'}</button>${openSwitch()}`) +
    (!active.length ? '<div class="panel" style="text-align:center;padding:40px"><div style="font-size:60px">😴</div><h3>مفيش طلبات دلوقتي</h3><p style="color:var(--mut)">أول ما يوصل طلب هيظهر هنا ويرن جرس.</p></div>' : '') +
    `<div class="cols"><div class="col c1"><h3><span>🆕 جديد</span><span>${c1.length}</span></h3>${c1.map(o => orderCard(o)).join('')}</div><div class="col c2"><h3><span>👨‍🍳 المطبخ</span><span>${c2.length}</span></h3>${c2.map(o => orderCard(o)).join('')}</div><div class="col c3"><h3><span>🛵 في الطريق</span><span>${c3.length}</span></h3>${c3.map(o => orderCard(o)).join('')}</div></div>`;
  bindOrders(m, () => active);
  $('#snd').onclick = async () => { settings.sound = !settings.sound; await api.saveSettings(settings); if (settings.sound) bell(2); onActive(); vOrders(m); };
  $('#sw').onclick = () => { pub.store.open = !pub.store.open; touch(); vOrders(m); };
}

// ===== الرئيسية =====
const mkey = (d = new Date()) => d.toISOString().slice(0, 7);
async function vHome(m) {
  if (m.dataset.busy) return; m.dataset.busy = 1;
  const [st, cu] = await Promise.all([api.getStats(mkey()), api.getCustomers()]); delete m.dataset.busy; if (tab !== 'home') return;
  const today = new Date().getDate(), td = st.days?.[today] || { o: 0, s: 0 }, days = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const arr = Array.from({ length: days }, (_, i) => st.days?.[i + 1]?.s || 0), mx = Math.max(1, ...arr);
  const top = Object.entries(cu).map(([id, c]) => ({ id, ...c })).sort((a, b) => b.t - a.t).slice(0, 10);
  const items = Object.values(st.items || {}).sort((a, b) => b.q - a.q).slice(0, 8);
  m.innerHTML = bar('الرئيسية', openSwitch()) + `<div class="stats"><div class="st red"><small>طلبات اليوم (تم تسليمها)</small><b>${td.o}</b></div><div class="st"><small>مبيعات اليوم</small><b>${egp(td.s)}</b></div><div class="st"><small>طلبات الشهر</small><b>${st.orders}</b></div><div class="st"><small>مبيعات الشهر</small><b>${egp(st.sales)}</b></div><div class="st"><small>متوسط الطلب</small><b>${egp(st.orders ? Math.round(st.sales / st.orders) : 0)}</b></div><div class="st gold"><small>مستحقات مروان ديف (الشهر)</small><b>${egp(st.commission)}</b></div></div>
  <div class="panel"><h3>مبيعات الشهر يوم بيوم</h3><div class="bars" style="margin-bottom:22px">${arr.map((v, i) => `<div style="height:${Math.max(2, v / mx * 100)}%" title="يوم ${i + 1}: ${egp(v)}">${(i + 1) % 5 === 0 || i === 0 ? `<span>${i + 1}</span>` : ''}</div>`).join('')}</div></div>
  <div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))"><div class="panel"><h3>🏆 أفضل 10 عملاء</h3>${top.length ? top.map((c, i) => `<div class="rank"><span class="no">${i + 1}</span><div class="nm"><b>${esc(c.n)}</b><br><small style="color:var(--mut)">${esc(c.p || '')} · ${c.c} طلب</small></div><b>${egp(c.t)}</b></div>`).join('') : '<p style="color:var(--mut)">هيظهروا بعد أول طلبات متسلّمة.</p>'}</div>
  <div class="panel"><h3>🔥 الأكثر مبيعاً هذا الشهر</h3>${items.length ? items.map((c, i) => `<div class="rank"><span class="no">${i + 1}</span><div class="nm"><b>${esc(c.n)}</b></div><b>${c.q} ×</b></div>`).join('') : '<p style="color:var(--mut)">لسه مفيش بيانات.</p>'}</div></div>`;
}

// ===== كل الطلبات =====
let hist = [], hcur = null, hdone = false, hf = 'all', hq = '';
async function vHistory(m, more) {
  if (!more) { hist = []; hcur = null; hdone = false; }
  if (!hist.length || more) { const r = await api.historyOrders(30, more ? hcur : null); hist = more ? hist.concat(r.orders) : r.orders; hcur = r.cursor; hdone = r.done; }
  const list = hist.filter(o => (hf === 'all' || o.status === hf) && (!hq || [o.no, o.name, o.phone].join(' ').includes(hq)));
  m.innerHTML = bar('كل الطلبات') + `<div class="panel"><input class="inp" id="hq" placeholder="بحث بالاسم أو الموبايل أو رقم الطلب" value="${esc(hq)}"><div class="chipsr">${[['all', 'الكل'], ['delivered', 'تم التسليم'], ['rejected', 'مرفوض'], ['cancelled', 'ملغي'], ['new', 'جديد'], ['out', 'في الطريق']].map(([k, t]) => `<button data-f="${k}" class="${hf === k ? 'on' : ''}">${t}</button>`).join('')}</div>
  <table class="t"><tr><th>#</th><th>العميل</th><th>الحالة</th><th>الإجمالي</th><th>الوقت</th><th></th></tr>${list.map(o => `<tr><td>${esc(o.no)}</td><td>${esc(o.name)}<br><small style="color:var(--mut)">${esc(o.phone)}</small></td><td><span class="pill" style="background:${STATUS[o.status].c}22;color:${STATUS[o.status].c}">${STATUS[o.status].t}</span></td><td><b>${egp(o.total)}</b></td><td>${fmtDate(o.createdAtMs)}</td><td><button class="btn ghost sm" data-v="${o.id}">عرض</button></td></tr>`).join('') || '<tr><td colspan=6 style="text-align:center;color:var(--mut);padding:20px">مفيش طلبات</td></tr>'}</table>${hdone ? '' : '<button class="btn ghost block" id="more" style="margin-top:10px">تحميل المزيد</button>'}</div>`;
  $('#hq').oninput = e => { hq = e.target.value.trim(); clearTimeout(vHistory.t); vHistory.t = setTimeout(() => { vHistory(m); }, 300); };
  $$('[data-f]', m).forEach(b => b.onclick = () => { hf = b.dataset.f; vHistory(m); });
  $('#more')?.addEventListener('click', () => vHistory(m, true));
  $$('[data-v]', m).forEach(b => b.onclick = () => { const o = hist.find(x => x.id === b.dataset.v); showOrder(o); });
  const hqEl = $('#hq'); hqEl.focus(); hqEl.setSelectionRange(hq.length, hq.length);
}
function showOrder(o) {
  const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.innerHTML = `<div class="modal"><button class="x" data-c>✕</button>${orderCard(o, true)}</div>`;
  bg.onclick = e => { if (e.target === bg || e.target.closest('[data-c]')) bg.remove(); }; document.body.appendChild(bg);
  bindOrders(bg, () => [o]);
}

// ===== المنيو =====
const ICONS = Object.keys(ART);
const IC_AR = { burger: 'برجر', drumstick: 'فراخ', fries: 'بطاطس', crepe: 'كريب', waffle: 'وافل', cup: 'مشروب', sandwich: 'ساندوتش', hotdog: 'هوت دوج', skewer: 'مشويات', roll: 'عيش', pasta: 'مكرونة', rice: 'ريزو', bucket: 'بوكس فراخ', box: 'بوكس', cheese: 'جبنة', bottles: 'إضافات', cap: 'أخرى' };
let openCat = ls.get('tva_cat', null);
function vMenu(m) {
  const c = pub.categories;
  m.innerHTML = bar('المنيو والأسعار', openSwitch() + '<button class="btn" id="addc">+ قسم جديد</button>') + '<div class="hint">اللي تغيّره بيتحفظ لوحده ويظهر للزبائن خلال دقايق. اضغط على الصورة علشان ترفع صورة من الموبايل، أو 📸 علشان تصوّر الصنف بالكاميرا، أو 🔗 علشان تلصق رابط صورة.</div>' +
    c.map((cat, ci) => `<div class="cat" data-ci="${ci}"><div class="hd"><button class="btn ghost sm" data-a="tog">${openCat === cat.id ? '▾' : '◂'}</button><input class="inp" data-f="cname" value="${esc(cat.name)}"><select class="inp" data-f="cicon" style="max-width:130px">${ICONS.map(i => `<option value="${i}" ${i === cat.icon ? 'selected' : ''}>${IC_AR[i] || i}</option>`).join('')}</select><span class="pill">${cat.items.length} صنف</span><button class="btn ghost sm" data-a="cup">▲</button><button class="btn ghost sm" data-a="cdn">▼</button><button class="btn ghost sm" data-a="cdel" style="color:var(--red)">حذف</button></div>
    ${openCat === cat.id ? cat.items.map((it, ii) => itemRow(it, cat, ci, ii)).join('') + `<div style="padding:12px"><button class="btn gold sm" data-a="addi">+ صنف جديد</button></div>` : ''}</div>`).join('') + `<button class="btn ghost" id="rs" style="margin-top:10px">↺ إعادة المنيو الأساسي (بيمسح تعديلاتك)</button>`;
  $('#addc').onclick = () => { pub.categories.unshift({ id: uid('c'), name: 'قسم جديد', icon: 'box', student: false, items: [] }); openCat = pub.categories[0].id; touch(); vMenu(m); };
  $('#rs').onclick = () => { if (confirm('هتمسح كل تعديلات المنيو وترجع للأسعار الأصلية. متأكد؟')) seed().then(() => vMenu(m)); };
  $('#sw').onclick = () => { pub.store.open = !pub.store.open; touch(); vMenu(m); };
  m.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const ce = b.closest('[data-ci]'), ci = +ce.dataset.ci, a = b.dataset.a, ie = b.closest('[data-ii]'), ii = ie ? +ie.dataset.ii : -1, cat = pub.categories[ci];
    if (a === 'tog') { openCat = openCat === cat.id ? null : cat.id; ls.set('tva_cat', openCat); }
    else if (a === 'cup' && ci > 0) { [c[ci - 1], c[ci]] = [c[ci], c[ci - 1]]; touch(); } else if (a === 'cdn' && ci < c.length - 1) { [c[ci + 1], c[ci]] = [c[ci], c[ci + 1]]; touch(); }
    else if (a === 'cdel') { if (!confirm(`حذف قسم "${cat.name}" بكل أصنافه؟`)) return; c.splice(ci, 1); touch(); }
    else if (a === 'addi') { cat.items.push({ id: uid('i'), name: 'صنف جديد', desc: '', img: '', price: 0, soldOut: false, hot: false }); touch(); }
    else if (a === 'idel') { if (!confirm(`حذف "${cat.items[ii].name}"؟`)) return; cat.items.splice(ii, 1); touch(); }
    else if (a === 'iup' && ii > 0) { const t = cat.items; [t[ii - 1], t[ii]] = [t[ii], t[ii - 1]]; touch(); } else if (a === 'idn' && ii < cat.items.length - 1) { const t = cat.items; [t[ii + 1], t[ii]] = [t[ii], t[ii + 1]]; touch(); }
    else if (a === 'sold') { cat.items[ii].soldOut = !cat.items[ii].soldOut; touch(); } else if (a === 'hot') { cat.items[ii].hot = !cat.items[ii].hot; touch(); }
    else if (a === 'sizes') { const it = cat.items[ii]; if (it.prices) { it.price = it.prices[0].p; delete it.prices; } else { it.prices = [{ label: 'كبير', p: it.price || 0 }, { label: 'وسط', p: it.price || 0 }]; delete it.price; } touch(); }
    else if (a === 'psadd') { cat.items[ii].prices.push({ label: 'حجم', p: 0 }); touch(); } else if (a === 'psdel') { const it = cat.items[ii]; if (it.prices.length > 2) it.prices.splice(+b.dataset.p, 1); else toast('لازم حجمين على الأقل، أو اضغط "سعر واحد"'); touch(); }
    else if (a === 'img') { const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.onchange = async () => { if (!f.files[0]) return; toast('جاري رفع الصورة…'); try { cat.items[ii].img = await api.uploadImage(f.files[0]); touch(); vMenu(m); } catch (x) { toast(x.message, 'err'); } }; f.click(); return; }
    else if (a === 'cam') { const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.setAttribute('capture', 'environment'); f.onchange = async () => { if (!f.files[0]) return; toast('جاري رفع الصورة…'); try { cat.items[ii].img = await api.uploadImage(f.files[0]); touch(); vMenu(m); } catch (x) { toast(x.message, 'err'); } }; f.click(); return; }
    else if (a === 'imgurl') { const u = prompt('الصق رابط الصورة (أو سيبه فاضي علشان ترجع للرسمة الافتراضية)', cat.items[ii].img || ''); if (u === null) return; cat.items[ii].img = u.trim(); touch(); }
    else return; vMenu(m);
  };
  m.oninput = e => {
    const t = e.target, ce = t.closest('[data-ci]'); if (!ce) return; const cat = pub.categories[+ce.dataset.ci], ie = t.closest('[data-ii]'), f = t.dataset.f; if (!f) return;
    if (f === 'cname') cat.name = t.value; else if (f === 'cicon') cat.icon = t.value; else if (ie) {
      const it = cat.items[+ie.dataset.ii]; if (f === 'name') it.name = t.value; else if (f === 'desc') it.desc = t.value; else if (f === 'price') it.price = +t.value || 0; else if (f === 'pl') it.prices[+t.dataset.p].label = t.value; else if (f === 'pp') it.prices[+t.dataset.p].p = +t.value || 0;
    } touch(); if (f === 'cicon') vMenu(m);
  };
}
function itemRow(it, cat, ci, ii) {
  return `<div class="it" data-ii="${ii}"><div class="th" data-a="img" title="رفع صورة">${itemImg(it, cat) ? `<img src="${esc(itemImg(it, cat))}">` : `<div class="art">${artFor(cat.icon)}</div>`}</div>
  <div><input class="inp" data-f="name" value="${esc(it.name)}"><input class="inp" data-f="desc" placeholder="وصف قصير (اختياري)" value="${esc(it.desc || '')}" style="margin-top:6px;font-size:13px"></div>
  <div class="pr2">${it.prices ? it.prices.map((p, pi) => `<input class="inp lab" data-f="pl" data-p="${pi}" value="${esc(p.label)}"><input class="inp" type="number" inputmode="numeric" data-f="pp" data-p="${pi}" value="${p.p}"><button class="btn ghost sm" data-a="psdel" data-p="${pi}">✕</button>`).join('') + '<button class="btn ghost sm" data-a="psadd">+حجم</button>' : `<input class="inp" type="number" inputmode="numeric" data-f="price" value="${it.price ?? 0}"> <small>جنيه</small>`}<button class="btn ghost sm" data-a="sizes">${it.prices ? 'سعر واحد' : 'أحجام'}</button></div>
  <div class="tg"><button class="${it.soldOut ? 'on bad' : ''}" data-a="sold">${it.soldOut ? 'نفد ✖' : 'متاح ✓'}</button><button class="${it.hot ? 'on' : ''}" data-a="hot">🔥</button><button data-a="cam" title="تصوير بالكاميرا">📸</button><button data-a="imgurl" title="لصق رابط صورة">🔗</button><button data-a="iup">▲</button><button data-a="idn">▼</button><button data-a="idel" style="color:var(--red)">🗑</button></div></div>`;
}

// ===== المناطق =====
function vZones(m) {
  const z = pub.zones ||= [];
  m.innerHTML = bar('مناطق التوصيل', '<button class="btn" id="az">+ منطقة جديدة</button>') + '<div class="hint">اكتب كل محافظة أو منطقة وسعر التوصيل ليها. العميل بيختار منطقته وهو بيسجّل، وسعر التوصيل بيظهر في السلة والفاتورة على طول.</div><div class="panel">' +
    (z.map((x, i) => `<div class="row" data-i="${i}" style="margin-bottom:8px"><input class="inp" data-f="name" value="${esc(x.name)}" placeholder="اسم المحافظة / المنطقة"><input class="inp" type="number" data-f="fee" value="${x.fee}" style="max-width:120px"><small>جنيه</small><button class="btn ghost sm ${x.active !== false ? '' : ''}" data-a="act">${x.active !== false ? 'مفعّلة ✓' : 'موقوفة'}</button><button class="btn ghost sm" data-a="del" style="color:var(--red)">حذف</button></div>`).join('') || '<p>ضيف أول منطقة.</p>') + '</div>';
  $('#az').onclick = () => { z.push({ id: uid('z'), name: '', fee: 10, active: true }); touch(); vZones(m); };
  m.oninput = e => { const r = e.target.closest('[data-i]'); if (!r) return; const x = z[+r.dataset.i]; x[e.target.dataset.f] = e.target.dataset.f === 'fee' ? +e.target.value || 0 : e.target.value; touch(); };
  m.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const i = +b.closest('[data-i]').dataset.i; if (b.dataset.a === 'act') z[i].active = z[i].active === false; else if (confirm('حذف المنطقة؟')) z.splice(i, 1); else return; touch(); vZones(m); };
}

// ===== العروض =====
function vOffers(m) {
  const b = pub.banners ||= [];
  m.innerHTML = bar('العروض والبانرات') + `<div class="panel"><h3>📢 إعلان أعلى الصفحة</h3><input class="inp" id="ann" placeholder="مثلاً: خصم 10% على الطلبات النهاردة" value="${esc(pub.store.announcement || '')}"></div><div class="panel"><div class="bar"><h3 style="flex:1;margin:0">البانرات (الشرائح المتحركة)</h3><button class="btn" id="ab">+ بانر</button></div>` +
    b.map((x, i) => `<div class="row" data-i="${i}" style="margin-bottom:10px"><input class="inp" data-f="title" value="${esc(x.title)}" placeholder="العنوان"><input class="inp" data-f="text" value="${esc(x.text)}" placeholder="الوصف"><select class="inp" data-f="icon" style="max-width:120px">${ICONS.map(k => `<option value="${k}" ${k === x.icon ? 'selected' : ''}>${IC_AR[k] || k}</option>`).join('')}</select><button class="btn ghost sm" data-a="act">${x.active !== false ? 'ظاهر ✓' : 'مخفي'}</button><button class="btn ghost sm" data-a="del" style="color:var(--red)">حذف</button></div>`).join('') + '</div>';
  $('#ann').oninput = e => { pub.store.announcement = e.target.value; touch(); };
  $('#ab').onclick = () => { b.push({ id: uid('b'), title: 'عرض جديد', text: '', icon: 'burger', active: true }); touch(); vOffers(m); };
  m.oninput = e => { const r = e.target.closest('[data-i]'); if (r) { b[+r.dataset.i][e.target.dataset.f] = e.target.value; touch(); } };
  m.onclick = e => { const x = e.target.closest('[data-a]'); if (!x) return; const i = +x.closest('[data-i]').dataset.i; if (x.dataset.a === 'act') b[i].active = b[i].active === false; else if (confirm('حذف البانر؟')) b.splice(i, 1); else return; touch(); vOffers(m); };
}

// ===== الكوبونات =====
async function vCoupons(m) {
  const cs = await api.listCoupons(); if (tab !== 'coupons') return;
  m.innerHTML = bar('الكوبونات') + `<div class="panel"><h3>كوبون جديد</h3><div class="row"><input class="inp" id="cc" placeholder="الكود مثلاً RAMADAN" style="text-transform:uppercase"><select class="inp" id="ct" style="max-width:150px"><option value="percent">نسبة %</option><option value="fixed">مبلغ ثابت</option></select><input class="inp" id="cv" type="number" placeholder="القيمة" style="max-width:110px"><input class="inp" id="cm" type="number" placeholder="حد أدنى للطلب" style="max-width:150px"><input class="inp" id="cx" type="number" placeholder="أقصى استخدامات (اختياري)" style="max-width:190px"><input class="inp" id="ce" type="date" title="تاريخ الانتهاء" style="max-width:160px"><button class="btn" id="cadd">إضافة</button></div></div>
  <div class="panel"><table class="t"><tr><th>الكود</th><th>الخصم</th><th>الحد الأدنى</th><th>الاستخدام</th><th>ينتهي</th><th></th></tr>${cs.map(c => `<tr><td><b>${esc(c.code)}</b></td><td>${c.type === 'percent' ? c.value + '%' : egp(c.value)}</td><td>${c.min ? egp(c.min) : '—'}</td><td>${c.uses || 0}${c.maxUses ? ' / ' + c.maxUses : ''}</td><td>${esc(c.expires || '—')}</td><td><button class="btn ghost sm" data-t="${esc(c.code)}">${c.active ? 'مفعّل ✓' : 'موقوف'}</button> <button class="btn ghost sm" data-d="${esc(c.code)}" style="color:var(--red)">حذف</button></td></tr>`).join('') || '<tr><td colspan=6 style="text-align:center;color:var(--mut);padding:16px">مفيش كوبونات</td></tr>'}</table></div>`;
  $('#cadd').onclick = async () => { const code = $('#cc').value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, ''); const v = +$('#cv').value; if (!code || !v) return toast('اكتب الكود والقيمة', 'err'); await api.saveCoupon({ code, type: $('#ct').value, value: v, min: +$('#cm').value || 0, maxUses: +$('#cx').value || 0, expires: $('#ce').value, active: true, uses: 0 }); toast('تم ✓', 'good'); vCoupons(m); };
  $$('[data-t]', m).forEach(b => b.onclick = async () => { const c = cs.find(x => x.code === b.dataset.t); await api.saveCoupon({ ...c, active: !c.active }); vCoupons(m); });
  $$('[data-d]', m).forEach(b => b.onclick = async () => { if (confirm('حذف الكوبون؟')) { await api.deleteCoupon(b.dataset.d); vCoupons(m); } });
}

// ===== الرسائل =====
function vMsgs(m) {
  m.innerHTML = bar('رسائل العملاء') + (msgs.length ? msgs.map(x => `<div class="panel" style="${x.read ? 'opacity:.65' : 'border-color:var(--red)'}"><div class="row"><b style="flex:1">${esc(x.name || x.email || 'عميل')}</b><small>${fmtDate(x.createdAtMs)}</small></div><p style="margin:6px 0">${esc(x.text)}</p><div class="row">${x.phone ? `<a class="btn gold sm" style="text-decoration:none" href="https://wa.me/2${esc(x.phone.replace(/^0/, ''))}" target="_blank">رد على واتساب</a>` : ''}<button class="btn ghost sm" data-m="${x.id}" data-r="${x.read ? 0 : 1}">${x.read ? 'علّم غير مقروء' : '✓ تم القراءة'}</button></div></div>`).join('') : '<div class="panel" style="text-align:center;padding:40px;color:var(--mut)">مفيش رسائل 📭</div>');
  $$('[data-m]', m).forEach(b => b.onclick = () => api.markMessage(b.dataset.m, b.dataset.r === '1'));
}

// ===== الإعدادات =====
function vSettings(m) {
  const s = pub?.store || {}; const f = (id, label, val, type = 'text', hint = '') => `<label class="f">${label}</label><input class="inp" id="${id}" type="${type}" value="${esc(val ?? '')}">${hint ? `<small style="color:var(--mut)">${hint}</small>` : ''}`;
  m.innerHTML = bar('الإعدادات') + (pub ? `<div class="panel"><h3>بيانات المطعم</h3>${f('s-name', 'اسم المطعم', s.name)}${f('s-tag', 'الشعار النصي', s.tagline)}${f('s-phone', 'رقم الموبايل', s.phone, 'tel')}${f('s-wa', 'واتساب (بكود الدولة، مثال 201041456440)', s.whatsapp, 'tel')}${f('s-addr', 'العنوان', s.address)}${f('s-eta', 'وقت التوصيل المتوقع بالدقايق (مثال 40-60)', s.eta)}${f('s-min', 'الحد الأدنى للطلب (0 = بدون حد)', s.minOrder || 0, 'number')}<label class="f">🎨 سمة المتجر الافتراضية (العميل يقدر يغيرها)</label><select class="inp" id="s-theme">${[['light','كلاسيك ماروني ودهبي'],['dark','ليلي'],['royal','أخضر ملكي'],['navy','أزرق عميق'],['noir','أسود ودهبي'],['sunset','برتقالي دافي']].map(([k,n]) => `<option value="${k}" ${(s.theme||'light')===k?'selected':''}>${n}</option>`).join('')}</select></div>` : '') +
    `<div class="panel"><h3>الصوت والطباعة</h3><div class="row"><button class="btn ghost" id="t-snd">${settings.sound ? '🔔 جرس الطلبات: شغال' : '🔕 جرس الطلبات: مقفول'}</button><button class="btn ghost" id="t-ap">${settings.autoPrint ? '🖨 طباعة تلقائية للمطبخ: شغالة' : '🖨 طباعة تلقائية للمطبخ: مقفولة'}</button></div></div>
  <div class="panel"><h3>💼 عمولة مروان ديف لكل طلب متسلّم</h3>${f('s-com', 'قيمة العمولة (جنيه)', settings.commission, 'number', 'بتتحسب تلقائياً لما تضغط "تم التسليم" وبتظهر في الرئيسية.')}</div><button class="btn block" id="save">💾 حفظ الإعدادات</button>`;
  $('#t-snd').onclick = async () => { settings.sound = !settings.sound; await api.saveSettings(settings); vSettings(m); };
  $('#t-ap').onclick = async () => { settings.autoPrint = !settings.autoPrint; await api.saveSettings(settings); vSettings(m); };
  $('#save').onclick = async () => { if (pub) Object.assign(pub.store, { name: $('#s-name').value, tagline: $('#s-tag').value, phone: $('#s-phone').value, whatsapp: $('#s-wa').value, address: $('#s-addr').value, eta: $('#s-eta').value, minOrder: +$('#s-min').value || 0, theme: $('#s-theme').value }); settings.commission = +$('#s-com').value || 0; await api.saveSettings(settings); if (pub) { pub.version = (pub.version || 0) + 1; await api.savePublic(pub); } toast('تم الحفظ ✓', 'good'); };
}
function vPreview(m) {
  m.innerHTML = bar('معاينة المتجر', '<button class="btn ghost sm" id="rl">🔄 تحديث</button>') + `<div class="hint">ده شكل المتجر عند الزبون (للمعاينة فقط).</div><div class="phone"><iframe id="pv" src="index.html?preview=1"></iframe></div>`;
  $('#rl').onclick = () => { $('#pv').src = 'index.html?preview=1&t=' + Date.now(); };
}
function vShare(m) {
  const url = CONFIG.storeUrl || (location.origin + location.pathname.replace(/[^/]*$/, ''));
  m.innerHTML = bar('مشاركة المتجر') + `<div class="panel" style="text-align:center"><div style="width:240px;margin:auto"><img src="qr.svg" alt="QR" style="width:100%;background:#fff;padding:8px;border-radius:14px"></div><p dir="ltr"><b>${esc(url)}</b></p><div class="row" style="justify-content:center"><button class="btn gold" id="cp">نسخ الرابط</button><button class="btn" id="pq">🖨 اطبع بوستر الـ QR (A4)</button></div><p style="color:var(--mut)">علّق البوستر في المطعم: الزبون يصوّر الكود بالموبايل ويفتح المتجر على طول.</p></div>`;
  $('#cp').onclick = () => navigator.clipboard?.writeText(url).then(() => toast('تم النسخ ✓', 'good'));
  $('#pq').onclick = async () => { const svg = await (await fetch('qr.svg')).text(); const s = pub?.store || {}; printHTML(posterHTML(svg, url, s)); };
}
function posterHTML(svg, url, s) {
  return `<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>بوستر QR</title><style>@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;width:210mm;height:297mm;font-family:Cairo,Tahoma,Arial,sans-serif;background:#5e0c18;color:#fff;text-align:center;position:relative;overflow:hidden}
.in{position:absolute;inset:10mm;border:3px solid #d9a93a;border-radius:8mm;padding:14mm 10mm;display:flex;flex-direction:column;align-items:center}
h1{font-size:64pt;margin:0;color:#f0cd7a;line-height:1}h2{font-size:22pt;margin:2mm 0 8mm;letter-spacing:4px;color:#d9a93a}.big{font-size:38pt;font-weight:900;margin:0 0 6mm}
.qr{background:#fff;border-radius:8mm;padding:8mm;width:120mm;height:120mm}.qr svg{width:100%;height:100%}.sub{font-size:20pt;margin:8mm 0 2mm}.url{font-size:14pt;direction:ltr;color:#f0cd7a}.ft{margin-top:auto;font-size:13pt;opacity:.9}.cr{font-size:9pt;opacity:.6;margin-top:3mm}</style>
<body><div class="in"><h1>${esc(s.name || 'ذا فيو')}</h1><h2>THE VIEW</h2><div class="big">امسح الكود واطلب أونلاين 📱</div><div class="qr">${svg}</div><div class="sub">كريب • برجر • وجبات • ريزو — توصيل لحد باب البيت</div><div class="url">${esc(url)}</div><div class="ft">📍 ${esc(s.address || '')}<br>📞 ${esc(s.phone || '')}</div></div></body></html>`;
}
