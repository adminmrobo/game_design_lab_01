/* 9장: 느낀 짜릿함 = 장면의 세기 - 익숙해진 정도(장면마다 차이의 절반씩 따라감) / 기억 = (가장 짜릿한 장면 + 마지막 장면) / 2 */
var M9=(function(){function feel(L){var a=0,o=L.map(function(x){var f=Math.max(0,x-a);a+=.5*(x-a);return f;}),s=o.reduce(function(p,q){return p+q;},0),m=Math.max.apply(null,o);return {f:o,sum:s,peak:m,end:o[o.length-1],mem:(m+o[o.length-1])/2,cost:L.reduce(function(p,q){return p+q;},0)};}
var P={hard:[10,10,10,10,10,10,10,10],calm:[4,4,4,4,4,4,4,4],up:[3,4,5,6,7,8,9,10],wave:[6,2,7,2,8,2,2,10]};
function best(){var V=[2,6,10],b=null;for(var i=0;i<6561;i++){var L=[],x=i;for(var j=0;j<8;j++){L.push(V[x%3]);x=Math.floor(x/3);}var r=feel(L);if(!b||r.sum>b.r.sum+1e-9)b={L:L,r:r};}return b;}
function boss(k){var L=[4,4,4,4,4,4,4,4];L[k-1]=10;return L;}
return {feel:feel,P:P,best:best,boss:boss};})();if(typeof module!=='undefined')module.exports=M9;
