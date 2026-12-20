const toggle=document.querySelector('.menu-toggle');
const panel=document.querySelector('#mobile-panel');
if(toggle&&panel){
  const setOpen=open=>{
    panel.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'Cerrar':'Menú';
    document.body.classList.toggle('menu-open',open);
  };
  toggle.addEventListener('click',()=>setOpen(!panel.classList.contains('open')));
  panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('click',e=>{
    if(panel.classList.contains('open')&&!panel.contains(e.target)&&!toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&panel.classList.contains('open')) setOpen(false);
  });
}

if(document.querySelector('.sticky-mobile-cta')){
  document.body.classList.add('has-sticky-cta');
}

(function(){
  const links=[...document.querySelectorAll('.side-link[data-section]')];
  if(!links.length) return;
  const ids=links.map(l=>l.getAttribute('data-section'));
  const watch=[...new Set(['inicio',...ids,'empezar'])];
  const sections=watch.map(id=>document.getElementById(id)).filter(Boolean);
  if(!sections.length) return;

  const setActive=id=>{
    links.forEach(l=>{
      const on=l.getAttribute('data-section')===id;
      l.classList.toggle('active',on);
      if(on) l.setAttribute('aria-current','true');
      else l.removeAttribute('aria-current');
    });
  };

  const io=new IntersectionObserver(entries=>{
    const visible=entries
      .filter(e=>e.isIntersecting)
      .sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(visible[0]) setActive(visible[0].target.id);
  },{rootMargin:'-20% 0px -55% 0px',threshold:[0.1,0.25,0.5]});

  sections.forEach(s=>io.observe(s));

  if(location.hash){
    const id=location.hash.slice(1);
    if(watch.includes(id)) setActive(id);
  }

  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href')||'';
      const hash=href.includes('#')?href.split('#')[1]:'';
      const target=hash&&document.getElementById(hash);
      if(target && (href.startsWith('#') || (href.startsWith('/#') && (location.pathname==='/'||location.pathname==='/index.html')))){
        e.preventDefault();
        target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
        history.pushState(null,'','#'+hash);
        if(watch.includes(hash)) setActive(hash);
      }
    });
  });
})();
