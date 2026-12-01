# 온결 인테리어 견본 — 세 쪽을 같은 틀로 만든다. python3 build.py
NAV=[('index.html','회사 소개','#about'),('cases.html','시공 사례',''),('index.html','진행 과정','#process'),('index.html','공지','#notice')]

def scene(kind, label):
    """사진 대신 그린 공간: 벽·바닥·가구를 토큰 색 면으로. 장식 그라데이션 없이 면과 그림자 면만."""
    W,H=400,260
    wall='var(--surface-sunken)'; floor='var(--accent-bg)'; wood='var(--accent)'; dark='var(--text-primary)'; mid='var(--border-strong)'; white='var(--surface)'
    s=f'<rect width="{W}" height="{H}" style="fill:{wall}"/><polygon points="0,{H*0.68} {W},{H*0.62} {W},{H} 0,{H}" style="fill:{floor}"/>'
    if kind=='living':
        s+=f'<rect x="250" y="40" width="110" height="110" rx="4" style="fill:{white}"/><line x1="305" y1="40" x2="305" y2="150" style="stroke:{mid};stroke-width:3"/><line x1="250" y1="95" x2="360" y2="95" style="stroke:{mid};stroke-width:3"/>'
        s+=f'<rect x="40" y="140" width="190" height="56" rx="14" style="fill:{dark}"/><rect x="52" y="116" width="166" height="40" rx="12" style="fill:{dark};opacity:.85"/><rect x="40" y="196" width="10" height="16" style="fill:{dark}"/><rect x="220" y="196" width="10" height="16" style="fill:{dark}"/>'
        s+=f'<rect x="250" y="190" width="70" height="10" rx="3" style="fill:{wood}"/><rect x="258" y="200" width="6" height="22" style="fill:{wood}"/><rect x="306" y="200" width="6" height="22" style="fill:{wood}"/>'
        s+=f'<line x1="120" y1="0" x2="120" y2="62" style="stroke:{dark};stroke-width:2"/><path d="M100,62 h40 l-8,18 h-24 z" style="fill:{wood}"/>'
    elif kind=='kitchen':
        s+=f'<rect x="30" y="60" width="340" height="44" rx="4" style="fill:{white}"/>'+''.join(f'<line x1="{30+i*68}" y1="60" x2="{30+i*68}" y2="104" style="stroke:{mid};stroke-width:2"/>' for i in range(1,5))
        s+=f'<rect x="30" y="140" width="340" height="12" style="fill:{dark}"/><rect x="30" y="152" width="340" height="70" style="fill:{wood}"/>'+''.join(f'<line x1="{30+i*85}" y1="152" x2="{30+i*85}" y2="222" style="stroke:var(--accent-pressed);stroke-width:2"/>' for i in range(1,4))
        s+=f'<rect x="200" y="120" width="40" height="20" rx="3" style="fill:{mid}"/><path d="M226,120 v-16 h10" style="fill:none;stroke:{dark};stroke-width:3"/>'
    elif kind=='bath':
        s+=''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" style="stroke:{mid};stroke-width:1"/>' for y in range(30,170,28))+''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="168" style="stroke:{mid};stroke-width:1"/>' for x in range(40,400,40))
        s+=f'<rect x="40" y="140" width="200" height="60" rx="28" style="fill:{white};stroke:{mid};stroke-width:2"/><rect x="280" y="40" width="70" height="90" rx="35" style="fill:{white};stroke:{mid};stroke-width:2"/><rect x="270" y="140" width="90" height="16" rx="3" style="fill:{wood}"/>'
    elif kind=='office':
        s+=f'<rect x="30" y="40" width="90" height="120" rx="4" style="fill:{wood}"/>'+''.join(f'<rect x="38" y="{50+i*36}" width="74" height="4" style="fill:var(--accent-pressed)"/>' for i in range(3))
        s+=f'<rect x="160" y="150" width="200" height="12" rx="3" style="fill:{dark}"/><rect x="170" y="162" width="8" height="48" style="fill:{dark}"/><rect x="342" y="162" width="8" height="48" style="fill:{dark}"/><rect x="230" y="104" width="70" height="46" rx="3" style="fill:{dark}"/><rect x="236" y="110" width="58" height="34" style="fill:{mid}"/>'
    elif kind=='bedroom':
        s+=f'<rect x="60" y="120" width="250" height="80" rx="8" style="fill:{white};stroke:{mid};stroke-width:2"/><rect x="60" y="96" width="250" height="34" rx="8" style="fill:{wood}"/><rect x="80" y="128" width="70" height="22" rx="8" style="fill:{wall}"/><rect x="220" y="128" width="70" height="22" rx="8" style="fill:{wall}"/>'
        s+=f'<rect x="320" y="160" width="50" height="40" rx="3" style="fill:{wood}"/><path d="M335,160 l10,-30 l10,30z" style="fill:{dark}"/>'
    elif kind=='cafe':
        s+=f'<rect x="20" y="30" width="360" height="40" style="fill:{dark}"/>'+''.join(f'<circle cx="{70+i*85}" cy="90" r="9" style="fill:{wood}"/><line x1="{70+i*85}" y1="70" x2="{70+i*85}" y2="81" style="stroke:{dark};stroke-width:2"/>' for i in range(4))
        s+=''.join(f'<circle cx="{90+i*120}" cy="175" r="28" style="fill:{white};stroke:{mid};stroke-width:2"/><rect x="{86+i*120}" y="203" width="8" height="26" style="fill:{dark}"/>' for i in range(3))
    return f'<svg class="scene" viewBox="0 0 {W} {H}" role="img" aria-label="{label}" preserveAspectRatio="xMidYMid slice">{s}</svg>'

