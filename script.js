const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
  });
  document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.innerHTML='<i class="fa-solid fa-bars"></i>';
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window && !reduceMotion){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealItems.forEach((el,index)=>{
    el.style.setProperty('--reveal-delay',`${Math.min(index%4,3)*75}ms`);
    observer.observe(el);
  });
}else{
  revealItems.forEach(el=>el.classList.add('visible'));
}

const progress=document.querySelector('.scroll-progress span');
const backToTop=document.querySelector('.back-to-top');
const heroBg=document.querySelector('.hero-bg');
let ticking=false;
function updateScrollEffects(){
  const scrollTop=window.scrollY||document.documentElement.scrollTop;
  const scrollable=document.documentElement.scrollHeight-window.innerHeight;
  if(progress) progress.style.width=`${scrollable>0?(scrollTop/scrollable)*100:0}%`;
  if(backToTop) backToTop.classList.toggle('visible',scrollTop>520);
  if(heroBg && !reduceMotion && scrollTop<window.innerHeight){
    heroBg.style.transform=`translate3d(0,${scrollTop*.12}px,0) scale(1.08)`;
  }
  ticking=false;
}
window.addEventListener('scroll',()=>{
  if(!ticking){window.requestAnimationFrame(updateScrollEffects);ticking=true;}
},{passive:true});
updateScrollEffects();
