(()=>{
 const eras=[...document.querySelectorAll('.eraList details')];
 const frame=document.querySelector('.eraFrame'),img=frame.querySelector('img');
 eras.forEach((item,i)=>{
  const summary=item.querySelector('summary');
  summary.addEventListener('click',e=>{if(item.open)e.preventDefault()});
  item.addEventListener('toggle',()=>{
   if(!item.open)return;
   for(const other of eras)if(other!==item)other.open=false;
   img.src='images/'+item.dataset.art+'.webp';
   img.alt=item.dataset.alt;
   frame.classList.toggle('fullArt',i===2);
   frame.style.setProperty('--photo','url("'+img.src+'")');
   frame.querySelector('figcaption').textContent='0'+(i+1)+'　 /　 04';
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
    img.animate([{opacity:.5,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:380})
  })
 })
})();
