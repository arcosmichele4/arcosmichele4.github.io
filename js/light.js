/* the light: walnut slats, with low evening sun raking across them */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tick=()=>{};
{const c=$('light'),gl=c.getContext('webgl',{antialias:false,alpha:false});
if(gl){
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;uniform vec2 s,m;uniform float t,d;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}
/* a swath of sun: diagonal, soft at its edges */
float sun(vec2 p,float a,float b,float e){return smoothstep(a-e,a+e,p.x)*(1.-smoothstep(b-e*1.5,b+e*1.5,p.x));}
void main(){vec2 u=gl_FragCoord.xy/s.y;float ar=s.x/s.y,px=1./s.y;
float W=.118,X=u.x/W,id=floor(X),f=fract(X),r=h(vec2(id,3.7)),r2=h(vec2(id,9.1));
/* slat profile: flat face, rounded edges, a dark joint */
float x=(f-.5)*2.,ax=abs(x),g=.90;
float face=1.-smoothstep(g-px/W*2.,g+px/W*2.,ax);
float ed=smoothstep(.62,g,ax);float nx=sign(x)*ed*ed*.95;float z=(1.-ed*ed*.5)*face;
/* walnut grain, different in every slat */
vec2 w=vec2((f-.5)*W,u.y+r*31.);
float wob=(fb(vec2(w.x*7.+r*50.,w.y*1.3))-.5)*.06+(n(vec2(w.x*30.,w.y*3.+r2*9.))-.5)*.008;
float cx=(r2-.5)*.16,yy=(fract(r*7.)-.5)*1.4+.5-u.y;
float ring=length(vec2(w.x-cx+wob,yy*.085))*mix(85.,125.,r);
float rg=fract(ring);rg=smoothstep(0.,.75,rg)*(1.-smoothstep(.86,1.,rg));
float fine=n(vec2(w.x*900.+r*70.,w.y*9.)),pore=smoothstep(.72,.95,n(vec2(w.x*1300.+r*20.,w.y*22.)));
float tone=fb(vec2(w.x*18.+r*9.,w.y*.9));
vec3 wood=mix(vec3(.50,.325,.200),vec3(.335,.200,.118),rg*.50+(tone-.45)*.7);
wood*=(.89+.20*fine)*(1.-pore*.18)*mix(.84,1.10,r2);
/* the sun moves slowly; its edge steps where the wood recedes */
vec2 c=u-vec2(ar*mix(.69,.87,d)+m.x*.04,mix(.56,.50,d)+m.y*.025);float k=min(ar,1.5);
c.x+=c.y*mix(.62,.95,d)+(1.-z)*.05+sin(t*.12)*.022;
float so=.024+.03*smoothstep(-.3,.4,-c.y);
float L=sun(c,-.17*k,.10*k,so)+sun(c,.145*k,.205*k,so)*.8+sun(c,-.27*k,-.235*k,so*1.3)*.3;
L*=smoothstep(-.42,-.06,u.y-.62)*(1.-smoothstep(.80,.93,u.y))*(1.+.03*sin(t*.4));
float rake=clamp(.80-nx*.75,0.,1.6);
float glow=exp(-dot(c*vec2(1.1,1.),c*vec2(1.1,1.))*2.6);
vec3 warm=mix(vec3(1.,.80,.57),vec3(1.,.62,.38),d);
vec3 o=wood*vec3(.165,.135,.115)*(1.-nx*.45);
o+=wood*warm*glow*.34*(1.-nx*.8);
o+=wood*warm*L*rake*mix(2.25,1.75,d);
o+=warm*L*pow(clamp(1.-abs(nx+.42)*2.2,0.,1.),3.)*.12;
o*=mix(.22,1.,face);
o*=mix(.60,1.,smoothstep(-.05,.65,u.y))*(1.-.30*pow(abs(u.x/ar-.58)*1.5,2.));
o=o/(1.+o*.22);o=pow(o,vec3(.92));o+=(h(gl_FragCoord.xy*.37+fract(t))-.5)*.014;gl_FragColor=vec4(o,1.);}`;
const mk=(T,S)=>{const o=gl.createShader(T);gl.shaderSource(o,S);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const g=gl.createProgram();gl.attachShader(g,mk(gl.VERTEX_SHADER,V));gl.attachShader(g,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(g);gl.useProgram(g);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(g,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(g,'p'),2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(g,k),us=U('s'),um=U('m'),ut=U('t'),ud=U('d');
let mx=0,my=0,tx=0,ty=0,raf=0,prev=0,q=1,slow=0,tm=2;
const size=()=>{const r=Math.min(devicePixelRatio||1,1.25)*q;c.width=innerWidth*r;c.height=innerHeight*r;gl.viewport(0,0,c.width,c.height)};
const seen=()=>{if(document.hidden)return false;const a=$('home').getBoundingClientRect(),b=$('contact').getBoundingClientRect();return a.bottom>0||b.top<innerHeight};
const draw=()=>{const end=$('contact').getBoundingClientRect().top<innerHeight?1:0;gl.uniform2f(us,c.width,c.height);gl.uniform2f(um,mx,my);gl.uniform1f(ut,tm);gl.uniform1f(ud,end);gl.drawArrays(gl.TRIANGLES,0,3)};
const loop=T=>{raf=0;if(!seen())return;const dt=T-prev;if(dt>30){prev=T;tm+=Math.min(dt,60)/1000;mx+=(tx-mx)*.045;my+=(ty-my)*.045;draw();
 if(dt<400&&dt>62){if(++slow>12&&q>.45){q*=.7;slow=0;size();draw()}}else if(slow)slow--}raf=requestAnimationFrame(loop)};
tick=()=>{if(calm){if(seen())draw();return}if(!raf&&seen())raf=requestAnimationFrame(loop)};
addEventListener('pointermove',v=>{tx=v.clientX/innerWidth*2-1;ty=1-v.clientY/innerHeight*2},{passive:true});
addEventListener('resize',()=>{size();draw()});document.addEventListener('visibilitychange',()=>tick());
size();draw();tick();
}}
addEventListener('scroll',()=>tick(),{passive:true});
}
