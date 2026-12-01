# 리플로 홈 시안 둘. python3 build.py — 사이트의 CSS(토큰·테마·마케팅·site.css)를 안에 넣어 혼자 열리게 만든다.
import re
SITE='/home/user/claudesetting/docs/사이트/'
css=''
for f in ['tokens.css','themes/reflo.css','marketing.css','site.css']: css+='\n'+open(SITE+f,encoding='utf-8').read()
imp=''.join(re.findall(r'@import url\([^)]*\);',css)); css=re.sub(r'@import url\([^)]*\);','',css)
COMMON='''
body{margin:0;background:var(--bg);color:var(--text-primary);font-family:var(--font-sans);line-height:var(--lh-body);word-break:keep-all}
*{box-sizing:border-box} img{max-width:100%;display:block}
.mocknote{background:var(--text-primary);color:var(--surface);font-size:var(--fs-footnote);text-align:center;padding:var(--sp-2) var(--sp-4)}
.mocknote a{color:inherit}
.w{max-width:1040px;margin:0 auto;padding:0 var(--sp-6)}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:0 var(--sp-5);border-radius:var(--radius-md);font-weight:var(--fw-medium);text-decoration:none;border:1px solid var(--border-strong);color:var(--text-primary);background:var(--surface)}
.btn.pri{background:var(--accent-strong);border-color:var(--accent-strong);color:var(--on-accent)}
.shot{border:1px solid var(--border-strong);border-radius:var(--radius-lg);background:var(--surface);overflow:hidden}
.todo{border:1px dashed var(--border-strong);border-radius:var(--radius-md);padding:var(--sp-3) var(--sp-4);color:var(--text-tertiary);font-size:var(--fs-caption);background:var(--surface-sunken)}
.sec{padding:var(--sp-12) 0} .sec h2{font-size:clamp(24px,3.4vw,32px);letter-spacing:-.6px;margin:0 0 var(--sp-2)} .sec .lead{color:var(--text-secondary);margin:0 0 var(--sp-6);max-width:40em}
.num{font-variant-numeric:tabular-nums}
@media(max-width:560px){.w{padding:0 var(--sp-4)}}
'''
NAV='''<header class="ds-site-nav"><a class="brand" href="#"><span class="mark">R</span>리플로</a><nav aria-label="메뉴"><a href="#">무료 도구</a><a href="#">만든 것</a><a href="#">관리 기록</a></nav><a class="ds-site-nav-cta" href="#contact">맡기기 문의</a></header>'''
FOOT='''<footer class="ds-site-foot"><div class="ds-site-foot-in"><div class="sf-about"><p class="sf-name">리플로 Reflo</p><p>작은 회사의 업무 양식과 반복 업무를 정리해요. 사업자등록을 한 개인사업자가 운영해요.</p></div><div><p class="sf-h">둘러보기</p><ul><li><a href="#">무료 도구</a></li><li><a href="#">만든 것</a></li><li><a href="#">사이트 관리 기록</a></li></ul></div><div><p class="sf-h">운영 노트</p><ul><li><a href="#">블로그</a></li><li><a href="#">인스타그램</a></li></ul></div><div><p class="sf-h">문의</p><ul><li><a href="#contact">맡기기 문의</a></li><li><a href="#">reflo2026@naver.com</a></li></ul></div></div></footer>'''
def page(title,note,style,body):
    return f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>{imp}{css}{COMMON}{style}</style></head><body><p class="mocknote">{note}</p>{NAV}<main>{body}</main>{FOOT}</body></html>'
