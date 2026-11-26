const section=document.querySelector('.series-scroll');
const rail=document.querySelector('.series-rail');
const prev=document.querySelector('#series-prev'),next=document.querySelector('#series-next');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const covers=[...rail.querySelectorAll('.series-cover')];
let pinned=false,max=0,drag=null,moved=false,frame=0;
function status(){const index=Math.round(rail.scrollLeft/Math.max(1,max)*(covers.length-1));document.querySelector('#series-position').textContent=`0${index+1} / ${String(covers.length).padStart(2,'0')}`;prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft>=max-2;}
function layout(){max=rail.scrollWidth-rail.clientWidth;section.classList.toggle('is-static',max<=2);pinned=max>2&&innerWidth>760&&innerHeight>=650&&!reduced.matches;section.classList.toggle('scroll-enabled',pinned);section.style.height=pinned?`${section.querySelector('.series-pin').offsetHeight+max}px`:'';update();}
function update(){frame=0;if(pinned&&!drag){const progress=Math.max(0,Math.min(max,24-section.getBoundingClientRect().top));rail.scrollLeft=progress;}status();}
function moveTo(value){value=Math.max(0,Math.min(max,value));if(pinned){window.scrollTo({top:scrollY+section.getBoundingClientRect().top-24+value,behavior:reduced.matches?'instant':'smooth'});}else rail.scrollTo({left:value,behavior:reduced.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>moveTo(rail.scrollLeft-rail.clientWidth*.8));next.addEventListener('click',()=>moveTo(rail.scrollLeft+rail.clientWidth*.8));
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();moveTo(e.key==='ArrowRight'?max:0);}});
rail.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;drag={x:e.clientX,left:rail.scrollLeft};moved=false;});
window.addEventListener('pointermove',e=>{if(!drag)return;const delta=e.clientX-drag.x;if(Math.abs(delta)>5){moved=true;rail.classList.add('dragging');}if(moved){rail.scrollLeft=drag.left-delta;if(pinned)window.scrollTo({top:scrollY+section.getBoundingClientRect().top-24+rail.scrollLeft,behavior:'instant'});status();}});
window.addEventListener('pointerup',()=>{drag=null;rail.classList.remove('dragging');});
rail.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false;}},true);
rail.addEventListener('dragstart',e=>e.preventDefault());
rail.addEventListener('scroll',status,{passive:true});
window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(update);},{passive:true});
window.addEventListener('resize',layout);reduced.addEventListener('change',layout);layout();
