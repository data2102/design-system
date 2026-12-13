"""tools/out/*.png를 피그마 조각으로 자른다. CSS 4000px마다 한 조각(휴대폰 m-*는 배율 2라 8000px).
결과: tools/out/up/NN-이름-K.jpg — 번호 순서 = upload_assets의 nodeIds 순서.
쓰는 법: python3 tools/slice.py pc-home pc-about m-home   (순서대로. 빼면 pages.json 순서)"""
import sys, json, os
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'out'); up = os.path.join(out, 'up')
os.makedirs(up, exist_ok=True)
for f in os.listdir(up): os.remove(os.path.join(up, f))
names = sys.argv[1:]
if not names:
    C = json.load(open(os.path.join(here, 'pages.json')))
    names = ['pc-' + n for n, _ in C['pages']] + ['m-' + n for n, _ in C['pages'] if n in C['mobilePages']]
k = 0
for n in names:
    im = Image.open(os.path.join(out, n + '.png')).convert('RGB'); w, h = im.size
    s = 2 if n.startswith('m-') else 1; step = 4000 * s
    for y in range(0, h, step):
        c = im.crop((0, y, w, min(h, y + step))); f = f'{k:02d}-{n}-{y // step}.jpg'
        c.save(os.path.join(up, f), quality=88); k += 1
        print(f, 'CSS 높이', (min(h, y + step) - y) // s)
