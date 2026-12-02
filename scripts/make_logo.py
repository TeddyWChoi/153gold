"""153 GOLD 로고 조합 생성: 시안 A 큐브 심볼(원형 그대로) + Cinzel Decorative Black 워드마크(아웃라인)."""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

OUT = sys.argv[1]
FONT = os.path.expanduser('~/Library/Fonts/CinzelDecorative-Black.ttf')
GOLD = '#DB9A33'
os.makedirs(OUT, exist_ok=True)

# ── 워드마크: 글자를 패스로 ──
def text_path(text, size, tracking=0.06):
    font = TTFont(FONT)
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font['head'].unitsPerEm
    s = size / upm
    pen = SVGPathPen(gs)
    bpen = BoundsPen(gs)

    x = 0
    for ch in text:
        g = cmap[ord(ch)]
        t = (s, 0, 0, -s, x, 0)  # y 뒤집기 (기준선 y=0)
        adv = gs[g].width * s
        gs[g].draw(TransformPen(pen, t))
        gs[g].draw(TransformPen(bpen, t))
        x += adv + (tracking * size if ch != ' ' else 0)
    x -= tracking * size
    xmin, ymin, xmax, ymax = bpen.bounds
    return pen.getCommands(), (xmin, ymin, xmax, ymax)

WORD, (wx0, wy0, wx1, wy1) = text_path('153 gold', 100, 0.04)  # 소문자 = 장식 없는 대문자 꼴
WW, WH = wx1 - wx0, wy1 - wy0  # 글자 실제 크기

# ── 심볼: 송채원 시안 A를 그대로 벡터로 옮김 (모양 변경 없음) ──
# 시안 이미지에서 픽셀 단위로 잰 좌표 (가로 106 × 세로 126)
T, UR, LR, B, LL, UL, C = (53, 0), (106, 29), (106, 97), (53, 126), (0, 97), (0, 29), (53, 58)
HEX = f'M{T[0]} {T[1]} L{UR[0]} {UR[1]} L{LR[0]} {LR[1]} L{B[0]} {B[1]} L{LL[0]} {LL[1]} L{UL[0]} {UL[1]} Z'
SPLIT = f'M{UL[0]} {UL[1]} L{C[0]} {C[1]} L{UR[0]} {UR[1]} M{C[0]} {C[1]} L{B[0]} {B[1]}'
# 흰 물고기 실루엣 (머리 왼쪽, 갈라진 꼬리 오른쪽) — 두 앞면에 걸쳐 수평
FISH = ('M13 72.6 C29 58 60 54 80 73 C60 92 29 87.5 13 72.6 Z '          # 렌즈 모양 몸통
        'M74 70.5 C83 65.5 89 62 94 58.4 C92 64 87 69.5 80 73.2 Z '             # 위 꼬리 (얇은 날)
        'M74 75.1 C83 80.1 89 83.6 94 87.2 C92 81.6 87 76.1 80 72.4 Z')       # 아래 꼬리
# 시안의 금색 그라데이션 (왼쪽 위 밝게 → 오른쪽 아래 어둡게)
GRAD = [(0, '#E6B860'), (0.45, '#C59135'), (1, '#A8741B')]


def symbol_group(color, mask_id):
    """선·물고기를 뚫어낸 심볼. color='gradient'면 시안의 금색 그라데이션."""
    if color == 'gradient':
        stops = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in GRAD)
        defs = f'<linearGradient id="{mask_id}g" gradientUnits="userSpaceOnUse" x1="0" y1="18" x2="106" y2="104">{stops}</linearGradient>'
        fill = f'url(#{mask_id}g)'
    else:
        defs, fill = '', color
    return f'''<defs>{defs}<mask id="{mask_id}" maskUnits="userSpaceOnUse" x="-5" y="-5" width="116" height="136">
    <rect x="-5" y="-5" width="116" height="136" fill="#fff"/>
    <path d="{SPLIT}" fill="none" stroke="#000" stroke-width="1.7"/>
    {''.join(f'<path d="M{d.strip()}" fill="#000"/>' for d in FISH.split('M') if d.strip())}
  </mask></defs>
  <path d="{HEX}" fill="{fill}" mask="url(#{mask_id})"/>'''


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} {h:.1f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}">\n'
            f'<title>{title}</title>\n{body}\n</svg>\n')


def word_group(color, x, y, height):
    """워드마크 글자 높이를 height로 맞춰 (x, y)=왼쪽 위에 배치."""
    k = height / WH
    return f'<path transform="translate({x - wx0 * k:.2f} {y - wy0 * k:.2f}) scale({k:.4f})" d="{WORD}" fill="{color}"/>'


