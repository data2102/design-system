"""새 홈페이지 일을 시작할 때 템플릿을 새 저장소에 깐다.

쓰는 법 (새 저장소를 clone한 폴더에 깐다):
  python3 새-일-시작.py --out /home/user/client-abc \
    --회사 "에이비씨" --코드 abc --업종 "(업종 한 줄)" \
    --손님 "(이 사이트를 보고 연락할 사람)" --종류 개편 --지금주소 https://abc.example/ \
    --스킬 (ui-ux-pro-max 스킬 폴더, 있으면)

- 템플릿/ 을 임시 폴더에 만든 뒤 --out 으로 옮긴다(중간에 멈춰도 반쯤 깔린 채로 남지 않는다).
- dot-claude → .claude, CODE-*.md → <코드>-*.md 로 바꾼다.
- 파일 안의 {{회사}} {{코드}} {{업종}} {{손님}} {{종류}} {{지금주소}} {{오늘}} 을 채운다.
- 프로세스.md → docs/프로세스.md, 여백 DS의 research/site-brief-form.md → docs/의뢰서-양식.md 로 복사한다.
- 새로 만들기면 「(개편일 때)」 줄을 뺀다.
- --out 폴더에 이미 CLAUDE.md 가 있으면 멈춘다(덮어쓰지 않는다).
- 채우지 못한 {{...}} 가 남으면 끝에 알린다.
"""
import argparse, os, shutil, sys, re, tempfile
from datetime import datetime, timedelta, timezone

here = os.path.dirname(os.path.abspath(__file__))
tpl = os.path.join(here, '템플릿')

ap = argparse.ArgumentParser()
ap.add_argument('--out', required=True)
ap.add_argument('--회사', required=True)
ap.add_argument('--코드', required=True, help='영문 소문자 짧은 이름. 도우미 이름 앞에 붙는다 (예: abc → abc-qa)')
ap.add_argument('--업종', required=True)
ap.add_argument('--손님', required=True)
ap.add_argument('--종류', required=True, choices=['새로 만들기', '개편'])
ap.add_argument('--지금주소', default='')
ap.add_argument('--스킬', default='', help='ui-ux-pro-max 스킬 폴더 경로(있으면 .claude/skills/ 로 복사)')
ap.add_argument('--ds', default='/home/user/design-system', help='여백 DS 저장소 경로(의뢰서 양식을 가져온다)')
a = ap.parse_args()

# 1. 먼저 다 확인한다 — 아무것도 만들기 전에
if not re.fullmatch(r'[a-z][a-z0-9]{1,11}', a.코드):
    sys.exit('--코드 는 영문 소문자로 시작하는 영문 소문자 · 숫자 2~12자')
if a.종류 == '개편' and not a.지금주소:
    sys.exit('개편이면 --지금주소 가 필요합니다')
if a.종류 == '새로 만들기' and a.지금주소:
    sys.exit('새로 만들기에는 --지금주소 를 주지 않습니다 (지금 사이트가 있으면 --종류 개편)')
if a.스킬 and not os.path.isfile(os.path.join(a.스킬, 'SKILL.md')):
    sys.exit(f'--스킬 폴더에 SKILL.md 가 없습니다: {a.스킬}')
form = os.path.join(a.ds, 'research', 'site-brief-form.md')
form_ok = os.path.isfile(form)
out = os.path.abspath(a.out)
if os.path.exists(os.path.join(out, 'CLAUDE.md')):
    sys.exit(f'{out}/CLAUDE.md 가 이미 있습니다 — 덮어쓰지 않습니다')
if os.path.isdir(out):
    clash = [f for f in os.listdir(tpl) if f != 'dot-claude' and os.path.exists(os.path.join(out, f))]
    if os.path.exists(os.path.join(out, '.claude')):
        clash.append('.claude')
    if clash:
        sys.exit(f'{out} 에 이미 있는 것과 겹칩니다: {clash} — 빈 저장소에 까세요')

