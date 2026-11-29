(()=>{'use strict';
const menu=document.querySelector('#mobile-nav'),toggle=document.querySelector('#menu-toggle');
const setMenu=open=>{toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('is-open',open);};
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))setMenu(false)});
const event=(name,params)=>{if(typeof window.ym==='function')window.ym(106315549,'reachGoal',name,params||{});};
document.querySelectorAll('[data-goal]').forEach(a=>a.addEventListener('click',()=>event(a.dataset.goal)));
const searchForm = document.querySelector('#home-search');
searchForm.addEventListener('formdata', ({formData}) => {
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (key.startsWith('utm_') || key === 'yclid' || key === '_ym_debug') {
      formData.append(key, value);
    }
  }
});
searchForm.addEventListener('submit',e=>{const input=e.currentTarget.elements.q;if(!input.value.trim()){e.preventDefault();input.focus();return;}input.value=input.value.trim();event('home_search');});
})();
