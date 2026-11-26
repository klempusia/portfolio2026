// The same navigation destinations are used on every page.
const siteNav=document.querySelector('.site-header nav');
function updateNavigation(){
 const page=location.pathname.split('/').pop();
 const photoPages=['photography.html','plates-ii.html','imponderabilia.html','faceless.html'];
 const active=photoPages.includes(page)?'photography.html':page==='project.html'?'index.html#work':location.hash?'index.html'+location.hash:null;
 siteNav.querySelectorAll('a').forEach(link=>{if(link.getAttribute('href')===active)link.setAttribute('aria-current',photoPages.includes(page)?'page':'location');else link.removeAttribute('aria-current');});
}
window.addEventListener('hashchange',updateNavigation);updateNavigation();
