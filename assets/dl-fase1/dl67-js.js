
(function(){
 var b=document.getElementById('dl67-arriba');if(!b)return;
 function chk(){b.classList.toggle('on',window.scrollY>600);}
 window.addEventListener('scroll',chk,{passive:true});chk();
 b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
})();
