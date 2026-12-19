'use strict';
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));}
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
