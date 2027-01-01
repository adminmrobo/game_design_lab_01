/* 11장: 피하는 데 평균 0.45초·흔들림 0.1초 / 예고가 맞을 확률 / 억울한 패배 */
var M11=(function(){function phi(z){var t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;}
function dodge(T){return phi((T-.45)/.1);}function post(f){return .18/(.18+.8*f);}function act(f){return {post:post(f),hit:3*post(f),dodge:1,obey:3*post(f)>1};}
function stay(u,n){return Math.pow(1-.04-.16*u,n);}function keep(T){return 1-.2*(1-dodge(T))-.1*T;}
return {dodge:dodge,post:post,act:act,stay:stay,keep:keep};})();if(typeof module!=='undefined')module.exports=M11;
