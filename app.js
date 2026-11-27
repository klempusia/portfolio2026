const projectSummaries={
 'knowledge':'Bring company knowledge into the flow of work.',
 'brand-center':'Make every Miro board feel like your brand',
 'curated-templates':'Give teams a better starting point.',
 'uizard':'Turn Figma components into interactive prototypes.',
 'dealfront-ui':'Bring two products into one shared experience.',
 'dealfront-integrations':'Connect sales data to everyday tools.',
 'dad-game':'A Father’s Day adventure, made with my kids.',
 'sisu-camp':'Make learning together part of the working day.'
};
const logoFor={knowledge:'miro','brand-center':'miro','curated-templates':'miro','google-chat':'miro',uizard:'uizard','dealfront-ui':'dealfront','dealfront-integrations':'dealfront',tomtom:'tomtom',uol:'uol',revotv:'revotv'};
const companyNames={miro:'Miro',dealfront:'Dealfront',tomtom:'TomTom',revotv:'RevoTV',uol:'University of Lodz'};
function miniProjectLogo(id){
 if(id==='tax-calculations')return '<img class="mini-project-logo" src="assets/projects/gft-technologies.png" width="212" height="88" alt="GFT Technologies">';
 const company=moreCaseIds.includes(id)?'miro':logoFor[id];
 const word=marks[company]?.word;
 if(!word)return '';
 const [left,top,right,bottom]=word.box;
 return `<svg role="img" aria-label="${escapeHTML(companyNames[company]||company)}" viewBox="${left} ${top} ${right-left} ${bottom-top}"><path d="${word.d}"/></svg>`;
}
const projectHTML=p=>{
 const c=portfolioCases[p.id];
 const title=c?.title||p.title;
 const image=c?.cover||c?.images?.[0];
 const preview=p.id==='tax-calculations'&&image?renderTaxMockup(image):image?`<img class="project-preview${p.id==='dealfront-ui'?' dealfront-blue':''}" src="${escapeHTML(image.src)}" width="${image.width}" height="${image.height}" alt="" loading="lazy" decoding="async">`:'<span class="project-preview project-preview-empty" aria-hidden="true"></span>';
 return `<article class="project" id="${p.id}"><a class="project-tile" href="${projectURL(p.id)}" aria-label="${escapeHTML(title)}"><div class="project-visual">${preview}</div><div class="mini-project-footer"><span class="carousel-title" aria-hidden="true">${escapeHTML(p.id==='dealfront-ui'?p.title:title)}</span>${miniProjectLogo(p.id)}</div></a></article>`;
};
document.querySelector('#project-list').innerHTML='<div class="featured-stack">'+featuredWork.map(([id,title],index)=>{
 const image=portfolioCases[id].images[0];
 const visual=id==='brand-center'?`<img src="assets/projects/brand/brand-themes-hero.png" width="2942" height="1893" alt="" decoding="async">`:`<img src="${escapeHTML(image.src)}" width="${image.width}" height="${image.height}" alt="" loading="lazy" decoding="async">`;

 return `<article class="featured-work project" id="${id}" data-feature="${index}"><div class="featured-link"><button type="button" class="featured-art" data-case="${id}" data-screen="0"${id==='brand-center'?' data-brand-cover':''} aria-label="Enlarge ${title} preview">${visual}</button><div class="featured-heading"><span class="featured-number">0${index+1}</span><h3>${id==='brand-center'?projectSummaries[id]:title}</h3><a class="featured-open project-tile" href="${projectURL(id)}" aria-label="Read full story: ${title}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg><span class="story-label" aria-hidden="true">Read full story</span></a></div><p class="featured-description">${id==='brand-center'?title:projectSummaries[id]}</p></div></article>`;
}).join('')+`</div><section class="more-work" aria-labelledby="more-title"><div class="more-heading"><span class="featured-number">04</span><h2 id="more-title">More projects</h2></div><div class="project-rail"><div class="project-track" id="more-projects" tabindex="0" role="region" aria-label="More projects, use left and right arrow keys to browse">${moreProjects.map(projectHTML).join('')}</div><button class="rail-arrow rail-prev" type="button" aria-label="Previous projects" aria-controls="more-projects">‹</button><button class="rail-arrow rail-next" type="button" aria-label="Next projects" aria-controls="more-projects">›</button></div></section>`;
{
 const rail = document.querySelector('.more-work .project-rail');
 const track = rail.querySelector('.project-track');
 const cards = [...track.querySelectorAll('.project')];
 const links = cards.map(card => card.querySelector('a'));
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const wrap = value => ((value % cards.length) + cards.length) % cards.length;
 let target = 0;
 let position = 0;
 let frame = 0;
 let drag;
 let suppressClick = false;
 let wheelDistance = 0;
 let lastWheelTime = -Infinity;

 function render() {
  const spacing = Math.min(200, track.clientWidth * .248);
  cards.forEach((card, index) => {
   const distance = wrap(index - position + cards.length / 2) - cards.length / 2;
   const depth = Math.abs(distance);
   const x = Math.sign(distance) * spacing * (depth <= 1 ? depth : 1 + (depth - 1) * .67);
   card.style.setProperty('--carousel-x', `${x}px`);
   card.style.setProperty('--carousel-scale', Math.max(.47, 1 - depth * .21));
   card.style.setProperty('--carousel-opacity', Math.max(0, Math.min(1, 3 - depth)));
   card.style.zIndex = Math.round(100 - depth * 20);
   const visible = depth < 2.7;
   card.inert = !visible;
   card.classList.toggle('is-centered', index === wrap(Math.round(position)));
   links[index].tabIndex = index === wrap(target) ? 0 : -1;
  });
 }
 function animate() {
  frame = 0;
  position += (target - position) * .16;
  if (reduced.matches || Math.abs(target - position) < .002) position = target;
  render();
  if (position !== target) frame = requestAnimationFrame(animate);
 }
 function select(index) {
  if (frame) cancelAnimationFrame(frame);
  target = index;
  animate();
 }
 rail.querySelector('.rail-prev').addEventListener('click', () => select(target - 1));
 rail.querySelector('.rail-next').addEventListener('click', () => select(target + 1));
 track.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  track.focus({preventScroll:true});
  select(target + (event.key === 'ArrowRight' ? 1 : -1));
 });
 track.addEventListener('click', event => {
  if (suppressClick) {
   suppressClick = false;
   event.preventDefault();
   return;
  }
  const index = links.indexOf(event.target.closest('a'));
  if (index < 0 || index === wrap(target)) return;
  event.preventDefault();
  const distance = wrap(index - target + cards.length / 2) - cards.length / 2;
  select(target + distance);
 });
 track.addEventListener('wheel', event => {
  if (event.ctrlKey || drag || !event.cancelable) return;
  const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
  if (!delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;
  event.preventDefault();
  if (event.timeStamp - lastWheelTime > 160 || Math.sign(delta) !== Math.sign(wheelDistance)) wheelDistance = 0;
  lastWheelTime = event.timeStamp;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
  wheelDistance += delta * unit;
  if (Math.abs(wheelDistance) < 48) return;
  select(target + Math.sign(wheelDistance));
  wheelDistance = 0;
 }, {passive:false});
 track.addEventListener('dragstart', event => event.preventDefault());
 track.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressClick = false;
  drag = {id:event.pointerId, x:event.clientX, y:event.clientY, start:position, moved:false};
 });
 window.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  if (!drag.moved) {
   if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
   drag.moved = true;
   if (frame) cancelAnimationFrame(frame);
   frame = 0;
   drag.start = position;
   track.setPointerCapture(event.pointerId);
  }
  position = drag.start - dx / Math.min(200, track.clientWidth * .248);
  render();
 });
 function finishDrag(event) {
  if (drag?.id !== event.pointerId) return;
  if (drag.moved) {
   suppressClick = event.type === 'pointerup';
   const change = position - drag.start;
   const start = Math.round(drag.start);
   const end = Math.round(position);
   select(event.type === 'pointerup' && start === end && Math.abs(change) >= .12
    ? start + Math.sign(change)
    : end);
  }
  drag = null;
 }
 window.addEventListener('pointerup', finishDrag);
 window.addEventListener('pointercancel', finishDrag);
 track.addEventListener('lostpointercapture', finishDrag);
 new ResizeObserver(render).observe(track);
 render();
}
const shelf=[[136,130,[[1042,56],[1099,39],[1150,55],[1210,61]]],[304,133,[[1042,52],[1093,50],[1142,55],[1197,48]]],[472,130,[[1042,50],[1092,51]]],[636,132,[[1042,47],[1088,58]]]];
const shelfIds=[['knowledge','brand-center','curated-templates','google-chat'],['uizard','dealfront-ui','dealfront-integrations','tomtom'],['revotv','uol'],['dad-game','sisu-camp']];
const lightCovers=new Set(['brand-center','dealfront-ui','dad-game']);
const inkFor=id=>lightCovers.has(id)?'#1b1d1b':'#f6f1e4';
const shelfBooks=shelf.flatMap(([y,h,books],row)=>books.map(([x,w],i)=>{const p=projects.find(p=>p.id===shelfIds[row][i]);return{id:p.id,title:p.title,x,y,w,h,logo:logoFor[p.id],ink:inkFor(p.id)};}));
// Hand-drawn, ink-only marks on the binder fronts.
const ink='fill="none" stroke="#1d201e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#ink-wobble)"';
// Binder labels: every brand icon is the size of the Miro tile (ICON) and every word has the same x-height (LETTER),
// centred on the binder's front face (measured from the illustration). Reads bottom to top.
const ICON=16,LETTER=8.5,GAP=4.5;
const faces={knowledge:[1077,203],'brand-center':[1121,203],'curated-templates':[1184.5,203],'google-chat':[1246.5,203],uizard:[1072.5,374],'dealfront-ui':[1120.5,374],'dealfront-integrations':[1173.5,374],tomtom:[1224,374],revotv:[1070.5,540],uol:[1122,540],'dad-game':[1064.5,705],'sisu-camp':[1124,705]};
const label=(b,parts)=>{const [cx,cy]=faces[b.id];const total=parts.reduce((t,p,i)=>t+p.w+(i?GAP:0),0);let x=-total/2;
 const inner=parts.map((p,i)=>{const out=p.draw(x+(i?GAP:0));x+=p.w+(i?GAP:0);return out;}).join('');
 return`<g transform="translate(${cx} ${cy}) rotate(-90)" fill="${b.ink}" opacity="${b.ink==='#1b1d1b'?.9:1}"${b.logo?' filter="url(#xerox)"':''}>${inner}</g>`;};