CASES=[('living','34평 아파트 거실','거실 · 전체 리모델링','3주','벽 하나를 터서 거실을 넓히고, 바닥을 오크 원목마루로 바꿨어요.'),
 ('kitchen','24평 주방','주방 · 부분 시공','10일','상부장을 흰색으로 바꾸고, 조리대를 ㄱ자에서 일자로 길게 폈어요.'),
 ('bath','욕실 두 곳','욕실 · 부분 시공','8일','타일을 큰 판으로 바꿔 줄눈을 줄이고, 수납장을 벽에 묻었어요.'),
 ('office','12인 사무실','사무실 · 상업 공간','4주','회의실을 유리벽으로 나누고, 벽 한 면을 서류 수납장으로 채웠어요.'),
 ('bedroom','안방과 드레스룸','침실 · 부분 시공','2주','붙박이장을 드레스룸으로 바꾸고, 침대 뒤 벽에 나무 판을 댔어요.'),
 ('cafe','20석 카페','카페 · 상업 공간','5주','긴 바 테이블과 둥근 테이블 세 개, 천장 조명을 줄 맞춰 달았어요.')]
KIND={'living':'주거','kitchen':'주거','bath':'주거','bedroom':'주거','office':'상업','cafe':'상업'}

CSS='''
<link rel="stylesheet" href="../../tokens.css"><link rel="stylesheet" href="../../components.css"><link rel="stylesheet" href="../../marketing.css"><link rel="stylesheet" href="theme-ongyeol.css">
<style>
body{margin:0;background:var(--bg);color:var(--text-primary);font-family:var(--font-sans);line-height:var(--lh-body)}
*{box-sizing:border-box}
.sample{background:var(--text-primary);color:var(--surface);font-size:var(--fs-footnote);text-align:center;padding:var(--sp-2) var(--sp-4)}
.ds-site-nav .mark{background:var(--accent)}
.ds-site-nav-cta.fill{background:var(--accent-strong);border-color:var(--accent-strong);color:var(--on-accent)}
.wrap{max-width:1040px;margin:0 auto;padding:0 var(--sp-6)}
.hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:var(--sp-8);align-items:center;padding:var(--sp-10) 0 var(--sp-12)}
.hero h1{font-size:clamp(30px,4vw,44px);line-height:1.22;letter-spacing:-1px;word-break:keep-all;margin:0 0 var(--sp-4);text-wrap:balance}
.hero p{color:var(--text-secondary);font-size:var(--fs-subhead);margin:0 0 var(--sp-6);max-width:30em}
.hero .acts{display:flex;gap:var(--sp-2);flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:0 var(--sp-5);border-radius:var(--radius-md);font-weight:var(--fw-medium);text-decoration:none;font-size:var(--fs-body);border:1px solid var(--border-strong);color:var(--text-primary);background:var(--surface)}
.btn.pri{background:var(--accent-strong);border-color:var(--accent-strong);color:var(--on-accent)}
.btn:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:none;box-shadow:var(--shadow-focus)}
.scene{display:block;width:100%;height:auto;border-radius:var(--radius-lg)}
.hero .scene{aspect-ratio:4/3;object-fit:cover}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-4);border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:var(--sp-5) 0}
.facts b{display:block;font-size:var(--fs-heading)} .facts span{color:var(--text-tertiary);font-size:var(--fs-caption)}
.sec{padding:var(--sp-12) 0}
.sec h2{font-size:clamp(24px,3.4vw,32px);letter-spacing:-.6px;margin:0 0 var(--sp-2)}
.sec .lead{color:var(--text-secondary);margin:0 0 var(--sp-6);max-width:40em}
.svc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--sp-4)}
.svc article{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:var(--sp-5)}
.svc h3{margin:0 0 var(--sp-2);font-size:var(--fs-subhead)} .svc p{margin:0;color:var(--text-secondary);font-size:var(--fs-body)}
.svc ul{margin:var(--sp-3) 0 0;padding-left:1.1em;color:var(--text-secondary);font-size:var(--fs-caption)}
.cases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--sp-5)}
.case{display:grid;gap:var(--sp-2);text-decoration:none;color:inherit}
.case .scene{aspect-ratio:4/3}
.case .tag{font-size:var(--fs-footnote);color:var(--text-tertiary)}
.case h3{margin:0;font-size:var(--fs-subhead)} .case p{margin:0;color:var(--text-secondary);font-size:var(--fs-caption)}
.more{margin-top:var(--sp-5)} .more a{color:var(--accent-strong);font-weight:var(--fw-medium)}
.ds-steps li{background:var(--surface)}
.notice{list-style:none;margin:0;padding:0;border-top:1px solid var(--border)}
.notice li{display:flex;justify-content:space-between;gap:var(--sp-4);padding:var(--sp-4) 0;border-bottom:1px solid var(--border)}
.notice time{color:var(--text-tertiary);font-size:var(--fs-caption);white-space:nowrap}
.about{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--sp-8);align-items:start}
.about dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:var(--sp-2) var(--sp-5);font-size:var(--fs-body)}
.about dt{color:var(--text-tertiary)} .about dd{margin:0}
.chips{display:flex;gap:var(--sp-2);flex-wrap:wrap;margin:0 0 var(--sp-5)}
.chips button{min-height:44px;padding:0 var(--sp-4);border-radius:var(--radius-pill);border:1px solid var(--border-strong);background:var(--surface);font:inherit;color:var(--text-secondary);cursor:pointer}
.chips button[aria-pressed="true"]{background:var(--text-primary);border-color:var(--text-primary);color:var(--surface);font-weight:var(--fw-medium)}
.form{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:var(--sp-8);align-items:start}
.field{display:grid;gap:var(--sp-1);margin-bottom:var(--sp-4)}
.field label{font-size:var(--fs-caption);font-weight:var(--fw-medium)} .field .hint{font-size:var(--fs-footnote);color:var(--text-tertiary)}
.field input,.field select,.field textarea{width:100%;min-height:48px;padding:var(--sp-2) var(--sp-3);border:1px solid var(--border-strong);border-radius:var(--radius-md);background:var(--surface);font:inherit;font-size:16px;color:var(--text-primary)}
.field textarea{min-height:110px;resize:vertical}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-3)}
.side{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:var(--sp-5)}
.side h3{margin:0 0 var(--sp-3);font-size:var(--fs-subhead)} .side p{margin:0 0 var(--sp-2);color:var(--text-secondary);font-size:var(--fs-body)}
.map{margin-top:var(--sp-4)}
.done{display:none;margin-top:var(--sp-3);padding:var(--sp-3) var(--sp-4);border-radius:var(--radius-md);background:var(--accent-bg);color:var(--accent-strong);font-size:var(--fs-caption)}
.done.on{display:block}
@media(max-width:820px){.hero,.about,.form{grid-template-columns:1fr}.svc,.cases{grid-template-columns:1fr 1fr}.hero{padding-top:var(--sp-6)}}
@media(max-width:560px){.svc,.cases,.facts{grid-template-columns:1fr}.row2{grid-template-columns:1fr}.wrap{padding:0 var(--sp-4)}}
</style>'''