# 2. 임시 폴더에 만든다
tmp = tempfile.mkdtemp(prefix='kit-')
work = os.path.join(tmp, 'k')
try:
    shutil.copytree(tpl, work, ignore=shutil.ignore_patterns('__pycache__'))
    os.rename(os.path.join(work, 'dot-claude'), os.path.join(work, '.claude'))
    ag = os.path.join(work, '.claude', 'agents')
    for f in os.listdir(ag):
        if f.startswith('CODE-'):
            os.rename(os.path.join(ag, f), os.path.join(ag, a.코드 + f[4:]))
    if a.스킬:
        shutil.copytree(a.스킬, os.path.join(work, '.claude', 'skills', os.path.basename(a.스킬.rstrip('/'))),
                        ignore=shutil.ignore_patterns('__pycache__', '.git'))
    shutil.copy(os.path.join(here, '프로세스.md'), os.path.join(work, 'docs', '프로세스.md'))
    if form_ok:
        shutil.copy(form, os.path.join(work, 'docs', '의뢰서-양식.md'))

    today = datetime.now(timezone(timedelta(hours=9))).strftime('%Y-%m-%d')
    vals = {'회사': a.회사, '코드': a.코드, '업종': a.업종, '손님': a.손님, '종류': a.종류,
            '지금주소': a.지금주소 or '없음 (새로 만들기)', '오늘': today}
    new = a.종류 == '새로 만들기'
    left = []
    for root, _, fs in os.walk(work):
        if '/skills/' in root + '/':
            continue
        for f in fs:
            p = os.path.join(root, f)
            if not f.endswith(('.md', '.js', '.py', '.json', '.csv', '.gitignore')):
                continue
            if f in ('프로세스.md', '의뢰서-양식.md'):
                continue  # 원본 그대로 둔다
            s = open(p, encoding='utf-8').read()
            for k, v in vals.items():
                s = s.replace('{{' + k + '}}', v)
            if new:  # 개편에만 맞는 것을 뺀다: 「## 개편일 때 …」 절 통째로, 「(개편일 때)」가 붙은 할 일 · 표 · 규칙 한 줄
                keep, skip = [], False
                for l in s.split('\n'):
                    if l.startswith('## '):
                        skip = l.startswith('## 개편일 때')
                    if skip:
                        continue
                    if '(개편일 때)' in l and re.match(r'\s*(- |\||\d+\. )', l):
                        continue
                    keep.append(l)
                s = '\n'.join(keep)
            open(p, 'w', encoding='utf-8').write(s)
            left += [(os.path.relpath(p, work), m) for m in re.findall(r'\{\{[^}]+\}\}', s)]
    if new:
        os.makedirs(os.path.join(work, 'docs', 'before'), exist_ok=True)
        open(os.path.join(work, 'docs', 'before', 'README.md'), 'w', encoding='utf-8').write(
            '# before\n\n새로 만들기라 옛 화면이 없다. 사례의 Before는 「손님이 홈페이지 없이 겪던 일」로 쓴다(`docs/사례화-계획.md`).\n')

    # 3. 다 만들어졌으면 옮긴다
    os.makedirs(out, exist_ok=True)
    for f in os.listdir(work):
        shutil.move(os.path.join(work, f), os.path.join(out, f))
finally:
    shutil.rmtree(tmp, ignore_errors=True)

print('깔았습니다:', out)
for r, ds, fs in os.walk(out):
    ds[:] = [d for d in ds if d not in ('.git', 'skills')]
    for f in sorted(fs):
        print('  ', os.path.relpath(os.path.join(r, f), out))
if a.스킬:
    print('   .claude/skills/' + os.path.basename(a.스킬.rstrip('/')) + '/ (스킬 — 목록 생략)')
if not form_ok:
    print(f'알림: 의뢰서 양식을 찾지 못했습니다({form}). docs/의뢰서-양식.md 가 없으니 첫 세션에서 사용자가 design-system 을 붙이게 하세요.')
if left:
    print('채우지 못한 칸:', left)
