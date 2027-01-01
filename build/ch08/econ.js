/* 8장: 함께 쓸 때의 덤 / 조합 수와 검사 시간 / 두 팀이 따로 정하는 값(수요 12 - 두 값의 합) */
var M8=(function(){function syn(a,b,t){return t-a-b;}function pairs(n){return n*(n-1)/2;}function work(n,e){return {pairs:pairs(n),make:10*n,test:e*pairs(n),all:10*n+e*pairs(n)};}function bad(n,p){return 1-Math.pow(1-p,pairs(n));}
function sell(a,b){var q=Math.max(0,12-a-b);return {q:q,a:a*q,b:b*q,sum:(a+b)*q,cs:q*q/2};}function reply(o){return Math.max(0,(12-o)/2);}
return {syn:syn,pairs:pairs,work:work,bad:bad,sell:sell,reply:reply};})();if(typeof module!=='undefined')module.exports=M8;