SCOPE='''<div class="ds-scope"><div class="ds-scope-item"><h3>✓ 맡는 일</h3><ul><li>시스템·계정·맡긴 업체·반복 업무를 한 장으로 정리</li><li>되풀이되는 일의 자동화 (검산, 정기 보고, 안내 메일)</li><li>업체에 무엇을 요청할지 정리하고 결과 확인</li><li>매달 최신으로 유지</li></ul></div><div class="ds-scope-item is-dont"><h3>– 맡지 않는 일</h3><ul><li>인사·급여·세무</li><li>남이 만든 시스템의 장애를 직접 고치기</li><li>비밀번호를 받아 보관하기</li></ul></div></div>'''
STEPS='''<ol class="ds-steps st4"><li><b>하는 일을 한두 줄 적어 보내요</b><span>파일은 없어도 돼요. 붙이실 때는 개인정보를 가리고 보내 주세요.</span></li><li><b>되는지와 범위를 먼저 답해요</b><span>검토는 무료예요. 안 되는 일은 안 된다고 말씀드려요.</span></li><li><b>범위를 같이 정한 뒤에 만들어요</b><span>정하지 않은 일을 먼저 시작하지 않아요.</span></li><li><b>그 뒤로는 매달 굴려요</b><span>바뀐 것을 반영해 매달 최신으로 유지해요.</span></li></ol>'''

