/* 15장: 묶음(세 손님·두 상품) / 이부가격(많이 타는 손님 10−p번, 적게 타는 손님 6−p번, 한 번에 원가 1천 원). 단위 천 원 */
var M15=(function(){var S={opp:[[9,3],[3,9],[6,6]],same:[[9,9],[3,3],[6,6]]};function one(v){var b=[0,0];v.forEach(function(p){var r=p*v.filter(function(x){return x>=p;}).length;if(r>=b[0])b=[r,p];});return b;}
function sell(k){var A=S[k],a=one(A.map(function(x){return x[0];})),b=one(A.map(function(x){return x[1];})),c=one(A.map(function(x){return x[0]+x[1];}));return {sep:a[0]+b[0],bun:c[0],pb:c[1]};}
function ride(p){return {q:10-p,profit:(p-1)*(10-p),cs:(10-p)*(10-p)/2,all:(p-1)*(10-p)+(10-p)*(10-p)/2};}
/* 적게 타는 손님 k명 + 많이 타는 손님 1명 */
function both(p,k){var fee=(6-p)*(6-p)/2;return {fee:fee,profit:(k+1)*fee+(p-1)*((10-p)+k*(6-p))};}function bestBoth(k){var b={profit:-1};for(var p=1;p<=6;p+=.1){p=Math.round(p*10)/10;var r=both(p,k);if(r.profit>b.profit+1e-9)b={p:p,fee:r.fee,profit:r.profit};}return b;}
return {S:S,sell:sell,ride:ride,both:both,bestBoth:bestBoth};})();if(typeof module!=='undefined')module.exports=M15;
