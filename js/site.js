/* header, sliding project panels, and the two screens that close and open between pages */
(() => {
const $=i=>document.getElementById(i),root=document.documentElement,sl=$('sl'),nav=$('nav'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(root.classList.contains('enter')){sl.classList.add('go');requestAnimationFrame(()=>requestAnimationFrame(()=>{root.classList.remove('enter');setTimeout(()=>sl.classList.remove('go'),700)}))}
addEventListener('pageshow',v=>{if(v.persisted)sl.className=''});
let last=scrollY;if(nav)addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)>6){nav.classList.toggle('fix',y<last&&y>innerHeight*.9);last=y}},{passive:true});
/* the floating menu: light over the wall, darker over the pages, away once the contact section is reached */
const bar=$('bar');if(bar){const f=()=>{const y=bar.offsetTop+bar.offsetHeight/2;bar.classList.toggle('paper',$('home').getBoundingClientRect().bottom<y);bar.classList.toggle('off',$('contact').getBoundingClientRect().top<y)};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
/* projects */
const pns=$('pns');if(pns){
root.classList.add('js');const P=[...pns.children],mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;let lit=null,cur=null;
const hidden=p=>/100%/.test(getComputedStyle(p.querySelector('img')).clipPath);
const put=(p,k)=>{p.classList.remove('up','dn');if(k)p.classList.add(k)};
/* light one photograph: it rises into view, the previous one sinks, the rest fold up */
const light=p=>{if(p==lit)return;const im=p&&p.querySelector('img');
if(!p){P.forEach(q=>{if(q!=lit&&hidden(q)){const i=q.querySelector('img');i.style.transition='none';put(q,'up');i.offsetWidth;i.style.transition=''}put(q)})}
else{if(lit){if(hidden(p)){im.style.transition='none';put(p,'dn');im.offsetWidth;im.style.transition=''}put(lit,'dn')}else P.forEach(q=>q!=p&&put(q,'up'));put(p)}lit=p};
let mx=null,my=null;addEventListener('pointermove',v=>{const moved=mx!=null&&(v.clientX!=mx||v.clientY!=my);mx=v.clientX;my=v.clientY;/* only a real move counts, not the page scrolling under a still mouse */
if(moved&&v.pointerType=='mouse'&&!cur){const p=v.target.closest('.pn');if(p)light(p)}},{passive:true});
pns.addEventListener('focusin',v=>{if(v.target.matches(':focus-visible'))light(v.target.closest('.pn'))});
/* the project's page is fetched as soon as it is pointed at, so it is ready when the photograph has opened */
const ready=p=>{if(!p||p.seen)return;p.seen=1;const l=document.createElement('link');l.rel='prefetch';l.href=p.href;document.head.append(l)};
pns.addEventListener('pointerover',v=>ready(v.target.closest('.pn')));
pns.addEventListener('click',v=>{const p=v.target.closest('.pn');if(!p||v.button||v.metaKey||v.ctrlKey||v.shiftKey||v.altKey||calm)return;v.preventDefault();if(cur)return;cur=p;ready(p);
const r=p.getBoundingClientRect(),z=document.createElement('div'),h=document.createElement('div'),im=p.querySelector('img').cloneNode(),n=document.createElement('h3');z.className='zoom';h.className='ph';n.textContent=p.textContent;im.loading='eager';im.decoding='sync';
h.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;h.append(im,n);z.append(h);document.body.append(z);z.offsetWidth;
z.classList.add('go');h.style.cssText='left:0;top:0;width:100%;height:max(86svh,460px)';
try{sessionStorage.setItem('slide','photo')}catch(e){}setTimeout(()=>location.href=p.href,1250)});
addEventListener('pageshow',v=>{if(v.persisted){cur=null;document.querySelectorAll('.zoom').forEach(z=>z.remove());light(null)}});
pns.addEventListener('pointerleave',v=>{if(v.pointerType=='mouse'&&!cur)light(null)});
pns.addEventListener('focusout',v=>{if(!pns.contains(v.relatedTarget)&&!cur&&!pns.matches(':hover'))light(null)});
/* first sight: the photographs come down one after another */
if(!calm&&'IntersectionObserver'in window&&pns.getBoundingClientRect().top>innerHeight*.6){P.forEach(p=>put(p,'up'));const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;o.disconnect();P.forEach((p,i)=>setTimeout(()=>{if(!lit||p==lit)put(p)},i*90))},{threshold:.25});o.observe(pns)}
if(mouse){const d=document.createElement('div');d.className='dotc';d.setAttribute('aria-hidden','true');document.body.append(d);let x=0,y=0,X=0,Y=0,on=false,r=0;
const step=()=>{x+=(X-x)*(calm?1:.28);y+=(Y-y)*(calm?1:.28);d.style.transform=`translate(${x}px,${y}px)`;r=on||Math.abs(X-x)>.5?requestAnimationFrame(step):0};
const show=t=>{on=pns.contains(t);d.classList.toggle('in-use',on);d.classList.toggle('gap',!t.closest('.pn'))};
addEventListener('pointermove',v=>{X=v.clientX;Y=v.clientY;const was=on;show(v.target);if(on&&!was){x=X;y=Y}if(on&&!r)r=requestAnimationFrame(step)},{passive:true});
addEventListener('scroll',()=>{const t=document.elementFromPoint(X,Y);if(t){const was=on;show(t);if(on&&!was){x=X;y=Y;if(!r)r=requestAnimationFrame(step)}}},{passive:true})}
}
addEventListener('click',v=>{const a=v.target.closest('a');if(!a||v.defaultPrevented||v.button||v.metaKey||v.ctrlKey||v.shiftKey||v.altKey||a.target)return;
if(a.origin!=location.origin||a.protocol=='mailto:'||a.pathname==location.pathname&&a.hash||calm)return;
v.preventDefault();sl.classList.add('go');sl.offsetWidth;sl.classList.add('shut');try{sessionStorage.setItem('slide','1')}catch(e){}setTimeout(()=>location.href=a.href,640)});
})();
