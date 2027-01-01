# 게임의 경제학 — 슬라임 경주장을 경영하라

재미있는 규칙이 어떻게 행동과 매출, 이용자의 손익으로 이어지는지 경주장을 경영하며 배우는 연구실 해설 시리즈(6부 24장)입니다.
[AI로 풀어보는 게임](https://adminmrobo.github.io/ai_game_lab/)의 2부입니다.

- 페이지: https://adminmrobo.github.io/game_design_lab_01/
- 공개(시험판): **1부 1~4장** — 손님은 왜 오나 · 배당은 얼마로 하나 · 멈출까, 더 갈까 · 손맛에도 값이 있다
- 공개(시험판): **4부 13~18장** — 한 번 팔까, 공짜로 열까 · 누구에게 얼마를 받나 · 입장료와 묶음 · 다음 달에도 올까 · 확률을 팔아도 되나 · 광고를 보면 쿠키를
- 장마다 애니메이션, 다이어그램, 한 장 인포그래픽이 들어 있습니다.
- 기획안: [docs/PLAN.md](docs/PLAN.md)

## 다시 만들기

```bash
node code/check_ch02.js          # 2장 숫자 검산
node code/check_part1.js         # 1·3·4장 숫자 검산
node code/check_part4.js         # 13~18장 숫자 검산
python3 build/ch02/kg_defs.py    # 2장 지식 색인
python3 build/make.py            # 2장을 뺀 원고·색인, 모든 장의 그림
node build/build.js              # index.html, chNN
```

원고는 `build/`에서 고칩니다. `index.html`과 `chNN/index.html`은 조립 결과입니다.
쿠키는 연습용이며 모든 숫자는 교육용 예시입니다. 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.

글 · 안상선 ((주)M-Robo 대표)