const iconPart=m=>{const s=(m.iconScale||1)*ICON/m.box[3];return{w:m.box[2]*s,draw:x=>`<path transform="translate(${x.toFixed(2)} ${(-ICON/2).toFixed(2)}) scale(${s.toFixed(4)})" d="${m.d}"/>`};};
// Two-line capital wordmarks (University of Lodz) match LETTER with their cap height and centre as a block.
const wordPart=(m,xh,traced,centre)=>{const s=LETTER/xh,base=traced?m.box[3]:0,y=centre?-(m.box[1]+m.box[3])/2*s:-(base-xh/2)*s;return{w:(m.box[2]-m.box[0])*s,draw:x=>`<path transform="translate(${(x-m.box[0]*s).toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})" d="${m.d}"/>`};};
// Per-brand optical tweaks: University of Lodz has a taller icon and a smaller two-line wordmark.
const tweak={uol:{icon:1.45,word:.74},revotv:{word:1.35}};
const brand=(b,key)=>{const t=tweak[key]||{},m=marks[key],word=wordPart(m.word,m.xh/(t.word||1),key!=='uizard',m.center);return label(b,m.icon?[iconPart({...m.icon,iconScale:t.icon}),word]:[word]);};
const logos={revotv:b=>brand(b,'revotv'),uol:b=>brand(b,'uol'),miro:b=>brand(b,'miro'),uizard:b=>brand(b,'uizard'),dealfront:b=>brand(b,'dealfront'),tomtom:b=>brand(b,'tomtom')};
// Names without a logo are written in the tooltip hand (Patrick Hand).
const plainName=b=>{const lines=[b.title],s=LETTER/marks.namesXh,pitch=LETTER*1.9,[cx,cy]=faces[b.id];
 const inner=lines.map((t,i)=>{const m=marks.names[t],w=(m.box[2]-m.box[0])*s,dy=(i-(lines.length-1)/2)*pitch;return`<path transform="translate(${(-w/2-m.box[0]*s).toFixed(2)} ${(dy+LETTER/2).toFixed(2)}) scale(${s.toFixed(4)})" d="${m.d}"/>`;}).join('');
 return`<g transform="translate(${cx} ${cy}) rotate(-90)" fill="${b.ink}" opacity="${b.ink==='#1b1d1b'?.9:1}">${inner}</g>`;};