def head(title):
    return f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · 온결 인테리어 (견본)</title>{CSS}</head><body>'

def nav(cur):
    items=''.join(f'<a href="{h}{a}"{" aria-current=\"page\"" if h==cur and not a else ""}>{t}</a>' for h,t,a in NAV)
    return f'''<p class="sample">이 사이트는 리플로가 만든 홈페이지 견본이에요. 회사·연락처·사례는 모두 가상이에요.</p>
<header class="ds-site-nav"><a class="brand" href="index.html"><span class="mark">온</span>온결 인테리어</a><nav aria-label="메뉴">{items}</nav><a class="ds-site-nav-cta fill" href="contact.html"{" aria-current=\"page\"" if cur=="contact.html" else ""}>견적 문의</a></header>'''

FOOT='''<footer class="ds-site-foot"><div class="ds-site-foot-in">
<div class="sf-about"><p class="sf-name">온결 인테리어 (견본)</p><p>주거·작은 상업 공간 리모델링. 상담부터 마감 점검까지 한 사람이 맡아요.</p></div>
<div><p class="sf-h">둘러보기</p><ul><li><a href="index.html#about">회사 소개</a></li><li><a href="cases.html">시공 사례</a></li><li><a href="index.html#process">진행 과정</a></li></ul></div>
<div><p class="sf-h">문의</p><ul><li><a href="contact.html">견적 문의</a></li><li><a href="index.html#notice">공지</a></li></ul></div>
<div><p class="sf-h">회사 정보 (가상)</p><p>대표 홍길동 · 사업자번호 000-00-00000<br>서울시 ○○구 견본로 12, 1층<br>평일 9:00–18:00</p></div>
</div></footer></body></html>'''

