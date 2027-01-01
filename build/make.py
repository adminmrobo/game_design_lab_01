"""1·3·4장 원고(src.html)와 모든 장의 그림·지식 색인을 만든다. 실행: python3 build/make.py → node build/build.js"""
import json, pathlib, sys
B = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(B))
from kgcommon import KG, ref, write
import figs
SITE = "https://adminmrobo.github.io/game_design_lab_01/"
def q(who, mood, t): return f'<div class="q"><img data-mood="asst_{mood}" alt=""><p><b>하루</b> {t}</p></div>'
def stage(i, s):
    o = [f'<section class="sec" id="c{i}"><div class="wrap"><h2><span class="hex">{i}</span>{s["h"]}</h2><div class="tags">' + "".join(f'<span class="tag">{t}</span>' for t in s["tags"]) + f'</div><div data-dlg="c{i}"></div><p>{s["p"]}</p>', s.get("pre", "")]
    w = s["why"]; m = s["math"]
    o.append(f'<div class="why2"><div class="whyb"><h4>{w[0]}</h4><ol><li><b>문제 상황</b>: {w[1]}</li><li><b>그냥 하면 막히는 곳</b>: {w[2]}</li><li><b>이렇게 푼다</b>: {w[3]}</li></ol><div class="easy"><b>쉽게 말하면</b> {w[4]}</div></div>'
      f'<div class="mathb"><h4>수학 수식을 어려워하는 하루가 대신 물어봅니다</h4>{q("",m[0],m[1])}<div class="try"><b>숫자로 한 번 해 보기</b><br>{m[2]}</div>{q("",m[3],m[4])}<details class="fold"><summary>수식으로 쓰면 (몰라도 됩니다)</summary><div class="eqx">{m[5]}</div><p style="font-size:14px;margin:0">{m[6]}</p></details></div></div>')
    o.append(f'<div class="panel"><div class="ptitle">{s["panel"][0]}</div>{s["panel"][1]}</div>'); o.append(s.get("post", ""))
    if "pair" in s: o.append(f'<div class="pair"><div><div class="tl">일상으로 치면</div>{s["pair"][0]}</div><div><div class="tr">경제학에서는</div>{s["pair"][1]}</div></div>')
    o.append('<div class="explain"><h4>해석</h4><ul>' + "".join(f"<li>{x}</li>" for x in s["ex"]) + f'</ul></div><div class="lim"><b>주의할 점</b> {s["lim"]}</div><div class="quiz" data-quiz="c{i}"></div></div></section>'); return "\n".join(o)
def figure(kind, cap, no): 
    b = f'<div class="ctrl"><button type="button" class="bt" data-save="#info" data-name="game_economics_ch{no:02d}">그림으로 저장 (PNG)</button></div>' if kind == "info" else ""
    return f'<figure class="fig {"info" if kind=="info" else "dia"}" id="{kind}"><!--@@{"INFO" if kind=="info" else "DIAG"}@@-->{b}<figcaption>{cap}</figcaption></figure>'
def DUEL(c): return f'''<section class="sec" id="duel"><div class="wrap"><h2>대결 — {c["duel"][0]}</h2><div data-dlg="duel"></div><div class="panel"><div class="ctrl"><div class="group"><span class="glabel">{c["duel"][1]}</span><span class="tabs" id="g-p"></span></div><button class="bt primary" type="button" id="g-go">겨루기</button></div><div id="g-r" aria-live="polite"></div></div><div class="quiz" data-quiz="duel"></div></div></section>'''
def page(no, c, nav):
    L = "".join(f'<a href="#c{i+1}">{i+1} {s["nav"]}</a>' for i, s in enumerate(c["stages"]))
    pv = f'<a href="../ch{nav[0][0]:02d}/index.html"><b>이전 장</b> · {nav[0][1]}</a>' if nav[0] else ""; nx = f'<a href="../ch{nav[1][0]:02d}/index.html"><b>다음 장</b> · {nav[1][1]}</a>' if nav[1] else ""
    k = "".join(f'<div class="kpi {"ramg"[i]}"><b>{a}</b><span>{b}</span></div>' for i, (a, b) in enumerate(c["kpi"]))
    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="ahnboat:skill" content="ai-lab-explainer-plain 1.6">
