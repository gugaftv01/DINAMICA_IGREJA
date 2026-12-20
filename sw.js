/* Dinâmica Igreja: modo offline.
   No primeiro acesso com internet o navegador guarda a página, as fontes e os arquivos do login.
   Depois o site abre sem internet no mesmo aparelho e navegador.
   O placar online (Firestore) e o login nunca são guardados aqui: só funcionam com internet. */
const CACHE="dinamica-igreja-v2";
const CORE=["./","./index.html","./manifest.webmanifest","./icon.svg"];
const EXT=/^https:\/\/(fonts\.googleapis\.com\/|fonts\.gstatic\.com\/|www\.gstatic\.com\/firebasejs\/)/;

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

/* página: tenta a internet primeiro (para pegar atualizações); se demorar ou falhar, usa a cópia guardada */
async function page(req){
  const c=await caches.open(CACHE);
  const saved=()=>c.match(req,{ignoreSearch:true}).then(r=>r||c.match("./"));
  const net=fetch(req).then(r=>{if(r&&r.ok)c.put("./",r.clone());return r});
  const slow=new Promise(res=>setTimeout(res,4000,"slow"));
  try{
    const first=await Promise.race([net,slow]);
    if(first!=="slow")return first;
    return (await saved())||await net;
  }catch(e){
    const r=await saved();if(r)return r;throw e;
  }
}
/* fontes, ícones e arquivos do login: usa a cópia guardada e atualiza por trás */
async function asset(req){
  const c=await caches.open(CACHE),hit=await c.match(req);
  const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==="opaque"))c.put(req,r.clone());return r}).catch(()=>null);
  return hit||(await net)||Response.error();
}
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(r.mode==="navigate"&&u.origin===location.origin){e.respondWith(page(r));return}
  if(u.origin===location.origin||EXT.test(r.url))e.respondWith(asset(r));
});
