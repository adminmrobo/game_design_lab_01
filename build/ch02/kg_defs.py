"""2장 지식 색인. 실행: python3 build/ch02/kg_defs.py → node build/build.js"""
import sys, pathlib
B = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(B.parent))
from kgcommon import KG, ref, write
URL = "https://adminmrobo.github.io/game_design_lab_01/ch02/"
g = KG("game_econ_ch02", URL, "econ"); n, e = g.n, g.e
C = lambda k, ko, en, a, d, t="Concept": n("lab:%s/%s" % (t.lower(), k), t, ko, en, a, 1, d)
ret = C("expected-return-per-ticket", "돌려주는 몫(확률 × 배당)", "Expected return per ticket", "#c1", "쿠키 1개를 받을 때마다 평균으로 돌려주는 양. 1을 넘으면 회사가 손해다.")
hole = C("mispriced-odds", "배당표의 구멍", "Mispriced odds", "#c1", "몫이 1을 넘는 선택지. 계산하는 손님이 몰린다.")
arb = C("arbitrage", "차익거래", "Arbitrage", "#c1", "가격이 잘못 매겨진 틈에서 이득을 보는 일. 여기서는 평균 이익까지 넓은 뜻으로 쓴다.")
take = C("take-rate", "떼는 비율", "Take rate", "#c2", "100%에서 돌려주는 몫을 뺀 것. 회사가 평균으로 가져가는 비율.")
inv = C("odds-from-return", "몫에서 배당 구하기", "Odds from target return", "#c2", "배당 = 돌려줄 몫 ÷ 1등 할 확률.", "Method")
ab = C("simulated-customers", "가상 손님 실험", "Simulated customers", "#c3", "규칙대로 움직이는 손님을 여러 날 지내게 해 정책을 비교하는 방법.", "Method")
rtn = C("retention", "재방문", "Retention", "#c3", "손님이 다시 오는 비율. 날마다 곱해져 큰 차이가 된다.")
hor = C("evaluation-horizon", "평가 기간", "Evaluation horizon", "#c3", "며칠의 결과로 좋고 나쁨을 정하는가. 기간이 바뀌면 1등이 바뀐다.")
risk = C("risk-aversion", "위험회피", "Risk aversion", "#c4", "평균이 같으면 덜 흔들리는 쪽을 좋아하는 성질.")
pw = C("probability-weighting", "작은 확률을 크게 느끼기", "Probability weighting", "#c4", "드문 일의 확률을 실제보다 크게 느끼는 경향.")
sur = C("surprise-reward", "깜짝 보상", "Surprise reward", "#c4", "가끔 크게 주는 보상. 평균을 지키려면 평소 보상을 낮춰야 한다.")
cb = C("comeback-mechanic", "역전 장치", "Comeback mechanic", "#c5", "뒤처진 쪽을 돕는 규칙. 이길 확률을 바꾼다.")
L = C("metric-blindness", "성적표에 없는 것은 보이지 않는다", "Metric blindness", "#c3", "매출만 최고로 만들면 떠난 손님이 드러나지 않는다.", "Limitation")
for a, b in [(ret, take), (take, inv), (inv, ab), (rtn, hor)]: e(a, "prerequisiteOf", b, "#sum")
e(hole, "partOf", ret, "#c1"); e(arb, "partOf", hole, "#c1"); e(ab, "solves", take, "#c3"); e(ab, "hasLimitation", L, "#c3"); e(risk, "contrastsWith", pw, "#c4"); e(sur, "partOf", ret, "#c4"); e(cb, "raises", hole, "#c5")
for k, ko, a, t in [("coupon-stacking", "쿠폰 겹쳐 쓰기", "#c1", hole), ("model-shop", "모형 가게에서 먼저 장사해 보기", "#c3", ab), ("new-recipe-cost", "조리법이 바뀌면 원가도 다시", "#c5", cb)]:
    x = n("lab:analogy/" + k, "Analogy", ko, k.replace("-", " "), a, 1); e(x, "analogyOf", t, a)
q = n("lab:question/how-much-to-take", "Question", "회사는 몇 퍼센트를 가져가야 할까?", "How much should the house take?", "#top", 1); e(take, "raises", q, "#top")
for s, t in [("c1", hole), ("c2", inv), ("c3", hor), ("c4", sur), ("c5", cb), ("duel", L)]: g.quiz("game-econ-02", [(s, 1, t)])
A = (2027, 1, 2)
refs = [ref("tversky1992cpt", "article-journal", "Advances in Prospect Theory: Cumulative Representation of Uncertainty", [{"family": "Tversky", "given": "Amos"}, {"family": "Kahneman", "given": "Daniel"}], 1992, {"container-title": "Journal of Risk and Uncertainty", "volume": "5", "page": "297-323"}, "background", [pw], {"title": True}, "서지 기억값, 원문 대조 필요", A),
        ref("gognaa2026", "webpage", "Game Mechanics That Make Games Fun", [{"literal": "Gogna (@gognaa)"}], 2026, {"URL": "https://x.com/gognaa/status/2137959034422776174"}, "background", [sur, cb], {"title": True}, "저자 제공 이미지 20장", A),
        ref("ahn2026slime", "webpage", "AI로 풀어보는 게임 시리즈 ⑤ 슬라임 레이스", [{"literal": "안상선"}], 2026, {"URL": "https://adminmrobo.github.io/ai_game_lab/slime/"}, "primary", [ret], {"title": True, "url": True}, "저장소 원문", A)]
T = "게임의 경제학 2장 · 배당은 얼마로 하나"
for x in g.nodes: x["domain"] = ["econ"]
write(B, g, refs, {"title": T, "series": "게임의 경제학 — 슬라임 경주장을 경영하라", "number": "2", "creator": [{"name": "안상선", "role": "author", "affiliation": "(주)M-Robo"}], "date": "2027-01-02", "version": "0.1", "language": ["ko"], "license": "", "url": URL, "about": [ret, take, cb], "basedOn": [r["id"] for r in refs], "educationalLevel": "입문", "learningResourceType": "interactive explainer", "suggestedCitation": "안상선 (2027). " + T + " v0.1."})
