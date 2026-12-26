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

// Floating AI Assistant button (above WhatsApp) with clean slide-up chat panel
(function(){
  var base=/\/projects\//.test(location.pathname)?'../':'';
  var st=document.createElement('style');st.textContent="\n/* Clean AI Assistant (24 Dec 2026) \u2014 compact, English UI */\n.ai-card,.ai-panel{background:#fff;border:1px solid #e6e2d8;border-radius:18px;box-shadow:0 18px 44px rgba(8,24,44,.16);overflow:hidden;font-family:'DM Sans',system-ui,-apple-system,sans-serif}\n.ai-head,.ai-panel-head{background:#fff;color:#08182c;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;display:flex;gap:10px;align-items:center;border-bottom:1px solid #eee9db}\n.ai-logo{height:34px;width:auto;flex:0 0 auto;display:block}\n.ai-head-txt{min-width:0;flex:1}\n.ai-head strong,.ai-panel-head strong{display:block;font-size:15.5px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ai-online{display:flex;align-items:center;gap:6px;font-size:12.5px;color:#5a6a8a;margin-top:1px}\n.ai-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;flex:0 0 8px}\n.ai-panel-close{margin-left:auto;background:#f4f1e8;border:none;color:#08182c;width:32px;height:32px;border-radius:50%;font-size:17px;line-height:1;cursor:pointer;flex:0 0 32px}\n.ai-contact-row{display:flex;gap:8px;padding:10px 14px 0;background:#fff}\n.ai-contact-row a{flex:1;text-align:center;text-decoration:none;font-weight:700;font-size:14px;padding:9px 10px;border-radius:999px}\n.ai-call-btn{border:1.5px solid #08182c;color:#08182c;background:#fff}\n.ai-wa-btn{background:#25d366;color:#fff}\n.ai-disclosure{font-size:11.5px;color:#8a94a6;text-align:center;padding:8px 14px 0;background:#fff;margin:0}\n.ai-panel-body{flex:1;display:flex;flex-direction:column;min-height:0;background:#f8f6f0}\n.ai-chat{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f8f6f0;max-height:none;min-height:0}\n.ai-card .ai-chat{max-height:46vh;min-height:220px}\n.ai-msg{max-width:86%;padding:10px 14px;border-radius:16px;line-height:1.5;font-size:15px;white-space:pre-wrap;word-wrap:break-word;box-shadow:none}\n.ai-msg.bot{background:#fff;border:1px solid #e9e4d6;border-bottom-left-radius:4px;align-self:flex-start;color:#14243c}\n.ai-msg.me{background:#08182c;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}\n.ai-options{padding:2px 14px 6px;display:flex;flex-wrap:wrap;gap:7px;background:#f8f6f0}\n.ai-chip{border:1.5px solid #c9a24b;background:#fff;color:#08182c;font:inherit;font-weight:600;font-size:14px;padding:8px 14px;border-radius:999px;cursor:pointer}\n.ai-chip:hover,.ai-chip:active{background:#c9a24b}\n.ai-start{padding:16px 14px 6px;text-align:center;background:#f8f6f0}\n.ai-start-btn{font-size:16px;font-weight:800;padding:13px 28px;border-radius:999px;border:none;background:#c9a24b;color:#08182c;cursor:pointer;width:100%;max-width:340px}\n.ai-start p{color:#5a6a8a;margin:9px 0 0;font-size:13px;line-height:1.5}\n.ai-voicebar{display:flex;gap:8px;align-items:center;padding:8px 14px 0;background:#f8f6f0}\n.ai-voicebar[hidden]{display:none}\n.ai-voicebar button{border:1px solid #e0d8c2;background:#fff;border-radius:999px;width:36px;height:36px;padding:0;font-size:15px;cursor:pointer;flex:0 0 36px}\n.ai-voicebar button.on{background:#f3e9cf;border-color:#c9a24b}\n.ai-status{color:#5a6a8a;font-size:12.5px;flex:1;min-width:0}\n.ai-form{display:flex;gap:8px;padding:8px 14px calc(12px + env(safe-area-inset-bottom,0px));background:#f8f6f0;align-items:center}\n.ai-form input{flex:1;min-width:0;padding:12px 16px;border:1px solid #ddd5bf;border-radius:999px;font:inherit;font-size:15px;background:#fff;color:#14243c}\n.ai-mic,.ai-send{flex:0 0 44px;width:44px;height:44px;border-radius:50%;border:1px solid #ddd5bf;background:#fff;font-size:17px;cursor:pointer;padding:0}\n.ai-send{background:#08182c;color:#c9a24b;border-color:#08182c;font-weight:800}\n.ai-mic.listening{background:#c0392b;color:#fff;border-color:#c0392b}\n.ai-result{margin:0 14px 14px;background:#fff;border:1px solid #e9e4d6;border-radius:14px;padding:16px}\n.ai-result pre{background:#f8f6f0;border:1px solid #e9e4d6;border-radius:10px;padding:12px;white-space:pre-wrap;font:inherit;font-size:14px;line-height:1.55}\n.ai-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:12px}\n.ai-actions .btn{padding:11px 18px;border-radius:999px;font-weight:700;text-decoration:none;cursor:pointer;font:inherit}\n.floating-wa{position:fixed;right:20px;width:58px;height:58px;box-sizing:border-box;overflow:hidden;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;text-decoration:none;box-shadow:0 10px 26px rgba(0,0,0,.25);z-index:30}.floating-wa svg{width:30px;height:30px;display:block}.floating-ai{position:fixed;right:20px;width:58px;height:58px;border-radius:50%;background:linear-gradient(145deg,#050f1d,#173a5e);border:2px solid #c9a24b;color:#c9a24b;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 26px rgba(8,24,44,.35);z-index:31;font:inherit;padding:0}.floating-ai svg{width:24px;height:24px}.floating-ai span{font-size:10px;font-weight:800;letter-spacing:.08em;line-height:1}.ai-panel{position:fixed;right:20px;width:min(400px,calc(100vw - 24px));z-index:32;display:flex;flex-direction:column}.ai-panel[hidden]{display:none}@media(max-width:640px){.floating-wa{right:16px;width:54px;height:54px}.floating-ai{right:16px;width:54px;height:54px}.floating-wa svg{width:28px;height:28px}}\n.floating-wa{bottom:calc(20px + env(safe-area-inset-bottom,0px))}\n.floating-ai{bottom:calc(90px + env(safe-area-inset-bottom,0px))}\n.ai-panel{bottom:calc(160px + env(safe-area-inset-bottom,0px));height:min(640px,calc(100dvh - 180px))}\nbody:has(.sticky,.sticky-cta) .floating-wa{bottom:calc(88px + env(safe-area-inset-bottom,0px))}\nbody:has(.sticky,.sticky-cta) .floating-ai{bottom:calc(158px + env(safe-area-inset-bottom,0px))}\nbody:has(.sticky,.sticky-cta) .ai-panel{bottom:calc(228px + env(safe-area-inset-bottom,0px));height:min(600px,calc(100dvh - 248px))}\n@media(max-width:640px){.floating-ai{bottom:calc(82px + env(safe-area-inset-bottom,0px))}.ai-panel{right:12px;left:12px;width:auto;bottom:calc(148px + env(safe-area-inset-bottom,0px));height:min(620px,calc(100dvh - 168px))}body:has(.sticky,.sticky-cta) .floating-wa{bottom:calc(84px + env(safe-area-inset-bottom,0px))}body:has(.sticky,.sticky-cta) .floating-ai{bottom:calc(152px + env(safe-area-inset-bottom,0px))}body:has(.sticky,.sticky-cta) .ai-panel{bottom:calc(220px + env(safe-area-inset-bottom,0px));height:min(600px,calc(100dvh - 240px))}}\n";
  document.head.appendChild(st);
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
   '<div class="ai-panel-head"><img class="ai-logo" src="'+base+'assets/logo-icon.svg" alt="Vicky Saini Estates"><div class="ai-head-txt"><strong>Vicky Saini AI Assistant</strong><span class="ai-online"><span class="ai-dot"></span>Online &middot; Greater Faridabad</span></div><button class="ai-panel-close" type="button" aria-label="Close AI Assistant">&times;</button></div>'
  +'<div class="ai-contact-row"><a class="ai-call-btn" href="tel:+919650581258">Call</a><a class="ai-wa-btn" href="https://wa.me/919650581258" target="_blank" rel="noopener">WhatsApp</a></div>'
  +'<p class="ai-disclosure">AI assistant, not Vicky Saini. Exact price and availability are confirmed by Vicky Saini.</p>'
  +'<div class="ai-panel-body">'
  +'<div class="ai-start" id="aiStart"><button class="ai-start-btn" id="aiStartBtn" type="button">Start Talking</button><p>Intro in Vicky Saini&rsquo;s own recorded voice. Tap, speak or type &mdash; Hinglish works too.</p></div>'
  +'<div class="ai-voicebar" id="aiVoiceBar" hidden><button id="aiVoiceToggle" type="button" class="on" aria-pressed="true" aria-label="Voice on or off">&#128266;</button><span class="ai-status" id="aiStatus"></span></div>'
  +'<div class="ai-chat" id="aiChat" aria-live="polite"></div>'
  +'<div class="ai-options" id="aiOptions"></div>'
  +'<form class="ai-form" id="aiForm"><input id="aiInput" autocomplete="off" aria-label="Type your answer" placeholder="Type here&hellip;"><button class="ai-mic" id="aiMic" type="button" aria-label="Answer by speaking">&#127908;</button><button class="ai-send" type="submit" aria-label="Send">&#10148;</button></form>'
  +'<div class="ai-result" id="aiResult" hidden><h2 style="font-size:19px;margin:0 0 8px">Your Enquiry Summary</h2><p><strong id="aiScore"></strong></p><pre id="aiSummary"></pre>'
  +'<div class="ai-actions"><a class="btn btn-wa" id="aiWa" href="https://wa.me/919650581258" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn btn-outline-dark" id="aiCopy" type="button">Copy</button><button class="btn btn-outline-dark" id="aiRestart" type="button">Start Again</button></div></div>'
  +'</div>';
  document.body.appendChild(btn);document.body.appendChild(panel);
  var loaded=false;
  function openPanel(){
    panel.hidden=false;
    if(!loaded){loaded=true;var s=document.createElement('script');s.src=base+'ai-assistant.js?v=20261224clean';document.body.appendChild(s);}
  }
  btn.addEventListener('click',function(){panel.hidden?openPanel():panel.hidden=true;});
  panel.querySelector('.ai-panel-close').addEventListener('click',function(){panel.hidden=true;});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')panel.hidden=true;});
})();

