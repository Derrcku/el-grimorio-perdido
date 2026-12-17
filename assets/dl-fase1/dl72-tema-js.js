
(function(){
 var bar=document.querySelector('.topbar');if(!bar)return;
 var b=document.createElement('button');b.id='dl72-tema-btn';b.type='button';
 function pintar(){var o=document.documentElement.getAttribute('data-tema')==='oscuro';b.textContent=o?'\u2600\ufe0f':'\ud83c\udf19';b.title=o?'Cambiar a modo claro':'Cambiar a modo oscuro';b.setAttribute('aria-label',b.title);}
 bar.appendChild(b);pintar();
 b.addEventListener('click',function(){var o=document.documentElement.getAttribute('data-tema')==='oscuro';var n=o?'claro':'oscuro';document.documentElement.setAttribute('data-tema',n);try{localStorage.setItem('dl72-tema',n);}catch(e){}pintar();});
})();
