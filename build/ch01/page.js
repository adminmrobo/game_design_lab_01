VZ.anim($('#anim'),{title:'두 갈래 길의 세 손님',alt:'안전한 길과 위험한 길로 손님 셋이 걷는 애니메이션',dur:15,
 caps:[[0,'위쪽은 안전하지만 쿠키 1개, 아래쪽 가시밭은 성공하면 3개, 넘어지면 0개입니다.'],[1.5,'X1은 안전한 길로 갑니다. 쿠키 1개를 꼭 받습니다.'],[5.5,'X2는 위험한 길로 갑니다. 이번에는 가시에 걸려 0개입니다.'],[9.5,'X3도 위험한 길로 갑니다. 이번에는 성공해서 3개를 받습니다.'],[13.2,'한 번의 결과는 다르지만, 성공 확률이 절반이면 위험한 길의 평균은 1.5개입니다.']],
 draw:function(c,t){var A=[];for(var i=0;i<=40;i++){var u=i/40;A.push([70+450*u,190-130*Math.sin(Math.PI*u)]);}c.line(A,'#0f7f86',5,[10,8]);c.line([[70,270],[520,270]],'#c9302c',5);[200,300,400].forEach(function(x){c.g.beginPath();c.g.moveTo(x-16,268);c.g.lineTo(x,238);c.g.lineTo(x+16,268);c.g.fillStyle='#16212b';c.g.fill();});
  c.t('안전한 길 1개',295,100,20,'#0f7f86');c.t('위험한 길 3개 또는 0개',295,302,20,'#c9302c');c.box(530,120,56,150,'#fdf3e1','#a35c00');c.t('도착',558,195,20,'#a35c00');
  function P(u){return [70+450*u,190-130*Math.sin(Math.PI*u)-22];}var k=c.k(t,1.5,3.5),p=P(k);c.s('x1_e'+(k>=1?'01':'13'),k<1?p[0]:470,k<1?p[1]:150,54);if(k>=1)c.coin(508,140,10);
  var k2=c.k(t,5.5,2.2);if(t>5){var x=70+210*k2;c.s('x2_e'+(k2>=1?'24':'13'),x,k2>=1?232:242,54,t>9.2?.45:1);if(k2>=1)c.t('0개',x,196,20,'#c9302c');}
  var k3=c.k(t,9.5,3);if(t>9.2){var x3=70+400*k3,h=0;[200,300,400].forEach(function(s){h=Math.max(h,46*Math.max(0,1-Math.abs(x3-s)/42));});c.s('x3_e'+(k3>=1?'16':'13'),x3,242-h,54);if(k3>=1)[0,1,2].forEach(function(j){c.coin(450+j*22,200,9);});}}});
/* 1 */
var draw1=function(r){var v=E1.visit(r);PG.minis($('#a-m'),[['온 손님',v.n.toFixed(0)+'명'],['한 명당 남는 쿠키',(3-r).toFixed(1)+'개'],['회사 이익',v.profit.toFixed(0)+'개'],['가장 좋은 답','1.5개']]);var p=[];for(var i=0;i<=30;i++)p.push([i/10,E1.visit(i/10).profit]);
 U.plot($('#a-cv'),{xr:[0,3],yr:[0,50],xt:[0,1,2,3],yt:[0,20,40],xl:'환영 쿠키',yl:'회사 이익',series:[{pts:p,color:'#0f7f86',width:2.6}],vlines:[{x:r,color:'#a35c00',label:'지금'}]});};
var ga=PG.rng('a-r',{label:function(v){return v.toFixed(1)+'개';},on:draw1});
/* 2 */
var bq=PG.rng('b-q',{label:function(v){return v+'%';}}),bm=PG.rng('b-m',{label:function(v){return v+'개';}});
$('#b-go').onclick=function(){var q=bq()/100,m=bm(),n=0;for(var i=0;i<1000;i++)if(Math.random()<q)n++;var a=n*m/1000;LAB.bars($('#b-b'),[['안전한 길 평균',1,'1.00개','#0f7f86'],['위험한 길 평균',a,a.toFixed(2)+'개','#c9302c'],['빈손 비율',1-n/1000,PG.pc(1-n/1000),'#8a97a3']],Math.max(1,a));
 U.ins($('#b-i'),[[a>1?'g':'r','위험한 길은 1,000번 중 '+n+'번 성공해 한 번에 평균 <b>'+a.toFixed(2)+'개</b>입니다.'],['a','계산으로는 '+(q*m).toFixed(2)+'개입니다. 많이 걸을수록 이 값에 가까워집니다.']]);};
