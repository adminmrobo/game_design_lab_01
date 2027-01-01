/* 5장: 카드 값은 0~10에 고르게 퍼짐, 한 장 견줄 때마다 수고 0.6 / 손님 점수 = 평균 + 성향×흔들림 / 다시 뽑기 */
var M5=(function(){function best(n){return 10*n/(n+1);}function net(n){return best(n)-.6*n;}
var C=[['방패',1,3],['로켓',.2,14],['돋보기',.5,6.4]],A={x1:-.3,x2:.3,x3:0};
function pick(W){var r={};for(var k in A){var b=-1e9,j=0;C.forEach(function(c,i){var w=i===1?W:c[2],s=c[1]*w+A[k]*w*Math.sqrt(c[1]*(1-c[1]));if(s>b+1e-9){b=s;j=i;}});r[k]=j;}return r;}
function opp(L){var s=L.slice().sort(function(a,b){return b-a;});return {best:s[0],lost:s[1],gain:s[0]-s[1]};}
function reroll(k){var t=7.5-k,F=Math.pow(t/10,3);return {cut:t,rate:F,val:t*F+7.5*(1-Math.pow(t/10,4)),gain:t*F+7.5*(1-Math.pow(t/10,4))-7.5};}
return {C:C,best:best,net:net,pick:pick,opp:opp,reroll:reroll};})();if(typeof module!=='undefined')module.exports=M5;
