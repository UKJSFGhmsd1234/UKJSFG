(() => {
 const galleries=window.DEVS_GALLERIES || [];
 const grid=document.getElementById('devs-gallery'), viewer=document.getElementById('devs-viewer');
 const photo=document.getElementById('devs-photo'), title=document.getElementById('devs-viewer-title'), counter=document.getElementById('devs-counter'), thumbs=document.getElementById('devs-thumbs');
 let gallery=null,index=0,opener=null;
 const menu=document.querySelector('.menu'), nav=document.querySelector('.nav');
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
 function show(i){
   index=(i+gallery.images.length)%gallery.images.length;
   photo.src=gallery.images[index]; photo.alt=gallery.name+' — screenshot '+(index+1);
   counter.textContent=(index+1)+' / '+gallery.images.length;
   [...thumbs.children].forEach((b,n)=>b.setAttribute('aria-current',String(n===index)));
 }
 function open(g,button){
   gallery=g;opener=button;title.textContent=g.name;thumbs.replaceChildren();
   g.images.forEach((src,n)=>{
     const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','View screenshot '+(n+1));
     const img=document.createElement('img');img.src=src;img.alt='';img.loading='lazy';b.append(img);b.addEventListener('click',()=>show(n));thumbs.append(b);
   });
   show(0);viewer.showModal();document.getElementById('devs-close').focus();
 }
 galleries.forEach((g,n)=>{
   const button=document.createElement('button');button.className='devs-card';button.type='button';button.setAttribute('aria-label','View '+g.name+' gallery');
   const img=document.createElement('img');img.src=g.images[0];img.alt=g.name;img.width=1920;img.height=1080;img.className='devs-cover';if(n>2)img.loading='lazy';
   const label=document.createElement('span');label.className='devs-card-title';
   const name=document.createElement('span');name.textContent=g.name;const arrow=document.createElement('span');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');label.append(name,arrow);button.append(img,label);
   button.addEventListener('click',()=>open(g,button));grid.append(button);
 });
 document.getElementById('devs-close').addEventListener('click',()=>viewer.close());
 document.getElementById('devs-prev').addEventListener('click',()=>show(index-1));
 document.getElementById('devs-next').addEventListener('click',()=>show(index+1));
 viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(index+1)}});
 viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});
 viewer.addEventListener('close',()=>{opener?.focus();photo.removeAttribute('src');thumbs.replaceChildren()});
})();