def case_card(c,href='cases.html'):
    k,t,tag,dur,desc=c
    return f'<a class="case" href="{href}">{scene(k,t)}<span class="tag">{tag} · 공사 {dur}</span><h3>{t}</h3><p>{desc}</p></a>'

home=head('홈')+nav('index.html')+f'''<main>
<section class="wrap hero"><div>
<h1>살던 집을 비우지 않고도, 바꿀 곳만 바꿔요</h1>
<p>주방 하나, 욕실 하나부터 집 전체까지. 실측하고 견적을 드린 뒤, 공사 기간과 하루 일정을 미리 정해 드려요.</p>
<div class="acts"><a class="btn pri" href="contact.html">견적 문의하기</a><a class="btn" href="cases.html">시공 사례 보기</a></div>
</div>{scene('living','오크 마루를 깐 거실 그림')}</section>
<div class="wrap"><div class="facts"><div><b>무료 실측</b><span>서울·경기 방문</span></div><div><b>공정표 미리 공유</b><span>날짜별로 무엇을 하는지</span></div><div><b>마감 후 1년 점검</b><span>문제가 생기면 다시 와요</span></div></div></div>
<section class="wrap sec" id="services"><h2>무엇을 하나요</h2><p class="lead">공사 크기에 따라 세 가지로 나눠요. 어디에 해당하는지 모르시면 문의에서 같이 정해요.</p>
<div class="svc">
<article><h3>부분 시공</h3><p>주방·욕실·방 하나처럼 한 곳만 바꿔요.</p><ul><li>공사 1~2주</li><li>살면서 공사 가능</li></ul></article>
<article><h3>전체 리모델링</h3><p>바닥·벽·전기·설비까지 집 전체를 바꿔요.</p><ul><li>공사 3~6주</li><li>이사 전 공사를 권해요</li></ul></article>
<article><h3>작은 상업 공간</h3><p>사무실·카페·작은 가게를 꾸며요.</p><ul><li>영업 일정에 맞춰 야간 공사 가능</li><li>간판·조명 업체와 일정 조율</li></ul></article>
</div></section>
<section class="wrap sec"><h2>최근 시공 사례</h2><p class="lead">공간마다 무엇을 바꿨는지 한 줄로 적었어요.</p>
<div class="cases">{''.join(case_card(c) for c in CASES[:3])}</div><p class="more"><a href="cases.html">사례 {len(CASES)}개 모두 보기 ›</a></p></section>
<section class="wrap sec" id="process"><h2>진행 과정</h2><p class="lead">문의부터 입주까지 세 단계예요. 단계마다 무엇을 받는지 미리 알려 드려요.</p>
<ol class="ds-steps"><li><b>상담과 실측</b><span>문의 후 3일 안에 방문해 치수를 재고, 원하는 것을 들어요.</span></li><li><b>견적과 공정표</b><span>항목별 견적과 날짜별 공정표를 함께 드려요. 바꾸고 싶은 곳은 이때 고쳐요.</span></li><li><b>공사와 마감 점검</b><span>매일 저녁 사진으로 진행을 알려 드리고, 마감 날 같이 둘러봐요.</span></li></ol></section>
<section class="wrap sec" id="about"><div class="about"><div><h2>회사 소개</h2><p class="lead">온결은 「결」을 살린다는 뜻이에요. 나무·돌·빛의 결을 그대로 두고, 필요한 만큼만 손대요.</p></div>
<dl><dt>하는 일</dt><dd>주거 리모델링, 작은 상업 공간</dd><dt>다니는 곳</dt><dd>서울·경기 (그 밖은 문의)</dd><dt>상담 시간</dt><dd>평일 9시~18시, 토요일 실측만</dd><dt>사무실</dt><dd>서울시 ○○구 견본로 12, 1층 (가상)</dd></dl></div></section>
<section class="wrap sec" id="notice"><h2>공지</h2>
<ul class="notice"><li><span>연말 실측 예약은 12월 20일까지 받아요</span><time datetime="2026-12-01">12월 1일</time></li><li><span>겨울철 공사 안내 — 바닥 난방 공사는 하루 더 걸려요</span><time datetime="2026-11-20">11월 20일</time></li><li><span>홈페이지를 새로 열었어요</span><time datetime="2026-11-03">11월 3일</time></li></ul></section>
<section class="ds-cta-band"><h2>우리 집도 바꿀 수 있을까요?</h2><p>평수와 바꾸고 싶은 곳만 적어 주시면, 실측 날짜를 잡아 연락드려요.</p><a class="btn pri" href="contact.html">견적 문의하기</a></section>
</main>'''+FOOT

