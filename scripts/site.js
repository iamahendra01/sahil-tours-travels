(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* scroll reveal */
var sel='.nv-fleet-card,.nv-tour-card,.nv-about-feature,.nv-note,.nv-why-card,.nv-why-item,.sv-card,.sv-gallery a,.sv-post,.nev-fleet-content,.nev-fleet-visual,.nv-about-main,.nv-why-trust,.sv-reveal';
var els=d.querySelectorAll(sel);
if(!reduce&&'IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 els.forEach(function(el,i){el.classList.add('sv-rv');el.style.transitionDelay=((i%4)*70)+'ms';io.observe(el);});
}
/* enquiry forms */
var WA='918099644686',MAIL='sahiltourandtravel@gmail.com';
function build(f){var g=function(n){var x=f.elements[n];return x?x.value.trim():''};
 var L=['*New Enquiry - Sahil Tour and Travels*','Name: '+g('name'),'Mobile: '+g('mobile')];
 if(g('email'))L.push('Email: '+g('email'));
 L.push('Enquiry Type: '+g('type'),'Destination: '+g('destination'));
 if(g('date'))L.push('Travel Date: '+g('date'));
 if(g('travellers'))L.push('Travellers: '+g('travellers'));
 if(g('message'))L.push('Message: '+g('message'));return L.join('\n');}
d.querySelectorAll('form.sv-enquiry').forEach(function(f){
 var p=new URLSearchParams(location.search);
 if(p.get('type')&&f.elements.type){for(var i=0;i<f.elements.type.options.length;i++){if(f.elements.type.options[i].value===p.get('type'))f.elements.type.selectedIndex=i;}}
 if(p.get('interest')&&f.elements.destination)f.elements.destination.value=p.get('interest');
 var t=f.elements.date;if(t){t.min=new Date().toISOString().slice(0,10);}
 var st=f.querySelector('.sv-status');
 function ok(){var m=f.elements.mobile.value.replace(/\D/g,'');
  if(!f.elements.name.value.trim()){st.textContent='Please enter your name.';f.elements.name.focus();return false;}
  if(m.length<10){st.textContent='Please enter a valid 10-digit mobile number.';f.elements.mobile.focus();return false;}
  if(!f.elements.destination.value.trim()){st.textContent='Please tell us your destination or the trip you want.';f.elements.destination.focus();return false;}
  st.textContent='';return true;}
 f.addEventListener('submit',function(e){e.preventDefault();if(!ok())return;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(build(f)),'_blank','noopener');
  st.textContent='WhatsApp has opened with your enquiry. Please press Send there so that it reaches us.';});
 var mb=f.querySelector('.sv-mail');
 if(mb)mb.addEventListener('click',function(){if(!ok())return;
  location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Travel Enquiry - '+f.elements.destination.value.trim())+'&body='+encodeURIComponent(build(f));});
});
/* gallery: filter + lightbox */
var gal=d.querySelector('.sv-gallery');
if(gal){
 var items=[].slice.call(gal.querySelectorAll('a')),cur=0,vis=items;
 d.querySelectorAll('.sv-filter button').forEach(function(b){b.addEventListener('click',function(){
  d.querySelectorAll('.sv-filter button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  var k=b.dataset.f;items.forEach(function(a){a.style.display=(k==='all'||a.dataset.cat===k)?'':'none'});});});
 var lb=d.createElement('div');lb.className='sv-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
 lb.innerHTML='<button class="sv-lb-x" aria-label="Close">&times;</button><button class="sv-lb-p" aria-label="Previous">&#8249;</button><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAACAkQBADs="><button class="sv-lb-n" aria-label="Next">&#8250;</button><p></p>';
 d.body.appendChild(lb);var im=lb.querySelector('img'),cp=lb.querySelector('p');
 function show(i){vis=items.filter(function(a){return a.style.display!=='none'});cur=(i+vis.length)%vis.length;var a=vis[cur];im.src=a.getAttribute('href');im.alt=a.querySelector('img').alt;cp.textContent=im.alt;}
 function open(a){vis=items.filter(function(x){return x.style.display!=='none'});show(vis.indexOf(a));lb.classList.add('open');d.body.style.overflow='hidden';}
 function close(){lb.classList.remove('open');d.body.style.overflow='';}
 items.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a);});});
 lb.querySelector('.sv-lb-x').onclick=close;lb.querySelector('.sv-lb-p').onclick=function(){show(cur-1)};lb.querySelector('.sv-lb-n').onclick=function(){show(cur+1)};
 lb.addEventListener('click',function(e){if(e.target===lb)close();});
 d.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
 var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));});
}
})();
