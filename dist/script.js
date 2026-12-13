const toggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');navigation.classList.toggle('open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('header'))closeMenu();});
window.matchMedia('(min-width: 1101px)').addEventListener('change',event=>{if(event.matches)closeMenu();});

document.querySelectorAll('.nav-drop').forEach(drop=>{const btn=drop.querySelector('.nav-drop-toggle');btn.addEventListener('click',event=>{event.stopPropagation();const open=!drop.classList.contains('open');drop.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Hide itineraries':'Show itineraries');});document.addEventListener('click',event=>{if(!drop.contains(event.target)){drop.classList.remove('open');btn.setAttribute('aria-expanded','false');}});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&drop.classList.contains('open')){drop.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});});
