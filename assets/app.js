const modal=document.getElementById('modal'),form=document.getElementById('auth-form'),title=document.getElementById('modal-title'),copy=document.getElementById('modal-copy'),submit=document.getElementById('auth-submit'),note=document.getElementById('form-note');
let mode='signup';
function openAuth(next){mode=next;title.textContent=next==='login'?'Welcome back.':'Let\'s get moving.';copy.textContent=next==='login'?'Log in to continue your coaching journey.':'Create your account to start your coaching journey.';submit.textContent=next==='login'?'Log in ↗':'Create account ↗';form.elements.phone.closest('label').hidden=next==='login';note.textContent='Demo preview only. Secure sign-in will be enabled when the backend is connected.';modal.classList.add('open');modal.setAttribute('aria-hidden','false');}
function closeAuth(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.addEventListener('click',e=>{const action=e.target.closest('[data-action]')?.dataset.action;if(action==='signup')openAuth('signup');if(action==='login')openAuth('login');if(action==='close')closeAuth();if(e.target===modal)closeAuth()});
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.topbar').classList.toggle('menu-open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar').classList.remove('menu-open')));
form.addEventListener('submit',e=>{e.preventDefault();note.textContent='Thanks! This is a design preview. Connect Supabase authentication to securely create and manage client accounts.';note.style.color='var(--lime)';});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAuth()});
document.getElementById('year').textContent=new Date().getFullYear();