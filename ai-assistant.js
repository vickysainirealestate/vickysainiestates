'use strict';
/* Vicky Saini Estates — AI Assistant chat (runs fully in the browser).
   Nothing is stored or sent until the visitor taps the WhatsApp button. */
var WA_NUMBER = '919650581258';
var GREETING = 'Hello, welcome to Vicky Saini Estates. I am Vicky Saini\'s AI assistant. Are you looking for a flat, builder floor or plot in Greater Faridabad, or do you want to sell your property?';
var PRICE_REFUSAL = 'Vicky Saini personally confirms the exact price and availability, so you never get wrong information. I will note your requirement and Vicky Saini will call you with the correct details. WhatsApp: 96505 81258.';

var VOICE_INTRO = 'data:audio/mpeg;base64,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4tV6VjYPMvD65lkg7s5cOX9f2Uhn3XtyYDQtIE1iGxXqej1G+yqhLsid7fSPTzDMS00JIpqkd6LRE1bb6Hkl6Ud62rZfRZRVTEFNRTMuMTAwVVVVVVVVVVVVVVX/81LE9xtI/gwU1gw0VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVgBW9J3bfbEIs9bq90X1+RVkVOo4gDBP6+76WlBX70t0OeQc/7ed//KsIzodDrxE841YZ6f7X/SomEra0arshGABciYyDroF71YVAG//zUMTiFcjOGBZ6TISqoUd59xRcUieYieDYPg8WCSV9jseJyyYnaFaBbAtPMYPxIIOIaY5eDySSFqdhc1Bk/FRc5WM3zpQBwIQpldPQyncdpQLM6esUlngNYgEoqrJZV5ItDv5Dsq7f/J01+V7PrqsT99666kxBTUUzLjEwMKqqqqr/81LEwQ3Y0l2eCEZeqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo4AVutuQtgUkgMiK6KNX0obrRY0jd+kCfgW70dvddsautsg+JTrivR3X//Fvw3711MQU1FMy4xMDBVVVVVVVVVVVVVVf/zUsT/HwFZ9ALDHrBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQDbknpEiChMWmnQKjBrFlcj6310SuHLpknO4IDCE1F4VIxQmUKJALep88V/qfy1P9etlSjX/ir0csLP5EzgV32Vby3lVnfvLAlyrhY5yagINIi5RaZAc+ySpmCv//NQxLoL6BI4PgmEAlazDhOkOQ5JD1GUpUQS5Srpnfp1QrpVSGk78KHNl6nTpTAuSYSzw0n8S73HbTpXA3gHYZwmpVJRjVMJTGk7CoIzZRLksNlKkWlgbCUNHv1wVLf/EtRZ7v755nUnO8s9kGviX/LVfr/rwFDUJBFc3A837Q2FM//zUsTREfkODBZIRu4rkCm8Z4GHpBSmQTDEwTPKjUkQHgJxHMCcD5n3BbUEWGe+axgOvJoBpYFDAQURlEpYWELZp0LXaZIK0Xe1lywqqy2VsKdNHZ4retRbydJcICBmMiY6xhPgmIYjEUAFdMRQx0VMQU1FMy4xMDBVVVVVVVVVVVVV//NQxP8eGVGwBMPSnFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zUsT7HLD8jZDGsgxVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';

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
    { key: 'name', q: 'Great. First, may I know your name?', input: 'text', placeholder: 'Your name' },
    { key: 'sector', q: sell ? 'In which sector is your property?' : 'Which sector are you looking in? Sectors 75–89 and 119–121 are our main area.',
      options: ['Sector 85', 'Sector 89', 'Sector 78', 'Sector 80', 'Sector 75–89 (any)', 'Sector 119–121'], input: 'text', placeholder: 'Or type a sector, e.g. Sector 86' },
    { key: 'bhk', q: flowKey === 'plot' ? 'What plot size are you looking for? (sq. yd.)' : 'How many BHK do you need?',
      options: flowKey === 'plot' ? ['100 sq. yd.', '150 sq. yd.', '180 sq. yd.', '250 sq. yd.', '350+ sq. yd.'] : ['2 BHK', '3 BHK', '4 BHK', '3 BHK + Store'], input: 'text', placeholder: 'Or type the size' }
  ];
  if (!price) steps.push({ key: 'budget',
    q: sell ? 'What price are you expecting? (an estimate is fine — Vicky Saini will confirm the final figure)' : rent ? 'What is your monthly rent budget?' : 'What is your budget?',
    options: sell ? ['₹50–70 lakh', '₹70 lakh–₹1 Cr', '₹1–1.5 Cr', '₹1.5 Cr+']
      : rent ? ['Up to ₹15,000', '₹15–25,000', '₹25,000+']
      : ['Up to ₹60 lakh', '₹60 lakh–₹1 Cr', '₹1–1.5 Cr', '₹1.5 Cr+'],
    input: 'text', placeholder: 'Or type your budget, e.g. 1.4 crore' });
  if (!price) steps.push({ key: 'timeline',
    q: sell ? 'By when do you want to sell?' : 'By when do you want to buy?',
    options: ['Immediately / within 1 month', '1–3 months', 'More than 3 months', 'Just exploring for now'] });
  steps.push({ key: 'phone', q: 'Please share your mobile / WhatsApp number so Vicky Saini can call you.', input: 'tel', placeholder: '10-digit mobile number' });
  steps.push({ key: 'callback', q: 'When should Vicky Saini call you?',
    options: ['Today', 'Tomorrow', 'Morning 10–12', 'Evening 5–7', 'Any time (10 AM–7 PM)'] });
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
  var tail = ' This is indicative — Vicky Saini personally confirms the final price and availability on enquiry.';
  if (flowKey === 'builderFloor' && /85/.test(s)) return 'In Sector 85, a verified 3 BHK East-facing builder floor option is around ₹1.44 Cr.' + tail;
  if (flowKey === 'builderFloor' && /89/.test(s)) return 'In Sector 89, 3 BHK builder floors start from ₹1.15 Cr — we have 82 verified builder-floor options in total.' + tail;
  if (flowKey === 'builderFloor' && /98/.test(s)) return 'In Sector 98, a builder floor option is around ₹1.35 Cr.' + tail;
  if (flowKey === 'builderFloor') return 'We have 82 verified builder-floor options, starting from ₹1.15 Cr (Sector 89, 3 BHK).' + tail;
  if ((flowKey === 'buyFlat' || flowKey === 'price') && /78/.test(s)) return 'In Sector 78, Conscient Habitat, a verified 3 BHK resale option is available at ₹65 lakh negotiable.' + tail;
  if (/112/.test(s)) return 'Sector 112 Affordable Housing is in pre-booking — 2 BHK ₹30 lakh, 3 BHK ₹36.50 lakh, to be confirmed at booking.' + tail;
  return null;
}

