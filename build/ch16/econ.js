/* 16장: 평생 가치 / 배틀패스(한 달에 오는 날 0~30 고르게, 6일 모자라면 마저 채움, 완주 80%·미완주 30% 갱신) / 아까움 */
var M16=(function(){function ltv(m,r){return m/(1-r);}function pass(D,cost){var c=Math.min(1,(36-D)/30),r=.8*c+.3*(1-c),p=10000-cost*c;return {comp:c,renew:r,first:p,life:p/(1-r)};}
function pull(s){var v=Math.min(100,50+10*s),sad=v-50;return {visit:v,sad:sad,renew:.8*50+.4*sad+.6*(100-v)};}return {ltv:ltv,pass:pass,pull:pull};})();if(typeof module!=='undefined')module.exports=M16;
