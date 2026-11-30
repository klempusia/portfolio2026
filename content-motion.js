// Native scrolling and disclosure remain in charge; motion is progressive enhancement.
(() => {
 const preference=matchMedia('(prefers-reduced-motion: reduce)');let observer;
 const items=document.querySelectorAll('#work > .eyebrow,#work .section-top,#about > div,#values > h2,#values .notes article,#contact > *');
 function configure(){
  observer?.disconnect();items.forEach(item=>item.classList.remove('reveal-ready'));
  if(preference.matches||!('IntersectionObserver' in window))return;
  observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-ready');observer.unobserve(entry.target);}}),{threshold:.08});
  items.forEach(item=>{if(item.getBoundingClientRect().top>innerHeight){item.classList.add('reveal-ready');observer.observe(item);}});
 }

 configure();preference.addEventListener('change',configure);
 document.addEventListener('focusin',e=>e.target.closest('.reveal-ready')?.classList.remove('reveal-ready'));
})();

// Reveal the complete More projects section as a single surface.
(() => {
 const section=document.querySelector('.more-work');if(!section)return;
 const compact=matchMedia('(max-width: 800px), (max-height: 640px)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let observer;
 function configure(){
  observer?.disconnect();section.classList.remove('more-enter');
  if(reduced.matches||compact.matches||!('IntersectionObserver' in window))return;
  observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){section.classList.remove('more-enter');observer.disconnect();}
  },{threshold:.12});
  if(section.getBoundingClientRect().top>innerHeight)section.classList.add('more-enter');
  observer.observe(section);
 }
 section.addEventListener('focusin',()=>section.classList.remove('more-enter'));
 reduced.addEventListener('change',configure);
 compact.addEventListener('change',configure);configure();
})();

// One pinned stage; native page scrolling advances the cards without wheel interception.
(() => {
 const stack=document.querySelector('.featured-stack');if(!stack)return;
 const cards=[...stack.children],stage=document.createElement('div');stage.className='stack-stage';
 cards.forEach(card=>stage.append(card));stack.append(stage);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame,peek=64;
 let cardSizes=[];
 function layout(){
  const enabled=!reduced.matches;
  peek=Math.min(64,Math.round(innerWidth*.06),Math.round(innerHeight*.07));
  const stackClearance=32+(cards.length-1)*peek;
  stack.style.setProperty('--stack-clearance',`${stackClearance}px`);
  stack.classList.toggle('is-pinned',enabled);
  const step=Math.round(innerHeight*.54);stack.dataset.step=step;
  cardSizes=cards.map((card,i)=>{
   const height=card.offsetHeight;
   const top=Math.max(12,Math.min(innerHeight*.025,24,innerHeight-height-i*peek-20));
   card.style.setProperty('--card-top',`${top}px`);
   return {top,height};
  });
  const stageHeight=Math.max(...cardSizes.map(({top,height},i)=>top+height+i*peek))+8;
  stack.classList.toggle('is-pinned',enabled&&stageHeight<=innerHeight);
  stack.style.setProperty('--stack-stage-height',`${stageHeight}px`);
  stack.style.setProperty('--stack-height',`${stageHeight+step*(cards.length-1)}px`);
  paint();
 }
 function paint(){
  frame=null;if(!stack.classList.contains('is-pinned')){cards.forEach(c=>{c.style.removeProperty('--card-y');c.style.removeProperty('clip-path');c.inert=false;});return;}
  const progress=Math.max(0,-stack.getBoundingClientRect().top)/Number(stack.dataset.step);
  let previousBottom=0;
  const positions=cards.map((card,i)=>{
   const {top,height}=cardSizes[i];
   const arrival=Math.max(0,Math.min(1,progress-(i-1)));
   const restingTop=top+i*peek;
   const startingTop=previousBottom+20;
   const visualTop=i===0?restingTop:startingTop+(restingTop-startingTop)*arrival;
   card.style.setProperty('--card-y',`${visualTop-top}px`);
   previousBottom=visualTop+height;
   return {top:visualTop,bottom:previousBottom};
  });
  cards.forEach((card,i)=>{
   const {bottom}=positions[i];
   const next=positions[i+1];
   const coveredBottom=next&&next.top<bottom?Math.max(0,bottom-next.bottom):0;
   if(coveredBottom)card.style.clipPath=`inset(0 0 ${coveredBottom}px)`;
   else card.style.removeProperty('clip-path');
  });
 }
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(paint);},{passive:true});
 stack.addEventListener('focusin',event=>{
  if(!stack.classList.contains('is-pinned')||!event.target.matches(':focus-visible'))return;
  const card=event.target.closest('.featured-work'),i=cards.indexOf(card);
  if(i<0)return;
  const progress=Math.max(0,-stack.getBoundingClientRect().top)/Number(stack.dataset.step);
  if(Math.abs(progress-i)>.05)scrollTo({top:stack.getBoundingClientRect().top+scrollY+i*Number(stack.dataset.step),behavior:'instant'});
 });
 addEventListener('resize',layout);reduced.addEventListener('change',layout);layout();
 const cardResizeObserver=new ResizeObserver(layout);
 cards.forEach(card=>cardResizeObserver.observe(card));
})();

