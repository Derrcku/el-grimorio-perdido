
(function(){
 var tablas=[].slice.call(document.querySelectorAll('table'));
 if(!tablas.length)return;
 tablas.forEach(function(t){t.classList.add('dl72-tab');});
 var inp=document.createElement('input');
 inp.type='search';inp.className='dl72-filtro';inp.placeholder='🔎 Filtrar en las tablas de esta página…';
 inp.setAttribute('aria-label','Filtrar en las tablas de esta página');
 var h1=document.querySelector('h1');
 if(h1&&h1.parentNode)h1.parentNode.insertBefore(inp,h1.nextSibling);
 function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
 inp.addEventListener('input',function(){
   var t=norm(inp.value.trim());
   tablas.forEach(function(tb){
     [].forEach.call(tb.querySelectorAll('tr'),function(tr,i){
       if(i===0)return;
       tr.style.display=(!t||norm(tr.textContent).indexOf(t)>=0)?'':'none';
     });
   });
 });
 function val(td){var s=(td.textContent||'').trim().replace(/\./g,'').replace(',','.');var n=parseFloat(s);return isNaN(n)?(td.textContent||'').trim().toLowerCase():n;}
 tablas.forEach(function(tb){
   var head=tb.querySelector('tr');if(!head)return;
   [].forEach.call(head.children,function(th,ci){
     if(th.tagName!=='TH')return;
     th.title='Ordenar por esta columna';
     th.addEventListener('click',function(){
       var body=tb.tBodies[0]||tb;var rows=[].slice.call(body.querySelectorAll('tr')).slice(1);
       var dir=th.getAttribute('data-dir')==='asc'?'desc':'asc';
       [].forEach.call(head.children,function(o){o.removeAttribute('data-dir');var m=o.querySelector('.dl72-orden');if(m)m.remove();});
       th.setAttribute('data-dir',dir);
       var mk=document.createElement('span');mk.className='dl72-orden';mk.textContent=dir==='asc'?' \u25b2':' \u25bc';th.appendChild(mk);
       rows.sort(function(a,b){var x=val(a.children[ci]),y=val(b.children[ci]);var c=(typeof x==='number'&&typeof y==='number')?x-y:String(x).localeCompare(String(y));return dir==='asc'?c:-c;});
       rows.forEach(function(r){body.appendChild(r);});
     });
   });
 });
})();
