/* 7장: 돌진>점프>방패>돌진, 이기면 +1 지면 -1, 돌진의 승리만 W점 / 섞는 비율 / 버릇 */
var M7=(function(){function pay(m,W){W=W||1;return [W*m[1]-m[2],m[2]-W*m[0],m[0]-m[1]];}function eq(W){var s=2+W;return [1/s,1/s,W/s];}function beat(k){return [2,0,1][k];}
function score(a,b){return a===b?0:beat(b)===a?1:-1;}
function AI(){var h=[],c={};return {guess:function(){var k=h.slice(-1).join(),z=c[k],t=[0,0,0];h.forEach(function(x){t[x]+=.34;});if(z)z.forEach(function(v,i){t[i]+=v;});var m=0;t.forEach(function(v,i){if(v>t[m])m=i;});return beat(m);},see:function(x){var k=h.slice(-1).join();c[k]=c[k]||[0,0,0];c[k][x]++;h.push(x);}};}
return {pay:pay,eq:eq,beat:beat,score:score,AI:AI};})();if(typeof module!=='undefined')module.exports=M7;