cases=head('시공 사례')+nav('cases.html')+f'''<main class="wrap sec"><h1 style="font-size:clamp(28px,4vw,40px);margin:0 0 var(--sp-2)">시공 사례</h1><p class="lead">공간 종류로 골라 보세요. 사진 대신 그린 그림이에요(견본).</p>
<div class="chips" role="group" aria-label="공간 종류"><button aria-pressed="true" data-k="all">전체 {len(CASES)}</button><button aria-pressed="false" data-k="주거">주거 {sum(KIND[c[0]]=="주거" for c in CASES)}</button><button aria-pressed="false" data-k="상업">상업 {sum(KIND[c[0]]=="상업" for c in CASES)}</button></div>
<div class="cases" id="list">{''.join(f'<div data-k="{KIND[c[0]]}">'+case_card(c,'contact.html')+'</div>' for c in CASES)}</div>
<p class="more">비슷한 공사를 생각하고 계신가요? <a href="contact.html">견적 문의하기 ›</a></p></main>
<script>{{const bs=[...document.querySelectorAll('.chips button')],its=[...document.querySelectorAll('#list > div')];
bs.forEach(b=>b.onclick=()=>{{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));its.forEach(i=>i.hidden=!(b.dataset.k==='all'||i.dataset.k===b.dataset.k))}})}}</script>'''+FOOT

