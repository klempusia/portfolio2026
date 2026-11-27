// One page per project. The back link stays visible and returns to the project's tile in the list.
(() => {
 const id=new URLSearchParams(location.search).get('id');
 if(id==='miro-other'){location.replace(projectURL(moreCaseIds[0]));return;}
 const main=document.querySelector('#project-main');
 const meta=projects.find(p=>p.id===id);
 const c=portfolioCases[id];
 if(!c&&!meta){main.innerHTML='<h1>Project not found</h1><p><a class="text-link" href="index.html#work">See all work</a></p>';return;}
 main.dataset.project = id;
 const employer=meta?.group==='miro'?'Miro':projectEmployers[id];
 const eyebrow=employer?`At ${employer}`:meta?.group==='side'?'Outside the brief':'';
 const title=c?.title||meta.title;
 document.title=`${title} · Anna Gadomska`;
 document.querySelector('#bar-title').textContent=title;

 const back=document.querySelector('#back-link');
 back.href=`index.html#${featuredIds.has(id)?id:'more-title'}`;
 // Coming from the list: go back in history so the list keeps its exact scroll position.
 back.addEventListener('click',event=>{
  const ref=document.referrer&&new URL(document.referrer);
  if(ref&&ref.origin===location.origin&&!ref.pathname.endsWith('project.html')&&history.length>1){event.preventDefault();history.back();}
 });

 const order=featuredIds.has(id)?[...featuredIds]:moreProjects.map(p=>p.id);
 const i=order.indexOf(id);
 const loops=i>=0&&!featuredIds.has(id);
 const titleOf=pid=>portfolioCases[pid]?.title||projects.find(p=>p.id===pid)?.title;
 const prevId=i>0?order[i-1]:loops?order.at(-1):undefined;
 const nextId=order[i+1]||(loops?order[0]:undefined);
 const barNext=document.querySelector('#bar-next');
 if(nextId){barNext.href=projectURL(nextId);barNext.innerHTML=`Next <span aria-hidden="true">→</span>`;barNext.setAttribute('aria-label',`Next project: ${titleOf(nextId)}`);}else barNext.remove();

 const body=c?renderCase(id)
  :`<div class="case-study visual-story"><p class="story-hook">${escapeHTML(meta.subtitle)}</p><p class="case-note">I’m putting this story together. More soon.</p></div>`;
 const pager=[prevId&&['Previous',prevId],nextId&&['Next',nextId]].filter(Boolean)
  .map(([k,pid])=>`<a class="pager-${k.toLowerCase()}" href="${projectURL(pid)}"><span>${k}</span><strong>${escapeHTML(titleOf(pid))}</strong></a>`).join('');
 const hero = id === 'brand-center'
  ? '<figure class="brand-themes-hero"><img src="assets/projects/brand/brand-themes-hero.png" width="2942" height="1893" alt="A Miro board showing the Brand Themes menu alongside typography and color palettes." fetchpriority="high"></figure>'
  : '';
 main.innerHTML=`${eyebrow?`<p class="eyebrow">${escapeHTML(eyebrow)}</p>`:''}<h1>${escapeHTML(title)}</h1>${hero}${body}<nav class="project-pager" aria-label="More projects">${pager}</nav>`;
})();
// The title joins the back link once the page heading scrolls away.
(() => {
 const bar=document.querySelector('.project-bar'),h1=document.querySelector('.project-page>h1');
 if(!h1)return;
 new IntersectionObserver(([entry])=>bar.classList.toggle('is-scrolled',!entry.isIntersecting),{rootMargin:'-70px 0px 0px 0px'}).observe(h1);
})();
