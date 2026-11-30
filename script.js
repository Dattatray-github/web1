const sw=document.getElementById('swing'),ln=document.getElementById('line'),sub=document.getElementById('sub');
const lines=["Stuck on your website?","Does your business need a website?","Does your brand need a web solution?","We build web solutions."];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const A=window.innerWidth<600?14:26, T=2.4, w=2*Math.PI/T, hold=3.6;
let cur=0,t0=performance.now(),done=false;
function setLine(i){ln.classList.add('out');setTimeout(()=>{ln.textContent=lines[i];ln.classList.remove('out')},250)}
function tick(now){
  const t=(now-t0)/1000, i=Math.min(3,Math.floor(t/hold));
  if(i!==cur){cur=i;setLine(i)}
  const ds=hold*3;
  const amp=t<ds?A:A*Math.exp(-(t-ds)*0.8);
  const ang=amp*Math.sin(w*t);
  sw.style.transform='rotate('+ang+'deg)';
  if(t>ds+4&&!done){done=true;sw.style.transform='rotate(0deg)';sub.classList.add('on')}
  if(!done)requestAnimationFrame(tick);
}
if(reduce){ln.textContent=lines[3];sub.classList.add('on')}else requestAnimationFrame(tick);
setTimeout(()=>sub.classList.add('on'),reduce?0:9000);
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in')}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