# ---------- 시안 A: 정석 사업자형 (XRAY · Studio C · sbw) ----------
A_CSS='''
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:var(--sp-8);align-items:center;padding:var(--sp-10) 0}
.hero h1{font-size:clamp(30px,4.2vw,46px);line-height:1.2;letter-spacing:-1px;margin:0 0 var(--sp-4)}
.hero p{color:var(--text-secondary);font-size:var(--fs-subhead);margin:0 0 var(--sp-5)}
.acts{display:flex;gap:var(--sp-2);flex-wrap:wrap} .fine{font-size:var(--fs-caption);color:var(--text-tertiary);margin-top:var(--sp-3)}
.moments{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--sp-3)}
.moments a{display:grid;gap:var(--sp-2);padding:var(--sp-4);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);text-decoration:none;color:inherit}
.moments b{font-weight:var(--fw-medium)} .moments span{font-size:var(--fs-caption);color:var(--text-tertiary)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4);margin-bottom:var(--sp-5)}
.two article{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:var(--sp-5)}
.two h3{margin:0 0 var(--sp-2);font-size:var(--fs-heading)} .two p{margin:0;color:var(--text-secondary)} .two .k{font-size:var(--fs-caption);color:var(--accent-strong);font-weight:var(--fw-medium)}
.cases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--sp-4)}
.case{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;display:grid;grid-template-rows:180px auto}
.case .pic{background:var(--surface-sunken);overflow:hidden;border-bottom:1px solid var(--border)} .case .pic img{width:100%;height:100%;object-fit:cover;object-position:top}
.case .b{padding:var(--sp-4);display:grid;gap:var(--sp-2)} .case .tag{font-size:var(--fs-footnote);color:var(--text-tertiary)} .case h3{margin:0;font-size:var(--fs-subhead)}
.case .big{font-size:var(--fs-title);font-weight:var(--fw-bold);letter-spacing:-.4px} .case .big small{font-size:var(--fs-caption);font-weight:var(--fw-regular);color:var(--text-tertiary);margin-left:var(--sp-1)}
.case p{margin:0;font-size:var(--fs-caption);color:var(--text-secondary)}
.why{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-8)} .why p{color:var(--text-secondary);margin:0 0 var(--sp-3)}
.ds-steps.st4{grid-template-columns:repeat(4,1fr)}
.plan{width:100%;border-collapse:collapse;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;font-size:var(--fs-caption)}
.plan th,.plan td{padding:var(--sp-3) var(--sp-4);text-align:left;border-top:1px solid var(--border)} .plan thead th{border-top:0;background:var(--surface-sunken);color:var(--text-tertiary);font-weight:var(--fw-medium)}
.faq details{border-top:1px solid var(--border);padding:var(--sp-4) 0} .faq summary{font-weight:var(--fw-medium);cursor:pointer} .faq p{margin:var(--sp-2) 0 0;color:var(--text-secondary)}
@media(max-width:820px){.hero,.why,.two{grid-template-columns:1fr}.moments,.cases{grid-template-columns:1fr 1fr}.ds-steps.st4{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.moments,.cases,.ds-steps.st4{grid-template-columns:1fr}}
'''
A=f'''
<section class="w hero"><div><h1>사람 하나 빠져도 안쪽 일이 돌아가게</h1><p>한 사람이 여러 일을 맡고 있는 회사에서 자주 끊기는 곳을 정리해요. 사장님은 영업에 집중하시도록.</p>
<div class="acts"><a class="btn pri" href="#contact">내 파일, 자동화될까 · 검토는 무료</a><a class="btn" href="#">무료 도구 써 보기</a></div><p class="fine">가입·구독 없이 쓰고, 파일은 회사 밖으로 나가지 않아요</p></div>
<div class="shot"><img src="img/hero-weekly.jpg" alt="팀 업무 화면. 예시 데이터"></div></section>
<section class="w sec"><h2>이런 순간, 있으셨죠</h2><p class="lead">누르면 그 순간에 바로 쓸 수 있는 것으로 가요</p>
<div class="moments"><a href="#"><b>직원이 갑자기 그만뒀는데 관리자 계정을 아무도 몰라요</b><span>업무 인수인계서 양식 · 엑셀</span></a><a href="#"><b>못 끝낸 일이 몇 주째 밀리는지 안 보여요</b><span>팀 업무 화면 · 바로 써 보기</span></a><a href="#"><b>매주 손으로 만드는 이 파일, 자동화될까요?</b><span>내 파일, 자동화될까 · 검토는 무료</span></a><a href="#"><b>여러 곳에서 온 파일을 합쳤더니 합계가 안 맞아요</b><span>엑셀 파일 합치기</span></a></div></section>
<section class="w sec"><h2>안쪽 일을 맡기고 싶으시다면</h2><p class="lead">무엇이 어디에 있는지 적어 두는 것부터 해요. 되풀이되는 일은 자동으로, 그 뒤로는 매달 굴려요.</p>
<div class="two"><article><span class="k">만들기</span><h3>정리하고, 자동으로</h3><p>시스템·계정·반복 업무를 한 장으로 정리하고, 되풀이되는 일(검산, 정기 보고, 안내 메일)을 자동화해요. 직원이 쓰는 화면까지 만들어요.</p></article><article><span class="k">계속 돌보기</span><h3>매달 최신으로</h3><p>만든 뒤가 더 길어요. 바뀐 것을 반영하고, 화면과 사이트를 같은 기준으로 재서 관리해요. 무엇을 고쳤는지는 기록으로 남겨요.</p></article></div>{SCOPE}</section>
<section class="w sec"><h2>만든 것</h2><p class="lead">예시 자료로 직접 돌려 보실 수 있어요. 숫자는 고친 뒤에 재서 확인한 값이에요.</p>
<div class="cases">
<article class="case"><div class="pic"><img src="img/weekly-screen.jpg" alt="팀 업무 화면"></div><div class="b"><span class="tag">사내 도구 · 체험판</span><h3>팀 업무 화면</h3><div class="big">몇 주째<small>밀린 일이 보여요</small></div><p>주간 보고 양식을 그대로 열어, 못 끝낸 일이 몇 주째인지 보여 줘요.</p></div></article>
<article class="case"><div class="pic"><img src="img/ledger-after.webp" alt="가계부 홈 화면. 체험판 데이터"></div><div class="b"><span class="tag">화면 개편 · 개인 프로젝트</span><h3>가계부 — 「숫자가 많아 눈에 안 들어온다」</h3><div class="big num">3.3 → 1.9<small>화면 · 숫자 76 → 37개</small></div><p>의견을 듣고, 다른 앱을 조사하고, 홈을 핵심만 남겨 다시 짰어요.</p></div></article>
<article class="case"><div class="pic"><img src="img/1125-home-after.webp" alt="이 사이트 첫 화면"></div><div class="b"><span class="tag">사이트 관리 · 이 사이트</span><h3>리플로 사이트 관리 기록</h3><div class="big num">17쪽<small>배포 전마다 재서 확인</small></div><p>글자 대비, 누르는 크기, 줄 길이를 숫자로 재고 고친 것을 전후 그림으로 남겨요.</p></div></article>
</div></section>
<section class="w sec"><div class="why"><div><h2>운영해 본 사람이 정리해요</h2><p>서비스 운영 일을 하고 있어요. 문의를 받고, 공지를 쓰고, 숫자를 정리해 보고하는 일이에요.</p><p>담당자가 갑자기 그만둬서 인수인계 없이 일을 넘겨받은 적이 있어요. 그때부터 일을 적어 두고, 되풀이되는 일은 손이 덜 가게 바꿔 왔어요.</p></div>
<div><h2>화면도 같은 기준으로 만들어요</h2><p>만드는 화면마다 같은 디자인 기준을 써요. 그래서 나중에 고쳐도 모양이 흐트러지지 않고, 디자이너를 따로 두지 않아도 관리돼요.</p><p><a href="#">이 사이트의 디자인 기준 보기 ›</a></p></div></div></section>
<section class="w sec"><h2>어디서부터 정리할지 같이 봐요</h2><p class="lead">지금 어떤 일이 사람에 묶여 있는지 한두 줄만 적어 보내 주세요. 가능 여부와 범위를 먼저 말씀드려요.</p>{STEPS}</section>
<section class="w sec"><h2>매달 맡기면</h2><p class="lead">무엇이 들어가고 무엇이 빠지는지 먼저 적어 둬요.</p>
<table class="plan"><thead><tr><th>항목</th><th>들어가는 것</th><th>빠지는 것</th></tr></thead><tbody><tr><td>반복 업무</td><td>만든 자동화의 점검과 수정</td><td>새 자동화 제작 (따로 범위를 정해요)</td></tr><tr><td>화면·사이트</td><td>글·공지 반영, 배포 전 점검, 관리 기록</td><td>남이 만든 시스템의 장애 수리</td></tr><tr><td>정리 문서</td><td>계정·업체·업무 한 장을 매달 최신으로</td><td>비밀번호 보관</td></tr></tbody></table>
<p class="todo" style="margin-top:var(--sp-3)">정할 것: 값과 처리 기한은 사용자가 정한 뒤 넣어요. 지금은 구조만 보여 주는 자리예요.</p></section>
<section class="w sec faq"><h2>자주 묻는 것</h2><details open><summary>검토에 비용이 드나요?</summary><p>검토는 무료예요. 안 되는 일은 안 된다고 말씀드려요.</p></details><details><summary>파일을 보내야 하나요?</summary><p>파일은 없어도 돼요. 붙이실 때는 개인정보를 가리고 보내 주세요.</p></details><details><summary>맡지 않는 일도 있나요?</summary><p>인사·급여·세무, 남이 만든 시스템의 장애 수리, 비밀번호 보관은 맡지 않아요.</p></details></section>
<section class="ds-cta-band" id="contact"><h2>어디서부터 정리할지 같이 봐요</h2><p>하는 일을 한두 줄 적어 보내 주세요. 되는지와 범위를 먼저 답해요.</p><a class="btn pri" href="#">맡기기 문의</a></section>'''

