/* header, sliding project panels, and the two screens that close and open between pages */
(() => {
const $=i=>document.getElementById(i),root=document.documentElement,sl=$('sl'),nav=$('nav'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(root.classList.contains('enter')){sl.classList.add('go');requestAnimationFrame(()=>requestAnimationFrame(()=>{root.classList.remove('enter');setTimeout(()=>sl.classList.remove('go'),700)}))}
addEventListener('pageshow',v=>{if(v.persisted)sl.className=''});
let last=scrollY;if(nav)addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)>6){nav.classList.toggle('fix',y<last&&y>innerHeight*.9);last=y}},{passive:true});
/* the floating menu: light over the wall, darker over the pages, away once the contact section is reached */
const bar=$('bar');if(bar){const f=()=>{const y=bar.offsetTop+bar.offsetHeight/2;bar.classList.toggle('paper',$('home').getBoundingClientRect().bottom<y);bar.classList.toggle('off',$('contact').getBoundingClientRect().top<y)};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
/* the pointer: it reads how light the spot under it is (section colour, or the photograph itself) and takes the opposite tone */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
const d=document.createElement('div');d.className='dotc';d.setAttribute('aria-hidden','true');document.body.append(d);
const N=48,maps=new WeakMap(),cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d',{willReadFrequently:true});
const cl=v=>Math.min(1,Math.max(0,v)),lum=(r,g,b)=>(.299*r+.587*g+.114*b)/255;
const pixels=e=>{const still=e.tagName=='IMG';if(still&&maps.has(e)&&maps.get(e).s==e.currentSrc)return maps.get(e).p;let p=null;try{g.clearRect(0,0,N,N);g.drawImage(e,0,0,N,N);p=g.getImageData(0,0,N,N).data}catch(x){}if(still&&e.complete)maps.set(e,{s:e.currentSrc,p});return p};
/* lightness 0-1 of a picture at a screen point, or null where it is see-through */
const spot=(e,x,y)=>{const w=e.naturalWidth||e.videoWidth||e.width,h=e.naturalHeight||e.videoHeight||e.height,r=e.getBoundingClientRect(),p=w&&h&&r.width?pixels(e):null;if(!p)return null;
const s=getComputedStyle(e);let W=r.width,H=r.height,L=r.left,T=r.top;if(s.objectFit=='cover'||s.objectFit=='contain'){const k=Math[s.objectFit=='cover'?'max':'min'](W/w,H/h),o=s.objectPosition.split(' ').map(v=>parseFloat(v)/100);L+=(W-w*k)*o[0];T+=(H-h*k)*o[1];W=w*k;H=h*k}
const i=(Math.floor(cl((y-T)/H)*(N-1))*N+Math.floor(cl((x-L)/W)*(N-1)))*4;return p[i+3]<128?null:lum(p[i],p[i+1],p[i+2])};
const under=(x,y)=>{if(sl&&sl.classList.contains('go'))return 0;
for(const e of document.elementsFromPoint(x,y)){
const f=e.closest('.pn,.head,.ph');
if(f){const im=f.querySelector('img'),r=f.getBoundingClientRect(),q=(y-r.top)/r.height;if(/100%/.test(getComputedStyle(im).clipPath))return 0;const v=spot(im,x,y);
return (v==null?.3:v)*(f.matches('.pn')?1-.9*cl((q-.4)/.6):(1-.68*cl(1-q/.26))*(1-.74*cl((q-.48)/.52)))}
if(/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&e.id!='light'){const v=spot(e,x,y);if(v!=null)return v}
const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m[3]===undefined||m[3]>.5))return lum(m[0],m[1],m[2]);
if(e.matches('.hero,.talk'))return 0}
return 1};
let x=0,y=0,X=0,Y=0,on=false,r=0,lt=false,due=false;
const tone=()=>{due=false;if(!on)return;const v=under(X,Y);lt=lt?v<.58:v<.48;d.classList.toggle('lt',lt)};
const ask=()=>{if(!due){due=true;requestAnimationFrame(tone)}};
const step=()=>{const k=calm?1:.42;x+=(X-x)*k;y+=(Y-y)*k;d.style.transform=`translate(${x}px,${y}px)`;r=Math.abs(X-x)+Math.abs(Y-y)>.2?requestAnimationFrame(step):0};
const go=(a,b)=>{X=a;Y=b;if(!on){on=true;x=X;y=Y;root.classList.add('ball');d.classList.add('in-use')}if(!r)r=requestAnimationFrame(step);ask()};
addEventListener('pointermove',v=>{if(v.pointerType=='mouse')go(v.clientX,v.clientY)},{passive:true});
addEventListener('scroll',ask,{passive:true});setInterval(ask,250);
root.addEventListener('mouseleave',()=>{on=false;d.classList.remove('in-use')});
/* carried from page to page, so it never blinks out between them */
addEventListener('pagehide',()=>{try{on?sessionStorage.setItem('ball',X+','+Y):sessionStorage.removeItem('ball')}catch(e){}});
try{const p=sessionStorage.getItem('ball');if(p)go(...p.split(',').map(Number))}catch(e){}
}
/* projects */
const pns=$('pns');if(pns){
const P=[...pns.children];let lit=null,cur=null;
const hidden=p=>/100%/.test(getComputedStyle(p.querySelector('img')).clipPath);
const put=(p,k)=>{p.classList.remove('up','dn');if(k)p.classList.add(k)};
/* light one photograph: it rises into view, the previous one sinks, the rest fold up */
const light=p=>{if(p==lit)return;const im=p&&p.querySelector('img');
if(!p){P.forEach(q=>{if(q!=lit&&hidden(q)){const i=q.querySelector('img');i.style.transition='none';put(q,'up');i.offsetWidth;i.style.transition=''}put(q)})}
else{if(lit){if(hidden(p)){im.style.transition='none';put(p,'dn');im.offsetWidth;im.style.transition=''}put(lit,'dn')}else P.forEach(q=>q!=p&&put(q,'up'));put(p)}if(lit)lit.classList.remove('lit');if(p)p.classList.add('lit');lit=p};
let mx=null,my=null;addEventListener('pointermove',v=>{const moved=mx!=null&&(v.clientX!=mx||v.clientY!=my);mx=v.clientX;my=v.clientY;/* only a real move counts, not the page scrolling under a still mouse */
if(moved&&v.pointerType=='mouse'&&!cur){const p=v.target.closest('.pn');if(p)light(p)}},{passive:true});
pns.addEventListener('focusin',v=>{if(v.target.matches(':focus-visible'))light(v.target.closest('.pn'))});
/* the project's page is fetched as soon as it is pointed at, so it is ready when the photograph has opened */
const ready=p=>{if(!p||p.seen)return;p.seen=1;const l=document.createElement('link');l.rel='prefetch';l.href=p.href;document.head.append(l)};
pns.addEventListener('pointerover',v=>ready(v.target.closest('.pn')));
pns.addEventListener('click',v=>{const p=v.target.closest('.pn');if(!p||v.button||v.metaKey||v.ctrlKey||v.shiftKey||v.altKey||calm)return;v.preventDefault();if(cur)return;cur=p;ready(p);
const r=p.getBoundingClientRect(),z=document.createElement('div'),h=document.createElement('div'),im=p.querySelector('img').cloneNode(),n=document.createElement('h3');z.className='zoom';h.className='ph';n.textContent=p.textContent;im.loading='eager';im.decoding='sync';
h.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;im.style.transform=getComputedStyle(p.querySelector('img')).transform;h.append(im,n);z.append(h);document.body.append(z);z.offsetWidth;im.style.transform='none';
z.classList.add('go');h.style.cssText='left:0;top:0;width:100%;height:max(86svh,460px)';
try{sessionStorage.setItem('slide','photo')}catch(e){}setTimeout(()=>location.href=p.href,1250)});
addEventListener('pageshow',v=>{if(v.persisted){cur=null;document.querySelectorAll('.zoom').forEach(z=>z.remove());light(null)}});
pns.addEventListener('pointerleave',v=>{if(v.pointerType=='mouse'&&!cur)light(null)});
pns.addEventListener('focusout',v=>{if(!pns.contains(v.relatedTarget)&&!cur&&!pns.matches(':hover'))light(null)});
/* first sight: the photographs come down one after another */
if(!calm&&'IntersectionObserver'in window&&pns.getBoundingClientRect().top>innerHeight*.6){P.forEach(p=>put(p,'up'));const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;o.disconnect();P.forEach((p,i)=>setTimeout(()=>{if(!lit||p==lit)put(p)},i*90))},{threshold:.25});o.observe(pns)}
}
addEventListener('click',v=>{const a=v.target.closest('a');if(!a||v.defaultPrevented||v.button||v.metaKey||v.ctrlKey||v.shiftKey||v.altKey||a.target)return;
if(a.origin!=location.origin||a.protocol=='mailto:'||a.pathname==location.pathname&&a.hash||calm)return;
v.preventDefault();sl.classList.add('go');sl.offsetWidth;sl.classList.add('shut');try{sessionStorage.setItem('slide','1')}catch(e){}setTimeout(()=>location.href=a.href,640)});
})();
