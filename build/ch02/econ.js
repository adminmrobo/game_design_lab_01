/* 슬라임 경주장 경영 엔진 — 2장 「배당은 얼마로 하나」
   경주 규칙은 ai_game_lab ⑤ 슬라임 레이스와 같다(결승선 30, 숨은 빠르기, 그날 상태). 달라진 점: 상태는 손님에게 보이지 않고,
   역전 바람(comeback)을 넣으면 뒤처진 슬라임이 그 거리만큼 더 빨리 뛴다. 페이지와 code/check_ch02.js가 함께 쓴다. */
var EC=(function(){
'use strict';
function RNG(seed){var s=(seed>>>0)||1;return function(){s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
var SL=[{name:'말랑이',base:1.00,old:2.6},{name:'퐁당이',base:0.98,old:3.6},{name:'몽글이',base:0.965,old:5.6},{name:'쫀득이',base:0.95,old:6.2},{name:'출렁이',base:0.93,old:8.4}];
var CM=[1.035,1.0,0.965],LEN=30,WIND=[0,6,18]; /* 없음·약·강 */
function race(R,wind,track){R=R||Math.random;var d=[0,0,0,0,0],c=d.map(function(){var x=R();return x<.25?0:x<.75?1:2;}),h=track?[d.slice()]:null,lead=0;
  for(var t=0;t<400;t++){var nl=0;for(var i=0;i<5;i++){var b=1+(wind||0)*(lead-d[i])/LEN;d[i]+=SL[i].base*CM[c[i]]*b*(0.1+1.8*R());}
    for(i=0;i<5;i++)nl=Math.max(nl,d[i]);lead=nl;if(track)h.push(d.slice());if(lead>=LEN)break;}
  return {win:d.indexOf(lead),hist:h};}
function odds(p,ret){return p.map(function(q){return Math.round(ret/q*10)/10;});}
function draw(p,R){var x=R(),s=0;for(var i=0;i<5;i++){s+=p[i];if(x<s)return i;}return 4;}
/* 손님 세 부류: 0 꾸준파(X1) 가장 자주 이기는 슬라임·8번 내리 지면 귀가, 1 한방파(X2) 배당이 가장 큰 슬라임, 2 계산파(X3) 몫이 가장 큰 슬라임·저마다 정한 한도(0.60~0.95)보다 몫이 작으면 안 함 */
function pick(k,p,o){var b=0,f=k===0?function(i){return p[i];}:k===1?function(i){return o[i];}:function(i){return p[i]*o[i];};for(var i=1;i<5;i++)if(f(i)>f(b)+1e-12)b=i;return b;}
var BUD=20,MAXR=40,STREAK=8,FL=[0.60,0.95];
/* 하루: 쿠키 20개로 시작, 한 번에 1개, 많아야 40번. gold>0이면 그 확률로 배당 ×3(황금 경주), 평소 배당은 그만큼 낮춘다 */
function day(k,p,o,R,gold,floor){var i=pick(k,p,o);if(k===2&&p[i]*o[i]<(floor||0))return {n:0,net:0,bust:0,refuse:1,hits:0};
  var c=BUD,n=0,ls=0,hits=0,g=gold||0,m=1/(1+2*g);while(c>=1&&n<MAXR){c-=1;n++;if(draw(p,R)===i){c+=o[i]*m*(g&&R()<g?3:1);ls=0;hits++;}else{ls++;if(k===0&&ls>=STREAK)break;}}
  return {n:n,net:BUD-c,bust:c<1?1:0,refuse:0,hits:hits};}
/* 다시 올 확률 = 바닥 + 즐긴 경주 수 × 기울기. 40번 다 즐기면 셋 다 96% */
var SENS=[[0.86,0.0025],[0.76,0.005],[0.56,0.01]];
function back(n,s){s=SENS[s==null?1:s];return s[0]+s[1]*n;}
/* 손님 N명을 D일 동안. 돌려줌: 첫날·기간 매출(주인이 가져간 쿠키), 30일째 남은 손님, 방문당 경주 수, 상위 10% 비중 */
function month(ret,p,N,D,R,o,sens,gold){o=o||p.map(function(q){return ret/q;});var tot=0,first=0,left=0,rn=0,vis=0,spend=[],byk=[0,0,0],curve=new Array(D).fill(0);
  for(var j=0;j<N;j++){var k=j%3,s=0,d=0,f=k===2?FL[0]+(FL[1]-FL[0])*R():0;for(;d<D;d++){var x=day(k,p,o,R,gold,f);vis++;rn+=x.n;s+=x.net;curve[d]+=x.net;if(d===0)first+=x.net;if(x.refuse||R()>=back(x.n,sens)){d++;break;}if(d===D-1){left++;}}
    tot+=s;byk[k]+=s;spend.push(Math.max(0,s));}
  spend.sort(function(a,b){return b-a;});var S=spend.reduce(function(a,b){return a+b;},0),T=spend.slice(0,Math.round(N/10)).reduce(function(a,b){return a+b;},0);
  for(var i=1;i<D;i++)curve[i]+=curve[i-1];
  return {first:first/N,total:tot/N,left:left/N,races:rn/vis,top10:S?T/S:0,visits:vis/N,byk:byk.map(function(v){return v/(N/3);}),curve:curve.map(function(v){return v/N;})};}
return {RNG:RNG,SL:SL,WIND:WIND,LEN:LEN,race:race,odds:odds,draw:draw,pick:pick,day:day,back:back,month:month,BUD:BUD,MAXR:MAXR,STREAK:STREAK,FL:FL,SENS:SENS};
})();
if(typeof module!=='undefined')module.exports=EC;
