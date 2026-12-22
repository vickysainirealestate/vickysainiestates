'use strict';
/* Vicky Saini Estates — AI Assistant chat (runs fully in the browser).
   Nothing is stored or sent until the visitor taps the WhatsApp button. */
var WA_NUMBER = '919650581258';
var GREETING = 'Namaste, Vicky Saini Estates mein aapka swagat hai. Main Vicky Saini ka AI assistant bol raha hoon. Aapko Greater Faridabad mein flat, builder floor ya plot chahiye, ya apni property bechni hai?';
var PRICE_REFUSAL = 'Exact price aur availability Vicky Saini personally confirm karke batayenge, taaki galat jaankari na jaye. Main aapki requirement note kar deta hoon — Vicky Saini aapko call karke sahi jaankari denge. WhatsApp: 96505 81258.';

var FLOWS = {
  buyFlat:   { label: 'Buy Flat',        want: 'Buy',           type: 'Flat' },
  builderFloor:{ label: 'Builder Floor', want: 'Buy',           type: 'Builder floor' },
  plot:      { label: 'Plot',            want: 'Buy',           type: 'Plot' },
  sell:      { label: 'Sell Property',   want: 'Sell',          type: 'Property' },
  rent:      { label: 'Rent',            want: 'Rent',          type: 'Flat / Floor' },
  price:     { label: 'Price Enquiry',   want: 'Price enquiry', type: 'Property' }
};

function stepsFor(flowKey) {
  var sell = flowKey === 'sell', price = flowKey === 'price', rent = flowKey === 'rent';
  var steps = [
    { key: 'name', q: 'Bahut badhiya. Pehle aapka naam bata dijiye?', input: 'text', placeholder: 'Aapka naam' },
    { key: 'sector', q: sell ? 'Aapki property kis sector mein hai?' : 'Kis sector mein chahiye? Sectors 75–89 aur 119–121 humari main area hai.',
      options: ['Sector 85', 'Sector 89', 'Sector 78', 'Sector 80', 'Sector 75–89 (koi bhi)', 'Sector 119–121'], input: 'text', placeholder: 'Ya sector likhein, jaise Sector 86' },
    { key: 'bhk', q: flowKey === 'plot' ? 'Plot ka size kitna chahiye? (gaj / sq yd)' : 'Kitne BHK chahiye?',
      options: flowKey === 'plot' ? ['100 gaj', '150 gaj', '180 gaj', '250 gaj', '350+ gaj'] : ['2 BHK', '3 BHK', '4 BHK', '3 BHK + Store'], input: 'text', placeholder: 'Ya size likhein' }
  ];
  if (!price) steps.push({ key: 'budget',
    q: sell ? 'Aap kitni price expect kar rahe hain? (sirf andaaza, final Vicky Saini confirm karenge)' : rent ? 'Monthly rent budget kitna hai?' : 'Aapka budget kitna hai?',
    options: sell ? ['₹50–70 lakh', '₹70 lakh–₹1 Cr', '₹1–1.5 Cr', '₹1.5 Cr+']
      : rent ? ['₹15,000 tak', '₹15–25,000', '₹25,000+']
      : ['₹60 lakh tak', '₹60 lakh–₹1 Cr', '₹1–1.5 Cr', '₹1.5 Cr+'],
    input: 'text', placeholder: 'Ya budget likhein, jaise 1.4 crore' });
  if (!price) steps.push({ key: 'timeline',
    q: sell ? 'Kab tak bechna chahte hain?' : 'Kab tak lena chahte hain?',
    options: ['Turant / 1 month ke andar', '1–3 month', '3 month se zyada', 'Abhi sirf dekh raha hoon'] });
  steps.push({ key: 'phone', q: 'Aapka mobile / WhatsApp number bata dijiye, taaki Vicky Saini call kar sakein.', input: 'tel', placeholder: '10-digit mobile number' });
  steps.push({ key: 'callback', q: 'Vicky Saini kab call karein?',
    options: ['Aaj hi', 'Kal', 'Subah 10–12', 'Shaam 5–7', 'Kabhi bhi (10 AM–7 PM)'] });
  return steps;
}

