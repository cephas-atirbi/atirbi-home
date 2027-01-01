{
const b=document.querySelector('.menu'),n=document.querySelector('nav.main');
if(b&&n){b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
const f=document.getElementById('f-contact');
if(f){f.addEventListener('submit',async e=>{e.preventDefault();
 const v=id=>document.getElementById(id).value.trim();
 const msg='Bonjour AtiRbi,\n'+'Nom : '+v('c-nom')+'\n'+(v('c-tel')?'Téléphone : '+v('c-tel')+'\n':'')+(v('c-org')?'Structure : '+v('c-org')+'\n':'')+'Besoin : '+v('c-offre')+'\n\n'+v('c-msg');
 const a=document.getElementById('c-link'),out=document.getElementById('c-out');
 a.href='https://wa.me/'+document.getElementById('c-num').value+'?text='+encodeURIComponent(msg);
 let ok=false;
 try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});ok=r.ok}catch(_){}
 out.textContent=ok?'Merci, votre message nous a été transmis. Pour une réponse plus rapide, envoyez-le aussi sur WhatsApp.':'Votre message est prêt. Appuyez sur le bouton vert pour l\'ouvrir dans WhatsApp et l\'envoyer.';
 a.hidden=false;a.focus();
 if(ok)f.reset();
});}
const y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
}
