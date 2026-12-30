// Recent uploads: longer notes and blog entries only.
(async()=>{
 const REPO="debargyadinda/debargyadinda.github.io";
 const box=document.getElementById("recentList");
 if(!box)return;
 const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 try{
  const r=await fetch(`https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`);
  if(!r.ok)throw new Error("GitHub API request failed");
  const files=(await r.json()).tree.map(f=>f.path).filter(p=>/^papers\/.+\.pdf$|^blog\/.+\.md$/i.test(p)&&!/^blog\/readme\.md$/i.test(p));
  const info=p=>{
   const [dir,name]=p.split("/"),m=name.match(/^(\d{4}-\d\d-\d\d)-?/);
   return {p,dir,date:m?m[1]:"",title:name.replace(/^\d{4}-\d\d-\d\d-?|\.(pdf|md)$/gi,"").replace(/[-_]+/g," ")||"New entry"};
  };
  const list=files.map(info).sort((a,b)=>b.date.localeCompare(a.date)||b.p.localeCompare(a.p)).slice(0,6);
  if(!list.length){box.innerHTML='<p class="quiet">No recent uploads yet.</p>';return}
  const seen=get("seen-uploads")||[];
  const fresh=list.filter(f=>!seen.includes(f.p)&&(f.date?Date.now()-new Date(f.date+"T00:00:00").getTime()<14*864e5:false));
  for(const f of list){
   const a=document.createElement("a");a.className="note"+(fresh.includes(f)?" fresh":"");
   a.href=f.dir==="blog"?"blog.html#"+encodeURIComponent(f.p.slice(5)):f.p.split("/").map(encodeURIComponent).join("/");
   const b=document.createElement("b");b.textContent=f.title;a.append(b);
   const s=document.createElement("small");s.textContent=(f.dir==="blog"?"Blog entry":"Longer note")+(f.date?" · "+new Date(f.date+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"");a.append(s);
   box.append(a);
  }
  if(!fresh.length){set("seen-uploads",list.map(f=>f.p));return}
  const go=()=>document.getElementById("recent").scrollIntoView({behavior:"smooth"});
  const bell=document.createElement("button");bell.id="bell";bell.setAttribute("aria-label",fresh.length+" new uploads");
  bell.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/></svg><b></b>';
  bell.lastChild.textContent=fresh.length;bell.onclick=go;
  const toast=document.createElement("button");toast.id="toast";toast.innerHTML="<small>New entry</small>";toast.append(fresh[0].title);toast.onclick=()=>{go();toast.remove()};
  document.body.append(bell,toast);setTimeout(()=>toast.remove(),9000);
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){set("seen-uploads",list.map(f=>f.p));io.disconnect();setTimeout(()=>{bell.remove();toast.remove()},1200)}},{threshold:.4});
  setTimeout(()=>io.observe(box),800);
 }catch(e){box.innerHTML='<p class="quiet">Recent uploads are unavailable right now.</p>'}
})();
