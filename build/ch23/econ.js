/* 23장: 열 시간을 재는 일과 안 재는 일에 나눔 / AI가 고르는 규칙 / 돌고 도는 교환 */
var M23=(function(){function work(b){var x=Math.min(10,5+b);return {x:x,y:10-x,val:10*Math.sqrt(x)+10*Math.sqrt(10-x),seen:2*x};}
function rule(h,a,s){var day=2*h+10*a+40*(1-Math.pow(.98,s)),st=Math.max(0,.985-.00006*h*h-.005*a*a-.0001*s),d=(1-Math.pow(st,30))/(1-st),sat=100-h-5*a-.1*s,top=s*1000;return {day:day,stay:st,mon:day*d,left:Math.pow(st,30),sat:sat,top:top};}
var G={day:function(r){return r.day;},mon:function(r){return r.mon;},all:function(r){return r.top>50000||r.sat<80?-1:r.mon;}};
function best(g){var b=null;for(var h=0;h<=40;h+=5)for(var a=0;a<=8;a++)for(var s=0;s<=200;s+=25){var r=rule(h,a,s),v=G[g](r);if(!b||v>b.v)b={v:v,h:h,a:a,s:s,r:r};}return b;}
function loop(a,b,c,f){return a*b*c*Math.pow(1-f,3);}
return {work:work,rule:rule,best:best,loop:loop};})();if(typeof module!=='undefined')module.exports=M23;
