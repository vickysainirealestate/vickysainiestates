const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('[data-interest]').forEach(link=>link.addEventListener('click',()=>{const select=document.querySelector('select[name="interest"]');const value=link.dataset.interest;for(const option of select.options){if(option.text.toLowerCase().includes(value.toLowerCase().split(' ')[0])){select.value=option.value;break;}}}));
const ef=document.getElementById('enquiryForm');if(ef)ef.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const msg=[`Hello Vicky Saini Estates, I have a property enquiry.`,`Name: ${data.get('name')}`,`Phone: ${data.get('phone')}`,`Interest: ${data.get('interest')}`,`Requirement: ${data.get('message')||'Not specified'}`].join('\n');window.open(`https://wa.me/919650581258?text=${encodeURIComponent(msg)}`,'_blank','noopener');});
document.getElementById('year').textContent=new Date().getFullYear();

const searchForm=document.getElementById('searchForm');
if(searchForm){searchForm.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=`Hello Vicky Saini Estates, I am searching for a property.\nLocation: ${d.get('location')||'Greater Faridabad'}\nBudget: ${d.get('budget')}\nType: ${d.get('type')}`;window.open(`https://wa.me/919650581258?text=${encodeURIComponent(msg)}`,'_blank','noopener');});}
