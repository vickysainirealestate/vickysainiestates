'use strict';
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){const setMenu=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.textContent=open?'✕':'☰';};toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));}
const clean=(v,max)=>String(v||'').replace(/[<>]/g,'').trim().slice(0,max);
const openWhatsApp=msg=>{window.open('https://wa.me/919650581258?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');};
const ef=document.getElementById('enquiryForm');
if(ef)ef.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);
openWhatsApp(['Hello Vicky Saini Estates, I have a property enquiry.','Name: '+clean(d.get('name'),80),'Phone: '+clean(d.get('phone'),15),'Interest: '+clean(d.get('interest'),60),'Requirement: '+(clean(d.get('message'),500)||'Not specified')].join('\n'));});
const searchForm=document.getElementById('searchForm');
if(searchForm)searchForm.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);
openWhatsApp('Hello Vicky Saini Estates, I am searching for a property.\nLocation: '+(clean(d.get('location'),80)||'Greater Faridabad')+'\nBudget: '+clean(d.get('budget'),40)+'\nType: '+clean(d.get('type'),40));});
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

const gTrack=document.getElementById('gTrack');if(gTrack){gTrack.innerHTML+=gTrack.innerHTML;}

const rvEls=document.querySelectorAll('.rv');if(rvEls.length){if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});rvEls.forEach(el=>io.observe(el));}else{rvEls.forEach(el=>el.classList.add('in'));}}

// Verified listing slider (swipe, arrows, dots, counter, auto-advance)
document.querySelectorAll('.vslider').forEach(function(s){
 var track=s.querySelector('.vslider-track'),slides=s.querySelectorAll('.vslide'),dots=s.querySelector('.vdots'),count=s.querySelector('.vcount'),i=0,timer;
 slides.forEach(function(_,n){var b=document.createElement('button');b.setAttribute('aria-label','Photo '+(n+1));b.onclick=function(){go(n);reset();};dots.appendChild(b);});
 function go(n){i=(n+slides.length)%slides.length;track.style.transform='translateX(-'+(i*100)+'%)';count.textContent=(i+1)+' / '+slides.length;dots.querySelectorAll('button').forEach(function(b,n){b.className=n===i?'on':'';});}
 function reset(){clearInterval(timer);if(slides.length>1)timer=setInterval(function(){go(i+1);},4000);}
 s.querySelector('.vprev').onclick=function(){go(i-1);reset();};
 s.querySelector('.vnext').onclick=function(){go(i+1);reset();};
 var x0=null;s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
 s.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));x0=null;reset();},{passive:true});
 go(0);reset();
});

// Floating AI Assistant button (above WhatsApp) with slide-up chat panel
(function(){
  if(!document.querySelector('.floating-wa'))return;
  if(/ai-assistant\.html$/.test(location.pathname))return;
  var btn=document.createElement('button');
  btn.className='floating-ai';btn.type='button';
  btn.setAttribute('aria-label','Talk to the AI Assistant');
  btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span>AI</span>';
  var panel=document.createElement('div');
  panel.className='ai-panel';panel.hidden=true;
  panel.setAttribute('role','dialog');panel.setAttribute('aria-label','AI Assistant chat');
  panel.innerHTML=
   '<div class="ai-panel-head"><div class="ai-avatar">V</div><div><strong>Vicky Saini&rsquo;s AI Assistant</strong><small>AI assistant, not Vicky Saini &middot; Sectors 75&ndash;89 | 119&ndash;121</small></div><button class="ai-panel-close" type="button" aria-label="Close AI Assistant">&times;</button></div>'
  +'<div class="ai-panel-body">'
  +'<div class="ai-start" id="aiStart"><button class="ai-start-btn" id="aiStartBtn" type="button">&#127908; Start Talking</button><p>The intro plays in <strong>Vicky Saini&rsquo;s own recorded voice</strong>, then the AI Assistant asks one question at a time. Answer by speaking, tapping or typing.</p></div>'
  +'<div class="ai-voicebar" id="aiVoiceBar" hidden><button id="aiVoiceToggle" type="button" class="on" aria-pressed="true">&#128266; Voice: ON</button><span class="ai-status" id="aiStatus"></span></div>'
  +'<div class="ai-chat" id="aiChat" aria-live="polite"></div>'
  +'<div class="ai-options" id="aiOptions"></div>'
  +'<form class="ai-form" id="aiForm"><input id="aiInput" autocomplete="off" aria-label="Type your answer"><button class="ai-mic" id="aiMic" type="button" aria-label="Answer by speaking">&#127908; Speak</button><button class="btn btn-gold" type="submit">Send</button></form>'
  +'<div class="ai-result" id="aiResult" hidden><h2 style="font-size:20px">Your Enquiry Summary</h2><p><strong id="aiScore"></strong></p><pre id="aiSummary"></pre>'
  +'<div class="ai-actions"><a class="btn btn-wa" id="aiWa" href="https://wa.me/919650581258" target="_blank" rel="noopener">Send to Vicky Saini on WhatsApp</a><button class="btn btn-outline-dark" id="aiCopy" type="button">Copy Summary</button><button class="btn btn-outline-dark" id="aiRestart" type="button">Start Again</button></div></div>'
  +'</div>';
  document.body.appendChild(btn);document.body.appendChild(panel);
  var loaded=false;
  function openPanel(){
    panel.hidden=false;
    if(!loaded){loaded=true;var s=document.createElement('script');s.src='ai-assistant.js?v=20261223voice2';document.body.appendChild(s);}
  }
  btn.addEventListener('click',function(){panel.hidden?openPanel():panel.hidden=true;});
  panel.querySelector('.ai-panel-close').addEventListener('click',function(){panel.hidden=true;});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')panel.hidden=true;});
})();
