// 2장 숫자 검산. 실행: node code/check_ch02.js → build/ch02/nums.json (본문의 @@이름@@ 자리에 들어간다)
const fs=require('fs'),path=require('path'),EC=require('../build/ch02/econ.js');
const P=EC.WIND.map((w,j)=>{const R=EC.RNG(77+j),c=[0,0,0,0,0];for(let i=0;i<400000;i++)c[EC.race(R,w).win]++;return c.map(x=>+(x/4e5).toFixed(4));});
const N=30000,D=30,f=(x,d)=>x.toFixed(d),pc=(x,d)=>(x*100).toFixed(d||0)+'%',sg=(x,d)=>(x<0?'−':'+')+Math.abs(x).toFixed(d==null?0:d);
const m=(r,o,s,p)=>EC.month(r,p||P[0],N,D,EC.RNG(5),o||null,s==null?1:s);
const n={P_JSON:JSON.stringify(P)};
const old=EC.SL.map(s=>s.old);old.forEach((o,i)=>{n['OLD'+(i+1)]=f(o*P[0][i],2);n['P'+(i+1)]=pc(P[0][i],1);});
const mo=m(0,old);n.OLD_TOTAL=f(mo.total,0);n.OLD_X3=sg(mo.byk[2]);n.OLD_X3_ABS=f(-mo.byk[2],0);
const o8=EC.odds(P[0],.8);o8.forEach((o,i)=>{n['O8_'+(i+1)]=f(o,1);});
const G=[.95,.9,.85,.8,.75,.7,.65,.6,.55,.5,.4,.3,.2];
const best=(s,k)=>G.map(r=>[r,m(r,null,s)[k]]).sort((a,b)=>b[1]-a[1])[0][0];
n.B_FIRST=pc(1-best(1,'first'));n.B_NORM=pc(1-best(1,'total'));n.B_DULL=pc(1-best(0,'total'));n.B_SENS=pc(1-best(2,'total'));
for(const r of [.9,.8,.65,.5,.3,.2]){const a=m(r),k='R'+Math.round(r*100);n[k+'_F']=f(a.first,1);n[k+'_T']=f(a.total,0);n[k+'_L']=f(a.left*100,1)+'%';n[k+'_X3']=f(a.byk[2],0);n[k+'_N']=f(a.races,0);}
n.CUT=pc(1-m(.65).total/m(.5).total);n.KEEP=f(m(.65).left/m(.5).left,1);
for(const k of [0,1]){const R=EC.RNG(3),o=P[0].map(q=>.8/q);let a=0,b=0,w=0,t=0;for(let i=0;i<40000;i++){const x=EC.day(k,P[0],o,R,0,0);a+=x.n;t+=x.net;b+=x.bust;w+=x.net<0;}const q='X'+(k+1);n[q+'_N']=f(a/4e4,0);n[q+'_T']=f(t/4e4,1);n[q+'_B']=pc(b/4e4);n[q+'_W']=pc(w/4e4);}
n.L10_1=pc((1-P[0][0])**10);n.L10_5=pc((1-P[0][4])**10);
n.W0=f(m(0,o8).total,0);
[1,2].forEach(w=>{n['W'+w+'_OLD']=sg(m(0,o8,1,P[w]).total);n['W'+w+'_NEW']=f(m(0,EC.odds(P[w],.8),1,P[w]).total,0);n['W'+w+'_P5']=pc(P[w][4],1);n['W'+w+'_P1']=pc(P[w][0],1);n['W'+w+'_E5']=f(P[w][4]*o8[4],2);});
n.NEWO5=f(EC.odds(P[2],.8)[4],1);
console.log(n);fs.writeFileSync(path.join(__dirname,'../build/ch02/nums.json'),JSON.stringify(n,null,1));
