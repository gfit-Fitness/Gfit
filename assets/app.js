const modal=document.getElementById('modal'),form=document.getElementById('auth-form'),title=document.getElementById('modal-title'),copy=document.getElementById('modal-copy'),submit=document.getElementById('auth-submit'),note=document.getElementById('form-note');
const phoneField=form.elements.phone;
let mode='signup';
const supabaseClient=window.supabase.createClient(window.GFIT_SUPABASE_URL,window.GFIT_SUPABASE_PUBLISHABLE_KEY);
function openAuth(next){mode=next;title.textContent=next==='login'?'Welcome back.':'Let\'s get moving.';copy.textContent=next==='login'?'Log in to continue your coaching journey.':'Create your account to start your coaching journey.';submit.textContent=next==='login'?'Log in ↗':'Create account ↗';phoneField.closest('label').hidden=next==='login';phoneField.required=next==='signup';note.textContent=next==='login'?'Sign in with your registered email and password.':'Your account will be created securely with Supabase Auth.';note.style.color='';modal.classList.add('open');modal.setAttribute('aria-hidden','false');}
function closeAuth(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
async function routeSignedInUser(){const {data:{user}}=await supabaseClient.auth.getUser();if(!user){location.href='./index.html';return}const {data:profile,error}=await supabaseClient.from('profiles').select('full_name,role').eq('id',user.id).maybeSingle();if(error)throw error;location.href=profile&&profile.role==='trainer'?'./trainer.html':(profile&&profile.full_name?'./client.html':'./onboarding.html')}
document.addEventListener('click',e=>{const action=e.target.closest('[data-action]')?.dataset.action;if(action==='signup')openAuth('signup');if(action==='login')openAuth('login');if(action==='close')closeAuth();if(e.target===modal)closeAuth()});
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.topbar').classList.toggle('menu-open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar').classList.remove('menu-open')));
form.addEventListener('submit',async e=>{
 e.preventDefault();submit.disabled=true;submit.textContent='Please wait…';note.style.color='var(--muted)';
 try{
  const email=form.elements.email.value.trim(),password=form.elements.password.value;
  if(mode==='signup'){
   const {data,error}=await supabaseClient.auth.signUp({email,password,options:{data:{phone:phoneField.value.trim()}}});
   if(error)throw error;
   if(data.session){form.reset();await routeSignedInUser();}
   else{note.textContent='Account created. Check your email for a confirmation link, then log in here.';note.style.color='var(--lime)';}
  }else{
   const {error}=await supabaseClient.auth.signInWithPassword({email,password});
   if(error)throw error;
   note.textContent='Signed in. Opening your gFit space…';note.style.color='var(--lime)';await routeSignedInUser();
  }
 }catch(error){note.textContent=error.message||'Something went wrong. Please try again.';note.style.color='#ff9a87';}
 finally{submit.disabled=false;submit.textContent=mode==='login'?'Log in ↗':'Create account ↗';}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAuth()});
document.getElementById('year').textContent=new Date().getFullYear();