function validPhone(v) {
  var d = String(v || '').replace(/\D/g, '');
  if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

function verifiedNote(flowKey, sector) {
  var s = String(sector || '');
  var tail = ' Ye indicative hai — final price aur availability Vicky Saini enquiry par personally confirm karenge.';
  if (flowKey === 'builderFloor' && /85/.test(s)) return 'Sector 85 mein 3 BHK East-facing builder floor ka ek verified option ₹1.44 Cr ke aas-paas hai.' + tail;
  if (flowKey === 'builderFloor' && /89/.test(s)) return 'Sector 89 mein 3 BHK builder floors ₹1.15 Cr se shuru hain — kul 82 verified builder-floor options hain.' + tail;
  if (flowKey === 'builderFloor' && /98/.test(s)) return 'Sector 98 mein builder floor option ₹1.35 Cr ke aas-paas hai.' + tail;
  if (flowKey === 'builderFloor') return 'Humare paas 82 verified builder-floor options hain, ₹1.15 Cr se shuru (Sector 89, 3 BHK).' + tail;
  if ((flowKey === 'buyFlat' || flowKey === 'price') && /78/.test(s)) return 'Sector 78, Conscient Habitat mein 3 BHK resale ₹65 lakh negotiable ka ek verified option hai.' + tail;
  if (/112/.test(s)) return 'Sector 112 Affordable Housing mein pre-booking chal rahi hai — 2 BHK ₹30 lakh, 3 BHK ₹36.50 lakh. Booking par confirm hoga.' + tail;
  return null;
}

function scoreLead(flowKey, a) {
  var phone = !!validPhone(a.phone);
  var fast = /Turant|1 month ke andar/.test(a.timeline || '');
  var soon = /Aaj|Kal/.test(a.callback || '');
  if (flowKey === 'price') return { level: 'Cold', reason: 'Sirf price enquiry hai, timeline nahi diya.' };
  if (phone && a.budget && a.sector && a.bhk && (fast || (flowKey === 'sell' && soon)))
    return { level: 'Hot', reason: 'Budget, sector, size, timeline aur phone — sab clear hai.' };
  if (phone && a.sector && a.bhk) return { level: 'Warm', reason: 'Requirement clear hai, timeline thoda door hai.' };
  return { level: 'Cold', reason: 'Abhi kuch details baaki hain.' };
}

function summaryText(flowKey, a) {
  var f = FLOWS[flowKey], sc = scoreLead(flowKey, a);
  var lines = [
    'AI Assistant lead — ' + sc.level,
    'Name: ' + (a.name || '-'),
    'Phone/WhatsApp: ' + (validPhone(a.phone) || a.phone || '-'),
    'Want: ' + f.want + ' — ' + f.type,
    'Sector: ' + (a.sector || '-'),
    'BHK/Size: ' + (a.bhk || '-'),
    'Budget/Expected: ' + (a.budget || '-'),
    'Timeline: ' + (a.timeline || '-'),
    'Callback time: ' + (a.callback || '-'),
    'Source: Website AI Assistant'
  ];
  return lines.join('\n');
}

function waLink(flowKey, a) {
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Namaste Vicky Saini, maine website ke AI Assistant se enquiry ki hai.\n\n' + summaryText(flowKey, a));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FLOWS: FLOWS, stepsFor: stepsFor, validPhone: validPhone, verifiedNote: verifiedNote, scoreLead: scoreLead, summaryText: summaryText, waLink: waLink, GREETING: GREETING, PRICE_REFUSAL: PRICE_REFUSAL };
}

/* ---------- Browser UI ---------- */
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('aiChat'), opts = document.getElementById('aiOptions'),
        form = document.getElementById('aiForm'), input = document.getElementById('aiInput'),
        result = document.getElementById('aiResult');
    if (!box) return;
    var flow = null, steps = [], idx = 0, answers = {};

    function bubble(text, who) {
      var d = document.createElement('div');
      d.className = 'ai-msg ' + who; d.textContent = text;
      box.appendChild(d); box.scrollTop = box.scrollHeight;
    }
    function showOptions(list, onPick) {
      opts.innerHTML = '';
      (list || []).forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ai-chip'; b.textContent = label;
        b.addEventListener('click', function () { onPick(label); });
        opts.appendChild(b);
      });
    }
    function ask() {
      if (idx >= steps.length) return finish();
      var st = steps[idx];
      bubble(st.q, 'bot');
      showOptions(st.options, function (v) { answer(v); });
      form.style.display = st.input ? 'flex' : 'none';
      if (st.input) { input.type = st.input === 'tel' ? 'tel' : 'text'; input.placeholder = st.placeholder || 'Yahan likhein'; input.value = ''; input.focus(); }
    }
    function answer(v) {
      v = String(v || '').trim(); if (!v) return;
      var st = steps[idx];
      if (/exact price|final price|pakka price/i.test(v) && st.key !== 'budget') { bubble(v, 'me'); bubble(PRICE_REFUSAL, 'bot'); ask(); return; }
      if (st.key === 'phone') {
        var p = validPhone(v);
        if (!p) { bubble(v, 'me'); bubble('Ye number sahi nahi lag raha — 10-digit mobile number bata dijiye, jaise 98XXXXXXXX.', 'bot'); return; }
        v = p;
      }
      bubble(v, 'me'); answers[st.key] = v; idx++;
      if (st.key === 'sector') { var note = verifiedNote(flow, v); if (note) bubble(note, 'bot'); }
      ask();
    }
    function finish() {
      opts.innerHTML = ''; form.style.display = 'none';
      var sc = scoreLead(flow, answers);
      bubble('Dhanyavaad, ' + (answers.name || '') + ' ji. Aapki requirement note ho gayi hai — ' + FLOWS[flow].label + ', ' + (answers.sector || '') + (answers.budget ? ', budget ' + answers.budget : '') + '. Vicky Saini aapko ' + (answers.callback || 'jald') + ' call karenge. Aap WhatsApp par bhi message kar sakte hain: 96505 81258.', 'bot');
      result.hidden = false;
      document.getElementById('aiScore').textContent = sc.level + ' lead — ' + sc.reason;
      document.getElementById('aiSummary').textContent = summaryText(flow, answers);
      document.getElementById('aiWa').href = waLink(flow, answers);
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    function start() {
      flow = null; steps = []; idx = 0; answers = {};
      box.innerHTML = ''; result.hidden = true;
      bubble(GREETING, 'bot');
      showOptions(Object.keys(FLOWS).map(function (k) { return FLOWS[k].label; }), function (label) {
        flow = Object.keys(FLOWS).filter(function (k) { return FLOWS[k].label === label; })[0];
        bubble(label, 'me'); steps = stepsFor(flow); idx = 0; ask();
      });
      form.style.display = 'none';
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); answer(input.value); });
    document.getElementById('aiRestart').addEventListener('click', start);
    document.getElementById('aiCopy').addEventListener('click', function () {
      var t = summaryText(flow, answers), btn = this;
      function done() { btn.textContent = 'Copy ho gaya ✓'; setTimeout(function () { btn.textContent = 'Summary Copy Karein'; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done);
      else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
    });
    start();
  });
}