// Like library shelf tags: every binder's label sits on its top edge, nudged right, at the same tilt.
const bookLabel=b=>`translate(${b.x+b.w/2+18-177} ${b.y-30}) rotate(-6 177 23)`;
document.querySelector('#books').innerHTML=shelfBooks.map((b,i)=>`<a href="${projectURL(b.id)}" class="studio-hit book" aria-label="Explore ${b.title}" style="--ox:${b.x+b.w/2}px;--oy:${b.y+b.h}px"><rect class="hit-area book-art" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="2"/><g class="book-logo" pointer-events="none">${b.logo?logos[b.logo](b):plainName(b)}</g><g class="scene-label" transform="${bookLabel(b)}"><rect width="355" height="40" rx="4"/><text x="177" y="26">${b.title}</text></g></a>`).join('');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let scrollFrame;
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const target=document.getElementById(link.getAttribute('href').slice(1));if(!target)return;e.preventDefault();if(target.tagName==='DETAILS'){let d=target;while(d){d.open=true;d=d.parentElement?.closest('details');}}history.replaceState(null,'',link.getAttribute('href'));cancelAnimationFrame(scrollFrame);const start=scrollY;const end=target.getBoundingClientRect().top+start-30;const duration=reduced.matches?0:380;const time=performance.now();function step(now){const progress=duration?Math.min(1,(now-time)/duration):1;scrollTo(0,start+(end-start)*(1-Math.pow(1-progress,3)));if(progress<1)scrollFrame=requestAnimationFrame(step);else{const focus=target.querySelector('summary')||target;if(!focus.hasAttribute('tabindex'))focus.setAttribute('tabindex','-1');focus.focus({preventScroll:true});}}scrollFrame=requestAnimationFrame(step);});
['wheel','touchstart'].forEach(type=>addEventListener(type,()=>cancelAnimationFrame(scrollFrame),{passive:true}));
const cat=document.querySelector('#cat');const sound=document.querySelector('#sound');let soundOn=false,audio,catTimer;
const studioMusic = new Audio('assets/audio/studio-mmm.m4a');
studioMusic.preload = 'none';
studioMusic.loop = true;
const studioVolume = .42;
studioMusic.volume = studioVolume;
let meowVoice;

