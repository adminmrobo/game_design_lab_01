/* 1장 모형: 손님의 수고는 0~5개 사이에 고르게 퍼짐 / 안전한 길 1개, 위험한 길은 성공 확률 q로 m개 / 느낌 = 쿠키^a */
var E1=(function(){function visit(r){r=Math.max(0,Math.min(5,r));return {n:20*r,profit:20*r*(3-r)};}
var TY=[['X1 꾸준파',.5],['X3 계산파',1],['X2 한방파',1.5]];function felt(q,m,a){return q*Math.pow(m,a);}function need(q,a){return Math.pow(1/q,1/a);}
/* 손님 100명의 a가 0.4~1.4에 고르게 퍼졌을 때 위험한 길을 고르는 비율 */
function share(q,m){if(m<=1)return 0;return Math.max(0,Math.min(1,1.4-Math.log(1/q)/Math.log(m)));}
function forShare(q,s){return Math.pow(1/q,1/(1.4-s));}
return {visit:visit,TY:TY,felt:felt,need:need,share:share,forShare:forShare};})();if(typeof module!=='undefined')module.exports=E1;