# ── 선형 심볼: 송채원 원래 선형 시안을 그대로 옮김 (모양 변경 없음) ──
# 시안 이미지(310×292)에서 잰 선 중심 좌표, 선 두께 3.6
LT, LUL, LUR, LLL, LLR, LB, LC = (138.5, 46), (54.5, 90), (222.5, 90), (54.5, 193), (222.5, 193), (138.5, 238), (138.5, 131)
LINE_W = 3.6
LINE_GOLD = '#A77006'  # 시안의 선 색
# 익투스: 두 곡선이 코에서 만나 꼬리에서 교차
UP = [(70, 156), (95, 124), (150, 128), (205, 177)]
LO = [(70, 156), (95, 188), (150, 184), (205, 135)]


def _bez(P, t):
    return tuple((1-t)**3*P[0][i] + 3*(1-t)**2*t*P[1][i] + 3*(1-t)*t**2*P[2][i] + t**3*P[3][i] for i in (0, 1))


def _y_at(P, x):
    lo, hi = 0.0, 1.0
    for _ in range(60):
        m = (lo + hi) / 2
        if _bez(P, m)[0] < x: lo = m
        else: hi = m
    return _bez(P, lo)[1]


# 가운데 세로선은 물고기 안에서 끊김 (물고기가 앞)
_yt, _yb = _y_at(UP, LC[0]), _y_at(LO, LC[0])
LX0, LY0, LSW, LSH = 50.5, 42.0, 176.0, 200.0


def line_symbol(color, _id):
    fmt = lambda P: f'M{P[0][0]} {P[0][1]} C{P[1][0]} {P[1][1]} {P[2][0]} {P[2][1]} {P[3][0]} {P[3][1]}'
    fish = (f'M{LO[3][0]} {LO[3][1]} C{LO[2][0]} {LO[2][1]} {LO[1][0]} {LO[1][1]} {LO[0][0]} {LO[0][1]} '
            f'C{UP[1][0]} {UP[1][1]} {UP[2][0]} {UP[2][1]} {UP[3][0]} {UP[3][1]}')
    cube = (f'M{LT[0]} {LT[1]} L{LUR[0]} {LUR[1]} L{LLR[0]} {LLR[1]} L{LB[0]} {LB[1]} L{LLL[0]} {LLL[1]} L{LUL[0]} {LUL[1]} Z '
            f'M{LUL[0]} {LUL[1]} L{LC[0]} {LC[1]} L{LUR[0]} {LUR[1]} '
            f'M{LC[0]} {LC[1]} L{LC[0]} {_yt:.2f} M{LC[0]} {_yb:.2f} L{LB[0]} {LB[1]}')
    return (f'<g fill="none" stroke="{color}" stroke-width="{LINE_W}" stroke-linejoin="miter" stroke-miterlimit="10">'
            f'<path d="{cube}"/><path d="{fish}" stroke-linecap="round"/></g>')


def fill_symbol(color, _id):
    return symbol_group(color, _id)


def make_set(prefix, sym_fn, x0, y0, sw, sh, variants):
    CAP = -wy0
    for name, (scol, col) in variants.items():
        sym = lambda dx=0, dy=0: f'<g transform="translate({dx - x0:.2f} {dy - y0:.2f})">{sym_fn(scol, "m")}</g>'
        # 1) 심볼 단독
        open(f'{OUT}/{prefix}symbol-{name}.svg', 'w').write(svg(sw, sh, sym(), '153 GOLD 심볼'))
        # 2) 가로 조합: 대문자 높이 = 심볼 높이의 30%, 심볼 가운데 정렬
        cap_h = sh * 0.30
        k = cap_h / CAP
        gap = sw * 0.25
        body = sym() + word_group(col, sw + gap, (sh - cap_h) / 2, WH * k)
        open(f'{OUT}/{prefix}logo-horizontal-{name}.svg', 'w').write(svg(sw + gap + WW * k, sh, body, '153 GOLD'))
        # 3) 세로 조합: 심볼 위, 글자 아래 가운데
        th2 = sh * 0.286
        ww2 = WW * th2 / WH
        W = max(ww2, sw)
        g2 = sh * 0.2
        body = sym((W - sw) / 2, 0) + word_group(col, (W - ww2) / 2, sh + g2, th2)
        open(f'{OUT}/{prefix}logo-stacked-{name}.svg', 'w').write(svg(W, sh + g2 + th2, body, '153 GOLD'))
        # 4) 워드마크 단독
        open(f'{OUT}/{prefix}wordmark-{name}.svg', 'w').write(svg(WW, WH, word_group(col, 0, 0, WH), '153 GOLD'))


# 면형(시안 A): 파일명 153gold-*
make_set('153gold-', fill_symbol, 0, 0, 106, 126,
         {'gold': ('gradient', GOLD), 'white': ('#FFFFFF', '#FFFFFF'), 'black': ('#1D2433', '#1D2433')})
# 선형(원래 시안): 파일명 153gold-line-*
make_set('153gold-line-', line_symbol, LX0, LY0, LSW, LSH,
         {'gold': (LINE_GOLD, LINE_GOLD), 'white': ('#FFFFFF', '#FFFFFF'), 'black': ('#1D2433', '#1D2433')})

print('ok', WW, WH)
