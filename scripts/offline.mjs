import { readFile, writeFile, readdir } from "node:fs/promises";
const assets = (await readdir("dist/assets")).map((f) => "./assets/" + f);
const files = [
  "./",
  "./index.html",
  "./field-check.html",
  "./check-example.svg",
  ...assets,
];
const cache = "civilcalc-" + assets.join("|");
await writeFile(
  "dist/sw.js",
  `
const name=new URL(self.registration.scope).pathname+${JSON.stringify(cache)}
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(cache=>cache.addAll(${JSON.stringify(files)}))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const key of await caches.keys())if(key.startsWith(new URL(self.registration.scope).pathname+'civilcalc-')&&key!==name)await caches.delete(key)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async cache=>await cache.match(e.request,{ignoreSearch:true,ignoreVary:true})||fetch(e.request)))
})
`,
);
const html = await readFile("dist/index.html", "utf8");
const code = await readFile(
  "dist/" + assets.find((x) => x.endsWith(".js")),
  "utf8",
);
const css = await readFile(
  "dist/" + assets.find((x) => x.endsWith(".css")),
  "utf8",
);
await writeFile(
  "dist/CivilCalc-India.html",
  html
    .replace(
      /<script type="module"[^>]*><\/script>/,
      () =>
        '<script type="module">' +
        code.replaceAll("</script", "<\\/script") +
        "</script>",
    )
    .replace(
      /<link rel="stylesheet"[^>]*>/,
      () => "<style>" + css + "</style>",
    ),
);
