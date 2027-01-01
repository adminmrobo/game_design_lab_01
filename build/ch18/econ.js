/* 18장: 하루 광고 a번이면 다음 날 남을 비율 97% − 0.5%×a² / 양면시장 / 광고 없애기 상품 */
var M18=(function(){function stay(a){return Math.max(0,.97-.005*a*a);}function month(a){var s=stay(a),d=s>=1?30:(1-Math.pow(s,30))/(1-s);return {stay:s,days:d,rev:10*a*d,left:Math.pow(s,30)};}
function two(r,p){var u=(2+r)/12,a=(20-p)/20;return {u:u,a:a,views:1000*u*a,profit:1000*u*a*(p-r-1)};}function best(fix){var b={profit:-1e9};for(var r=0;r<=10;r+=.5)for(var p=1;p<=20;p+=.5){if(fix!=null&&r!==fix)continue;var x=two(r,p);if(x.profit>b.profit)b={r:r,p:p,profit:x.profit,views:x.views};}return b;}
function off(P){var b=1-P/10000;return {buy:b,rev:P*b+900*(1-b)};}return {stay:stay,month:month,two:two,best:best,off:off};})();if(typeof module!=='undefined')module.exports=M18;
