/* 17장: 한 번에 1,000원, 당첨 확률 q. cap=확정 횟수(0이면 없음), stop=지출 한도 횟수(0이면 없음) */
var M17=(function(){function mean(q,n){return n?(1-Math.pow(1-q,n))/q:1/q;}function med(q){return Math.ceil(Math.log(.5)/Math.log(1-q));}function need(q,s){return Math.ceil(Math.log(s)/Math.log(1-q));}
function set(k){var s=0;for(var i=1;i<=k;i++)s+=k/i;return s;}function draw(q,cap,stop,R){var n=0;while(true){n++;if(R()<q||(cap&&n>=cap))return [n,1];if(stop&&n>=stop)return [n,0];}}
function sim(q,cap,stop,N,R){var a=[],w=0;for(var i=0;i<N;i++){var x=draw(q,cap,stop,R);a.push(x[0]);w+=x[1];}a.sort(function(x,y){return y-x;});var s=a.reduce(function(x,y){return x+y;},0),t=a.slice(0,N/10).reduce(function(x,y){return x+y;},0);return {mean:s/N,max:a[0],med:a[Math.floor(N/2)],top:t/s,win:w/N,a:a};}
function RNG(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
return {mean:mean,med:med,need:need,set:set,sim:sim,RNG:RNG};})();if(typeof module!=='undefined')module.exports=M17;
