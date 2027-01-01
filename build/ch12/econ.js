/* 12장: 의욕 = 차이 x e^(-차이/10) / n번째에 최고 기록을 깰 확률 1/n / 목표 아래는 2.25배로 아쉬움(목표가 15보다 멀면 눈에 안 들어옴) */
var M12=(function(){function will(g){return g<=0?0:g*Math.exp(-g/10)/(10*Math.exp(-1))*100;}function rec(n){var s=0;for(var i=2;i<=n;i++)s+=1/i;return s;}
function sim(n,R){var b=-1,l=null,r=0,p=0,A=[],g=[];for(var i=0;i<n;i++){var x=60+R()*40;if(i){if(x>b)r++;if(x>l)p++;}g.push([x,x>b]);b=Math.max(b,x);l=x;}return {rec:r,last:p,g:g};}
function val(d){return d>=0?d:2.25*d;}function step(x,G){var nx=null;G.forEach(function(g){if(g>x&&(nx===null||g<nx))nx=g;});return nx===null||nx-x>15?1:2.25;}function push(G){var s=0;for(var x=0;x<30;x++)s+=step(x,G);return s;}
return {will:will,rec:rec,sim:sim,val:val,step:step,push:push};})();if(typeof module!=='undefined')module.exports=M12;
