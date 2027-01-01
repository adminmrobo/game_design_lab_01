// 1·3·4장 숫자 검산. node code/check_part1.js → build/ch0N/nums.json
const fs=require('fs'),p=require('path'),B=p.join(__dirname,'../build/'),f=(x,d)=>x.toFixed(d),pc=(x,d)=>(x*100).toFixed(d||0)+'%';
const w=(c,o)=>{fs.writeFileSync(B+c+'/nums.json',JSON.stringify(o,null,1));console.log(c,o);};
const A=require(B+'ch01/econ.js');w('ch01',{NX1:f(A.need(.5,.5),1),NX2:f(A.need(.5,1.5),1),NX3:f(A.need(.5,1),1),F1:f(A.felt(.5,3,.5),2),F2:f(A.felt(.5,3,1.5),2),F3:f(A.felt(.5,3,1),2),
 S15:pc(A.share(.5,1.5)),S2:pc(A.share(.5,2)),S3:pc(A.share(.5,3)),S10:pc(A.share(.5,10)),M50:f(A.forShare(.5,.5),1),S22:pc(A.share(.5,2.2)),V1:f(A.visit(1).profit,0),V15:f(A.visit(1.5).profit,0),V25:f(A.visit(2.5).profit,0)});
const C=require(B+'ch03/econ.js'),o={};for(let k=0;k<=6;k++){o['E'+k]=f(C.plan(k),1);o['R'+k]=pc(C.reach(k));}o.S1=C.stop(.5);o.S2=C.stop(1.5);o.S3=C.stop(1);o.C5=f(10*1.2**5,1);o.CP5=pc(.6**5);o.D5=f(10*.8**5,1);
for(const n of [10,100,10000]){const R=C.RNG(11);let h=0,M=n>1000?200:4000;for(let i=0;i<M;i++)h+=C.learn(n,R).best===3;o['L'+n]=pc(h/M);}w('ch03',o);
const D=require(B+'ch04/econ.js'),q={};for(const s of [50,100,200]){const v=D.val(s,100);q['P'+s]=pc(v.p);q['G'+s]=pc(v.g);q['V'+s]=f(v.ev,2);}
for(const W of [40,100,300])for(const s of [50,200])q['W'+W+'_'+s]=f(D.val(s,W).ev,2);q.R40=f(D.val(50,40).ev/D.val(200,40).ev,1);q.R100=f(D.val(50,100).ev/D.val(200,100).ev,1);q.R300=f(D.val(50,300).ev/D.val(200,300).ev,1);
for(const g of [.8,1,1.5,2]){const k='C'+g*10;q[k]=f(D.combo(g).len,1);q[k+'Q']=pc(D.combo(g).q);}
const r=D.practice(.2);q.BEST=r.best;r.L.forEach(x=>{if(x[0]<=6){q['N'+x[0]+'S']=f(x[1],0);q['N'+x[0]+'V']=f(x[2],2);q['N'+x[0]+'T']=f(x[3],2);if(x[0])q['N'+x[0]+'D']=f(x[2]-r.L[x[0]-1][2],2);}});w('ch04',q);
