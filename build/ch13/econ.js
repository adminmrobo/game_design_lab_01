/* 13장: 개발비 5,000만 원, 한 명당 서버비 500원, 관심 손님의 낼 마음은 0~4만 원에 고르게 퍼짐 */
var M13=(function(){var F=5e7,c=500,MX=40000;function avg(n){return F/n+c;}function pack(N,P){var n=N*Math.max(0,1-P/MX);return {n:n,rev:n*P,profit:n*(P-c)-F};}
function free(N,conv,arp){return {rev:N*conv*arp,profit:N*(conv*arp-c)-F,pay:N*conv};}return {F:F,c:c,avg:avg,pack:pack,free:free};})();if(typeof module!=='undefined')module.exports=M13;
