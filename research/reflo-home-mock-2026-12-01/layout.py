# 리플로 홈 뼈대 레이아웃 (구조만). python3 layout.py
import re
tok=open('/home/user/design-system/tokens.css',encoding='utf-8').read(); tok=re.sub(r'@import url\([^)]*\);','',tok)
S=[ # (번호, 이름, 무엇을 하는 자리, 어디서 빌린 구조, 조사할 케이스, 모양)
 ('01','첫 화면','누구의 무슨 일을 줄이는지 한 문장 + 버튼 둘 + 실제 화면 하나','랩스튜디오(질문형 머리말) · Planet(큰 글자) · Handy(실제 화면)','케이스 1 · 첫 화면','hero'),
 ('02','고르는 입구','「어떤 일이 필요하세요?」 — 카드 4~5개에서 내 상황을 고르면 맞는 곳으로','인크루트웍스(솔루션 고르기) · 지금 리플로의 「이런 순간」','케이스 2 · 고르는 입구','cards5'),
 ('03','하는 일 — 장면 셋','일마다 글 + 실제 화면을 좌우로 번갈아. 장면마다 바로 가기 하나','인크루트웍스(좌우 번갈이) · 호호컴퍼니(질문 → 장면)','케이스 3 · 서비스 소개 장면','zig'),
 ('04','맡지 않는 일','못 하는 것을 먼저 말하는 진한 띠. 세 줄','AI최적화랩(「못 하는 것부터」)','케이스 4 · 범위 밝히기','band'),
 ('05','만든 것 — 사례 카드','큰 카드 2~4개. 카드마다 그림 + 한 줄 + 숫자 하나. 누르면 사례 상세','CLOVA(Use Case 2×2) · SAIGE(탭으로 바꿔 보기)','케이스 5 · 사례 카드와 사례 상세','grid2'),
 ('06','걱정을 덜어 주는 것','후기 대신: 범위를 먼저 정함 · 파일이 밖으로 안 나감 · 관리 기록 공개. 큰 칸 하나 + 작은 칸 셋','랩스튜디오(「안전한 시스템」 묶음)','케이스 6 · 후기 없이 믿음 주기','bento'),
 ('07','진행 단계','문의 → 답 → 범위 정하기 → 만들기 → 매달 굴리기','랩스튜디오 · 조사한 12곳 중 8곳','케이스 7 · 진행 단계','steps'),
 ('08','맡기는 방법','세 칸: 한 번 정리 / 만들기 / 매달 관리. 들어가는 것 · 빠지는 것 · 값','랩스튜디오(가격 3칸) · Studio C(관리 플랜 표)','케이스 8 · 값과 관리 플랜 (값은 사용자가 정함)','cards3'),
 ('09','글과 관리 기록','최근 글 3~4개 카드 + 관리 기록으로 가는 줄','SAIGE · CLOVA(블로그 카드 줄)','케이스 9 · 글 목록','cards4'),
 ('10','자주 묻는 것','접었다 펴는 질문 4~6개','조사한 12곳 중 6곳','케이스 10 · 자주 묻는 것','faq'),
 ('11','문의','큰 문장 하나 + 버튼. 메일 주소를 글자로도','다섯 곳 모두 · 조사한 12곳 모두','케이스 11 · 문의로 이어지는 길','cta'),
]
def box(h='',cls='',style=''): return f'<div class="bx {cls}" style="{style}">{h}</div>'
L=lambda n,w='70%': ''.join(f'<i class="ln" style="width:{w if k==0 else "92%" if k<n-1 else "55%"}"></i>' for k in range(n))
def shape(k):
    if k=='hero': return f'<div class="g2"><div>{L(1,"85%")}<i class="ln big"></i><i class="ln big" style="width:60%"></i>{L(2)}<div class="row"><b class="btn p"></b><b class="btn"></b></div></div>{box("실제 화면","pic","aspect-ratio:16/10")}</div>'
    if k=='cards5': return '<div class="g5">'+''.join(box(L(2),'','min-height:96px') for _ in range(5))+'</div>'
    if k=='zig': return ''.join(f'<div class="g2 {"flip" if i%2 else ""}"><div>{L(1,"40%")}<i class="ln big" style="width:75%"></i>{L(2)}<b class="lk"></b></div>{box("화면 "+str(i+1),"pic","aspect-ratio:16/9")}</div>' for i in range(3))
    if k=='band': return '<div class="dark"><i class="ln big inv" style="width:45%"></i><div class="g3">'+''.join(f'<div class="inv">{L(2)}</div>' for _ in range(3))+'</div></div>'
    if k=='grid2': return '<div class="tabs"><b class="on"></b><b></b><b></b></div><div class="g2x">'+''.join(box(f'<div class="bx pic" style="aspect-ratio:16/9">그림</div><i class="ln" style="width:35%"></i><i class="ln big" style="width:50%"></i>{L(1,"80%")}','card') for _ in range(4))+'</div>'
    if k=='bento': return f'<div class="bento">{box(L(1,"50%")+"<i class=\"ln big\" style=\"width:40%\"></i>"+L(2),"fill","grid-row:span 3")}'+''.join(box(L(2),'','min-height:70px') for _ in range(3))+'</div>'
    if k=='steps': return '<div class="g5">'+''.join(box(f'<span class="no">{i+1}</span>'+L(2),'','min-height:90px') for i in range(5))+'</div>'
    if k=='cards3': return '<div class="g3">'+''.join(box(f'{L(1,"45%")}<i class="ln big" style="width:55%"></i>{L(4)}<b class="btn {"p" if i==1 else ""}"></b>','card','min-height:230px') for i in range(3))+'</div>'
    if k=='cards4': return '<div class="g4">'+''.join(box(f'<div class="bx pic" style="aspect-ratio:4/3">그림</div>{L(2)}','card') for _ in range(4))+'</div><i class="ln" style="width:30%;margin-top:14px"></i>'
    if k=='faq': return ''.join(f'<div class="q"><i class="ln" style="width:{w}"></i><span>＋</span></div>' for w in ('42%','55%','38%','48%'))
    if k=='cta': return '<div class="cta"><i class="ln big" style="width:52%;margin:0 auto 14px"></i><i class="ln" style="width:36%;margin:0 auto 18px"></i><b class="btn p" style="margin:0 auto"></b></div>'
