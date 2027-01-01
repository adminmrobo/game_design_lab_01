/* 3장 모형: 주머니 10개에서 시작, 성공하면 두 배, 실패하면 0. 단계가 오를수록 성공 확률이 낮아진다 */
var E3=(function(){var PS=[.9,.75,.6,.45,.3,.15];function pot(k){return 10*Math.pow(2,k);}function reach(k){return PS.slice(0,k).reduce(function(a,b){return a*b;},1);}function plan(k){return pot(k)*reach(k);}
function stop(a){for(var k=0;k<PS.length;k++)if(PS[k]*Math.pow(2,a)<=1)return k;return PS.length;}
function play(k,R){for(var i=0;i<k;i++)if(R()>=PS[i])return 0;return pot(k);}
function learn(n,R){var b=0,bv=-1,v=[];for(var k=0;k<=6;k++){var s=0;for(var i=0;i<n;i++)s+=play(k,R);v.push(s/n);if(v[k]>bv){bv=v[k];b=k;}}return {best:b,v:v};}
function RNG(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
return {PS:PS,pot:pot,reach:reach,plan:plan,stop:stop,play:play,learn:learn,RNG:RNG};})();if(typeof module!=='undefined')module.exports=E3;
