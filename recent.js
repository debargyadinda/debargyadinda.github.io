// Recent uploads with an app style notification
(async()=>{
const REPO="debargyadinda/debargyadinda.github.io",box=document.getElementById("recentList");
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let files;
try{
 const r=await fetch(`https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`);
 if(!r.ok)throw 0;
 files=(await r.json()).tree.map(f=>f.path).filter(p=>/^(papers|daily)\/.+\.pdf$|^blog\/.+\.md$/i.test(p));
}catch(e){
 box.innerHTML='<p class="quiet">Recent uploads are unavailable right now.</p>';
 return;
}
const info=p=>{
 const [dir,name]=p.split("/"),m=name.match(/^(\d{4}-\d\d-\d\d)-?/);
 return {
  p,dir,date:m?m[1]:"",
  title:name.replace(/^\d{4}-\d\d-\d\d-?|\.(pdf|md)$/gi,"").replace(/[-_]+/g," ")||"New upload"
 };
};
const list=files.map(info).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6);
if(!list.length){
 box.innerHTML='<p class="quiet">Nothing uploaded yet.</p>';
 return;
}
const seen=get("seen");
const fresh=list.filter(f=>seen?!seen.includes(f.p):f.date&&Date.now()-new Date(f.date)<14*864e5);
for(const f of list){
 const a=document.createElement("a");
 a.className="note"+(fresh.includes(f)?" fresh":"");
 a.href=f.dir==="blog"?"blog.html#"+encodeURIComponent(f.p.slice(5)):f.p.split("/").map(encodeURIComponent).join("/");
 a.textContent=f.title;
 const s=document.createElement("small");
 s.textContent={papers:"Longer note",daily:"Daily note",blog:"Blog"}[f.dir]+(f.date?", "+new Date(f.date+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"");
 a.append(s);
 box.append(a);
}
if(!fresh.length){
 set("seen",files);
 return;
}
const go=()=>document.getElementById("recent").scrollIntoView({behavior:"smooth"});
const bell=document.createElement("button");
bell.id="bell";
bell.setAttribute("aria-label",fresh.length+" new uploads");
bell.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/></svg><b></b>';
bell.lastChild.textContent=fresh.length;
bell.onclick=go;
const toast=document.createElement("button");
toast.id="toast";
toast.innerHTML="<small>New upload</small>";
toast.append(fresh[0].title);
toast.onclick=()=>{go();toast.remove()};
document.body.append(bell,toast);
setTimeout(()=>toast.remove(),9000);
const io=new IntersectionObserver(es=>{
 if(es[0].isIntersecting){
  set("seen",files);
  io.disconnect();
  setTimeout(()=>{bell.remove();toast.remove()},1200);
 }
},{threshold:.4});
setTimeout(()=>io.observe(box),800);
})();