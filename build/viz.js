/* 애니메이션 재생기(600×330 가상 좌표)와 인포그래픽 저장 */
var VZ=(function(){'use strict';var IM={};
function im(src,cb){if(!IM[src]){var i=new Image();i.src=src;IM[src]=i;}if(cb&&!IM[src].complete)IM[src].addEventListener('load',cb);return IM[src];}
function anim(host,o){var W=600,H=330,T=0,on=false,last=0,done=false;
  host.className='panel anim';host.innerHTML='<div class="ptitle">움직이는 그림 — '+o.title+'</div><canvas class="av" role="img" aria-label="'+U.esc(o.alt)+'"></canvas><p class="acap"></p><div class="ctrl"><button type="button" class="bt primary">▶ 재생</button><input type="range" min="0" max="1000" value="0" aria-label="재생 위치"></div>';
  var cv=host.querySelector('canvas'),b=host.querySelector('button'),r=host.querySelector('input'),cap=host.querySelector('.acap'),ci=-1;
  var c={s:function(n,x,y,s,a){var i=im(n.indexOf('/')<0?U.spr(n):n,draw);if(i.complete&&i.naturalWidth){c.g.globalAlpha=a==null?1:a;c.g.drawImage(i,x-s/2,y-s/2,s,s);c.g.globalAlpha=1;}},
    t:function(s,x,y,z,col,al){c.g.font='700 '+(z||20)+'px '+U.cssv('--font');c.g.fillStyle=col||'#16212b';c.g.textAlign=al||'center';c.g.textBaseline='middle';c.g.fillText(s,x,y);},
    box:function(x,y,w,h,f,st,r){var g=c.g;g.beginPath();g.roundRect(x,y,w,h,r==null?10:r);if(f){g.fillStyle=f;g.fill();}if(st){g.strokeStyle=st;g.lineWidth=2.5;g.stroke();}},
    coin:function(x,y,z){var g=c.g;z=z||9;g.beginPath();g.arc(x,y,z,0,7);g.fillStyle='#d9964a';g.fill();g.strokeStyle='#7a4a12';g.lineWidth=2;g.stroke();g.fillStyle='#7a4a12';[[-.35,-.2],[.3,-.35],[.1,.35]].forEach(function(p){g.beginPath();g.arc(x+p[0]*z,y+p[1]*z,z*.16,0,7);g.fill();});},
    line:function(p,col,w,d){var g=c.g;g.beginPath();p.forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.strokeStyle=col;g.lineWidth=w||3;g.setLineDash(d||[]);g.stroke();g.setLineDash([]);},
    k:function(t,a,d){return Math.max(0,Math.min(1,(t-a)/d));}};
  function draw(){var w=cv.clientWidth||600,d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=w*H/W*d;c.g=cv.getContext('2d');c.g.setTransform(w*d/W,0,0,w*d/W,0,0);c.g.fillStyle='#fff';c.g.fillRect(0,0,W,H);o.draw(c,T);
    var j=0;o.caps.forEach(function(x,i){if(T>=x[0])j=i;});if(j!==ci){ci=j;cap.textContent=o.caps[j][1];}r.value=T/o.dur*1000;}
  function step(t){if(!on)return;T+=Math.min(.05,(t-last)/1000);last=t;if(T>=o.dur){T=o.dur;on=false;done=true;b.textContent='↻ 다시 보기';}draw();if(on)requestAnimationFrame(step);}
  function play(){if(T>=o.dur)T=0;on=true;last=performance.now();b.textContent='⏸ 멈춤';requestAnimationFrame(step);}
  b.onclick=function(){if(on){on=false;b.textContent='▶ 재생';}else play();};r.oninput=function(){on=false;b.textContent='▶ 재생';T=this.value/1000*o.dur;draw();};
  if(U.reduce)T=o.dur;draw();window.addEventListener('resize',draw);
  if(!U.reduce&&'IntersectionObserver' in window){var ob=new IntersectionObserver(function(e){if(e[0].isIntersecting&&!done&&!on){ob.disconnect();play();}},{threshold:.6});ob.observe(cv);}
  return {seek:function(t){on=false;T=t;draw();}};}
document.addEventListener('click',function(e){var b=e.target.closest('[data-save]');if(!b)return;var s=document.querySelector(b.dataset.save+' svg'),v=s.viewBox.baseVal,x=s.cloneNode(true);x.setAttribute('width',v.width*2);x.setAttribute('height',v.height*2);
  var i=new Image();i.onload=function(){var c=document.createElement('canvas');c.width=v.width*2;c.height=v.height*2;c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(function(f){var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=b.dataset.name+'.png';a.click();});};
  i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(x));});
return {anim:anim};})();
/* 장마다 함께 쓰는 작은 도구 */
var PG={sg:function(x,d){return (x<0?'−':'+')+Math.abs(x).toFixed(d||0);},pc:function(x,d){return (x*100).toFixed(d||0)+'%';},
 rng:function(id,f){var e=U.$('#'+id),v=U.$('#'+id+'-v');function r(){v.textContent=f.label?f.label(+e.value):e.value;f.on&&f.on(+e.value);}e.oninput=r;r();return function(){return +e.value;};},
 minis:function(el,L){el.innerHTML='<div class="minis">'+L.map(function(x,i){return '<div class="mini '+'gamr'[i%4]+'"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('')+'</div>';},
 cast:function(){LAB.cards(U.$('#cast-u'),[['x1','e13','X1 · 꾸준파','확실한 것을 좋아해요.'],['x2','e13','X2 · 한방파','드물어도 큰 것을 좋아해요.'],['x3','e13','X3 · 계산파','평균을 따져 골라요.']]);
  LAB.cards(U.$('#cast-d'),[['doc','e13','박사 · 대표','왜 그런지 먼저 묻는 길잡이.'],['asst','e12','하루 · 기획','모르면 바로 묻는 기획자.'],['art','e13','작화선생 · 디자이너','장면과 손맛을 만들어요.'],['sia','e13','시아 · 데이터','가상 손님으로 실험해요.'],['moa','e13','모아 · 고객 담당','떠난 손님까지 챙겨요.'],['robo','e13','주판봇 · 수익 담당','매출을 사랑해요.'],['fly','e13','초파리 · 이용자 보호','"세어 봤어?"가 입버릇이에요.']]);}};
/* 4부 공용: 천 단위 쉼표, 대결 표 */
PG.won=function(x){return Math.round(x).toLocaleString('ko-KR');};
PG.duel=function(T,ans,rows,who,msg,hit){var gp=null;GK.tabs(U.$('#g-p'),T,null,function(v){gp=v;});U.$('#g-go').onclick=function(){var r=rows();U.$('#g-r').innerHTML='<div class="tblwrap"><table class="est" style="margin-top:10px">'+r.map(function(x,i){return '<tr>'+x.map(function(c,j){return i?'<td class="'+(j?'':'nm')+(String(c).charAt(0)==='*'?' ok':'')+'">'+String(c).replace(/^\*/,'')+'</td>':'<th>'+c+'</th>';}).join('')+'</tr>';}).join('')+'</table></div>'+(gp?'<p class="score"><span>'+(gp===ans?'예상이 맞았습니다!':hit)+'</span></p>':'')+U.say(who[0],who[1],msg);};};
PG.re=function(f){f();var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(f,150);});};
/* 2·3·5부 공용: 여러 손잡이를 한 번에 읽는다. L={id:표시함수} */
PG.on=function(L,fn){var K=Object.keys(L),G={};function go(){var v={};for(var i=0;i<K.length;i++){if(!G[K[i]])return;v[K[i].replace(/^.*-/,'')]=G[K[i]]();}fn(v);}K.forEach(function(k){G[k]=PG.rng(k,{label:L[k],on:go});});go();return go;};
PG.tabs=function(id,L,cur,fn){GK.tabs(U.$(id),L,cur,fn);fn(cur);};
PG.n=function(s){return function(v){return v+s;};};
