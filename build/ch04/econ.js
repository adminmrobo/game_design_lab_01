/* 4장 모형: 누르는 오차는 평균 0, 흩어짐 sd(ms)인 종 모양. 완벽 구간이면 3개, 좋음 구간(±150ms)이면 1개 */
var E4=(function(){function erf(x){var t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x<0?-y:y;}
function inn(h,sd){return erf(h/sd/Math.SQRT2);}function val(sd,w){var p=inn(w/2,sd),g=Math.max(0,inn(150,sd)-p);return {p:p,g:g,ev:3*p+g};}
function combo(gap,lim){var q=1-Math.exp(-(lim||2)/gap);return {q:q,len:q/(1-q)};}
function sdn(n){return 60+140*Math.pow(.6,n);}function practice(c,w){var b=0,bv=-9,L=[];for(var n=0;n<=10;n++){var v=val(sdn(n),w||100).ev,t=v-c*n;L.push([n,sdn(n),v,t]);if(t>bv+1e-9){bv=t;b=n;}}return {best:b,L:L};}
return {inn:inn,val:val,combo:combo,sdn:sdn,practice:practice};})();if(typeof module!=='undefined')module.exports=E4;
