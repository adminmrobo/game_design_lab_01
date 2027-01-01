// 5~8장 숫자 검산. node code/check_part2.js → build/chNN/nums.json
const fs=require('fs'),p=require('path'),B=p.join(__dirname,'../build/'),f=(x,d)=>x.toFixed(d||0),pc=(x,d)=>(x*100).toFixed(d||0)+'%',ok=(a,m)=>{if(!a)throw new Error('검산 실패: '+m);};
const E=n=>require(B+'ch0'+n+'/econ.js'),W=(n,o)=>{fs.writeFileSync(B+'ch0'+n+'/nums.json',JSON.stringify(o,null,1));console.log(n,JSON.stringify(o));};
let M=E(5),o={};for(const k of [1,2,3,4,5,10]){o['B'+k]=f(M.best(k),k===1||k===3||k===4?1:2);o['N'+k]=f(M.net(k),k===2||k===5||k===10?2:1);}ok([...Array(10)].every((_,i)=>M.net(i+1)<=M.net(3)),'5장 세 장이 최대');
const d=[...Array(41)].map((_,i)=>i+5).filter(w=>new Set(Object.values(M.pick(w))).size===3),a=[...Array(41)].map((_,i)=>i+5).filter(w=>new Set(Object.values(M.pick(w))).size===1);o.W3=d[0];o.W4=d[d.length-1];o.W5=a[0];for(const k of [1,3]){const r=M.reroll(k);o['RV'+k]=f(r.val,2);o['RG'+k]=f(r.gain,2);o['RR'+k]=pc(r.rate);}
let s=0,N=200000;for(let i=0;i<N;i++)s+=Math.max(Math.random(),Math.random(),Math.random())*10;ok(Math.abs(s/N-M.best(3))<.03,'5장 모의실험');W(5,o);
M=E(6);o={};for(const q of [0,2,3,4,8])o['T'+q+(8-q)]=M.tot(q,8-q);ok(M.best(8).v===50&&M.best(8).s===4,'6장 4:4');for(const t of [2,8])o['MG'+t]=M.marg(t);for(const t of [0,2,4,6,8]){const x=M.shop(t,5);o['R'+t]=x.rev;o['L'+t]=x.left;}ok(M.save(.5)===5,'6장 50%');W(6,o);
M=E(7);o={};for(const w of [1,2,3]){const e=M.eq(w);ok(M.pay(e,w).every(x=>Math.abs(x)<1e-9),'7장 균형');o['E'+w+'C']=pc(e[0]);o['E'+w+'J']=pc(e[1]);o['E'+w+'S']=pc(e[2]);}W(7,o);
M=E(8);o={};for(const k of [5,10,20,30])o['P'+k]=M.pairs(k);o.BAD10=pc(M.bad(10,.02));o.BAD20=pc(M.bad(20,.02));for(const [x,y] of [[4,4],[3,3],[0,4]]){const r=M.sell(x,y);o['S'+x+y]=r.sum;o['C'+x+y]=f(r.cs);}ok(M.reply(4)===4,'8장 따로 정한 균형');W(8,o);
