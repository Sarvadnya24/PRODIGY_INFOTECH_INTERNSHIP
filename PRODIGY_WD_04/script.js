const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const sections=[...document.querySelectorAll('main section')];
function highlight(){let current=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=150)current=s.id;}nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
window.addEventListener('scroll',highlight,{passive:true});highlight();
const roles=['Web Developer','Cloud & DevOps Learner','IT Student'];let i=0,n=0,back=false;const role=document.querySelector('#role');
function type(){const word=roles[i];n+=back?-1:1;role.textContent=word.slice(0,n)||'\u00a0';if(!back&&n===word.length){back=true;setTimeout(type,1800);}else if(back&&n===0){back=false;i=(i+1)%roles.length;setTimeout(type,250);}else setTimeout(type,back?45:85);}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)type();document.querySelector('#year').textContent=new Date().getFullYear();
