/* 게임의 경제학 공용: 이름, 배역 카드, 경주 화면, 막대 */
U.NAMES.doc='박사 · 대표';U.NAMES.asst='하루 · 기획';U.NAMES.sia='시아 · 데이터';U.NAMES.moa='모아 · 고객 담당';U.NAMES.robo='주판봇 · 수익 담당';U.NAMES.fly='초파리 · 이용자 보호';U.NAMES.art='작화선생 · 디자이너';
U.NAMES.x1='X1 · 꾸준파 손님';U.NAMES.x2='X2 · 한방파 손님';U.NAMES.x3='X3 · 계산파 손님';
var LAB=(function(){'use strict';var $=U.$;
function cards(el,list){el.innerHTML=list.map(function(c){return '<div class="castc" style="--cc:var(--c-'+c[0]+')"><img src="'+U.spr(c[0]+'_'+c[1])+'" alt=""><div><b>'+c[2]+'</b><p>'+c[3]+'</p></div></div>';}).join('');}
function bars(el,rows,mx){mx=mx||Math.max.apply(null,rows.map(function(r){return Math.abs(r[1]);}))||1;el.innerHTML='<div class="bars">'+rows.map(function(r){return '<div class="r"><span>'+r[0]+'</span><span class="b"><i style="width:'+Math.max(0,Math.min(100,r[1]/mx*100)).toFixed(1)+'%;background:'+r[3]+'"></i></span><b>'+r[2]+'</b></div>';}).join('')+'</div>';}
var LT=[29.8,40.6,50.7,60.8,70.9];
function track(el,names){function draw(pos,win,run){el.innerHTML=LT.map(function(t,i){return '<div class="trk'+(win===i?' win':'')+'" style="top:'+t+'%"><span class="sl'+(run?' hop':'')+'" style="left:calc(2% + '+((pos?pos[i]:0)*82.8).toFixed(2)+'%)"><img src="../assets/slime/slime_'+(i+1)+(win===i?'_jump':'')+'.webp" alt="'+names[i]+'"></span></div>';}).join('');}
  draw();return {run:function(h,len,win,done){var k=0,step=Math.max(1,Math.ceil(h.length/32));if(U.reduce){draw(h[h.length-1].map(function(v){return Math.min(1,v/len);}),win);done();return;}draw(null,null,true);var S=el.querySelectorAll('.sl');
    (function go(){k=Math.min(h.length-1,k+step);h[k].forEach(function(v,i){S[i].style.left='calc(2% + '+(Math.min(1,v/len)*82.8).toFixed(2)+'%)';});if(k<h.length-1)setTimeout(go,95);else setTimeout(function(){draw(h[k].map(function(v){return Math.min(1,v/len);}),win);done();},160);})();}};}
return {cards:cards,bars:bars,track:track};})();
