// 조립: node build/build.js → index.html, chNN/index.html. 지식 색인·꾸러미는 ai_game_lab과 같은 방식으로 붙인다.
const fs=require('fs'),path=require('path'),vm=require('vm');
const B=__dirname,R=path.join(B,'..'),rd=f=>fs.readFileSync(path.join(B,f),'utf8'),has=f=>fs.existsSync(path.join(B,f));
const kgx=rd('kgx.js'),BB=JSON.parse(rd('backbone.json'));
const ctx={document:{readyState:'loading',addEventListener(){},getElementById(){return null;}},window:{},navigator:{},console};
vm.createContext(ctx);vm.runInContext(kgx+';this.KGX=KGX;',ctx);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const js=o=>JSON.stringify(o).replace(/<\//g,'<\\/');
const sec=(i,t,sub,m)=>'<section class="kgx kgx-sec" id="'+i+'"><div class="kgx-wrap">\n<h2>'+t+'</h2>\n<p class="kgx-sub">'+sub+'</p>\n<div id="'+m+'"></div>\n</div></section>\n';
function attach(H,kg,refs,meta){
  kg.topicLabels={};BB.nodes.forEach(n=>{kg.topicLabels[n.id]=n.label.ko;});
  const ld=ctx.KGX.toJsonLd(kg,meta),head=['<meta name="citation_title" content="'+esc(meta.title)+'">','<meta name="dc.date" content="'+esc(meta.date)+'">','<meta name="dc.language" content="ko">'];
  meta.creator.forEach(c=>head.push('<meta name="citation_author" content="'+esc(c.name)+'">'));
  H=H.replace('</head>',()=>head.join('\n')+'\n</head>');
  const body=sec('kg','지식 색인 — 이 페이지에서 찾아보기','이 페이지에 나온 개념, 방법, 비유, 열린 질문을 모았습니다. 항목을 누르면 이웃 관계를 보고 본문으로 돌아갈 수 있습니다.','kg-mount')+sec('export','온톨로지·서지 꾸러미 — 이 페이지의 지식을 가져가기','지식 색인을 출처와 함께 파일로 내려받습니다.','export-mount')+
    '<script type="application/json" id="kg-raw">'+js(kg)+'</'+'script>\n<script type="application/ld+json" id="kg-ld">'+js(ld)+'</'+'script>\n<script type="application/json" id="refs-csl">'+js(refs)+'</'+'script>\n<script type="application/json" id="page-meta">'+js(meta)+'</'+'script>\n';
  let p=H.lastIndexOf('<footer');H=H.slice(0,p)+body+H.slice(p);p=H.lastIndexOf('</body>');return H.slice(0,p)+'<script>\n'+kgx+'\n</'+'script>\n'+H.slice(p);}
function sprites(base){const S={};fs.readdirSync(path.join(R,'assets/char')).forEach(f=>{S[f.replace('.webp','')]=base+'assets/char/'+f;});
  return 'window.SPRITE='+JSON.stringify(S)+';window.SPRITE_ALIAS={asst_smile:"asst_e13",fly_clip:"fly_e13",robo_smile:"robo_e13",sia_smile:"sia_e13",moa_smile:"moa_e13",x1_hint:"x1_e13",x2_hint:"x2_e13",x3_hint:"x3_e13"};';}
const parts=base=>({CSS:'<style>\n'+rd('common.css')+rd('page.css')+rd('lab.css')+'\n</style>',SPRITES:sprites(base),COMMON:rd('common.js')+rd('lab.js'),SFX:rd('sfx.js'),GAMEJS:rd('game.js'),VIZ:rd('viz.js')});
function fill(s,base,extra){const P=Object.assign(parts(base),extra||{});return s.replace(/(?:<!--|\/\*)@@([A-Z]+)@@(?:-->|\*\/)/g,(m,k)=>{if(!(k in P))throw new Error('부품 없음: '+k);return P[k];});}
function out(f,H){fs.mkdirSync(path.dirname(path.join(R,f)),{recursive:true});fs.writeFileSync(path.join(R,f),H);console.log(f,(Buffer.byteLength(H)/1024).toFixed(0)+' KB');}
// 표지: assets/cover/cover_index.webp, cover_chNN.webp가 있으면 임시 표지와 공유 그림을 저절로 바꾼다. 설명은 assets/cover/alt.json
const CV='assets/cover/',ALT=fs.existsSync(path.join(R,CV+'alt.json'))?JSON.parse(fs.readFileSync(path.join(R,CV+'alt.json'),'utf8')):{};
function cover(H,key,base){const f=CV+'cover_'+key+'.webp';if(!fs.existsSync(path.join(R,f)))return H;const img='<img class="cvimg" src="'+base+f+'" alt="'+esc(ALT[key]||'표지 그림')+'">';
  H=H.replace(/(og:image" content="[^"]*?)assets\/slime\/bg_track\.webp/,(m,a)=>a+f);
  return key==='index'?H.replace('<header class="hero">',()=>'<div class="cover"><div class="frame"><div class="tmpc">'+img+'</div></div></div>\n<header class="hero">'):H.replace('<span class="badge2">임시 표지 · 새 그림 준비 중</span>',()=>img);}
out('index.html',cover(fill(rd('index.src.html'),''),'index',''));
for(const d of fs.readdirSync(B).filter(x=>/^ch\d\d$/.test(x)&&has(x+'/src.html'))){const N=JSON.parse(rd(d+'/nums.json'));
  let H=rd(d+'/src.html').replace(/@@([A-Z0-9_]+)@@/g,(m,k,i,s)=>{if(/(<!--|\/\*)$/.test(s.slice(0,i)))return m;if(!(k in N))throw new Error('숫자 없음: '+k);return N[k];});
  H=fill(H,'../',{ENGINE:rd(d+'/econ.js'),PAGE:has(d+'/page.js')?rd(d+'/page.js').replace(/@@([A-Z0-9_]+)@@/g,(m,k)=>{if(!(k in N))throw new Error('숫자 없음: '+k);return N[k];}):'',INFO:rd(d+'/info.svg'),DIAG:rd(d+'/diag.svg')});H=cover(H,d,'../');out(d+'/index.html',attach(H,JSON.parse(rd(d+'/kg.json')),JSON.parse(rd(d+'/refs.json')),JSON.parse(rd(d+'/meta.json'))));}
