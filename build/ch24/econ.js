/* 24장 연습장: 네 사업장의 계산. 앞 장의 모형을 단순하게 합쳤다. env = 주어진 조건, dec = 내 결정 */
var M24=(function(){
function phi(z){var t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;}
function days(s,n){return s>=1?n:(1-Math.pow(s,n))/(1-s);}
/* A 경주: 떼는 몫 h%, 예고 T초 / 손님의 반응 시간 u, 지루함 g */
function race(e,d){var dodge=phi((d.T-e.u)/.1),st=Math.max(0,.99-.00007*d.h*d.h-.08*(1-dodge)-.03*e.g*d.T),D=days(st,30);return {dodge:dodge,stay:st,left:Math.pow(st,30),day:2*d.h,rev:2*d.h*D,sat:Math.max(0,100-d.h-40*(1-dodge)-10*e.g*d.T)};}
/* B 가게: 가벼운 900 · 즐기는 80 · 열성 H명의 낼 마음(천 원) */
var V=[[1,1,1],[2,10,15],[5,40,100]];
function shop(e,d){var P=[1,d.m,d.p],N=[900,80,e.H],rev=0,cs=0,pk=[],no=0,top=0;V.forEach(function(v,k){var b=-1e-6,j=-1;P.forEach(function(p,i){var z=v[i]-p;if(z>b+1e-9||(Math.abs(z-b)<1e-9&&j>=0&&p>P[j])){b=z;j=i;}});pk.push(j);if(j<0)no+=N[k];else{rev+=P[j]*N[k];cs+=b*N[k];if(k===2)top=P[j]*N[k];}});return {rev:rev/10,cs:cs/10,pick:pk,no:no,top:rev?top/rev:0};}
/* C 뽑기와 광고: 확률 q%, 한 달 한도 s(0=없음), 하루 광고 a. 손님의 5%가 뽑기를 산다(한 번 1,000원) */
function gacha(e,d){var q=e.q/100,s=d.s||300,win=1-Math.pow(1-q,s),mean=win/q,st=Math.max(0,.985-.005*d.a*d.a-.00006*s),D=days(st,30);return {win:win,mean:mean,stay:st,left:Math.pow(st,30),max:s*1000,ad:10*d.a*D,sell:50*mean*D/30,rev:10*d.a*D+50*mean*D/30};}
/* D 쿠키 나라: 하루 보상 F, 배수구 s% / 자동 프로그램이 만드는 쿠키 B */
function land(e,d){var M=10000,i,L=[10];for(i=0;i<30;i++){M=M*(1-d.s/100)+d.F+e.B;L.push(M/1000);}var P=L[30],go=1-Math.exp(-d.F/500),v=Math.exp(-.6*Math.abs(Math.log(P/10))),joy=Math.max(0,100*go*v-.8*d.s);return {P:P,path:L,save:100/P,day:d.F/100/P,joy:joy};}
var G={race:{f:race,k:'rev',d:{h:[0,40,1],T:[.2,1.5,.05]}},shop:{f:shop,k:'rev',d:{m:[1,40,1],p:[10,100,1]}},gacha:{f:gacha,k:'rev',d:{s:[0,300,10],a:[0,8,1]}},land:{f:land,k:'joy',d:{F:[0,3000,100],s:[0,20,1]}}};
function best(n,e,ok){var g=G[n],K=Object.keys(g.d),A=g.d[K[0]],B=g.d[K[1]],b=null;for(var i=0;A[0]+i*A[2]<=A[1]+1e-9;i++)for(var j=0;B[0]+j*B[2]<=B[1]+1e-9;j++){var d={};d[K[0]]=+(A[0]+i*A[2]).toFixed(4);d[K[1]]=+(B[0]+j*B[2]).toFixed(4);var r=g.f(e,d);if(ok&&!ok(r,d))continue;if(!b||r[g.k]>b.r[g.k]+1e-9)b={d:d,r:r};}return b;}
return {race:race,shop:shop,gacha:gacha,land:land,best:best,G:G,phi:phi};})();if(typeof module!=='undefined')module.exports=M24;
