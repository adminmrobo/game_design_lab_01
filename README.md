# 게임의 경제학 — 슬라임 경주장을 경영하라

재미있는 규칙이 어떻게 행동과 매출, 이용자의 손익으로 이어지는지 경주장을 경영하며 배우는 연구실 해설 시리즈(6부 24장)입니다.
[AI로 풀어보는 게임](https://adminmrobo.github.io/ai_game_lab/)의 2부입니다.

- 페이지: https://adminmrobo.github.io/game_design_lab_01/
- 공개: **2장 · 배당은 얼마로 하나** (`ch02/`, 시험판)
- 기획안: [docs/PLAN.md](docs/PLAN.md)

## 다시 만들기

```bash
node code/check_ch02.js          # 숫자 검산 → build/ch02/nums.json
python3 build/ch02/kg_defs.py    # 지식 색인
node build/build.js              # index.html, ch02/index.html
```

원고는 `build/`에서 고칩니다. `index.html`과 `ch02/index.html`은 조립 결과입니다.
쿠키는 연습용이며 모든 숫자는 교육용 예시입니다. 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.

글 · 안상선 ((주)M-Robo 대표)
