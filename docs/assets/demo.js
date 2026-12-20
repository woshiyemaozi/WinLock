const btn=document.querySelector('.demo button');
if(btn){btn.onclick=()=>{const state=btn.closest('.demo').classList.toggle('closed');btn.textContent=state?btn.dataset.reset:btn.dataset.lock;btn.setAttribute('aria-pressed',String(state))}}
