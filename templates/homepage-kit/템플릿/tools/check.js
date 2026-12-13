// 화면 확인: 누르는 자리, 가로 넘침, tel/sms 링크, 이미지 alt, 제목·설명, 화면 오류, 글자 대비 최저값, 무게, 열리는 시간.
// 쓰는 법:
//   node tools/check.js http://localhost:8765/ [/about/ ...]        주소 하나 + 쪽 경로들
//   node tools/check.js --list docs/before/YYYY-MM-DD/쪽목록.json     before.js가 만든 목록(전체 주소 배열)을 통째로
// 결과는 화면에 한 줄씩 + tools/out/check-YYYY-MM-DD.jsonl 에 덧붙인다(0단계 숫자는 이 파일을 docs/before/ 날짜 폴더로 옮겨 둔다).
// 누르는 자리는 두 가지로 센다: small44 = 가로나 세로가 44px 미만(DS 기준), small24 = 가로나 세로가 24px 미만(WCAG 최저선).
// 열리는 시간(loadMs)은 세 번 재서 가운데 값, 무게(kb)는 첫 번(캐시 없음) 값. 「연락까지 누르는 횟수」와 채운 단추 수는 눈으로 세서 적는다.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
let urls=[];const av=process.argv.slice(2);
if(av[0]==='--list'){urls=JSON.parse(fs.readFileSync(av[1],'utf8')).map(x=>Array.isArray(x)?x[1]:x);}
else{const base=av[0]||'http://localhost:8765/';const ps=av.slice(1);if(!ps.length)ps.push('');urls=ps.map(u=>new URL(u,base).href);}
const day=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const outDir=path.join(__dirname,'out');fs.mkdirSync(outDir,{recursive:true});const outFile=path.join(outDir,`check-${day}.jsonl`);
(async()=>{const b=await chromium.launch();
for(const href of urls)for(const w of [1440,390]){const times=[];let bytes=0,p,errs=[];
for(let k=0;k<3;k++){const ctx=await b.newContext({viewport:{width:w,height:900}});p=await ctx.newPage();errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,80)));
 const t0=Date.now();await p.goto(href,{waitUntil:'load',timeout:90000});times.push(Date.now()-t0);
 if(k===0)bytes=await p.evaluate(()=>performance.getEntriesByType('resource').reduce((s,e)=>s+(e.transferSize||0),0)+(performance.getEntriesByType('navigation')[0]?.transferSize||0));
 if(k<2)await ctx.close();}
times.sort((a,b)=>a-b);const load=times[1];await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{
 const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const [r,g,b,a]=m.map(Number);if(a===0)return null;return [r,g,b].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)};
 const bgOf=el=>{for(let e=el;e;e=e.parentElement){const cs=getComputedStyle(e);if(cs.backgroundImage!=='none')return 'img';const l=lum(cs.backgroundColor);if(l!==null)return l}return 1};
 let minC=99,minAt='';
 for(const el of document.querySelectorAll('body *')){if(!el.childNodes.length||![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
  const r=el.getBoundingClientRect();if(!r.width||!r.height)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.opacity==='0')continue;
  const fg=lum(cs.color),bg=bgOf(el);if(fg===null||bg==='img')continue;const c=(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05);
  if(c<minC){minC=c;minAt=el.tagName+' '+el.textContent.trim().slice(0,20)}}
 const tg=[...document.querySelectorAll('a,button,input,select,textarea,[role=button]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&getComputedStyle(e).visibility!=='hidden'});
 const nm=e=>(e.innerText||e.getAttribute('aria-label')||e.tagName).trim().slice(0,15);const sz=e=>e.getBoundingClientRect();
 const s44=tg.filter(e=>{const r=sz(e);return r.width<44||r.height<44}),s24=tg.filter(e=>{const r=sz(e);return r.width<24||r.height<24});
 return {title:document.title,desc:(document.querySelector('meta[name=description]')||{}).content||'(없음)',
  overflow:document.documentElement.scrollWidth>innerWidth,tel:document.querySelectorAll('a[href^="tel:"]').length,sms:document.querySelectorAll('a[href^="sms:"]').length,
  imgs:document.images.length,noAlt:[...document.images].filter(i=>!i.hasAttribute('alt')).length,scripts:document.scripts.length,
  targets:tg.length,small44:s44.length,small24:s24.length,small24Ex:s24.slice(0,5).map(nm),small44Ex:s44.slice(0,5).map(nm),minContrast:+minC.toFixed(2),minAt}});
const line=JSON.stringify({at:new Date().toISOString(),page:href,w,loadMs:load,kb:Math.round(bytes/1024),...r,errors:errs});console.log(line);fs.appendFileSync(outFile,line+'\n');await p.context().close();}
await b.close();console.error('저장:',outFile);})();
