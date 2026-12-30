// 3D background and interaction effects, shared by both pages
(()=>{
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cv=document.createElement("canvas");cv.id="bg";cv.setAttribute("aria-hidden","true");document.body.prepend(cv);
let mx=0,my=0,tx=0,ty=0;
addEventListener("pointermove",e=>{tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2});
const gl=cv.getContext("webgl",{alpha:true});
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`
 attribute vec2 p;uniform float t,scroll,asp;uniform vec2 m;uniform vec3 c;varying float a;
 void main(){
  float d=distance(p,vec2(m.x*2.2,m.y*1.6));
  float z=.22*sin(p.x*2.1+t)+.18*cos(p.y*2.7-t*.8+scroll*3.)+.45*exp(-d*d*3.)*(1.+.3*sin(d*14.-t*5.));
  float e=t-c.z,g=distance(p,c.xy)-e*1.6;z+=.5*exp(-g*g*14.-e*.8);
  float r=.95+m.y*.08,q=m.x*.18+sin(t*.1)*.12;
  vec3 v=vec3(p.x*cos(q)-p.y*sin(q),p.x*sin(q)+p.y*cos(q),z);
  v=vec3(v.x,v.y*cos(r)+v.z*sin(r),-v.y*sin(r)+v.z*cos(r));
  float w=3.2-v.z;
  gl_Position=vec4(v.x*1.9/asp,v.y*1.9,0,w);
  gl_PointSize=(2.+z*3.)*3./w;
  a=.16+max(z,0.)*.55;
 }`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec3 col;varying float a;
 void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(col,1)*a;}`));
 gl.linkProgram(pr);gl.useProgram(pr);
 const d=[];for(let i=0;i<=150;i++)for(let j=0;j<=100;j++)d.push(i/150*7-3.5,j/100*5-2.5);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);
 const p=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const U=n=>gl.getUniformLocation(pr,n),T=U("t"),S=U("scroll"),A=U("asp"),M=U("m"),C=U("c");
 let tap=[0,0,-99],now=0;
 addEventListener("pointerdown",()=>tap=[tx*2.2,ty*1.6,now]);
 const dark=matchMedia("(prefers-color-scheme: dark)"),COL=U("col");
 const draw=ms=>{
  if(dark.matches)gl.uniform3f(COL,.93,.66,.48);else gl.uniform3f(COL,.48,.18,.11);
  const k=Math.min(devicePixelRatio||1,2),w=innerWidth*k|0,h=innerHeight*k|0;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
  now=ms*.0007;gl.uniform1f(T,now);gl.uniform3fv(C,tap);gl.uniform1f(S,scrollY/innerHeight);gl.uniform1f(A,w/h);gl.uniform2f(M,mx,my);
  gl.drawArrays(gl.POINTS,0,d.length/2);
  if(!calm)requestAnimationFrame(draw);
 };
 requestAnimationFrame(draw);
}
const top=document.createElement("a");top.id="brand";top.href="index.html";top.textContent="Debargya Dinda";
const bar=document.createElement("div");bar.id="bar";document.body.append(top,bar);
addEventListener("scroll",()=>bar.style.scale=`${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)} 1`);
bar.style.scale="0 1";
if(calm)return;
// headings: letters rise on scroll, then ripple under the cursor
const seen=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("in",e.isIntersecting)));
document.querySelectorAll("h2").forEach(h=>{const t=h.textContent;h.setAttribute("aria-label",t);h.textContent="";
 [...t].forEach((ch,i)=>{const s=document.createElement("span");s.textContent=ch;s.setAttribute("aria-hidden","true");s.className="hl";s.style.animationDelay=i*25+"ms";h.append(s)});seen.observe(h)});
// cards tilt in 3D toward the cursor (also cards added later)
let last;
addEventListener("pointermove",e=>{
 const c=e.target.closest(".note,.btn");
 if(last&&last!==c)last.style.transform="";
 if(c){const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(600px) rotateY(${x*14}deg) rotateX(${-y*18}deg) translateZ(14px)`}
 last=c;
});
if(matchMedia("(pointer:fine)").matches){
 const ring=document.createElement("div");ring.id="ring";document.body.append(ring);
 let x=-99,y=-99,a=-99,b=-99;
 addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;ring.classList.toggle("big",!!e.target.closest("a"))});
 const go=()=>{a+=(x-a)*.18;b+=(y-b)*.18;ring.style.translate=`${a}px ${b}px`;requestAnimationFrame(go)};go();
}
// name rises letter by letter
const h=document.querySelector("h1");
if(h){const t=h.textContent;h.setAttribute("aria-label",t);h.textContent="";
 [...t].forEach((ch,i)=>{const s=document.createElement("span");s.textContent=ch;s.setAttribute("aria-hidden","true");s.className="ch";s.style.animationDelay=i*55+"ms";h.append(s)})}
})();