function scoreLead(flowKey, a) {
  var phone = !!validPhone(a.phone);
  var fast = /Immediately|within 1 month/.test(a.timeline || '');
  var soon = /Today|Tomorrow/.test(a.callback || '');
  if (flowKey === 'price') return { level: 'Cold', reason: 'Price enquiry only, no timeline shared.' };
  if (phone && a.budget && a.sector && a.bhk && (fast || (flowKey === 'sell' && soon)))
    return { level: 'Hot', reason: 'Budget, sector, size, timeline and phone are all clear.' };
  if (phone && a.sector && a.bhk) return { level: 'Warm', reason: 'Requirement is clear, timeline is a little further out.' };
  return { level: 'Cold', reason: 'Some details are still pending.' };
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
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Hello Vicky Saini, I enquired through the AI Assistant on your website.\n\n' + summaryText(flowKey, a));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FLOWS: FLOWS, stepsFor: stepsFor, validPhone: validPhone, verifiedNote: verifiedNote, scoreLead: scoreLead, summaryText: summaryText, waLink: waLink, GREETING: GREETING, PRICE_REFUSAL: PRICE_REFUSAL, hasVoiceIntro: VOICE_INTRO.indexOf('data:audio/mpeg;base64,') === 0 };
}

/* ---------- Browser UI ---------- */
if (typeof document !== 'undefined') {
  function initAiAssistant() {
    var box = document.getElementById('aiChat'), opts = document.getElementById('aiOptions'),
        form = document.getElementById('aiForm'), input = document.getElementById('aiInput'),
        result = document.getElementById('aiResult');
    if (!box) return;
    var flow = null, steps = [], idx = 0, answers = {};
    var started = false, voiceOn = true, recog = null, listening = false, introPlaying = false;
    var micSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    var startPanel = document.getElementById('aiStart'), voiceBar = document.getElementById('aiVoiceBar'),
        statusEl = document.getElementById('aiStatus'), micBtn = document.getElementById('aiMic'),
        toggleBtn = document.getElementById('aiVoiceToggle');
    function setStatus(t) { if (statusEl) statusEl.textContent = t || ''; }
    var ttsUnlocked = false, keepAlive = null;
    function pickVoice() {
      var vs = [];
      try { vs = window.speechSynthesis.getVoices() || []; } catch (e) {}
      var en = null, def = null;
      for (var i = 0; i < vs.length; i++) {
        if (/^en[-_]IN/i.test(vs[i].lang)) return vs[i];
        if (!en && /^en([-_]|$)/i.test(vs[i].lang)) en = vs[i];
        if (!def && vs[i].default) def = vs[i];
      }
      return en || def || vs[0] || null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.getVoices(); } catch (e) {}
      if ('onvoiceschanged' in window.speechSynthesis) window.speechSynthesis.onvoiceschanged = function () { pickVoice(); };
    }
    function unlockVoice() {
      // iPhone Safari only allows speech that starts inside a tap.
      // This silent utterance, spoken synchronously in the tap, unlocks
      // speechSynthesis so later questions can be spoken.
      if (!('speechSynthesis' in window) || ttsUnlocked) return;
      try {
        var u = new SpeechSynthesisUtterance(' ');
        u.volume = 0; u.rate = 1;
        var v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
        window.speechSynthesis.speak(u);
        ttsUnlocked = true;
      } catch (e) {}
    }
    function speak(text) {
      if (!started || !voiceOn || introPlaying) return;
      if (!('speechSynthesis' in window)) { setStatus('Voice is not supported on this phone — please read and tap an option.'); return; }
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(String(text).replace(/₹/g, 'rupaye '));
        var v = pickVoice();
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
        u.rate = 0.98; u.volume = 1;
        u.onend = u.onerror = function () { if (keepAlive) { clearInterval(keepAlive); keepAlive = null; } };
        window.speechSynthesis.speak(u);
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        if (keepAlive) clearInterval(keepAlive);
        keepAlive = setInterval(function () {
          try {
            if (window.speechSynthesis.speaking && window.speechSynthesis.paused) window.speechSynthesis.resume();
            if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) { clearInterval(keepAlive); keepAlive = null; }
          } catch (e) { clearInterval(keepAlive); keepAlive = null; }
        }, 1000);
      } catch (e) { setStatus('Voice could not start — please read and tap an option.'); }
    }
    function stopSpeaking() { try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {} }

    function bubble(text, who) {
      var d = document.createElement('div');
      d.className = 'ai-msg ' + who; d.textContent = text;
      box.appendChild(d); box.scrollTop = box.scrollHeight;
      if (who === 'bot') speak(text);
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
      if (st.input) { input.type = st.input === 'tel' ? 'tel' : 'text'; input.placeholder = st.placeholder || 'Type here'; input.value = ''; input.focus(); }
    }
    function answer(v) {
      v = String(v || '').trim(); if (!v) return;
      var st = steps[idx];
      if (/exact price|final price|pakka price/i.test(v) && st.key !== 'budget') { bubble(v, 'me'); bubble(PRICE_REFUSAL, 'bot'); ask(); return; }
      if (st.key === 'phone') {
        var p = validPhone(v);
        if (!p) { bubble(v, 'me'); bubble('That number does not look right — please enter a 10-digit mobile number, e.g. 98XXXXXXXX.', 'bot'); return; }
        v = p;
      }
      bubble(v, 'me'); answers[st.key] = v; idx++;
      if (st.key === 'sector') { var note = verifiedNote(flow, v); if (note) bubble(note, 'bot'); }
      ask();
    }
    function finish() {
      opts.innerHTML = ''; form.style.display = 'none';
      var sc = scoreLead(flow, answers);
      bubble('Thank you, ' + (answers.name || '') + '. Your requirement is noted — ' + FLOWS[flow].label + ', ' + (answers.sector || '') + (answers.budget ? ', budget ' + answers.budget : '') + '. Vicky Saini will call you ' + (answers.callback || 'soon') + '. You can also message on WhatsApp: 96505 81258.', 'bot');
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
      form.style.display = 'flex';
      input.type = 'text'; input.placeholder = 'Speak or type — flat, floor, plot, or selling?'; input.value = '';
    }
    function pickFlowByText(v) {
      var t = String(v || '').toLowerCase();
      if (/bech|sell/.test(t)) return 'sell';
      if (/rent|kiraya|kiraye/.test(t)) return 'rent';
      if (/plot|zameen/.test(t)) return 'plot';
      if (/floor/.test(t)) return 'builderFloor';
      if (/price|rate|daam/.test(t)) return 'price';
      if (/flat|bhk|ghar|apartment/.test(t)) return 'buyFlat';
      return null;
    }
    function submitAnswer(v) {
      v = String(v || '').trim(); if (!v) return;
      if (!flow) {
        var k = pickFlowByText(v);
        if (k) { flow = k; bubble(v, 'me'); steps = stepsFor(flow); idx = 0; ask(); return; }
        bubble(v, 'me');
        bubble('Sorry, I did not understand. Flat, builder floor, plot, rent — or do you want to sell? Tap a button below or speak your answer.', 'bot');
        return;
      }
      answer(v);
    }
    var introAudio = null;
    function beginVoice() {
      started = true; voiceOn = true;
      unlockVoice();
      introPlaying = true;
      var played = false;
      function afterIntro() { if (!played) { played = true; introPlaying = false; setStatus(micSupported ? 'Answer by speaking, tapping or typing.' : 'Mic is not supported on this phone — tap an option or type.'); speak(GREETING); } }
      try {
        if (!introAudio) { introAudio = new Audio(VOICE_INTRO); introAudio.preload = 'auto'; }
        introAudio.onended = afterIntro;
        introAudio.onerror = afterIntro;
        try { introAudio.currentTime = 0; } catch (e) {}
        var p = introAudio.play();
        if (p && p.catch) p.catch(afterIntro);
        setTimeout(afterIntro, 6000);
      } catch (e) { afterIntro(); }
      if (startPanel) startPanel.hidden = true;
      if (voiceBar) voiceBar.hidden = false;
      if (toggleBtn) { toggleBtn.textContent = '🔊 Voice: ON'; toggleBtn.classList.add('on'); toggleBtn.setAttribute('aria-pressed', 'true'); }
      setStatus('Playing Vicky Saini\'s recorded voice…');
      if (!('speechSynthesis' in window)) setStatus('Voice is not supported on this phone — please read and tap an option.');
      start();
    }
    var startBtn = document.getElementById('aiStartBtn');
    if (startBtn) startBtn.addEventListener('click', beginVoice);
    if (toggleBtn) toggleBtn.addEventListener('click', function () {
      voiceOn = !voiceOn;
      toggleBtn.textContent = voiceOn ? '🔊 Voice: ON' : '🔇 Voice: OFF';
      toggleBtn.classList.toggle('on', voiceOn);
      toggleBtn.setAttribute('aria-pressed', voiceOn ? 'true' : 'false');
      if (!voiceOn) stopSpeaking(); else { unlockVoice(); speak('Voice is on.'); }
    });
    if (micBtn) micBtn.addEventListener('click', function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { setStatus('Mic is not supported on this phone — tap an option or type.'); bubble('Mic does not work on this phone. No problem — please tap an option below or type your answer.', 'bot'); return; }
      if (listening && recog) { try { recog.stop(); } catch (e) {} return; }
      stopSpeaking();
      recog = new SR(); recog.lang = 'en-IN'; recog.interimResults = true; recog.maxAlternatives = 1;
      recog.onstart = function () { listening = true; micBtn.classList.add('listening'); micBtn.textContent = '⏹ Listening…'; setStatus('Please speak, I am listening…'); };
      recog.onresult = function (ev) {
        var txt = '';
        for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
        input.value = txt;
        if (ev.results[ev.results.length - 1].isFinal && txt.trim()) submitAnswer(txt);
      };
      recog.onerror = function () { setStatus('Could not hear you — please type or tap an option.'); };
      recog.onend = function () { listening = false; micBtn.classList.remove('listening'); micBtn.textContent = '🎙 Speak'; };
      try { recog.start(); } catch (e) { setStatus('Microphone could not start — please type your answer.'); }
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); submitAnswer(input.value); });
    document.getElementById('aiRestart').addEventListener('click', beginVoice);
    document.getElementById('aiCopy').addEventListener('click', function () {
      var t = summaryText(flow, answers), btn = this;
      function done() { btn.textContent = 'Copied ✓'; setTimeout(function () { btn.textContent = 'Copy Summary'; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done);
      else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
    });
    if (micBtn && !micSupported) { micBtn.textContent = '🎙 Mic not supported'; micBtn.setAttribute('aria-label', 'Microphone not supported on this phone, tap an option or type'); }
    bubble('Hello! Tap “Start Talking” above — you will first hear Vicky Saini\'s own recorded voice, then the AI Assistant will ask you a few questions.', 'bot');
    form.style.display = 'none';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAiAssistant);
  else initAiAssistant();
}