contact=head('견적 문의')+nav('contact.html')+f'''<main class="wrap sec"><h1 style="font-size:clamp(28px,4vw,40px);margin:0 0 var(--sp-2)">견적 문의</h1><p class="lead">아는 것만 적어 주세요. 모르는 칸은 비워 두셔도 실측 때 같이 정해요.</p>
<div class="form"><form id="f" novalidate>
<div class="row2"><div class="field"><label for="kind">공간 종류</label><select id="kind"><option>아파트</option><option>주택</option><option>사무실</option><option>카페·가게</option></select></div>
<div class="field"><label for="size">평수</label><input id="size" inputmode="numeric" placeholder="예: 34"><span class="hint">모르시면 비워 두세요</span></div></div>
<div class="field"><label for="where">바꾸고 싶은 곳</label><input id="where" placeholder="예: 주방, 욕실 하나"></div>
<div class="row2"><div class="field"><label for="budget">생각하는 예산</label><select id="budget"><option>아직 모르겠어요</option><option>1천만 원 아래</option><option>1천~3천만 원</option><option>3천만 원 넘게</option></select></div>
<div class="field"><label for="when">희망 시기</label><select id="when"><option>정해지지 않았어요</option><option>한 달 안</option><option>세 달 안</option><option>그 뒤</option></select></div></div>
<div class="row2"><div class="field"><label for="name">이름</label><input id="name" autocomplete="name"></div><div class="field"><label for="tel">연락처</label><input id="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000"></div></div>
<div class="field"><label for="memo">더 알려 주실 것</label><textarea id="memo" placeholder="예: 반려견이 있어요, 주말에만 집에 사람이 있어요"></textarea></div>
<button class="btn pri" type="submit">문의 보내기</button>
<p class="done" id="done" role="status">견본이라 실제로 보내지지 않아요. 실제 사이트에서는 담당자에게 바로 전달되고, 하루 안에 연락드려요.</p>
</form>
<aside class="side"><h3>오시는 길 (가상)</h3><p>서울시 ○○구 견본로 12, 1층</p><p>평일 9시~18시 · 토요일은 실측만</p><p>전화 02-000-0000 (견본)</p>
<svg class="map" viewBox="0 0 300 180" role="img" aria-label="사무실 위치 약도"><rect width="300" height="180" rx="12" style="fill:var(--surface-sunken)"/><rect x="0" y="80" width="300" height="22" style="fill:var(--surface)"/><rect x="140" y="0" width="22" height="180" style="fill:var(--surface)"/><rect x="176" y="40" width="60" height="30" rx="4" style="fill:var(--accent)"/><text x="206" y="60" text-anchor="middle" style="fill:var(--on-accent);font-size:12px">온결</text><text x="20" y="96" style="fill:var(--text-tertiary);font-size:11px">견본로</text><text x="168" y="130" style="fill:var(--text-tertiary);font-size:11px">○○역 3번 출구 →</text></svg>
</aside></div></main>
<script>{{const f=document.getElementById('f'),d=document.getElementById('done');f.addEventListener('submit',e=>{{e.preventDefault();d.classList.add('on');d.focus&&d.focus()}})}}</script>'''+FOOT

for n,h in [('index.html',home),('cases.html',cases),('contact.html',contact)]: open(n,'w',encoding='utf-8').write(h)
print('ok')
