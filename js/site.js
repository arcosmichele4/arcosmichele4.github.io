/* header, sliding project panels, and the two screens that close and open between pages */
(() => {
const $=i=>document.getElementById(i),root=document.documentElement,sl=$('sl'),nav=$('nav'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(root.classList.contains('enter')){sl.classList.add('go');requestAnimationFrame(()=>requestAnimationFrame(()=>{root.classList.remove('enter');setTimeout(()=>sl.classList.remove('go'),700)}))}
addEventListener('pageshow',v=>{if(v.persisted)sl.className=''});
let last=scrollY;if(nav)addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)>6){nav.classList.toggle('fix',y<last&&y>innerHeight*.9);last=y}},{passive:true});
/* the floating menu: light over the wall, darker over the pages, away once the contact section is reached */
const bar=$('bar');if(bar){const f=()=>{const y=bar.offsetTop+bar.offsetHeight/2;bar.classList.toggle('paper',$('home').getBoundingClientRect().bottom<y);bar.classList.toggle('off',$('contact').getBoundingClientRect().top<y)};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
const doors=$('doors'),cap=$('cap');let touch=false;
const open=d=>{if(d.classList.contains('on'))return;[...doors.children].forEach(x=>x.classList.toggle('on',x==d));const [a,t,b]=cap.children;a.firstChild.textContent=d.dataset.n;t.textContent=d.dataset.k;a.href=b.href=d.href};
if(doors){doors.addEventListener('pointerover',v=>{const a=v.target.closest('a');if(a&&v.pointerType=='mouse')open(a)});
doors.addEventListener('focusin',v=>{if(v.target.matches(':focus-visible'))open(v.target.closest('a'))});
doors.addEventListener('pointerdown',v=>touch=v.pointerType!='mouse');
doors.addEventListener('click',v=>{const a=v.target.closest('a');if(a&&touch&&innerWidth>760&&!a.classList.contains('on')){v.preventDefault();open(a)}})}
addEventListener('click',v=>{const a=v.target.closest('a');if(!a||v.defaultPrevented||v.button||v.metaKey||v.ctrlKey||v.shiftKey||v.altKey||a.target)return;
if(a.origin!=location.origin||a.protocol=='mailto:'||a.pathname==location.pathname&&a.hash||calm)return;
v.preventDefault();sl.classList.add('go');sl.offsetWidth;sl.classList.add('shut');try{sessionStorage.setItem('slide','1')}catch(e){}setTimeout(()=>location.href=a.href,640)});
})();