// Thoughts travel from the edge of the portrait to their layout positions.
(() => {
 const studio = document.querySelector('.thinking-studio');
 if (!studio || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

 const portrait = studio.querySelector('.portrait-toggle');
 const thoughts = [...studio.querySelectorAll('.thought')];
 const labels = thoughts.map(thought => thought.querySelector('span'));
 const original = labels.map(label => [...label.childNodes]);
 const hobbies = [
  'Cat-proof apps. Tested by four cats.',
  'A roll of 35mm film',
  'Go for a run or chase a floorball?',
  'Play a video game or vibe-code one? Hmm…'
 ];
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const pause = document.createElement('button');
 pause.type = 'button';
 pause.className = 'thought-motion-toggle';
 const playfulLabel = document.createElement('span');
 playfulLabel.className = 'thought-toggle-playful';
 playfulLabel.setAttribute('aria-hidden', 'true');
 playfulLabel.textContent = 'Stop thinking, Anna!';
 const actionLabel = document.createElement('span');
 actionLabel.className = 'thought-toggle-action';
 actionLabel.textContent = 'Pause animation';
 pause.append(playfulLabel, actionLabel);
 studio.append(pause);

 const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
 const animations = new Set();
 let visible = false;
 let paused = false;
 let generation = 0;
 let hovered = null;
 let lastInteraction = 0;

 function animate(element, frames, options) {
  const animation = element.animate(frames, options);
  animations.add(animation);
  return animation.finished.catch(() => {}).finally(() => animations.delete(animation));
 }

 thoughts.forEach(thought => {
  thought.addEventListener('pointerenter', () => {
   if (!thought.classList.contains('thought-hidden')) hovered = thought;
  });
  thought.addEventListener('pointerleave', () => {
   if (hovered !== thought) return;
   hovered = null;
   lastInteraction = performance.now();
  });
 });

 function launch(thought, label) {
  const figure = portrait.getBoundingClientRect();
  const box = thought.getBoundingClientRect();
  const left = box.left + box.width / 2 < figure.left + figure.width / 2;
  const x = figure.left + figure.width * (left ? .15 : .85) - box.left - box.width / 2;
  const y = figure.top + figure.height * .22 - box.top - box.height / 2;
  thought.classList.remove('thought-hidden');
  animate(label, [{opacity:0}, {opacity:0, offset:.54}, {opacity:1}], {duration:975});
  return animate(thought, [
   {transform:`translate(${x}px, ${y}px) scale(.055)`, opacity:0, borderRadius:'50%'},
   {transform:`translate(${x * .72}px, ${y * .7 - 10}px) scale(.13)`, opacity:1, borderRadius:'50%', offset:.28},
   {transform:'translate(0, 0) scale(1)', opacity:1}
  ], {duration:975, easing:'cubic-bezier(.22,.68,.25,1)'});
 }

 function burst(thought) {
  const box = thought.getBoundingClientRect();
  const area = studio.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
   const angle = i * 2 * Math.PI / 7;
   const drop = document.createElement('i');
   drop.className = 'thought-droplet';
   drop.setAttribute('aria-hidden', 'true');
   drop.style.left = `${box.left - area.left + box.width / 2 + Math.cos(angle) * box.width * .36}px`;
   drop.style.top = `${box.top - area.top + box.height / 2 + Math.sin(angle) * box.height * .34}px`;
   studio.append(drop);
   animate(drop, [
    {opacity:.85, transform:'scale(.8)'},
    {opacity:0, transform:`translate(${Math.cos(angle) * 21}px, ${Math.sin(angle) * 17}px) scale(.2)`}
   ], {duration:450, easing:'ease-out'}).then(() => drop.remove());
  }
  return animate(thought, [
   {transform:'scale(1)', opacity:1},
   {transform:'scale(1.06)', opacity:.8, offset:.28},
   {transform:'scale(1.1)', opacity:0}
  ], {duration:315, easing:'ease-out'});
 }

 function setLabels(useHobbies) {
  labels.forEach((label, index) => label.replaceChildren(
   ...(useHobbies ? [hobbies[index]] : original[index])
  ));
 }

 async function cycle(run) {
  let useHobbies = false;
  while (run === generation) {
   for (const [index, thought] of thoughts.entries()) {
    if (run !== generation) return;
    await launch(thought, labels[index]);
    if (run !== generation) return;
    await wait(173);
   }
   lastInteraction = performance.now();
   for (const thought of thoughts) {
    while (run === generation && (hovered || performance.now() - lastInteraction < 5000)) {
     await wait(100);
    }
    if (run !== generation) return;
    await burst(thought);
    if (run !== generation) return;
    thought.classList.add('thought-hidden');
    await wait(180);
   }
   await wait(2000);
   if (run !== generation) return;
   useHobbies = !useHobbies;
   setLabels(useHobbies);
  }
 }

 function restart() {
  generation++;
  animations.forEach(animation => animation.cancel());
  hovered = null;
  setLabels(false);
  const running = visible && !paused && !document.hidden && !reduced.matches;
  thoughts.forEach(thought => thought.classList.toggle('thought-hidden', running));
  pause.hidden = reduced.matches;
  if (running) cycle(generation);
 }

 pause.addEventListener('click', () => {
  paused = !paused;
  playfulLabel.textContent = paused ? 'Think again, Anna!' : 'Stop thinking, Anna!';
  actionLabel.textContent = paused ? 'Resume animation' : 'Pause animation';
  restart();
 });
 reduced.addEventListener('change', restart);
 document.addEventListener('visibilitychange', restart);
 new IntersectionObserver(([entry]) => {
  const inView = entry.isIntersecting;
  if (visible === inView) return;
  visible = inView;
  restart();
 }, {threshold:.15}).observe(studio);
 pause.hidden = reduced.matches;
})();
