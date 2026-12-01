document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
 if(toggle&&nav) toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
 const chips=document.querySelectorAll('[data-filter]'),cards=document.querySelectorAll('#article-grid [data-category]'),empty=document.querySelector('#empty-state');
 chips.forEach(chip=>chip.addEventListener('click',()=>{chips.forEach(c=>c.classList.remove('selected'));chip.classList.add('selected');let shown=0;cards.forEach(card=>{const ok=chip.dataset.filter==='all'||card.dataset.category===chip.dataset.filter;card.hidden=!ok;if(ok)shown++;});if(empty)empty.hidden=shown>0;}));
});