/* Gentle falling snow (winter season) */
(function(){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990;';
  document.body.appendChild(canvas);
  var ctx=canvas.getContext('2d'),W,H,flakes=[],running=true;
  function resize(){
    W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;
    var count=Math.min(90,Math.max(40,Math.round(W/14)));
    flakes=[];
    for(var i=0;i<count;i++)flakes.push({
      x:Math.random()*W,y:Math.random()*H,
      r:1.2+Math.random()*2.6,
      speed:0.35+Math.random()*0.85,
      drift:Math.random()*Math.PI*2,
      driftSpeed:0.004+Math.random()*0.01,
      alpha:0.35+Math.random()*0.5
    });
  }
  function tick(){
    if(!running)return;
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<flakes.length;i++){var f=flakes[i];
      f.y+=f.speed;f.drift+=f.driftSpeed;f.x+=Math.sin(f.drift)*0.45;
      if(f.y>H+6){f.y=-6;f.x=Math.random()*W;}
      if(f.x>W+6)f.x=-6; if(f.x<-6)f.x=W+6;
      ctx.beginPath();
      ctx.ellipse(f.x,f.y,f.r,f.r*0.72,f.drift,0,Math.PI*2);
      ctx.fillStyle='rgba(165,195,230,'+f.alpha+')';
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  resize();window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',function(){
    running=!document.hidden;if(running)requestAnimationFrame(tick);
  });
  requestAnimationFrame(tick);
})();
