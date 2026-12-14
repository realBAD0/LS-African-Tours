// Mobile navigation for the three nature pages.
const natureToggle=document.querySelector('.menu-toggle');
const natureNav=document.querySelector('.nav');
if(natureToggle&&natureNav){
  natureToggle.addEventListener('click',()=>{
    const open=natureNav.classList.toggle('open');
    natureToggle.setAttribute('aria-expanded',String(open));
    natureToggle.textContent=open?'×':'☰';
  });
  natureNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    natureNav.classList.remove('open');
    natureToggle.setAttribute('aria-expanded','false');
    natureToggle.textContent='☰';
  }));
}


// Continuous, locally rendered rainfall: no weather API or internet connection needed.
(()=>{
  const canvas=document.querySelector('.live-rain-canvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width=0,height=0,drops=[],raf=0,last=0;
  const resize=()=>{
    const rect=canvas.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1,2);
    width=rect.width;height=rect.height;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.max(100,Math.min(360,Math.round(width*height/4200)));
    drops=Array.from({length:count},()=>makeDrop(true));
  };
  const makeDrop=(randomY=false)=>({
    x:Math.random()*width,y:randomY?Math.random()*height:-20-Math.random()*height*.25,
    length:9+Math.random()*22,speed:520+Math.random()*850,
    drift:-95-Math.random()*95,alpha:.18+Math.random()*.48,
    thickness:.55+Math.random()*.8
  });
  const draw=(time)=>{
    if(document.hidden){raf=requestAnimationFrame(draw);return;}
    const dt=Math.min((time-last)/1000||.016,.04);last=time;
    ctx.clearRect(0,0,width,height);
    for(const d of drops){
      d.x+=d.drift*dt;d.y+=d.speed*dt;
      ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+d.drift*.018,d.y+d.length);
      ctx.strokeStyle=`rgba(222,239,246,${d.alpha})`;ctx.lineWidth=d.thickness;ctx.lineCap='round';ctx.stroke();
      if(d.y>height+30||d.x<-40)drops[drops.indexOf(d)]=makeDrop();
    }
    // Fine spray gives the falling rain depth without obscuring the photograph.
    ctx.fillStyle='rgba(221,237,238,.12)';
    for(let i=0;i<24;i++){const x=(i*173+time*.018)%Math.max(width,1),y=(i*97+time*.045)%Math.max(height,1);ctx.fillRect(x,y,1,1);}
    raf=requestAnimationFrame(draw);
  };
  resize();
  if(!reduceMotion){raf=requestAnimationFrame(draw);}
  else {ctx.clearRect(0,0,width,height);}
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!reduceMotion&&!raf)raf=requestAnimationFrame(draw);});
})();
