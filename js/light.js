/* the light: a plaster surface, two soft openings, leaves moving in front of them */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tick=()=>{};
{const c=$('light'),gl=c.getContext('webgl',{antialias:false,alpha:false});
if(gl){
const L=document.createElement('canvas');L.width=L.height=1024;const x=L.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1024,1024);
let sd=5;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const leaf=(X,Y,a,l)=>{x.save();x.translate(X,Y);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.35,-l*.13,l,0);x.quadraticCurveTo(l*.35,l*.13,0,0);x.fill();x.restore()};
x.fillStyle=x.strokeStyle='#000';x.lineCap='round';
for(let s=0;s<7;s++){let X=R()*1024,Y=1060,a=-Math.PI/2+(R()-.5)*.35;const bend=(R()-.42)*.035;
 for(let i=0;i<26;i++){const X2=X+Math.cos(a)*46,Y2=Y+Math.sin(a)*46;x.lineWidth=5-i*.16;x.beginPath();x.moveTo(X,Y);x.lineTo(X2,Y2);x.stroke();X=X2;Y=Y2;a+=bend;
 if(i>3)for(let k=0;k<3;k++)if(R()>.42){const d=R()>.5?1:-1;leaf(X,Y,a+d*(.5+R()*1.1),95+R()*120)}}}
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;uniform vec2 s,m;uniform float t,d;uniform sampler2D q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
float ht(vec2 p){p+=vec2(n(p*3.),n(p*3.+9.))*.12;return fb(p*vec2(1.7,2.6))*.9+n(p*vec2(9.,13.))*.10+n(p*31.)*.028+n(p*83.)*.008;}
float sh(vec2 p,float b){float v=0.;for(int i=0;i<8;i++){float a=float(i)*.785;v+=texture2D(q,p+vec2(cos(a),sin(a))*b*(.45+.55*mod(float(i),2.)),b*150.).r;}return v/8.;}
float box(vec2 p,vec2 c,vec2 r,float e){vec2 a=abs(p-c)-r;return (1.-smoothstep(-e,e,a.x))*(1.-smoothstep(-e,e,a.y));}
void main(){vec2 u=gl_FragCoord.xy/s.y;float ar=s.x/s.y;
float H=ht(u),dx=ht(u+vec2(.006,0.))-H,dy=ht(u+vec2(0.,.006))-H;float rel=(dx*-1.+dy*.7)*3.8;
vec2 c=u-vec2(ar*mix(.645,.70,d)+m.x*.035,mix(.60,.52,d)+m.y*.025);c.x+=c.y*mix(.10,.30,d);
float k=min(ar,1.5);
float w=box(c,vec2(-.02*k,.02),vec2(.105*k,.27),.018)+box(c,vec2(.235*k,.03),vec2(.10*k,.25),.05)*.62;
w+=box(c,vec2(-.23*k,.0),vec2(.06*k,.23),.075)*.2;
vec2 lp=vec2(c.x*.95+.42+sin(t*.23+u.y*1.6)*.014,.52+c.y*.95+sin(t*.31+u.x*2.)*.007);
float lf=mix(sh(lp*.82,.0045),sh(lp*.62+.13,.017),.38);
w*=mix(.16,1.,smoothstep(.12,.92,lf));
w*=mix(1.,.72,d)*(1.+.035*sin(t*.4));
float glow=exp(-dot(c*vec2(1.1,1.35),c*vec2(1.1,1.35))*3.4);
vec3 wall=mix(vec3(.058,.036,.023),vec3(.115,.072,.046),H);
vec3 warm=mix(vec3(1.,.70,.42),vec3(1.,.50,.24),d);
vec3 o=wall*(1.+rel*1.3)+wall*warm*glow*2.6*(1.+rel*1.6)+mix(vec3(.62,.41,.235),vec3(.55,.29,.13),d)*w*(.82+H*.34+rel*1.7);
o*=mix(.72,1.,smoothstep(-.1,.75,u.y))*(1.-.32*pow(abs(u.x/ar-.55)*1.5,2.));
o=pow(o,vec3(.88));o+=(h(gl_FragCoord.xy+fract(t))-.5)*.016;gl_FragColor=vec4(o,1.);}`;
const mk=(T,S)=>{const o=gl.createShader(T);gl.shaderSource(o,S);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const g=gl.createProgram();gl.attachShader(g,mk(gl.VERTEX_SHADER,V));gl.attachShader(g,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(g);gl.useProgram(g);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(g,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(g,'p'),2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,L);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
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
