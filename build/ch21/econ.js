/* 21장: 경주로에 n명이 함께 달리면 한 명의 즐거움은 10-n / 줄어드는 마당의 만남 */
var M21=(function(){function one(n){return 10-n;}function all(n){return n*(10-n);}function enter(t){return Math.max(0,Math.min(10,Math.floor(10-t)));}
function field(T,end){var n=100,A=1,o=[[0,100,1,20]],dt=.02;for(var t=dt;t<=end+1e-9;t+=dt){A=T?Math.max(.02,1-t/T):1;var m=.002*n*n/A;n=Math.max(1,n-m*dt);o.push([t,n,A,.2*n/100/A]);}return o;}
return {one:one,all:all,enter:enter,field:field};})();if(typeof module!=='undefined')module.exports=M21;
