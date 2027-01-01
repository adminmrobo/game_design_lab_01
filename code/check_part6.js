// 24장 연습장 검산. node code/check_part6.js → build/ch24/nums.json
const fs=require('fs'),p=require('path'),B=p.join(__dirname,'../build/'),M=require(B+'ch24/econ.js'),ok=(a,m)=>{if(!a)throw new Error('검산 실패: '+m);};
const a=M.best('race',{u:.45,g:1}),s=M.best('shop',{H:20}),s3=M.best('shop',{H:40}),g=M.best('gacha',{q:2}),gc=M.best('gacha',{q:2},r=>r.max<=50000&&r.left>=.35);
const M14=require(B+'ch14/econ.js').best();ok(s.d.m===M14.P[1]&&s.d.p===M14.P[2],'14장과 같은 답');
// 세 번째 미션이 정말 풀리는지 찾아본다
const any=(n,e,t)=>!!M.best(n,e,t);ok(any('race',{u:.6,g:1},r=>r.left>=.2&&r.rev>=430),'경주 미션 3');for(const q of [1,3,5])ok(any('gacha',{q},r=>r.max<=50000&&r.left>=.35),'뽑기 미션 3');for(const b of [500,1000]){const z=M.best('land',{B:b});ok(any('land',{B:b},r=>r.P>=8&&r.P<=12.5&&r.joy>=z.r.joy*.95),'쿠키 나라 미션 3');}
const o={RH:a.d.h,RT:a.d.T,SM:s.d.m,SP:s.d.p,SP3:s3.d.p,GS:g.d.s,GK:(gc.r.rev/g.r.rev*100).toFixed(0)+'%'};fs.writeFileSync(B+'ch24/nums.json',JSON.stringify(o,null,1));console.log(24,JSON.stringify(o));