secs=''.join(f'''<section class="s"><aside><span class="n">{n}</span><h2>{t}</h2><p>{d}</p><dl><dt>빌린 구조</dt><dd>{src}</dd><dt>나중에 조사</dt><dd class="case">{case}</dd></dl></aside><div class="wf">{shape(k)}</div></section>''' for n,t,d,src,case,k in S)
html=f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>리플로 홈 뼈대 레이아웃</title><style>{tok}
body{{margin:0;background:var(--bg);color:var(--text-primary);font-family:var(--font-sans);line-height:var(--lh-body);word-break:keep-all}} *{{box-sizing:border-box}}
.top{{max-width:1200px;margin:0 auto;padding:var(--sp-8) var(--sp-6) var(--sp-4)}} .top h1{{font-size:var(--fs-display);margin:0 0 var(--sp-2)}} .top p{{color:var(--text-secondary);margin:0;max-width:46em}} .top a{{color:var(--accent-strong)}}
.nav{{max-width:1200px;margin:var(--sp-4) auto 0;padding:0 var(--sp-6)}} .nav div{{display:flex;gap:var(--sp-5);align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);padding:var(--sp-3) var(--sp-4);font-size:var(--fs-caption);color:var(--text-secondary)}} .nav b{{color:var(--text-primary);margin-right:auto}} .nav em{{font-style:normal;border:1px solid var(--border-strong);border-radius:var(--radius-pill);padding:var(--sp-1) var(--sp-3);color:var(--text-primary)}}
.s{{max-width:1200px;margin:0 auto;padding:var(--sp-6);display:grid;grid-template-columns:280px minmax(0,1fr);gap:var(--sp-6);border-top:1px solid var(--border)}}
aside .n{{font-family:var(--font-mono);font-size:var(--fs-caption);color:var(--text-tertiary)}} aside h2{{margin:0 0 var(--sp-2);font-size:var(--fs-heading)}} aside p{{margin:0 0 var(--sp-3);font-size:var(--fs-caption);color:var(--text-secondary)}}
aside dl{{margin:0;font-size:var(--fs-footnote)}} aside dt{{color:var(--text-tertiary);margin-top:var(--sp-2)}} aside dd{{margin:0;color:var(--text-secondary)}} aside dd.case{{display:inline-block;margin-top:var(--sp-1);padding:var(--sp-1) var(--sp-3);border-radius:var(--radius-pill);background:var(--accent-bg);color:var(--accent-strong);font-weight:var(--fw-medium)}}
.wf{{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:var(--sp-5);display:grid;gap:var(--sp-5)}}
.bx{{border:1px solid var(--border-strong);border-radius:var(--radius-md);padding:var(--sp-3);display:grid;gap:8px;align-content:start;min-width:0}} .bx.pic{{background:var(--surface-sunken);place-items:center;align-content:center;color:var(--text-tertiary);font-size:var(--fs-footnote);border-style:dashed}} .bx.fill{{background:var(--surface-sunken)}}
.ln{{display:block;height:8px;border-radius:4px;background:var(--border-strong);margin:0 0 8px}} .ln.big{{height:18px;background:var(--text-tertiary)}} .ln.inv,.inv .ln{{background:var(--surface);opacity:.75}}
.btn{{display:block;width:104px;height:34px;border-radius:var(--radius-md);border:1px solid var(--border-strong)}} .btn.p{{background:var(--accent-strong);border-color:var(--accent-strong)}} .lk{{display:block;width:120px;height:8px;border-radius:4px;background:var(--accent)}}
.row{{display:flex;gap:8px;margin-top:8px}} .g2{{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-5);align-items:center}} .g2.flip>div:first-child{{order:2}}
.g2x{{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-3)}} .g3{{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-3)}} .g4{{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--sp-3)}} .g5{{display:grid;grid-template-columns:repeat(5,1fr);gap:var(--sp-2)}}
.dark{{background:var(--text-primary);border-radius:var(--radius-md);padding:var(--sp-5);display:grid;gap:var(--sp-4)}}
.tabs{{display:flex;gap:8px}} .tabs b{{width:74px;height:28px;border-radius:var(--radius-pill);border:1px solid var(--border-strong)}} .tabs b.on{{background:var(--text-primary);border-color:var(--text-primary)}}
.bento{{display:grid;grid-template-columns:1.2fr 1fr;gap:var(--sp-3)}} .no{{font-family:var(--font-mono);font-size:var(--fs-footnote);color:var(--text-tertiary)}}
.q{{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding:var(--sp-3) 0;color:var(--text-tertiary)}} .q .ln{{margin:0}}
.cta{{background:var(--surface-sunken);border-radius:var(--radius-md);padding:var(--sp-8) var(--sp-5)}}
@media(max-width:820px){{.s{{grid-template-columns:1fr}}.g5{{grid-template-columns:1fr 1fr}}.g4{{grid-template-columns:1fr 1fr}}.g2,.g2x,.g3,.bento{{grid-template-columns:1fr}}.g2.flip>div:first-child{{order:0}}}}
</style></head><body>
<div class="top"><h1>리플로 홈 뼈대 레이아웃</h1><p>구조만 잡은 그림이에요. 글과 그림은 비워 두고, 섹션 순서와 배치만 정했어요. 섹션마다 어디서 구조를 빌렸는지와 나중에 따로 조사할 케이스를 적었어요. 내용을 채운 앞선 시안: <a href="a.html">A</a> · <a href="b.html">B</a></p></div>
<div class="nav"><div><b>리플로</b><span>무료 도구</span><span>만든 것</span><span>맡기는 방법</span><span>관리 기록</span><em>맡기기 문의</em></div></div>
{secs}</body></html>'''
open('layout.html','w',encoding='utf-8').write(html); print('ok')