function setStudioSound(enabled) {
  soundOn = enabled;
  sound.setAttribute('aria-pressed', String(enabled));
  sound.innerHTML = `Sound ${enabled ? 'on' : 'off'} <span aria-hidden="true">♪</span>`;
}

sound.addEventListener('click', () => {
  setStudioSound(!soundOn);
  if (!soundOn) {
    studioMusic.pause();
    return;
  }
  studioMusic.play().catch(error => {
    if (error.name === 'AbortError') return;
    setStudioSound(false);
    document.querySelector('#announcement').textContent = 'Studio music is unavailable.';
  });
});

function meow() {
  if (!soundOn || meowVoice) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume().catch(() => {});
    const start = audio.currentTime;
    const voice = audio.createOscillator();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    voice.type = 'sawtooth';
    voice.frequency.setValueAtTime(480, start);
    voice.frequency.exponentialRampToValueAtTime(760, start + .14);
    voice.frequency.exponentialRampToValueAtTime(370, start + .62);
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    filter.frequency.setValueAtTime(1650, start);
    filter.frequency.exponentialRampToValueAtTime(640, start + .62);
    gain.gain.setValueAtTime(.001, start);
    gain.gain.linearRampToValueAtTime(.28, start + .08);
    gain.gain.exponentialRampToValueAtTime(.001, start + .68);
    voice.connect(filter).connect(gain).connect(audio.destination);
    voice.onended = () => {
      voice.disconnect();
      filter.disconnect();
      gain.disconnect();
      studioMusic.volume = studioVolume;
      meowVoice = undefined;
    };
    voice.start(start);
    voice.stop(start + .69);
    meowVoice = voice;
    studioMusic.volume = .18;
  } catch {
    document.querySelector('#announcement').textContent = 'Cat audio is unavailable in this browser.';
  }
}
// Petting shows one small green heart that drifts up a little and fades.
const heartLayer=document.querySelector('#cat-hearts');
function sendHearts(){
 if(heartLayer.childElementCount)return;
 [[1042,708]].forEach(([x,y],i)=>{
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('transform',`translate(${x} ${y})`);
  g.innerHTML='<path d="M0 10C-16 -5 -4 -15 4 -5C12 -16 26 -4 4 13Z" fill="#397e6c" opacity="0"/>';
  heartLayer.append(g);
  const rise=reduced.matches?'0 0':'0 -6px';
  g.firstChild.animate([{opacity:0,translate:'0 0'},{opacity:1,offset:.25},{opacity:1,offset:.7},{opacity:0,translate:rise}],{duration:1800,delay:i*220,easing:'ease-out'}).onfinish=()=>g.remove();
 });
}
function pet(){sendHearts();clearTimeout(catTimer);cat.classList.add('petted');cat.setAttribute('aria-pressed','true');document.querySelector('#announcement').textContent='A happy cat. Meow!';meow();catTimer=setTimeout(()=>{cat.classList.remove('petted');cat.setAttribute('aria-pressed','false');},2600);}
cat.addEventListener('click',pet);cat.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pet();}});


