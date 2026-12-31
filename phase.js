(()=>{
'use strict';
const data={
 overview:{center:'ACE',subtitle:'企業 AI 工作力',label:'INTERACTIVE LEARNING MAP',title:'探索您的 AI 學習階段',description:'點選三張卡片，了解各階段如何協助企業把 AI 用進工作。',link:'查看學習地圖',url:'#map'},
 foundation:{center:'核心能力',subtitle:'Foundation',label:'01 · FOUNDATION',title:'建立全員共通 AI 工作力',description:'5 堂核心課程＋2 次 Office Hours，從基礎到研究、分析及專業寫作。',link:'探索核心課程',url:'#map'},
 application:{center:'職能實戰',subtitle:'Application',label:'02 · APPLICATION',title:'讓 AI 走進各部門的工作',description:'依照業務、營運、人資、財務、研發等職能，設計符合實際任務的主題課程。',link:'探索職能課程',url:'#roles'},
 enablement:{center:'流程陪跑',subtitle:'Enablement',label:'03 · ENABLEMENT',title:'將 AI 應用轉為可複製流程',description:'透過需求訪談、客製實作、Office Hours 與成果回顧，驗證具體工作痛點。',link:'探索陪跑方案',url:'#plans'}
};
const byId=id=>document.getElementById(id);
const buttons=[...document.querySelectorAll('#phaseOrbit [data-phase]')];
function select(key,animate=true){
 const phase=data[key];if(!phase)return;
 byId('phaseOrbit').dataset.active=key;
 buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.phase===key)));
 byId('phaseCenter').textContent=phase.center;byId('phaseCenterSubtitle').textContent=phase.subtitle;
 byId('phaseKicker').textContent=phase.label;byId('phaseTitle').textContent=phase.title;byId('phaseDescription').textContent=phase.description;
 const link=byId('phaseLink');link.textContent=phase.link;link.href=phase.url;
 const panel=byId('phaseDetail');panel.classList.remove('phase-animate');
 if(animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){requestAnimationFrame(()=>requestAnimationFrame(()=>panel.classList.add('phase-animate')))}
}
// Travel around a responsive ellipse. Upright cards are translated, not rotated.
const orbit=byId('phaseOrbit'),toggle=byId('phaseMotion');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,hovered=false,focused=false,visible=true,angle=0,rx=0,ry=0,last=0;
const startAngles=[-2*Math.PI/3,0,2*Math.PI/3];
const period=45000; // one gentle revolution in 45 seconds
let raf=0;
orbit.classList.add('orbit-ready');
function place(){
 buttons.forEach((button,i)=>{
  const a=angle+startAngles[i];
  button.style.setProperty('--orbit-x',(Math.cos(a)*rx).toFixed(2)+'px');
  button.style.setProperty('--orbit-y',(Math.sin(a)*ry).toFixed(2)+'px');
 });
}
function measure(){
 const w=orbit.clientWidth,h=orbit.clientHeight;
 const cardW=Math.max(...buttons.map(b=>b.offsetWidth)),cardH=Math.max(...buttons.map(b=>b.offsetHeight));
 rx=Math.max(0,Math.min(w/2-cardW/2-5,205));
 ry=Math.max(0,(h/2)-(w<=440?18:16)-cardH/2-7);
 place();
}
function setPaused(value){
 paused=value;last=0;
 orbit.dataset.motion=paused?'paused':'running';
 byId('phaseMotionIcon').textContent=paused?'▶':'Ⅱ';
 byId('phaseMotionText').textContent=paused?'繼續旋轉':'暫停旋轉';
 toggle.setAttribute('aria-label',paused?'繼續旋轉':'暫停旋轉');
 toggle.setAttribute('aria-pressed',String(paused));
}
function tick(time){
 if(!paused&&!hovered&&!focused&&visible&&!document.hidden){
  if(last)angle=(angle+Math.min(time-last,64)*2*Math.PI/period)%(2*Math.PI);
  last=time;place();
 }else last=0;
 raf=requestAnimationFrame(tick);
}
buttons.forEach(button=>{
 button.addEventListener('click',()=>{setPaused(true);select(button.dataset.phase)});
 button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;last=0}});
 button.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){hovered=false;last=0}});
 button.addEventListener('focus',()=>{focused=true;last=0});
 button.addEventListener('blur',()=>{focused=false;last=0});
});
toggle.addEventListener('click',()=>{hovered=false;focused=false;setPaused(!paused)});
byId('phaseReset').addEventListener('click',()=>{select('overview');hovered=false;focused=false;angle=0;place();setPaused(reduced.matches)});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(measure).observe(orbit);
else window.addEventListener('resize',measure);
if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0},{threshold:0.05}).observe(orbit);
document.addEventListener('visibilitychange',()=>{last=0});
if(typeof reduced.addEventListener==='function')reduced.addEventListener('change',e=>{if(e.matches)setPaused(true)});
select('overview',false);setPaused(paused);measure();raf=requestAnimationFrame(tick);
})();
