/* 19장: 쿠키 총량 1만 개에서 시작, 날마다 경주 보상 1,000개, 하루에 팔리는 물건 1,000개. 물가 = 쿠키 총량 / 물건 */
var M19=(function(){function run(F,s,n){var M=10000,P=[M/1000];for(var i=0;i<n;i++){M=M*(1-s)+F;P.push(M/1000);}return P;}function price(F,s,n){return run(F,s,n)[n];}function rest(F,s){return s?F/s/1000:Infinity;}
function buy(c,P){return c/P;}function cap(P,c){return Math.min(1,c/P);}
return {run:run,price:price,rest:rest,buy:buy,cap:cap};})();if(typeof module!=='undefined')module.exports=M19;
