// 0단계: 지금 사이트(Before)를 쪽마다 PC·휴대폰으로 찍는다.
// 홈에서 두 단계까지 같은 도메인 링크를 모은다(메뉴 → 목록 → 상세). 최대 60쪽 — 넘으면 끝에 알린다.
// 쓰는 법: node tools/before.js https://지금-사이트/  → docs/before/YYYY-MM-DD(한국 날짜)/ 에 그림 + 쪽목록.json
// 느린 사이트는 오래 걸린다(쪽 15개면 몇 분) — 뒤에서 돌린다. 양식은 보내지 않는다. 로그인 쪽은 찍지 않는다. 16000px보다 긴 쪽은 잘리며, 잘린 쪽은 끝에 알린다.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const base=process.argv[2];if(!base){console.log('쓰는 법: node tools/before.js https://지금-사이트/');process.exit(1)}const MAX=60,MAXH=16000;
const day=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const out=path.join(__dirname,'..','docs','before',day);fs.mkdirSync(out,{recursive:true});
const host=new URL(base).host;
const ok=h=>{try{const u=new URL(h);return u.host===host&&!/login|logout|member/.test(u.pathname)&&!h.endsWith('#')&&!u.hash}catch{return false}};
(async()=>{const b=await chromium.launch();
const seen=new Set([base]);let frontier=[base];
for(let depth=0;depth<2&&seen.size<MAX;depth++){const next=[];
 for(const u of frontier){const p=await b.newPage();try{await p.goto(u,{waitUntil:'domcontentloaded',timeout:90000});
  const ls=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.href));
  for(const h of ls)if(ok(h)&&!seen.has(h)&&seen.size<MAX){seen.add(h);next.push(h)}}catch(e){console.log('못 엶',u)}await p.close();}
 frontier=next;}
const links=[...seen];fs.writeFileSync(path.join(out,'쪽목록.json'),JSON.stringify(links,null,1));
const cut=[];
async function shot(i,u,tag,w){const p=await b.newPage({viewport:{width:w,height:900}});
 try{await p.goto(u,{waitUntil:'domcontentloaded',timeout:90000});await p.waitForTimeout(4000);
  const h=await p.evaluate(()=>document.documentElement.scrollHeight);if(h>MAXH)cut.push(`${i}-${tag} ${h}px`);
  await p.setViewportSize({width:w,height:Math.min(h,MAXH)});await p.waitForTimeout(500);
  await p.screenshot({path:path.join(out,`${String(i).padStart(2,'0')}-${tag}.png`)});console.log(i,tag,u,h)}catch(e){console.log('못 찍음',u,e.message.slice(0,60))}await p.close();}
const jobs=[];links.forEach((u,k)=>{jobs.push([k+1,u,'pc',1440],[k+1,u,'m',390])});
for(let k=0;k<jobs.length;k+=6)await Promise.all(jobs.slice(k,k+6).map(j=>shot(...j)));  // 6장씩 함께
console.log(`쪽 ${links.length}개${links.length>=MAX?' (최대에 닿음 — 더 있을 수 있음)':''}`);if(cut.length)console.log('잘린 쪽:',cut.join(', '));
await b.close();})();