# ---------- 시안 B: 질문 장면형 (호호컴퍼니 흐름 · Planet 큰 글자 · 「안 하는 것부터」 · 실제 화면 크게) ----------
B_CSS='''
.bh{padding:var(--sp-12) 0 var(--sp-8)}
.bh h1{font-size:clamp(40px,8.4vw,104px);line-height:1.08;letter-spacing:-.04em;margin:0 0 var(--sp-6);font-weight:var(--fw-bold)}
.bh .row{display:flex;justify-content:space-between;align-items:flex-end;gap:var(--sp-6);flex-wrap:wrap}
.bh p{color:var(--text-secondary);font-size:var(--fs-subhead);margin:0;max-width:26em}
.acts{display:flex;gap:var(--sp-2);flex-wrap:wrap}
.wide{max-width:1200px;margin:0 auto;padding:0 var(--sp-6) var(--sp-12)}
.cap{font-size:var(--fs-caption);color:var(--text-tertiary);margin-top:var(--sp-2)}
.scene{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:var(--sp-10);align-items:center;padding:var(--sp-12) 0;border-top:1px solid var(--border)}
.scene.flip>div:first-child{order:2}
.scene .n{font-family:var(--font-mono);font-size:var(--fs-caption);color:var(--text-tertiary)}
.scene h2{font-size:clamp(26px,3.6vw,40px);line-height:1.25;letter-spacing:-.8px;margin:var(--sp-2) 0 var(--sp-3)}
.scene p{color:var(--text-secondary);margin:0 0 var(--sp-4)} .scene a{color:var(--accent-strong);font-weight:var(--fw-medium)}
.dont{background:var(--text-primary);color:var(--surface);padding:var(--sp-12) 0}
.dont h2{font-size:clamp(28px,5vw,56px);letter-spacing:-.03em;line-height:1.15;margin:0 0 var(--sp-8)}
.dont ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-5)}
.dont li{border-top:1px solid var(--text-tertiary);padding-top:var(--sp-3);font-size:var(--fs-subhead)} .dont li span{display:block;font-size:var(--fs-caption);opacity:.75;margin-top:var(--sp-1)}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4);align-items:start}
.ba figure{margin:0} .ba figcaption{font-size:var(--fs-caption);color:var(--text-tertiary);margin-top:var(--sp-2)} .ba figcaption b{color:var(--text-primary);margin-right:var(--sp-1)}
.work{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--sp-10);padding:var(--sp-12) 0;border-top:1px solid var(--border);align-items:start}
.work h3{font-size:clamp(22px,3vw,30px);letter-spacing:-.5px;margin:var(--sp-2) 0 var(--sp-3)}
.work .big{font-size:clamp(44px,7vw,84px);font-weight:var(--fw-bold);letter-spacing:-.04em;line-height:1;margin:var(--sp-5) 0 var(--sp-2)}
.work .tag{font-size:var(--fs-caption);color:var(--text-tertiary)} .work p{color:var(--text-secondary);margin:0 0 var(--sp-3)}
.phone{max-width:230px}
.crop{aspect-ratio:4/3} .crop img{width:100%;height:100%;object-fit:cover;object-position:top}
.ds-steps.st4{grid-template-columns:repeat(4,1fr)}
.end{padding:var(--sp-12) 0;border-top:1px solid var(--border)} .end h2{font-size:clamp(36px,7vw,88px);letter-spacing:-.04em;line-height:1.08;margin:0 0 var(--sp-6)}
@media(max-width:820px){.scene,.work{grid-template-columns:1fr;gap:var(--sp-5)}.scene.flip>div:first-child{order:0}.dont ul{grid-template-columns:1fr}.ds-steps.st4{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.ds-steps.st4{grid-template-columns:1fr}.wide{padding:0 var(--sp-4) var(--sp-10)}}
'''
B=f'''
<section class="w bh"><h1>사람 하나 빠져도<br>안쪽 일이 돌아가게</h1><div class="row"><p>한 사람이 여러 일을 맡고 있는 회사에서 자주 끊기는 곳을 정리해요. 사장님은 영업에 집중하시도록.</p><div class="acts"><a class="btn pri" href="#contact">맡기기 문의</a><a class="btn" href="#">무료 도구 써 보기</a></div></div></section>
<div class="wide"><div class="shot"><img src="img/weekly-screen.jpg" alt="팀 업무 화면. 예시 데이터"></div><p class="cap">팀 업무 화면 · 예시 데이터 · 눌러서 써 보기</p></div>
<div class="w">
<section class="scene"><div><span class="n">이런 순간 1</span><h2>못 끝낸 일이 몇 주째 밀리는지 안 보여요</h2><p>주간 보고 양식을 그대로 열어, 밀린 일이 몇 주째인지 보여 주는 화면이에요.</p><a href="#">팀 업무 화면 · 바로 써 보기 ›</a></div><div class="shot"><img src="img/hero-weekly.jpg" alt="팀 업무 화면"></div></section>
<section class="scene flip"><div><span class="n">이런 순간 2</span><h2>직원이 갑자기 그만뒀는데 관리자 계정을 아무도 몰라요</h2><p>시스템·계정·맡긴 업체·반복 업무를 한 장으로 정리해 둬요.</p><a href="#">업무 인수인계서 양식 · 엑셀 ›</a></div><div class="shot"><img src="img/preview-handover-access.jpg" alt="인수인계서 양식"></div></section>
<section class="scene"><div><span class="n">이런 순간 3</span><h2>매주 손으로 만드는 이 파일, 자동화될까요?</h2><p>하는 일을 한두 줄 적어 보내 주세요. 되는지와 범위를 먼저 답해요.</p><a href="#">내 파일, 자동화될까 · 검토는 무료 ›</a></div><div class="shot"><img src="img/preview-weekly-report.jpg" alt="주간 업무 보고 양식"></div></section>
</div>
<section class="dont"><div class="w"><h2>먼저, 맡지 않는 일부터</h2><ul><li>인사·급여·세무<span>전문가의 일이에요</span></li><li>남이 만든 시스템의 장애를 직접 고치기<span>업체에 무엇을 요청할지는 정리해 드려요</span></li><li>비밀번호를 받아 보관하기<span>어디에 있는지만 적어 둬요</span></li></ul></div></section>
<div class="w">
<section class="work"><div><span class="tag">화면 개편 · 개인 프로젝트 · 화면은 체험판 데이터</span><h3>「숫자가 많아 눈에 안 들어온다」는 의견에서 시작했어요</h3><p>의견을 듣고, 다른 앱을 조사하고, 홈을 핵심만 남겨 다시 짰어요.</p><div class="big num">3.3 → 1.9</div><p>홈 화면 길이(화면 수) · 보이는 숫자 76 → 37개</p><a href="#" style="color:var(--accent-strong);font-weight:var(--fw-medium)">과정 보기 ›</a></div>
<div class="ba"><figure><div class="shot phone"><img src="img/ledger-before.webp" alt="고치기 전 가계부 홈"></div><figcaption><b>전</b>숫자 76개</figcaption></figure><figure><div class="shot phone"><img src="img/ledger-after.webp" alt="고친 뒤 가계부 홈"></div><figcaption><b>후</b>숫자 37개</figcaption></figure></div></section>
<section class="work"><div><span class="tag">사이트 관리 · 이 사이트</span><h3>만든 뒤에도 같은 기준으로 재서 관리해요</h3><p>글자 대비, 누르는 크기, 줄 길이를 숫자로 재고, 고친 것은 전후 그림으로 남겨요.</p><div class="big num">17쪽</div><p>배포 전마다 모두 재서 확인</p><a href="#" style="color:var(--accent-strong);font-weight:var(--fw-medium)">사이트 관리 기록 ›</a></div>
<div class="ba"><figure><div class="shot crop"><img src="img/1125-home-before.webp" alt="고치기 전 첫 화면"></div><figcaption><b>전</b>글만 있는 머리말</figcaption></figure><figure><div class="shot crop"><img src="img/1125-home-after.webp" alt="고친 뒤 첫 화면"></div><figcaption><b>후</b>머리말 옆에 실제 화면</figcaption></figure></div></section>
<section class="sec" style="border-top:1px solid var(--border)"><h2>쓰는 날까지 함께</h2><p class="lead">무엇이 어디에 있는지 적어 두는 것부터 해요. 되풀이되는 일은 자동으로, 그 뒤로는 매달 굴려요.</p>{STEPS}</section>
<section class="end" id="contact"><h2>어디서부터 정리할지<br>같이 봐요</h2><div class="acts"><a class="btn pri" href="#">맡기기 문의</a><a class="btn" href="#">reflo2026@naver.com</a></div></section>
</div>'''
note='리플로 홈 시안이에요. 실제 사이트가 아니에요. 문장은 지금 사이트 글을 옮겼고, 새로 쓴 곳은 리플로 세션에서 다듬어요.'
open('a.html','w',encoding='utf-8').write(page('리플로 홈 시안 A — 정석 사업자형',note+' · <a href="b.html">시안 B 보기</a> · <a href="layout.html">뼈대 레이아웃</a>',A_CSS,A))
open('b.html','w',encoding='utf-8').write(page('리플로 홈 시안 B — 질문 장면형',note+' · <a href="a.html">시안 A 보기</a> · <a href="layout.html">뼈대 레이아웃</a>',B_CSS,B))
print('ok')
