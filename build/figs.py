"""장마다 넣는 인포그래픽·다이어그램(SVG) 생성기. 글자가 상자를 넘으면 크기를 줄이고, 16px보다 작아지면 멈춘다."""
import base64, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
INK, TEAL, RED, AMB, VIO, MUT, RULE = "#16212b", "#0f7f86", "#c9302c", "#a35c00", "#7a3fa0", "#5b6874", "#d5dbe2"
SOFT = {TEAL: "#eaf6f6", RED: "#fcebea", AMB: "#fdf3e1", VIO: "#f4ecf9", MUT: "#f1f4f7", INK: "#f1f4f7"}
def wid(s, z): return sum(z * (1.0 if ord(c) > 0x2E80 else .3 if c in " .,:·" else .6) for c in s)
class S:
    def __init__(s, w, h, label): s.w, s.h, s.o = w, h, []; s.label = label; s.id = "m" + str(abs(hash(label)) % 99999)
    def add(s, x): s.o.append(x)
    def t(s, x, y, text, z=20, c=INK, a="middle", b=700, mx=None):
        text = str(text)
        while mx and wid(text, z) > mx: z -= .5
        assert z >= 16, (text, z)
        s.add(f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" text-anchor="{a}" font-weight="{b}">{text.replace("&","&amp;").replace("<","&lt;")}</text>')
    def r(s, x, y, w, h, c=TEAL, f=None, rx=12, sw=2): s.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f or SOFT[c]}" stroke="{c}" stroke-width="{sw}"/>')
    def box(s, x, y, w, h, lines, c=TEAL, z=20):
        s.r(x, y, w, h, c); n = len(lines); g = z * 1.4
        for i, l in enumerate(lines): s.t(x + w / 2, y + h / 2 + z * .35 + (i - (n - 1) / 2) * g, l, z if i == 0 else z - 3, c if i == 0 else INK, b=700 if i == 0 else 500, mx=w - 14)
    def ar(s, pts, c=INK, lab=None, lx=0, ly=0, dash=True):
        d = "M" + " L".join(f"{a},{b}" for a, b in pts) if isinstance(pts, list) else pts
        s.add(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="3"{" class=\"flow\"" if dash else ""} marker-end="url(#{s.id}{c[1:]})"/>')
        if lab: s.lab(lx, ly, lab, c)
    def lab(s, x, y, text, c=INK, z=18): w = wid(text, z) + 12; s.add(f'<rect x="{x-w/2}" y="{y-z}" width="{w}" height="{z*1.45}" fill="#fff" rx="5"/>'); s.t(x, y, text, z, c)
    def img(s, k, x, y, z):
        p = R / "assets" / (k + ".webp"); s.add(f'<image href="data:image/webp;base64,{base64.b64encode(p.read_bytes()).decode()}" x="{x}" y="{y}" width="{z}" height="{z}"/>')
    def out(s):
        b = "".join(s.o); cs = sorted(set(re.findall(r"url\(#" + s.id + r"(\w{6})\)", b)))
        m = "".join(f'<marker id="{s.id}{c}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#{c}"/></marker>' for c in cs)
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" role="img" aria-label="{s.label}" font-family="IBM Plex Sans KR,Noto Sans KR,Malgun Gothic,sans-serif"><defs>{m}</defs><rect width="{s.w}" height="{s.h}" fill="#fff"/>{b}</svg>'
def info(no, title, ask, hero, cards, steps, mistake, who):
    """한 장 인포그래픽: 제목 → 핵심 그림 → 숫자 셋 → 설계 순서 셋 → 흔한 실수"""
    s = S(600, 950, f"{no}장 한 장 요약: {title}. {ask}")
    s.add(f'<rect width="600" height="112" fill="{TEAL}"/>'); s.t(28, 42, f"게임의 경제학 · {no}장", 18, "#d8f0f1", "start", 500); s.t(28, 84, title, 34, "#fff", "start", mx=430)
    s.add('<rect x="492" y="14" width="86" height="86" rx="14" fill="#fff"/>'); s.img("char/" + who, 495, 17, 80)
    s.t(300, 150, ask, 22, INK, mx=560); hero(s)
    for i, (n, l, c) in enumerate(cards): x = 20 + i * 190; s.r(x, 440, 180, 110, c); s.t(x + 90, 488, n, 32, c, mx=168); s.t(x + 90, 526, l, 17, INK, b=500, mx=170)
    s.t(28, 594, "이렇게 설계한다", 22, TEAL, "start")
    for i, (a, b) in enumerate(steps): y = 612 + i * 74; s.r(20, y, 560, 64, RULE, "#fff"); s.add(f'<circle cx="52" cy="{y+32}" r="17" fill="{TEAL}"/>'); s.t(52, y + 39, i + 1, 20, "#fff"); s.t(84, y + 28, a, 19, INK, "start", mx=480); s.t(84, y + 52, b, 17, MUT, "start", 500, mx=484)
    s.r(20, 842, 560, 66, RED); s.t(36, 869, "흔한 실수", 18, RED, "start"); s.t(36, 895, mistake, 18, INK, "start", 500, mx=530)
    s.t(300, 935, "안상선 · (주)M-Robo · 교육용 예시값", 16, MUT, b=500); return s.out()
SOFT[RULE] = "#fff"
