
(function(){
 var btn=document.getElementById('buzon-btn'),modal=document.getElementById('buzon-modal');
 var pagina=document.getElementById('buzon-pagina');
 pagina.value=document.title.replace(/ — El Grimorio Perdido del Venerable$/,'');
 btn.onclick=function(){modal.style.display='block';document.getElementById('buzon-nombre').focus();};
 document.getElementById('buzon-close').onclick=function(){modal.style.display='none';};
 modal.onclick=function(e){if(e.target===modal)modal.style.display='none';};
 document.getElementById('buzon-send').onclick=function(){
  var nombre=document.getElementById('buzon-nombre').value.trim()||'(sin nombre)';
  var pag=pagina.value.trim()||document.title;
  var texto=document.getElementById('buzon-texto').value.trim();
  if(!texto){alert('Escribe tu corrección o sugerencia, por favor.');return;}
  var asunto='Buzón El Grimorio Perdido del Venerable: '+pag;
  var cuerpo='Nombre: '+nombre+'\nPágina/sección: '+pag+'\nCorrección o sugerencia:\n'+texto;
  window.location.href='mailto:titi-3643@muse.ai?subject='+encodeURIComponent(asunto)+'&body='+encodeURIComponent(cuerpo);
 };
})();
