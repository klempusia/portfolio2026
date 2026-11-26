const photos=[...document.querySelectorAll('.photo')];
const viewer=document.querySelector('#photo-viewer'),large=document.querySelector('#photo-large');
let current=0,previousOverflow='',activePhotos=photos;
function show(index){current=(index+activePhotos.length)%activePhotos.length;const img=activePhotos[current].querySelector('img');large.src=img.src;large.alt=img.alt;document.querySelector('#photo-count').textContent=`${current+1} / ${activePhotos.length}`;}
photos.forEach((button,index)=>button.addEventListener('click',()=>{activePhotos=[...button.closest('article').querySelectorAll('.photo')];document.querySelector('#photo-series').textContent=button.closest('article').dataset.series;show(activePhotos.indexOf(button));previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';viewer.showModal();}));
document.querySelector('#photo-close').addEventListener('click',()=>viewer.close());
document.querySelector('#photo-prev').addEventListener('click',()=>show(current-1));
document.querySelector('#photo-next').addEventListener('click',()=>show(current+1));
viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();show(current-1);}if(event.key==='ArrowRight'){event.preventDefault();show(current+1);}});
viewer.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;});
viewer.addEventListener('click',event=>{if(event.target===viewer){const r=viewer.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)viewer.close();}});
