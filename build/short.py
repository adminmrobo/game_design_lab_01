"""원고를 짧게 쓰기 위한 도우미"""
import re
from figs import S, info, INK, TEAL, RED, AMB, VIO, MUT
from chapters import rg, tb, bt, ct, cv, ins, tbl, Q
from chapters4 import art, R, hb, dg, A_, n
def D(*L):
    """'robo16 말' → 대사 한 줄"""
    o = []
    for x in L: m = re.match(r"([a-z]+\d?)_(\d\d) (.*)", x, re.S); o.append([m[1], f"{m[1]}_e{m[2]}", m[3]])
    return o
def st(nav, h, tags, p, why, math, panel, ex, lim, **k): return dict(nav=nav, h=h, tags=tags, p=p, why=why, math=math, panel=panel, ex=ex, lim=lim, **k)
def web(i, t, y, u): 
    from kgcommon import ref
    return lambda ids, A: ref(i, "webpage", t, [{"literal": "안상선"}], y, {"URL": u}, "background", [ids[0]], {"title": True}, "저장소", A)
def many(*F): return lambda ids, A: [f(ids, A) for f in F]
def bx(i): return f'<div id="{i}"></div>'
