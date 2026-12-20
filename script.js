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