// Fade the room, then restore the hovered object's pixels through its contour.
// The source is shared with the background: no moving crops or duplicate downloads.
const room=document.querySelector('#room');
const ns='http://www.w3.org/2000/svg';
const defs=document.createElementNS(ns,'defs');room.prepend(defs);
const sceneImage=room.querySelector(':scope > image');sceneImage.classList.add('studio-background');
room.querySelectorAll('.studio-hit').forEach((hit,index)=>{
 const shape=hit.querySelector('.hit-area');
 const clip=document.createElementNS(ns,'clipPath');clip.id=`spotlight-${index}`;
 const contour=shape.cloneNode(true);contour.removeAttribute('class');clip.append(contour);defs.append(clip);
 const image=document.createElementNS(ns,'image');
 image.setAttribute('href',sceneImage.getAttribute('href'));image.setAttribute('width','1672');image.setAttribute('height','941');
 image.setAttribute('clip-path',`url(#${clip.id})`);image.setAttribute('class','spotlight-image');image.setAttribute('aria-hidden','true');
 hit.prepend(image);
 if(hit.classList.contains('book')){const r=shape;const sh=document.createElementNS(ns,'rect');['x','y','width','height'].forEach(k=>sh.setAttribute(k,r.getAttribute(k)));sh.setAttribute('class','book-shadow');sh.setAttribute('fill','#2a1d10');sh.setAttribute('filter','url(#book-shadow-blur)');sh.setAttribute('transform','translate(2.5 1.5)');sh.setAttribute('aria-hidden','true');hit.prepend(sh);}
 const label=hit.querySelector('.scene-label');
 if(label){const rect=label.querySelector('rect');rect.setAttribute('rx','24');rect.setAttribute('height','46');label.querySelector('text').setAttribute('y','30');}
});
// Fit labels to their actual handwritten text after the local font is ready.
document.fonts.ready.then(()=>room.querySelectorAll('.scene-label').forEach(label=>{
 const text=label.querySelector('text'),rect=label.querySelector('rect');
 const width=Math.ceil(text.getComputedTextLength()+44),center=Number(text.getAttribute('x'));
 rect.setAttribute('width',width);rect.setAttribute('x',center-width/2);
}));
// Keyboard focus keeps its contour; a mouse or touch press never shows it.
room.addEventListener('pointerdown',()=>room.classList.add('pointer-input'));
addEventListener('keydown',e=>{if(e.key==='Tab')room.classList.remove('pointer-input');});

const recognition=document.querySelector('.recognition');
if(recognition){const slides=[...recognition.querySelectorAll('.recognition-slide')],count=recognition.querySelector('.recognition-count');let current=0;
const show=step=>{slides[current].hidden=true;current=(current+step+slides.length)%slides.length;slides[current].hidden=false;slides[current].classList.remove('entering');void slides[current].offsetWidth;slides[current].classList.add('entering');count.textContent=`${current+1} / ${slides.length}`;};
recognition.querySelector('.prev').addEventListener('click',()=>show(-1));recognition.querySelector('.next').addEventListener('click',()=>show(1));
recognition.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(-1);if(e.key==='ArrowRight')show(1);});}

