// 지금 코드(site/dist)를 쪽마다 찍는다 — 피그마 화면 그림용.
// 쓰는 법: (cd site/dist && python3 -m http.server 8765 &) ; node tools/shoot.js
// 쪽 목록은 tools/pages.json. 결과: tools/out/pc-이름.png, m-이름.png
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const C=JSON.parse(fs.readFileSync(path.join(__dirname,'pages.json'),'utf8'));
const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});
const L=[...C.pages.map(([n,u])=>['pc-'+n,u,C.pc]),...C.pages.filter(([n])=>C.mobilePages.includes(n)).map(([n,u])=>['m-'+n,u,C.mobile])];
(async()=>{const b=await chromium.launch();
for(const [n,u,w] of L){const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:w<500?2:1});
await p.goto(C.base+u);
await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));
await p.waitForLoadState('networkidle');
await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))));
const h=await p.evaluate(()=>document.documentElement.scrollHeight);
await p.setViewportSize({width:w,height:h});await p.waitForTimeout(700);
await p.screenshot({path:path.join(out,n+'.png')});console.log(n,h);await p.close();}
await b.close();})();
