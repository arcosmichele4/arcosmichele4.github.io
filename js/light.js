/* the light: a smooth cement wall, with low evening sun falling across it */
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
/* very soft, drifting shade inside the sun */
float shade(vec2 c,float k){vec2 p=vec2(c.x*5.2,c.y*2.1)*k+vec2(t*.030,t*.017);p+=vec2(n(p*.8+t*.04),0.)*.7;float v=n(p)*.62+n(p*2.1+5.)*.28+.05;return smoothstep(.22,.74,v);}
void main(){vec2 u=gl_FragCoord.xy/s.y;float ar=s.x/s.y,wide=smoothstep(.6,1.3,ar);
/* one smooth cement wall */
float e=.0035;vec2 P=u*1.05+4.;
float H=mix(.5,smoothstep(.20,.80,ce(P)),.72),rel=clamp((re(P)-re(P+vec2(e,e*.8)))*.75,-.12,.12);
/* the sun: a wide slanted patch and a thin one beside it; it follows the pointer */
float f=mix(.62,1.,wide);
/* on wide screens the light travels with the pointer from edge to edge */
float base=mix(.60,.70,d),go=m.x>0.?m.x*(1.-base):m.x*base;vec2 M=vec2(mix(m.x*.12,go*ar,wide),m.y*mix(.06,.09,wide));
float cx=u.x-(u.y-.6)*.62-ar*mix(mix(.50,.60,wide),mix(.56,.70,wide),d)-M.x-M.y*.6-sin(t*.13)*.016;
float along=u.y+u.x*.62-M.y,yy=u.y-M.y;
float so=mix(.006,.012,wide)+mix(.022,.040,wide)*smoothstep(1.,.3,yy);
float a=smoothstep(-so,so,cx+.20*f)*(1.-smoothstep(-so,so,cx-.17*f));
a+=smoothstep(-so,so,cx-.215*f)*(1.-smoothstep(-so,so,cx-.30*f))*.72;
a*=smoothstep(mix(.10,.27,d),mix(.36,.50,d),yy)*(1.-smoothstep(.80,.96,u.y)*.9);
float L=a*mix(.56,1.,shade(vec2(cx,along)+9.,1.45));
vec3 warm=vec3(1.,.71,.49);
vec3 cw=mix(vec3(.365,.262,.182),vec3(.72,.555,.41),H);
vec2 q=vec2(cx,yy-.60);float g=exp(-dot(q*vec2(1.5,1.35),q*vec2(1.5,1.35))*2.2);
vec3 o=cw*(vec3(.195,.156,.128)+warm*g*.15)*(1.+rel*.7);
o+=cw*warm*L*1.16*(1.+rel*1.5);
o*=mix(.62,1.,smoothstep(-.05,.60,u.y))*(1.-.30*pow(abs(u.x/ar-.6)*1.4,2.));
o=pow(o,vec3(.90));o+=(h(gl_FragCoord.xy*.37+fract(t))-.5)*.014;gl_FragColor=vec4(o,1.);}`;
const mk=(T,S)=>{const o=gl.createShader(T);gl.shaderSource(o,S);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const g=gl.createProgram();gl.attachShader(g,mk(gl.VERTEX_SHADER,V));gl.attachShader(g,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(g);gl.useProgram(g);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(g,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(g,'p'),2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(g,k),us=U('s'),um=U('m'),ut=U('t'),ud=U('d');
let mx=0,my=0,tx=0,ty=0,raf=0,prev=0,q=1,slow=0,tm=2;
const size=()=>{const r=Math.min(devicePixelRatio||1,1.25)*q;c.width=innerWidth*r;c.height=innerHeight*r;gl.viewport(0,0,c.width,c.height)};
const seen=()=>{if(document.hidden)return false;const a=$('home').getBoundingClientRect(),b=$('contact').getBoundingClientRect();return a.bottom>0||b.top<innerHeight};
const draw=()=>{const end=$('contact').getBoundingClientRect().top<innerHeight?1:0;gl.uniform2f(us,c.width,c.height);gl.uniform2f(um,mx,my);gl.uniform1f(ut,tm);gl.uniform1f(ud,end);gl.drawArrays(gl.TRIANGLES,0,3)};
const loop=T=>{raf=0;if(!seen())return;const dt=T-prev;if(dt>30){prev=T;tm+=Math.min(dt,60)/1000;mx+=(tx-mx)*.06;my+=(ty-my)*.06;draw();
 if(dt<400&&dt>62){if(++slow>12&&q>.45){q*=.7;slow=0;size();draw()}}else if(slow)slow--}raf=requestAnimationFrame(loop)};
tick=()=>{if(calm){if(seen())draw();return}if(!raf&&seen())raf=requestAnimationFrame(loop)};
addEventListener('pointermove',v=>{tx=v.clientX/innerWidth*2-1;ty=1-v.clientY/innerHeight*2},{passive:true});
addEventListener('resize',()=>{size();draw()});document.addEventListener('visibilitychange',()=>tick());
size();draw();tick();
}}
addEventListener('scroll',()=>tick(),{passive:true});
}
