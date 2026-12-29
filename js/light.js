/* the light: cement volumes, with low evening sun falling across them */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tick=()=>{};
{const c=$('light'),gl=c.getContext('webgl',{antialias:false,alpha:false});
if(gl){
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;uniform vec2 s,m;uniform float t,d;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
/* cement: cloudy, finely grained, a few pinholes */
const mat2 R=mat2(.8,.6,-.6,.8);
float ce(vec2 p){return fb(p*2.6+fb(p*1.9)*1.1)*.66+fb(R*p*11.)*.24+n(R*p*210.)*.05+n(p*390.)*.05;}
float re(vec2 p){return fb(R*p*vec2(9.,15.))*.62+n(R*p*95.)*.035+n(R*R*p*210.)*.035;}
/* air bubbles: small round pores, scattered, each one with a lit rim */
vec2 po(vec2 p){p*=26.;vec2 i=floor(p),f=fract(p);float q=h(i+7.3);if(q<.80)return vec2(0.);vec2 c=.3+.4*vec2(h(i+1.7),h(i+4.9));float a=.035+.11*pow(h(i+2.2),3.);vec2 v=f-c;float l=length(v)/a;return vec2(1.-smoothstep(.7,1.05,l),(1.-smoothstep(.0,.5,abs(l-1.05)))*max(dot(v/a,vec2(-.8,-.6)),0.));}
/* very soft, drifting shade inside the sun */
float shade(vec2 c,float k){vec2 p=vec2(c.x*5.2,c.y*2.1)*k+vec2(t*.030,t*.017);float v=fb(p+vec2(n(p*.8+t*.04),0.)*.7);return smoothstep(.30,.66,v);}
void main(){vec2 u=gl_FragCoord.xy/s.y;float ar=s.x/s.y,px=1.2/s.y,wide=smoothstep(.6,1.3,ar);
/* the block: back edge, front edge, side edge */
vec2 C=vec2(ar*mix(.86,.85,wide),mix(.425,.47,wide));vec2 r=u-C;
float B=(r.y+r.x*.62)/1.177,Fr=r.y-r.x*.10,S=r.x+r.y*.025,gap=.066;
float inB=1.-smoothstep(-px,px,B),up=smoothstep(-px,px,Fr),lf=1.-smoothstep(-px,px,S);
float top=inB*up,fro=(1.-up)*lf;
float wall=smoothstep(gap-px,gap+px,B);
/* material */
float e=.0035;vec2 pw=u*1.05+4.,pb=vec2(u.x+u.y*.3,u.y*1.5)*1.1;vec2 P=mix(pb,pw,wall);
float H=smoothstep(.22,.78,ce(P)),rel=clamp((re(P)-re(P+vec2(e,e*.8)))*2.1,-.3,.3);vec2 O=po(P);
/* the sun */
float f=mix(.62,1.,wide);vec2 M=vec2(m.x*.10,m.y*.05);
float cx=u.x-(u.y-.6)*.62-(C.x-mix(.50,.42,d)*f)-M.x-M.y*.6-sin(t*.13)*.014;
float along=u.y+u.x*.62-M.y;
float so=.012+.030*smoothstep(1.05,.35,u.y);
float a=smoothstep(-so,so,cx+.02)*(1.-smoothstep(.52*f-.03,.52*f+.10,cx));
float w0=smoothstep(-.012,.016,cx-.20*f)*(1.-smoothstep(.55*f,.55*f+.05,cx));
float onB=a*mix(.30,1.,shade(vec2(cx,along)+3.4,1.15));
float onW=w0*mix(.10,1.,shade(vec2(cx,along)+9.,1.9))*(1.-smoothstep(.80,.96,u.y)*.88);
vec3 warm=mix(vec3(1.,.81,.61),vec3(1.,.64,.42),d);
vec3 cb=mix(vec3(.35,.222,.138),vec3(.65,.462,.320),H),cw=mix(vec3(.38,.29,.215),vec3(.76,.615,.475),H);
float g=exp(-dot(r+vec2(.22,-.12),r+vec2(.22,-.12))*3.);
vec3 o=vec3(.012,.008,.006);
/* top face */
o=mix(o,cb*(vec3(.175,.148,.128)+warm*g*.15)*(1.+rel*.6)+cb*warm*onB*1.25*(1.+rel*1.5+O.y*.5)*(1.-O.x*.55),top);
/* front face, in shade, with a little bounce near the edge */
o=mix(o,cb*vec3(1.,.90,.82)*(.075+.15*exp(Fr*6.)*g+.045*H)*(1.+rel*.7),fro);
/* behind: step in shadow, then the cement plane */
o=mix(o,cw*(vec3(.135,.112,.094)+warm*g*.09)*(1.+rel*.6)+cw*warm*onW*1.12*(1.+rel*1.5+O.y*.4)*(1.-O.x*.55),wall);
float step2=smoothstep(gap-px,gap,B)*(1.-smoothstep(gap+.045,gap+.045+px*2.,B));o*=1.-step2*.42*(1.-onW);
/* worn edges catch the light */
float lit=smoothstep(.05,.5,a);
o+=cb*warm*exp(-abs(Fr)/.0016)*lf*step(B,0.)*(lit*.55+.05);
o+=cb*warm*exp(-abs(B)/.0016)*up*(lit*.40+.05);
o+=cb*warm*exp(-abs(S)/.0014)*(1.-up)*exp(r.y*5.)*.20;
o*=1.-.25*pow(abs(u.x/ar-.6)*1.4,2.);
o=pow(o,vec3(.90));o+=(h(gl_FragCoord.xy*.37+fract(t))-.5)*.014;gl_FragColor=vec4(o,1.);}`;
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
