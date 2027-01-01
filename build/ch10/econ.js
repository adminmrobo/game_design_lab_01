/* 10장: 그림 다섯 가지, 세 줄 / 다시 도전까지 기다리는 초, 한 번 질 때 그만둘 비율 5%+초당 2% */
var M10=(function(){function odds(k){return {win:1/(k*k),near:3*(k-1)/(k*k),far:1-1/(k*k)-3*(k-1)/(k*k)};}
function retry(p,w){var g=Math.min(1,.05+.02*w),c=(1-p)*(1-g);return {quit:g,clear:p/(1-c),tries:1/(1-c)};}function spin(k,R){return [0,0,0].map(function(){return Math.floor(R()*k);});}
return {odds:odds,retry:retry,spin:spin};})();if(typeof module!=='undefined')module.exports=M10;
