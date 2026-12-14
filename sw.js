const V="prumo-18.10";
const SHELL=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./icons/apple-touch-icon.png","./favicon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith("acesso.json"))return;
  const page=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html");
  e.respondWith((async()=>{
    if(page){
      try{
        const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
        const x=await fetch(r,{cache:"no-cache",signal:ctl.signal});clearTimeout(t);
        if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put("./index.html",cp))}
        return x;
      }catch(_){return await caches.match("./index.html")||new Response("Sem conexão.",{status:503})}
    }
    const hit=await caches.match(r,{ignoreSearch:true});
    const net=fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x}).catch(()=>null);
    return hit||await net||new Response("Sem conexão.",{status:503});
  })());
});
