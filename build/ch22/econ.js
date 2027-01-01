/* 22장: 지름길의 값은 0~100에 고르게 퍼짐, 한 번 찾는 수고 c / 굴 셋과 힌트 / 새 도구와 기억 */
var M22=(function(){function cut(c){return 100-Math.sqrt(200*c);}function times(c){return 100/(100-cut(c));}function sim(c,R){var z=cut(c),L=[];while(L.length<60){var v=R()*100;L.push(v);if(v>=z)break;}return L;}
function hint(a){var cost=8*(a+(1-a)*2.5);return {cost:cost,net:30-cost,worth:16-cost,joy:a<1?12:0,all:30-cost+(a<1?12:0)};}function tool(k,d,map){var r=map?1:Math.pow(.7,d);return {mem:r,val:10*k*r};}
return {cut:cut,times:times,sim:sim,hint:hint,tool:tool};})();if(typeof module!=='undefined')module.exports=M22;