const contactForm = document.querySelector('#contact-form');
const sendButton = contactForm.querySelector('[type="submit"]');
const contactStatus = document.querySelector('#contact-status');
fetch(contactForm.action).then(response => response.json()).then(({ready}) => {
 if (!ready) return;
 sendButton.disabled = false;
 contactForm.querySelector('.contact-hint').hidden = true;
}).catch(() => {});
contactForm.addEventListener('submit', async event => {
 event.preventDefault();
 if (sendButton.disabled) return;
 sendButton.disabled = true;
 contactStatus.textContent = 'Sending…';
 try {
  const response = await fetch(contactForm.action, {
   method: 'POST',
   body: new URLSearchParams(new FormData(contactForm))
  });
  const result = await response.json();
  if (response.ok && result.ok) {
   contactForm.reset();
   contactStatus.textContent = 'Thanks! Your message was sent.';
  } else {
   contactStatus.textContent = result.error || 'Couldn’t send your message. Please try again.';
  }
 } catch {
  contactStatus.textContent = 'Couldn’t send your message. Please try again.';
 } finally {
  sendButton.disabled = false;
 }
});

// Coming back from a project page (index.html#id) lands on that project's tile.
const returningTo=document.getElementById(location.hash.slice(1));
if(returningTo?.closest('.project')){const disclosure=returningTo.closest('details');if(disclosure)disclosure.open=true;
 returningTo.scrollIntoView({block:'center',inline:'nearest'});returningTo.querySelector('.project-tile').focus({preventScroll:true});}

// Thoughts emerge from the portrait quadrant under the pointer.
// Scroll to a card's original flow position, not its currently pinned position.
function revealStackCard(card){
 const stack=card.closest('.featured-stack');
 if(stack.classList.contains('is-pinned')){
  const top=stack.getBoundingClientRect().top+scrollY+Number(card.dataset.feature)*Number(stack.dataset.step);
  scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  card.querySelector('.card-reveal').focus({preventScroll:true});return;
 }
 const cards=[...stack.querySelectorAll('.featured-work')];
 let top=stack.getBoundingClientRect().top+scrollY;
 for(const item of cards){
  if(item===card)break;
  const style=getComputedStyle(item);
  top+=item.offsetHeight+parseFloat(style.marginBottom||0)+parseFloat(style.marginTop||0);
 }
 const inset=parseFloat(getComputedStyle(card).top)||24;
 scrollTo({top:Math.max(0,top-inset),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 card.querySelector('.card-reveal').focus({preventScroll:true});
}
function stackCardIsOpen(card) {
 const stack = card.closest('.featured-stack');
 if (!stack.classList.contains('is-pinned')) return true;
 const progress = Math.max(0, -stack.getBoundingClientRect().top) / Number(stack.dataset.step);
 if (progress + .01 < Number(card.dataset.feature)) return false;
 const next = card.nextElementSibling;
 return !next || next.getBoundingClientRect().top >= card.getBoundingClientRect().bottom - 1;
}

document.querySelectorAll('.featured-stack .featured-work').forEach(card=>{
 const heading=card.querySelector('h3');
 const button=document.createElement('button');
 button.type='button';button.className='card-reveal';button.textContent=heading.textContent;
 button.setAttribute('aria-label',`View project: ${heading.textContent}`);
 heading.replaceChildren(button);
 card.addEventListener('click',event=>{
  if(event.target.closest('.featured-art,.featured-open'))return;
  if (event.target.closest('.card-reveal') && stackCardIsOpen(card)) {
   card.querySelector('.featured-open').click();
   return;
  }
  revealStackCard(card);
 });
});

// Reuse the same brand paths as the studio's book spines.
document.querySelectorAll('.featured-work').forEach(card=>{
 const name=card.id==='uizard'?'uizard':'miro',word=marks[name].word,b=word.box;
 const logo=document.createElement('span');logo.className='card-company';
 logo.innerHTML=`<svg role="img" aria-label="${name==='miro'?'Miro':'Uizard'}" viewBox="${b[0]} ${b[1]} ${b[2]-b[0]} ${b[3]-b[1]}"><path d="${word.d}"/></svg>`;
 const description=card.querySelector('.featured-description');
 const footer=document.createElement('div');
 footer.className='featured-footer';
 description.before(footer);
 footer.append(description,logo);
});
