/* 14장: 손님 1,000명 = 가벼운 900·즐기는 80·열성 20. 값의 단위는 천 원 */
var M14=(function(){var T=[{n:900,nm:'가벼운 손님',v:[1,1,1],w:1},{n:80,nm:'즐기는 손님',v:[2,10,15],w:10},{n:20,nm:'열성 손님',v:[5,40,100],w:100}];
function single(p){var n=T.reduce(function(a,t){return a+(t.w>=p?t.n:0);},0);return {n:n,rev:n*p};}
function menu(P){var rev=0,pick=T.map(function(t){var b=-1,bv=-1e-6;P.forEach(function(p,i){if(p==null)return;var s=t.v[i]-p;if(s>bv+1e-9||(Math.abs(s-bv)<=1e-9&&b>=0&&p>P[b])){bv=s;b=i;}});if(b>=0)rev+=P[b]*t.n;return b;});return {rev:rev,pick:pick};}
function best(){var b={rev:0};for(var x=1;x<=5;x++)for(var y=x;y<=40;y++)for(var z=y;z<=100;z++){var r=menu([x,y,z]);if(r.rev>b.rev)b={rev:r.rev,P:[x,y,z],pick:r.pick};}return b;}
function months(kind,m){var s=0,L=[];for(var i=0;i<m;i++){s+=kind?390*Math.pow(.8,i):300;L.push(s);}return L;}
return {T:T,single:single,menu:menu,best:best,months:months};})();if(typeof module!=='undefined')module.exports=M14;