<title>게임의 경제학 {no}장 · {c["t"]} — 슬라임 경주장을 경영하라</title><meta name="description" content="{c["desc"]}"><meta property="og:title" content="게임의 경제학 {no}장 · {c["t"]}"><meta property="og:description" content="{c["desc"]}"><meta property="og:image" content="{SITE}assets/slime/bg_track.webp">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<!--@@CSS@@-->
</head><body><nav class="top" aria-label="섹션 바로가기"><div class="row"><a class="logo" href="../index.html">게임의 <i>경제학</i> · {no}장</a><div class="links"><a href="../index.html">← 목차</a><a href="#ani">움직이는 그림</a>{L}{"<a href=#practice>연습장</a>" if "practice" in c else "<a href=#duel>대결</a>"}<a href="#sum">정리</a><a href="#kg">색인</a></div></div></nav>
<div class="cover"><div class="frame"><div class="tmpc" id="tmpc"><span class="badge2">임시 표지 · 새 그림 준비 중</span></div><span class="cover-chip">게임의 경제학 · {no}장</span></div></div>
<header class="hero" id="top"><div class="wrap"><div class="eyebrow"><a href="../index.html">게임의 경제학 — 슬라임 경주장을 경영하라</a> · {no}장</div><h1>{c["t"]}</h1><p class="question">{c["q"]}</p><p class="lead">{c["lead"]}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">저자 소개</a> · 2027-01-02 · 시험판 v0.1</p>
<div class="three"><b>처음 오신 분께 — 이 페이지를 3줄로</b><ol><li><b>무엇을</b>: {c["three"][0]}</li><li><b>왜 중요한가</b>: {c["three"][1]}</li><li><b>업무에서는</b>: {c["three"][2]}</li></ol><p class="calm" style="margin:8px 0 0">코드나 수식을 몰라도 됩니다. 쿠키는 연습용이고 돈은 오가지 않습니다.</p><details class="fold"><summary>낱말 풀이</summary><p>{c["words"]}</p></details></div>
<div class="kpis" aria-label="숫자 요약">{k}</div><p class="muted" style="font-size:13px">모두 이 페이지가 정한 교육용 모형의 값입니다. 실제 게임의 통계가 아닙니다.</p></div></header><main>
<section class="sec" id="cast"><div class="wrap"><h2>손님 세 분과 개발회사</h2><div class="grp">손님 (유저)</div><div class="cast" id="cast-u"></div><div class="grp">개발회사</div><div class="cast" id="cast-d"></div><div data-dlg="hero"></div></div></section>
<section class="sec" id="ani"><div class="wrap"><h2>움직이는 그림으로 먼저 보기</h2><div id="anim"></div></div></section>
{"".join(stage(i+1, s) for i, s in enumerate(c["stages"]))}
<section class="sec" id="ai"><div class="wrap"><div class="aicheck"><h4>AI 판단 코너 — {c["ai"][0]}</h4><div data-dlg="aic"></div><ol>{"".join(f"<li>{x}</li>" for x in c["ai"][1])}</ol></div></div></section>
{c["practice"] if "practice" in c else DUEL(c)}
<section class="sec" id="sum"><div class="wrap"><h2>정리 — 한 장으로 보기</h2>{figure("info", "이 장의 핵심을 한 장에 담은 인포그래픽입니다.", no)}<h3>무엇이 무엇을 바꾸나</h3>{figure("diag", c["dcap"], no)}<div data-dlg="outro"></div><div class="review"><b>한 번 더 생각하기</b> {c["think"]}</div><div class="next"><a href="../index.html"><b>목차로</b> · 게임의 경제학</a>{pv}{nx}{c["links"]}</div></div></section></main>
<footer><div class="wrap"><h3>참고한 자료</h3><table><tr><th>번호</th><th>자료</th><th>쓰인 곳</th></tr>{c["refs"]}{GN(c)}</table>
<ul><li>손님의 성격, 확률, 쿠키 수는 모두 이 페이지가 정한 교육용 값입니다. 경영·투자 권고가 아닙니다.</li><li>본문 숫자는 저장소의 code/{c.get("chk", "check_part1.js")}로 다시 계산할 수 있습니다.</li><li>쿠키는 돈으로 바꿀 수 없습니다.</li></ul><p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.</p><p>글 · 안상선 (<a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">저자 소개</a>) · (주)M-Robo</p></div></footer>
<script>
/*@@SPRITES@@*/
/*@@COMMON@@*/
/*@@ENGINE@@*/
/*@@SFX@@*/
/*@@GAMEJS@@*/
/*@@VIZ@@*/
(function(){{'use strict';var $=U.$,G=GK,DLG={json.dumps(c["dlg"], ensure_ascii=False)},QZ={json.dumps(c["quiz"], ensure_ascii=False)};
U.dialogues(DLG);PG.cast();$('#tmpc').insertAdjacentHTML('beforeend',[1,2,3,4,5].map(function(i){{return '<img class="s" style="left:'+(14+i*11)+'%;top:'+(19+i*9)+'%" src="../assets/slime/slime_'+i+'.webp" alt="">';}}).join(''));
/*@@PAGE@@*/
U.Study({{quiz:QZ}});U.fillImgs();}})();
</script></body></html>'''
def GN(c): return f'<tr><td>[{c.get("gn", 2)}]</td><td>Gogna (@gognaa), Game Mechanics That Make Games Fun, X 게시물 (2026-12-29). <a href="https://x.com/gognaa/status/2137959034422776174">원문</a></td><td>{c["gref"]}만 참고. 글·그림·예시는 새로 만들었습니다.</td></tr>' if c.get("gref") else ""
def kg(no, c):
    g = KG(f"game_econ_ch{no:02d}", SITE + f"ch{no:02d}/", "econ"); ids = []
    for k, ko, en, a, d in c["kg"]: ids.append(g.n("lab:concept/" + k, "Concept", ko, en, "#" + a, 1, d))
    for a, b in zip(ids, ids[1:]): g.e(a, "prerequisiteOf", b, "#sum")
    qn = g.n(f"lab:question/game-econ-{no:02d}", "Question", c["q"].split("?")[0] + "?", "Chapter question", "#top", 1); g.e(ids[0], "raises", qn, "#top")
    g.quiz(f"game-econ-{no:02d}", [(f"c{i+1}", 1, ids[min(i, len(ids)-1)]) for i in range(len(c["stages"]))])
    for x in g.nodes: x["domain"] = ["econ"]
    A = (2027, 1, 2); r = (lambda z: z if isinstance(z, list) else [z])(c["ref"](ids, A)) + [ref("gognaa2026", "webpage", "Game Mechanics That Make Games Fun", [{"literal": "Gogna (@gognaa)"}], 2026, {"URL": "https://x.com/gognaa/status/2137959034422776174"}, "background", [ids[0]], {"title": True}, "저자 제공 이미지", A)] * bool(c.get("gref"))
    T = f"게임의 경제학 {no}장 · {c['t']}"
    write(B / f"ch{no:02d}", g, r, {"title": T, "series": "게임의 경제학 — 슬라임 경주장을 경영하라", "number": str(no), "creator": [{"name": "안상선", "role": "author", "affiliation": "(주)M-Robo"}], "date": "2027-01-02", "version": "0.1", "language": ["ko"], "license": "", "url": SITE + f"ch{no:02d}/", "about": ids[:3], "basedOn": [x["id"] for x in r], "educationalLevel": "입문", "learningResourceType": "interactive explainer", "suggestedCitation": "안상선 (2027). " + T + " v0.1."})
if __name__ == "__main__":
    from chapters import CH, FIG
    import chapters4, chapters2, chapters3, chapters5, chapters6
    from doc_lines import DOC
    for m in (chapters4, chapters2, chapters3, chapters5, chapters6): CH.update(m.CH); FIG.update(m.FIG)
    CH = dict(sorted(CH.items()))
    for no, (a, z) in DOC.items():
        if no in CH: d = CH[no]["dlg"]; d["hero"] = [["doc", *a]] + d["hero"]; d["outro"] = d["outro"] + [["doc", *z]]
    names = {n: c["t"] for n, c in CH.items()}; names[2] = "배당은 얼마로 하나"
    for no, c in CH.items():
        nav = [(no-1, names[no-1]) if no-1 in names else None, (no+1, names[no+1]) if no+1 in names else None]
        (B / f"ch{no:02d}/src.html").write_text(page(no, c, nav)); kg(no, c)
    for no, (i, d) in FIG.items():
        N = json.loads((B / f"ch{no:02d}/nums.json").read_text()); N = N if no < 5 or 12 < no < 19 else {k: str(v) for k, v in N.items()}; (B / f"ch{no:02d}/info.svg").write_text(i(N)); (B / f"ch{no:02d}/diag.svg").write_text(d(N)); print("그림", no)