/* 3 */
var cq,cm;function d3(){if(!cq||!cm)return;var q=cq()/100,m=cm(),R=E1.TY.map(function(x){return [x[0],E1.felt(q,m,x[1])];}),mx=Math.max(1.2,R[2][1]);LAB.bars($('#c-b'),[['안전한 길(모두)',1,'1.00','#0f7f86']].concat(R.map(function(r){return [r[0],r[1],r[1].toFixed(2),r[1]>1?'#c9302c':'#8a97a3'];})),mx);
 var go=R.filter(function(r){return r[1]>1;}).map(function(r){return r[0];});U.ins($('#c-i'),[['g',go.length?'위험한 길로 가는 손님: <b>'+go.join(', ')+'</b>':'세 손님 모두 안전한 길을 고릅니다.']]);}
cq=PG.rng('c-q',{label:function(v){return v+'%';},on:d3});cm=PG.rng('c-m',{label:function(v){return v.toFixed(1)+'개';},on:d3});d3();
/* 4 */
var dq,dm;function d4(){if(!dq||!dm)return;var q=dq()/100,m=dm(),s=E1.share(q,m),p=[];for(var x=1.05;x<=10;x+=.05)p.push([x,E1.share(q,x)*100]);LAB.bars($('#d-b'),[['안전한 길',1-s,Math.round((1-s)*100)+'명','#0f7f86'],['위험한 길',s,Math.round(s*100)+'명','#c9302c']],1);
 U.plot($('#d-cv'),{xr:[1,10],yr:[0,100],xt:[1,2,4,6,8,10],yt:[0,50,100],xl:'성공 보상(개)',yl:'위험한 길로 가는 손님(명)',series:[{pts:p,color:'#c9302c',width:2.6}],hlines:[{y:50,color:'#5b6874',label:'반반'}],vlines:[{x:m,color:'#a35c00',label:'지금'}]});
 U.ins($('#d-i'),[[s>.3&&s<.7?'g':'r',s>.3&&s<.7?'두 길이 모두 쓰입니다.':'한쪽으로 치우쳤습니다.'],['a','이 성공 확률에서 반반이 되는 보상은 약 <b>'+E1.forShare(q,.5).toFixed(1)+'개</b>입니다.']]);}
dq=PG.rng('d-q',{label:function(v){return v+'%';},on:d4});dm=PG.rng('d-m',{label:function(v){return v.toFixed(1)+'개';},on:d4});d4();window.addEventListener('resize',function(){d4();draw1(ga());});
var gp=null,T=[['robo','주판봇 10개',10],['fly','초파리 1.5개',1.5],['art','작화선생 2.2개',2.2]];G.tabs($('#g-p'),T.map(function(x){return [x[0],x[1]];}),null,function(v){gp=v;});
$('#g-go').onclick=function(){var R=T.map(function(x){return E1.share(.5,x[2]);});LAB.bars($('#g-r'),T.map(function(x,i){return [x[1],R[i],'위험 '+Math.round(R[i]*100)+'명',['#0b7a86','#c93030','#3a5f8f'][i]];}),1);$('#g-r').insertAdjacentHTML('beforeend',(gp?'<p class="score"><span>'+(gp==='art'?'예상이 맞았습니다!':'가장 고르게 나뉜 것은 작화선생의 2.2개입니다.')+'</span></p>':'')+U.say('moa','moa_e16','성공 확률 50%에서 10개면 모두 가시밭으로, 1.5개면 모두 안전한 길로 가요. 2.2개일 때만 두 길에 손님이 있어요.'));};
