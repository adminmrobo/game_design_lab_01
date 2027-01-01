/* 6장: 연료 한 통을 질주와 방어에 나눔(한 개씩 더 쓸 때 효과가 줄어듦) / 한 개 더의 값 / 아껴 두기 */
var M6=(function(){var S=[10,8,6,4,2],D=[7,6,5,4,3,2,1];function sum(a,n){var s=0;for(var i=0;i<n&&i<a.length;i++)s+=a[i];return s;}
function tot(s,d){return sum(S,s)+sum(D,d);}function best(T){var b={v:-1};for(var s=0;s<=T;s++){var v=tot(s,T-s);if(v>b.v)b={v:v,s:s,d:T-s};}return b;}
function marg(T){return best(T).v-best(T-1).v;}function shop(F,p){var n=0;while(n<12&&marg(F+n+1)>=p)n++;return {n:n,rev:n*p,left:best(F+n).v-n*p};}
function save(q){return 9*q+1*(1-q);}function know(q){return 9*q+5*(1-q);}
return {S:S,D:D,tot:tot,best:best,marg:marg,shop:shop,save:save,know:know};})();if(typeof module!=='undefined')module.exports=M6;
