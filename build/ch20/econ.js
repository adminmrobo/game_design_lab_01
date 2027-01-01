/* 20장: 사려는 손님 열 명(20~2), 팔려는 손님 열 명(1~19) / 봉인 입찰 / 거래 수수료 */
var M20=(function(){var B=[20,18,16,14,12,10,8,6,4,2],S=[1,3,5,7,9,11,13,15,17,19];function at(p){var b=B.filter(function(v){return v>=p;}).length,s=S.filter(function(v){return v<=p;}).length,n=Math.min(b,s),g=0;for(var i=0;i<n;i++)g+=B[i]-S[i];return {b:b,s:s,n:n,gain:g};}
function fee(t){var n=0,g=0;for(var i=0;i<10;i++)if(B[i]-S[i]>=t){n++;g+=B[i]-S[i];}return {n:n,gain:g,rev:n*t,left:g-n*t};}
function auc(n){return 100*(n-1)/(n+1);}function sim(n,N,R){var a=0,b=0;for(var i=0;i<N;i++){var v=[];for(var j=0;j<n;j++)v.push(R()*100);v.sort(function(x,y){return y-x;});a+=v[0]*(n-1)/n;b+=v[1];}return {first:a/N,second:b/N};}function RNG(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};}
return {B:B,S:S,at:at,fee:fee,auc:auc,sim:sim,RNG:RNG};})();if(typeof module!=='undefined')module.exports=M20;
