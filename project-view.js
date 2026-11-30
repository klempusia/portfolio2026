// Plain text from the editorial content file is always escaped before rendering.
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Presentation-only cropping preserves the original screenshot for download.
function screenFrameStyle(im) {
 const left=im.cropLeft||0,width=im.width-left;
 return `aspect-ratio:${width}/${im.height};--image-width:${im.width/width*100}%;--image-left:${-left/width*100}%`;
}
function renderTaxMockup(image, alt = '') {
 const src = escapeHTML(image.src);
 const layers = ['tax-window-tint', 'tax-original-window', 'tax-original-toolbar'];
 return `<span class="tax-mockup"><img src="${src}" width="${image.width}" height="${image.height}" alt="${escapeHTML(alt)}">${layers.map(layer => `<img class="${layer}" src="${src}" width="${image.width}" height="${image.height}" alt="" aria-hidden="true">`).join('')}</span>`;
}
const firstSentence=text=>String(text||'').split(/(?<=\.)\s/)[0];
// Projects without a hand-written story get one from their screens, so every case reads visual-first.
function storyFor(c){
 const s=c.story||{};
 return {
  hook:s.hook||c.subtitle,
  journey:s.journey||[],
  beats:s.beats||c.images.map((im,i)=>({image:i,title:im.caption})),
  result:s.result||firstSentence(c.outcome),
  lesson:s.lesson||firstSentence(c.learning)
 };
}
function renderBeat(id,c,beat,headingTag){
 const e=escapeHTML,im=c.images[beat.image];
 const link=beat.link;
 const heading=`<div class="beat-text"><${headingTag}>${e(beat.title)}</${headingTag}>${beat.caption?`<p>${e(beat.caption)}</p>`:''}${link?`<p><a class="text-link case-external" href="${e(link.url)}" target="_blank" rel="noopener noreferrer">${e(link.label)}<span class="external-link-icon" aria-hidden="true"></span><span class="sr-only"> (opens in a new tab)</span></a></p>`:''}</div>`;
 if(!im)return `<li class="story-beat">${heading}</li>`;
 if(im.video)return `<li class="story-beat">${heading}<div class="recording-wrap${im.width < im.height ? ' recording-wrap-portrait' : ''}"><video class="project-recording" autoplay muted loop playsinline preload="metadata" poster="${e(im.src)}" aria-label="${e(im.caption)}"><source src="${e(im.video)}" type="video/mp4"><a href="${e(im.video)}">Watch recording</a></video><button class="recording-toggle" type="button" aria-label="Pause animation"><span aria-hidden="true">Ⅱ</span></button></div></li>`;

 return `<li class="story-beat">${heading}<button class="screen-button" type="button" data-case="${id}" data-screen="${beat.image}" aria-label="Enlarge screen: ${e(im.caption)}"><span class="beat-frame" style="${screenFrameStyle(im)}">${id==='tax-calculations'?renderTaxMockup(im, im.caption):`<img${id==='dealfront-ui'&&beat.image===0?' class="dealfront-blue"':''} src="${im.src}" width="${im.width}" height="${im.height}" alt="${e(im.caption)}" loading="lazy" decoding="async">`}</span></button></li>`;
}
function renderBeats(id,c,beats,headingTag='h3'){
 return beats.length?`<ul class="story-beats" role="list">${beats.map(beat=>renderBeat(id,c,beat,headingTag)).join('')}</ul>`:'';
}
function renderDetails(c,chapters){
 const e=escapeHTML;
 return `<details class="full-story"><summary>The full story <span>${chapters?'Decisions and design explorations':'Problem, ownership, decisions'}</span></summary>
 ${c.intro?`<p class="case-lead">${e(c.intro)}</p>`:''}
 ${c.problem||c.ownership?`<div class="case-story">${c.problem?`<div><h4>THE PROBLEM</h4><p>${e(c.problem)}</p></div>`:''}${c.ownership?`<div><h4>WHAT I OWNED</h4><p>${e(c.ownership)}</p>${c.team?`<p class="case-collaboration">${e(c.team)}.</p>`:''}</div>`:''}</div>`:''}
 ${c.decisions?.length?`<div class="case-decisions"><h4>A FEW DECISIONS THAT MATTERED</h4><ol>${c.decisions.map(d=>`<li><h5>${e(d[0])}</h5><p>${e(d[1])}</p></li>`).join('')}</ol></div>`:''}
 ${c.signal?`<aside class="case-signal"><strong>${e(c.signal.value)}</strong><div><p>${e(c.signal.label)}</p><small>${e(c.signal.note)}</small></div></aside>`:''}
 ${chapters}
 ${c.outcome?`<div class="case-story case-results"><div><h4>WHERE IT LANDED</h4><p>${e(c.outcome)}</p></div>${c.learning?`<div><h4>WHAT I TOOK FROM IT</h4><p>${e(c.learning)}</p></div>`:''}</div>`:''}
 </details>`;
}
function renderCase(id){
 const c=portfolioCases[id],e=escapeHTML,s=storyFor(c);
 const links=c.links||(c.link?[c.link]:[]);
 const outcomeLink=s.result&&links.find(link=>link.placement==='outcome');
 const renderLink=link=>`<a class="text-link case-external${link.placement==='outcome'?' story-outcome-cta':''}" href="${e(link.url)}" target="_blank" rel="noopener noreferrer">${e(link.label)}${link.showArrow === false ? '' : '<span class="external-link-icon" aria-hidden="true"></span>'}<span class="sr-only"> (opens in a new tab)</span></a>`;
 const layout=c.visualStory;
 const highlights=layout?layout.highlights.map(index=>s.beats[index]):s.beats;
 const chapters=layout?.chapters.map(([title,indices,copy])=>`<section class="story-chapter">
 <h3>${e(title)}</h3>
 ${copy?`<p class="story-chapter-copy">${e(copy)}</p>`: ''}
 ${renderBeats(id,c,indices.map(index=>s.beats[index]),'h4')}
 </section>`).join('')||'';
 const facts=[['Role',c.role],['When',c.period],['Status',c.statusLines?c.statusLines.join(' · '):c.status]].filter(f=>f[1]);
 return `<div class="case-study visual-story">
 <p class="story-hook">${e(s.hook)}</p>
 <dl class="story-facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
 ${c.overview? `<section class="project-overview" aria-labelledby="overview-title">
 <h2 id="overview-title">At a glance</h2>
 <dl>${[['What I delivered', c.overview.delivered], ['What I owned', c.overview.owned], ['Value', c.overview.value]].map(([label, text]) => `<div><dt>${label}</dt><dd>${e(text)}</dd></div>`).join('')}</dl>
 </section>` : ''}
 ${s.journey.length?`<section class="story-journey" aria-label="How it grew"><h2>How it grew</h2><ol>${s.journey.map(([label,note])=>`<li><strong>${e(label)}</strong><span>${e(note)}</span></li>`).join('')}</ol></section>`:''}
 ${s.beats.length?renderBeats(id,c,highlights):'<p class="case-note">Screens for this story are on their way.</p>'}
 ${s.result||s.lesson||c.signal?`<div class="story-outcome${outcomeLink?' has-cta':''}">${c.signal?`<div class="story-signal"><strong>${e(c.signal.value)}</strong><span>${e(c.signal.label)}</span></div>`:''}${s.result?`<div><h4>Where it landed</h4><p>${e(s.result)}</p></div>`:''}${s.lesson?`<div><h4>What I took from it</h4><p>${e(s.lesson)}</p></div>`:''}${outcomeLink?renderLink(outcomeLink):''}</div>`:''}
 ${c.quote?`<blockquote class="work-quote">${c.quote.label?`<div class="eyebrow quote-label">${e(c.quote.label)}</div>`:''}<p>“${e(c.quote.text)}”</p><footer><strong>${e(c.quote.person)}</strong>${c.quote.role?`<span>${e(c.quote.role)}</span>`:''}${c.quote.context?`<small>${e(c.quote.context)}</small>`:''}</footer></blockquote>`:''}
 ${links.filter(link=>link!==outcomeLink).map(renderLink).join('')}
 ${c.intro||c.problem||chapters?renderDetails(c,chapters):''}
 </div>`;
}
// Native modal gives keyboard focus containment and Escape-to-close without a dependency.
document.addEventListener('DOMContentLoaded',()=>{
 const dialog=document.querySelector('#screen-viewer'),img=document.querySelector('#screen-image');
 const prev=document.querySelector('#screen-prev'),next=document.querySelector('#screen-next');
 let activeCase,index=0,trigger,images;
 const movie=document.createElement('video');movie.className='viewer-video';movie.muted=true;movie.loop=true;movie.playsInline=true;movie.controls=true;movie.hidden=true;img.after(movie);
 const screenFrame=img.parentElement;
 const zoom=document.createElement('button');
 zoom.type='button';
 zoom.className='viewer-zoom';
 zoom.setAttribute('aria-describedby','viewer-zoom-hint');
 screenFrame.append(zoom);
 const hint=document.createElement('p');
 hint.id='viewer-zoom-hint';
 hint.className='viewer-zoom-hint';
 screenFrame.parentElement.after(hint);
 const fingers=new Map();
 let scale=1, x=.5, y=.5, gesture, moved=false;
 const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
 function updateZoom(){
  const zoomed=scale>1;
  dialog.classList.toggle('is-zoomed',zoomed);
  screenFrame.style.setProperty('--zoom-scale',scale);
  screenFrame.style.setProperty('--zoom-origin',`${x*100}% ${y*100}%`);
  zoom.setAttribute('aria-label',zoomed?'Zoom out':'Zoom in');
  hint.textContent=zoomed
   ? 'Move or drag to explore. Pinch to zoom. Click or tap to zoom out.'
   : 'Click or tap to zoom in. Pinch on touch screens.';
 }
 function resetZoom(){
  scale=1;x=.5;y=.5;gesture=null;moved=false;fingers.clear();updateZoom();
 }
 zoom.addEventListener('click',event=>{
  if(moved && event.detail){moved=false;return;}
  if(scale>1){resetZoom();return;}
  if(event.detail && matchMedia('(hover: hover)').matches){
   const rect=zoom.getBoundingClientRect();
   x=clamp((event.clientX-rect.left)/rect.width,0,1);
   y=clamp((event.clientY-rect.top)/rect.height,0,1);
  }
  scale=2.3;updateZoom();
 });
 zoom.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='touch'){moved=false;return;}
  if(!fingers.size)moved=false;
  fingers.set(event.pointerId,{x:event.clientX,y:event.clientY});
 });
 zoom.addEventListener('pointermove',event=>{
  const rect=zoom.getBoundingClientRect();
  if(event.pointerType==='mouse' && scale>1){
   x=clamp((event.clientX-rect.left)/rect.width,0,1);
   y=clamp((event.clientY-rect.top)/rect.height,0,1);
   updateZoom();return;
  }
  const previous=fingers.get(event.pointerId);
  if(!previous)return;
  const point={x:event.clientX,y:event.clientY};
  if(fingers.size===1 && !moved && Math.hypot(point.x-previous.x,point.y-previous.y)<6)return;
  fingers.set(event.pointerId,point);
  if(fingers.size===2){
   const [a,b]=fingers.values();
   const distance=Math.hypot(a.x-b.x,a.y-b.y);
   gesture??={distance:Math.max(1,distance),scale};
   if(!moved){
    x=clamp(((a.x+b.x)/2-rect.left)/rect.width,0,1);
    y=clamp(((a.y+b.y)/2-rect.top)/rect.height,0,1);
   }
   scale=clamp(gesture.scale*distance/gesture.distance,1,5);
  }else if(fingers.size===1 && scale>1){
   x=clamp(x-(point.x-previous.x)/(rect.width*(scale-1)),0,1);
   y=clamp(y-(point.y-previous.y)/(rect.height*(scale-1)),0,1);
  }
  moved=true;updateZoom();
 });
 function releaseFinger(event){
  fingers.delete(event.pointerId);
  if(fingers.size<2)gesture=null;
 }
 zoom.addEventListener('pointerup',releaseFinger);
 zoom.addEventListener('pointercancel',releaseFinger);
 function showScreen(){
  const c=portfolioCases[activeCase],im=images[index];
  movie.pause();movie.hidden=!im.video;img.hidden=Boolean(im.video);
  if(im.video){movie.src=im.video;movie.play().catch(()=>{});}else{movie.removeAttribute('src');img.src=im.src;img.alt=im.caption;}
  screenFrame.querySelector('.tax-mockup')?.remove();
  const taxMockup=activeCase==='tax-calculations';
  screenFrame.classList.toggle('has-tax-mockup',taxMockup);
  img.classList.toggle('dealfront-blue',activeCase==='dealfront-ui'&&index===0);
  if(taxMockup){
   img.hidden=true;
   screenFrame.insertAdjacentHTML('beforeend',renderTaxMockup(im,im.caption));
  }
  screenFrame.style.cssText=im.video?'aspect-ratio:16/9':screenFrameStyle(im);
  zoom.hidden=hint.hidden=Boolean(im.video);
  resetZoom();
  document.querySelector('#screen-title').textContent=c.title;
  const caption=document.querySelector('#screen-caption');
  const kind=document.createElement('span');kind.textContent=im.kind;
  if(activeCase==='uizard'){
   kind.textContent='Turn your Figma design system into a clickable Uizard prototype';
   caption.replaceChildren(kind);
  }else caption.replaceChildren(kind,document.createTextNode(" "+im.caption));
  document.querySelector('#screen-count').textContent=`Screenshot ${index+1} of ${images.length}`;

  const dots = document.querySelector('#screen-dots');
  if(dots.children.length !== images.length) {
   dots.replaceChildren(...images.map((_,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Show screenshot ${i+1} of ${images.length}`);
    button.addEventListener('click', () => {index=i;showScreen();});
    return button;
   }));
  }
  [...dots.children].forEach((button,i) => {
   if(i===index) button.setAttribute('aria-current','true');
   else button.removeAttribute('aria-current');
  });
  document.querySelector('.viewer-controls').hidden = images.length < 2;
  prev.disabled=index===0;next.disabled=index===images.length-1;
 }
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-screen]');if(!button)return;
  activeCase=button.dataset.case;index=Number(button.dataset.screen);trigger=button;
  images=portfolioCases[activeCase].images;
  showScreen();dialog.showModal();document.body.classList.add('viewing-screen');
 });
 let touchX=null;
 dialog.addEventListener('touchstart',event=>{
  touchX=event.touches.length===1 && scale===1 ? event.touches[0].clientX : null;
 },{passive:true});
 dialog.addEventListener('touchend',event=>{
  if(touchX===null)return;
  const dx=event.changedTouches[0].clientX-touchX;
  touchX=null;
  if(scale===1 && Math.abs(dx)>50)(dx<0?next:prev).click();
 });
 dialog.addEventListener('touchcancel',()=>{touchX=null;});
 dialog.addEventListener('cancel',event=>{
  if(scale>1){event.preventDefault();resetZoom();}
 });
 dialog.addEventListener('close',()=>{movie.pause();resetZoom();});
 document.querySelector('#screen-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{document.body.classList.remove('viewing-screen');trigger?.focus({preventScroll:true});});
 prev.addEventListener('click',()=>{if(index>0){index--;showScreen();}});
 next.addEventListener('click',()=>{if(index<images.length-1){index++;showScreen();}});
 dialog.addEventListener('keydown',event=>{
  if(scale>1 && event.key.startsWith('Arrow')){
   event.preventDefault();
   if(event.key==='ArrowLeft')x=clamp(x-.1,0,1);
   if(event.key==='ArrowRight')x=clamp(x+.1,0,1);
   if(event.key==='ArrowUp')y=clamp(y-.1,0,1);
   if(event.key==='ArrowDown')y=clamp(y+.1,0,1);
   updateZoom();return;
  }
  if(event.key==='ArrowLeft'){event.preventDefault();prev.click();}
  if(event.key==='ArrowRight'){event.preventDefault();next.click();}
 });
});

// Quiet loops run only while visible; the user can pause at any time.
document.addEventListener('DOMContentLoaded',()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const videos=[...document.querySelectorAll('.project-recording')];
 function sync(video){
  const button=video.parentElement.querySelector('.recording-toggle');
  button.setAttribute('aria-label',video.paused?'Play animation':'Pause animation');
  button.firstElementChild.textContent=video.paused?'▷':'Ⅱ';
 }
 function update(video){
  if(video.dataset.visible==='true'&&!document.hidden&&video.dataset.paused!=='true'&&(!preference.matches||video.dataset.manual==='true'))video.play().catch(()=>sync(video));
  else video.pause();
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{entry.target.dataset.visible=String(entry.isIntersecting);update(entry.target);}),{threshold:.15});
 videos.forEach(video=>{
  video.muted=true;video.pause();observer.observe(video);
  video.addEventListener('play',()=>sync(video));video.addEventListener('pause',()=>sync(video));
  video.parentElement.querySelector('.recording-toggle').addEventListener('click',()=>{
   video.dataset.paused=String(!video.paused);video.dataset.manual='true';update(video);
  });
 });
 document.addEventListener('visibilitychange',()=>videos.forEach(update));
 preference.addEventListener('change',()=>videos.forEach(video=>{delete video.dataset.manual;update(video);}));
});
