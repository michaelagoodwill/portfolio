const grid=document.getElementById('project-grid');
const imageMarkup=(src,alt,cls='')=>`<img class="${cls}" src="${src}" alt="${alt}" loading="lazy">`;
if(grid) grid.innerHTML=projects.map(p=>`<a class="project-card" href="project.html?id=${p.id}" aria-label="View ${p.title}"><div class="tile-art">${imageMarkup(p.coverImage,p.title,'tile-image')}<span>${p.title.toUpperCase()}</span></div></a>`).join('');
const detail=document.getElementById('project-detail');
if(detail){
 const q=new URLSearchParams(location.search), found=projects.findIndex(p=>p.id===q.get('id')), i=found<0?0:found, p=projects[i];
 document.title=p.title+' — Michaela Goodwill';
 for(const [id,value] of Object.entries({'project-title':p.title.toUpperCase(),'project-intro':p.intro,'project-discipline':p.discipline,'project-deliverables':p.deliverables,'project-created-in':p.createdIn})) document.getElementById(id).textContent=value;
 const images=[p.coverImage,...(p.galleryImages||[])];
 const cover=document.getElementById('project-cover');
 cover.querySelector('.cover-art').innerHTML=imageMarkup(p.coverImage,p.title+' cover image','project-cover-image');
 const gallery=document.getElementById('project-gallery');
 gallery.innerHTML=(p.galleryImages||[]).map((src,n)=>`<button class="gallery-item" data-index="${n+1}" aria-label="Open image ${n+1}">${imageMarkup(src,p.title+' image '+(n+1),'gallery-image')}</button>`).join('');
 const prev=projects[(i-1+projects.length)%projects.length],next=projects[(i+1)%projects.length];
 const pl=document.getElementById('previous-project'),nl=document.getElementById('next-project');pl.href='project.html?id='+prev.id;pl.textContent='← '+prev.title.toUpperCase();nl.href='project.html?id='+next.id;nl.textContent=next.title.toUpperCase()+' →';
 const box=document.getElementById('lightbox'),caption=document.getElementById('lightbox-caption'),ph=document.getElementById('lightbox-placeholder');let active=0;
 ph.innerHTML='';
 function show(n){active=(n+images.length)%images.length;ph.innerHTML=imageMarkup(images[active],p.title+' image','lightbox-image');caption.textContent=p.title.toUpperCase();box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.classList.add('locked')}
 function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.classList.remove('locked')}
 cover.addEventListener('click',()=>show(0));gallery.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.index)});
 box.querySelector('.lightbox-close').onclick=close;box.querySelector('.lightbox-prev').onclick=()=>show(active-1);box.querySelector('.lightbox-next').onclick=()=>show(active+1);
 box.addEventListener('click',e=>{if(e.target===box)close()});document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(active-1);if(e.key==='ArrowRight')show(active+1)});
}
