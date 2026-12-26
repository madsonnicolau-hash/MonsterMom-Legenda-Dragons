/* ===== capa, carregamento e menu inicial ===== */
const GAME_TITLE='MONSTERMOM',GAME_SUB='LEGENDS & DRAGONS',CVW=1600,CVH=900;
const BADGEC=['#ff6a3a','#ffb04a','#ffe14d','#9be04a','#3fd07a','#3fd0c0','#4ab0ff','#6a8aff','#9a6aff','#d06aff','#ff6ac0','#ff5a7a','#ffa07a','#e0e04a','#7affc0','#7ad0ff','#c0a0ff','#ffc0e0','#a0ffa0','#ffd0a0'];
const TIPS=['Golpes do mesmo tipo do monstro causam mais dano.','Use frutas para curar e o Reviver para levantar um monstro.','Cada bioma tem um Altar de Selo guardado por um monstro raro.','Baús dourados e roxos escondem os melhores prêmios.','Evolua: forma Alfa no Nv 16 e Ômega no Nv 32.','Visite as lojas de roupas e mude o visual do Caçador.','Os hospitais têm mesa de cura e um Mercado.','Segure o botão 🏃 para correr mais rápido.'];
const tcx=document.getElementById('tc').getContext('2d'),lcx=document.getElementById('lc').getContext('2d');
let titleOn=false,loadOn=false,loadP=0,loadTarget=0,loadStage='',loadT0=0,confirmT=0;
function cvEmo(c,e,x,y,s){c.save();c.font=s+'px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e,x,y);c.restore()}
function cpoly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function badge(c,x,y,r,col,e){csGlow(c,x,y,r*1.9,col+'55');c.fillStyle='#6a4a18';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#f2d27a';c.beginPath();c.arc(x,y,r*.92,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(x,y,r*.74,0,7);c.fill();c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.arc(x-r*.2,y-r*.25,r*.45,Math.PI,Math.PI*1.9);c.fill();cvEmo(c,e,x,y+1,r*.95)}
function star4(c,x,y,r,col){c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.28:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()}
function drawCover(c,t){const W=CVW,H=CVH;
let g1=c.createLinearGradient(0,0,W,0);g1.addColorStop(0,'#4aa0ff');g1.addColorStop(.42,'#b5deff');g1.addColorStop(.53,'#7a5ab8');g1.addColorStop(.72,'#2a1450');g1.addColorStop(1,'#10081f');c.fillStyle=g1;c.fillRect(0,0,W,H);
let g2=c.createLinearGradient(0,0,0,H*.7);g2.addColorStop(0,'rgba(0,0,40,.2)');g2.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g2;c.fillRect(0,0,W,H);
const r=rng(11);for(let i=0;i<9;i++){const x=((r()*1700+t*(10+i*2))%1900)-150,y=60+r()*250,s=.7+r()*.9,al=Math.max(0,Math.min(1,(900-x)/260));if(al<=0)continue;c.fillStyle='rgba(255,255,255,'+.9*al+')';[[0,0,46],[44,-10,56],[96,2,44],[50,14,40]].forEach(p=>{c.beginPath();c.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,7);c.fill()})}
c.save();c.translate(1260,150);for(let k=0;k<4;k++){c.save();c.rotate(t*.35+k*1.57);c.strokeStyle='rgba('+(150+k*25)+',90,255,'+(.55-k*.1)+')';c.lineWidth=20-k*4;c.beginPath();for(let a=0;a<9;a+=.2){const rr=a*17;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*.55)}c.stroke();c.restore()}c.restore();csGlow(c,1260,150,280,'rgba(170,90,255,.5)');
cpoly(c,[[0,500],[120,360],[250,280],[330,330],[430,220],[540,350],[700,440],[900,500],[900,600],[0,600]],'#8fb0d8');cpoly(c,[[430,220],[392,285],[428,270],[466,290]],'#ffffff');cpoly(c,[[250,280],[222,330],[252,318],[282,336]],'#f4f8ff');
cpoly(c,[[0,540],[180,450],[380,490],[560,420],[780,490],[900,520],[900,600],[0,600]],'#5a9a6a');
cpoly(c,[[940,560],[990,400],[1030,270],[1090,215],[1160,185],[1250,170],[1330,205],[1380,340],[1460,430],[1600,480],[1600,600],[940,600]],'#2b1c3e');cpoly(c,[[1380,340],[1430,250],[1480,170],[1530,260],[1600,330],[1600,480],[1460,430]],'#3a2450');
const cas=(x,y,w,h,rh)=>{c.fillStyle='#8a7aa8';c.fillRect(x,y,w,h);cpoly(c,[[x-7,y],[x+w/2,y-rh],[x+w+7,y]],'#4a2a7a');c.fillStyle='rgba(255,220,110,'+(.7+.3*Math.sin(t*3+x))+')';c.fillRect(x+w/2-3,y+14,6,12);c.fillRect(x+w/2-3,y+44,6,12)};
c.fillStyle='#7a6a98';c.fillRect(1060,310,250,40);cas(1075,250,34,70,72);cas(1122,222,48,100,98);cas(1182,262,38,60,62);cas(1228,236,32,86,80);cas(1272,290,28,40,44);
for(let i=0;i<9;i++){c.fillStyle=i%2?'#a0522d':'#b8643a';c.fillRect(1010+i*34,352+(i%3)*12,26,22);cpoly(c,[[1006+i*34,352+(i%3)*12],[1023+i*34,338+(i%3)*12],[1040+i*34,352+(i%3)*12]],'#6a2a2a')}
[[30,345,160],[230,385,125],[380,425,105],[470,440,92],[560,450,80]].forEach(h=>c.drawImage(T.house,h[0],h[1],h[2],h[2]));
c.fillStyle='#d9c8a0';cpoly(c,[[330,430],[342,340],[364,340],[376,430]],'#d9c8a0');cpoly(c,[[336,340],[353,312],[370,340]],'#a04a2a');c.save();c.translate(353,338);c.rotate(t*.8);c.strokeStyle='#efe4c8';c.lineWidth=9;c.lineCap='round';for(let k=0;k<4;k++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,0);c.lineTo(0,-74);c.stroke()}c.restore();
for(let i=0;i<5;i++){const a=((t*.25+i*.2)%1);c.fillStyle='rgba(255,255,255,'+(.6*(1-a))+')';c.beginPath();c.arc(112+Math.sin(t+i)*9+a*30,352-a*110,9+a*16,0,7);c.fill()}
cpoly(c,[[0,520],[900,520],[1010,640],[930,900],[0,900]],'#58a844');cpoly(c,[[0,640],[300,600],[700,640],[900,700],[900,900],[0,900]],'#4a9a3a');
cpoly(c,[[900,520],[1600,520],[1600,900],[880,900],[990,700]],'#3a2a50');c.strokeStyle='rgba(20,10,40,.45)';c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();c.moveTo(960+i*80,560);c.lineTo(900+i*95,900);c.stroke()}for(let j=0;j<7;j++){c.beginPath();c.moveTo(900,600+j*55);c.lineTo(1600,600+j*55);c.stroke()}
cpoly(c,[[735,520],[800,520],[690,700],[600,900],[470,900],[600,700]],'#5ab0e8');c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;c.beginPath();c.moveTo(765,525);c.lineTo(640,720);c.lineTo(540,895);c.stroke();
c.strokeStyle='#d8b878';c.lineCap='round';c.lineWidth=70;c.beginPath();c.moveTo(600,505);c.bezierCurveTo(560,640,900,690,880,900);c.stroke();c.strokeStyle='#ecd29a';c.lineWidth=48;c.stroke();
c.fillStyle='#8a5a2a';c.fillRect(600,690,150,40);c.fillStyle='#b07a3a';for(let i=0;i<9;i++)c.fillRect(604+i*17,692,12,36);c.fillStyle='#5a3a18';c.fillRect(598,676,154,8);c.fillRect(598,728,154,8);[598,744].forEach(x=>c.fillRect(x,664,8,76));
const rf=rng(5);for(let i=0;i<110;i++){const x=rf()*880,y=580+rf()*320;c.fillStyle=['#ff7aa8','#ffe14d','#ffffff','#c08aff'][i%4];c.beginPath();c.arc(x,y,3+rf()*2.4,0,7);c.fill()}
c.fillStyle='#8a8f98';[[130,800,60,28],[1010,820,70,30]].forEach(k=>{c.beginPath();c.ellipse(k[0],k[1],k[2],k[3],0,0,7);c.fill()});
csGlow(c,1060,640,460,'rgba(170,80,255,.55)');drawDragon(c,1060,860,1.0,t,'rise');
csGlow(c,1330,680,300,'rgba(170,80,255,.4)');drawVorak(c,1330,850,2.5,t);const rp=rng(3);for(let i=0;i<34;i++){const a=rp()*6.28+t*(.4+rp()*.5),rr=130+rp()*170;c.fillStyle='rgba(200,130,255,'+(.3+.5*rp())+')';c.beginPath();c.arc(1330+Math.cos(a)*rr*.8,700+Math.sin(a)*rr*.7,2+rp()*4,0,7);c.fill()}
drawChar(c,250,852,1,t,false,card.ap,3.9);cvEmo(c,'🦊',400,810+Math.sin(t*3)*6,150);const hv=(t*.6)%1;c.globalAlpha=1-hv;cvEmo(c,'💛',335,650-hv*70,52);c.globalAlpha=1;
c.fillStyle='#2f7a2a';for(let i=0;i<14;i++)cpoly(c,[[i*36,900],[i*36+16,820-(i%3)*22],[i*36+32,900]],'#2f7a2a');
for(let i=0;i<10;i++)badge(c,64+(i%5)*74,66+Math.floor(i/5)*76,31,BADGEC[i],B[i+1].e);[[1545,64,10],[1545,144,11],[1545,224,12],[1545,650,13],[1545,730,14],[1545,810,15],[66,760,16],[140,820,17]].forEach(b=>badge(c,b[0],b[1],31,BADGEC[b[2]],B[b[2]+1].e));
let rv=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);rv.addColorStop(0,'rgba(0,0,0,0)');rv.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=rv;c.fillRect(0,0,W,H);
const mg=c.createRadialGradient(800,820,40,800,820,380);mg.addColorStop(0,'rgba(0,0,0,.55)');mg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=mg;c.fillRect(400,520,800,380);
c.save();c.translate(800,128);[-1,1].forEach(s=>{c.fillStyle='#3a1a5a';c.strokeStyle='#f2c14e';c.lineWidth=4;c.beginPath();c.moveTo(s*30,0);c.quadraticCurveTo(s*120,-62,s*215,-22);c.lineTo(s*172,6);c.lineTo(s*192,32);c.lineTo(s*130,24);c.lineTo(s*118,46);c.lineTo(s*70,22);c.lineTo(s*34,32);c.closePath();c.fill();c.stroke()});
cpoly(c,[[0,-46],[50,0],[0,46],[-50,0]],'#2a1450');c.strokeStyle='#f2c14e';c.lineWidth=5;c.beginPath();c.moveTo(0,-46);c.lineTo(50,0);c.lineTo(0,46);c.lineTo(-50,0);c.closePath();c.stroke();csGlow(c,0,0,60,'rgba(255,120,40,.8)');c.fillStyle='#ff7a3a';c.beginPath();c.ellipse(0,0,30,17,0,0,7);c.fill();c.fillStyle='#1a0a20';c.beginPath();c.ellipse(0,0,6,15,0,0,7);c.fill();c.restore();
c.save();c.translate(800,288);const sc=1+Math.sin(t*1.6)*.008;c.scale(sc,sc);c.textAlign='center';c.textBaseline='alphabetic';c.font='900 156px "Arial Black",Impact,"DejaVu Sans",sans-serif';c.lineJoin='round';
c.lineWidth=32;c.strokeStyle='#14206a';c.strokeText(GAME_TITLE,0,0);c.lineWidth=15;c.strokeStyle='#2f4fd0';c.strokeText(GAME_TITLE,0,0);const gt=c.createLinearGradient(0,-130,0,10);gt.addColorStop(0,'#fff6b0');gt.addColorStop(.5,'#ffc83a');gt.addColorStop(1,'#e07a10');c.fillStyle=gt;c.fillText(GAME_TITLE,0,0);c.restore();
c.save();c.translate(800,350);cpoly(c,[[-290,-34],[290,-34],[318,0],[290,34],[-290,34],[-318,0]],'#2a1a4a');c.strokeStyle='#f2c14e';c.lineWidth=5;c.beginPath();c.moveTo(-290,-34);c.lineTo(290,-34);c.lineTo(318,0);c.lineTo(290,34);c.lineTo(-290,34);c.lineTo(-318,0);c.closePath();c.stroke();c.font='bold 46px "Arial Black",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffe9a0';c.fillText(GAME_SUB,0,3);c.restore();
[[560,170],[1050,210],[640,300],[1000,320],[800,40],[480,260],[1130,150]].forEach((p,i)=>{const a=.5+.5*Math.sin(t*3+i*1.7);star4(c,p[0],p[1],10+a*14,'rgba(255,250,210,'+(.35+.6*a)+')')})}
function drawLoad(c,t){const W=CVW,H=CVH,p=loadP;const g1=c.createLinearGradient(0,0,0,H);g1.addColorStop(0,'#0e0824');g1.addColorStop(1,'#2a1450');c.fillStyle=g1;c.fillRect(0,0,W,H);csFx(c,W,H,t,'#b890ff',70);
csGlow(c,800,300,520,'rgba(150,90,255,.25)');csSeals(c,800,300,500,t,Math.floor(p*20+.0001),0);
c.save();c.textAlign='center';c.font='900 70px "Arial Black",Impact,system-ui,sans-serif';c.lineJoin='round';c.lineWidth=16;c.strokeStyle='#14206a';c.strokeText(GAME_TITLE,800,330);const gt=c.createLinearGradient(0,270,0,335);gt.addColorStop(0,'#fff6b0');gt.addColorStop(1,'#e07a10');c.fillStyle=gt;c.fillText(GAME_TITLE,800,330);c.restore();
const x0=300,wd=1000,y=640,h=46;c.fillStyle='#2a1a4a';c.beginPath();c.roundRect(x0-14,y-14,wd+28,h+28,28);c.fill();c.strokeStyle='#f2c14e';c.lineWidth=6;c.stroke();c.fillStyle='#120a24';c.beginPath();c.roundRect(x0,y,wd,h,20);c.fill();
c.save();c.beginPath();c.roundRect(x0,y,wd,h,20);c.clip();const fw=wd*p,fg=c.createLinearGradient(x0,0,x0+wd,0);fg.addColorStop(0,'#ff5a3a');fg.addColorStop(.6,'#ffb02a');fg.addColorStop(1,'#ffe96a');c.fillStyle=fg;c.fillRect(x0,y,fw,h);c.fillStyle='rgba(255,255,255,.22)';for(let k=-2;k<30;k++){const sx=x0+((k*60+t*80)%(wd+120))-60;if(sx<x0+fw){c.save();c.beginPath();c.moveTo(sx,y+h);c.lineTo(sx+22,y+h);c.lineTo(sx+52,y);c.lineTo(sx+30,y);c.closePath();c.fill();c.restore()}}c.fillStyle='rgba(255,255,255,.28)';c.fillRect(x0,y,fw,h*.38);c.restore();
c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;for(let k=1;k<10;k++){c.beginPath();c.moveTo(x0+wd*k/10,y+6);c.lineTo(x0+wd*k/10,y+h-6);c.stroke()}
const hx=x0+fw;csGlow(c,hx,y+h/2,60,'rgba(255,220,100,.7)');drawChar(c,hx,y-8,1,t,true,card.ap,1.9);cvEmo(c,'🦊',hx-72,y-34+Math.sin(t*10)*4,64);
c.textAlign='center';c.font='bold 34px "DejaVu Sans",system-ui,sans-serif';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='rgba(0,0,0,.8)';c.strokeText(loadStage,800,y-70);c.fillStyle='#ffe9a0';c.fillText(loadStage,800,y-70);
c.textAlign='right';c.font='bold 30px "DejaVu Sans",system-ui,sans-serif';c.strokeText(Math.round(p*100)+'%',x0+wd,y+h+52);c.fillStyle='#fff';c.fillText(Math.round(p*100)+'%',x0+wd,y+h+52);
c.textAlign='center';c.font='28px "DejaVu Sans",system-ui,sans-serif';c.fillStyle='rgba(255,255,255,.85)';c.fillText('Dica: '+TIPS[Math.floor((t-loadT0)/3.2)%TIPS.length],800,y+h+110)}
let capaT0=performance.now();
function capaLoop(){if(titleOn){drawCover(tcx,(performance.now()-capaT0)/1000);requestAnimationFrame(capaLoop)}}
function loadLoop(){if(loadOn){loadP+=(loadTarget-loadP)*.08;if(Math.abs(loadTarget-loadP)<.002)loadP=loadTarget;drawLoad(lcx,(performance.now()-capaT0)/1000);requestAnimationFrame(loadLoop)}}
const hasSave=()=>{try{const q=JSON.parse(localStorage.getItem('cm2'));return !!(q&&q.team&&q.team.length)}catch(e){return false}};
function titleBtns(){document.getElementById('tContinue').hidden=!hasSave();document.getElementById('tMus').textContent=mp.on?'🎵 Música: ligada':'🎵 Música: desligada';document.getElementById('tQual').textContent='⚙️ Qualidade: '+(ST.q<0?'Auto':QL[ST.q].n);const n=document.getElementById('tNew');if(!confirmT)n.textContent='🆕 Novo jogo'}
function showTitle(){const b=document.getElementById('boot');if(b)b.remove();document.getElementById('title').hidden=false;titleBtns();titleOn=true;capaLoop()}
async function goLoading(after){titleOn=false;document.getElementById('title').hidden=true;const L=document.getElementById('load');L.hidden=false;loadOn=true;loadP=0;loadTarget=.04;loadT0=(performance.now()-capaT0)/1000;loadLoop();const t0=performance.now();
const steps=[['Preparando o mundo…',async()=>{layout();await wait(350)}],['Aquecendo os monstros 3D…',async()=>{try{if(SET.td&&typeof THREE!='undefined'&&!TH){init3d();buildMon2(mon(0,5))}}catch(e){TH=false}await wait(250)}],['Afinando a música e os sons…',async()=>{musStart();try{sfx('open')}catch(e){}await wait(300)}],['Abrindo as portas da aventura…',async()=>{await wait(350)}]];
for(let i=0;i<steps.length;i++){loadStage=steps[i][0];loadTarget=(i+.55)/steps.length;await steps[i][1]();loadTarget=(i+1)/steps.length}
while(performance.now()-t0<2600)await wait(60);loadTarget=1;loadStage='Pronto! Boa caçada!';await wait(500);loadOn=false;L.hidden=true;after()}
document.getElementById('tContinue').onclick=()=>goLoading(()=>{if(load())begin();else resetGame()});
document.getElementById('tNew').onclick=()=>{const n=document.getElementById('tNew');if(hasSave()&&!confirmT){n.textContent='⚠️ Apagar o progresso? Toque de novo';confirmT=setTimeout(()=>{confirmT=0;titleBtns()},4000);return}clearTimeout(confirmT);confirmT=0;goLoading(()=>{resetGame()})};
document.getElementById('tMus').onclick=()=>{mp.on=!mp.on;msave();MU.started=true;musApply();titleBtns()};
document.getElementById('tQual').onclick=()=>{ST.q=ST.q>=2?-1:ST.q+1;ST.adj=0;saveSet();setApply(true);titleBtns()};
document.getElementById('tFs').onclick=()=>toggleFS();
document.getElementById('tRot').onclick=()=>{forceRot=!forceRot;layout()};
/* ===== escolha do primeiro monstro com a Profª Alba ===== */
const ST3=[{c:'#ff7a3a',d:'Flamix é corajoso e veloz! O fogo dele derrete as plantas, mas cuidado com a água.'},{c:'#4aa0ff',d:'Aquabo é calmo e resistente. A água dele apaga o fogo, mas as plantas o enfraquecem.'},{c:'#5ae07a',d:'Folhito é carinhoso e esperto. As folhas dele vencem a água, mas o fogo é perigoso.'}];
const INTRO0='Olá, Caçador! Eu sou a Professora Alba. Hoje começa a sua jornada! Escolha o seu primeiro monstro.';
let introOn=false,iSel=-1,iText='',iShown=0,iCer=0,iLast=0;
const icx=document.getElementById('ic').getContext('2d');
function iSay(t){iText=t;iShown=0}
function showStarter(){document.getElementById('title').hidden=true;titleOn=false;document.getElementById('intro').hidden=false;introOn=true;iSel=-1;iCer=0;iLast=performance.now();iSay(INTRO0);const g=document.getElementById('iGo');g.disabled=true;g.textContent='Escolha um monstro';document.getElementById('ihc').checked=false;introLoop()}
function drawIntro(c,W,H,t,ct){const u=H/900;
let g1=c.createLinearGradient(0,0,0,H*.62);g1.addColorStop(0,'#d2a672');g1.addColorStop(1,'#a8743c');c.fillStyle=g1;c.fillRect(0,0,W,H*.62);
c.strokeStyle='rgba(80,46,16,.22)';c.lineWidth=3*u;for(let x=0;x<W;x+=W/24){c.beginPath();c.moveTo(x,0);c.lineTo(x,H*.62);c.stroke()}
const wx=W*.76,wy=H*.07,ww=W*.19,wh=H*.36;let sg=c.createLinearGradient(0,wy,0,wy+wh);sg.addColorStop(0,'#6ab0ff');sg.addColorStop(1,'#cfeaff');c.fillStyle=sg;c.fillRect(wx,wy,ww,wh);
c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();cpoly(c,[[wx,wy+wh*.7],[wx+ww*.35,wy+wh*.45],[wx+ww*.7,wy+wh*.65],[wx+ww,wy+wh*.5],[wx+ww,wy+wh],[wx,wy+wh]],'#5a9a5a');c.fillStyle='rgba(255,255,255,.92)';[[.2,.2],[.6,.32]].forEach((p,i)=>{const cx=wx+((p[0]*ww+t*16*u*(i+1))%(ww+120*u))-40*u;c.beginPath();c.arc(cx,wy+p[1]*wh,26*u,0,7);c.arc(cx+30*u,wy+p[1]*wh+6*u,22*u,0,7);c.fill()});c.restore();
c.strokeStyle='#6a3e18';c.lineWidth=10*u;c.strokeRect(wx,wy,ww,wh);c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
cpoly(c,[[wx,wy+wh],[wx+ww,wy+wh],[wx+ww*.55,H*.95],[wx-ww*.9,H*.95]],'rgba(255,240,180,'+(.1+.04*Math.sin(t))+')');
c.fillStyle='#6a3e18';c.fillRect(W*.5,H*.1,W*.2,H*.3);c.fillStyle='#8a5a2a';c.fillRect(W*.506,H*.106,W*.188,H*.288);const bc=['#d9363e','#2d7dd2','#f2c93a','#3aa655','#8a4fbf','#e8e0d0'];
for(let k=0;k<3;k++){const sy=H*(.2+k*.1);c.fillStyle='#4a2a10';c.fillRect(W*.506,sy,W*.188,6*u);for(let j=0;j<9;j++){const bh=(34+((j*7+k*3)%4)*8)*u;c.fillStyle=bc[(j+k*2)%6];c.fillRect(W*.512+j*W*.02,sy-bh,W*.016,bh)}}
cvEmo(c,'🪴',W*.66,H*.1-6*u,52*u);cvEmo(c,'🔮',W*.55,H*.1-4*u,44*u);
let fg=c.createLinearGradient(0,H*.62,0,H);fg.addColorStop(0,'#8a5a2a');fg.addColorStop(1,'#5a3818');c.fillStyle=fg;c.fillRect(0,H*.62,W,H*.38);c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=2*u;for(let i=0;i<8;i++){c.beginPath();c.moveTo(0,H*(.62+i*.05));c.lineTo(W,H*(.62+i*.05));c.stroke()}
c.fillStyle='#8a2a3a';c.beginPath();c.ellipse(W*.5,H*.86,W*.36,H*.1,0,0,7);c.fill();c.strokeStyle='#e0b060';c.lineWidth=5*u;c.stroke();
const rd=rng(4);c.fillStyle='rgba(255,245,200,.55)';for(let i=0;i<28;i++){const x=(rd()*W+t*(8+i%5)*u)%W,y=(rd()*H*.8+Math.sin(t+i)*14*u+H*.1);c.beginPath();c.arc(x,y,(1.5+rd()*2)*u,0,7);c.fill()}
c.fillStyle='#5e3818';c.fillRect(W*.24,H*.68,W*.52,H*.16);c.fillStyle='#7a4a22';c.beginPath();c.roundRect(W*.21,H*.61,W*.58,H*.08,12*u);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.fillRect(W*.22,H*.62,W*.56,H*.012);
const xs=[.37,.5,.63];
for(let k=0;k<3;k++){const s=ST3[k],x=W*xs[k],y=H*.64,sel=iSel==k,dim=iSel>=0&&!sel;let a=1,off=0,sz=1;if(ct>0){if(sel){sz=1+Math.min(1,ct/1.2)*.7;off=-Math.min(1,ct/1.2)*H*.06}else a=Math.max(0,1-ct/1.0)}
c.save();c.globalAlpha=a*(dim?.6:1);c.fillStyle=s.c;c.beginPath();c.ellipse(x,y,W*.058,H*.024,0,0,7);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.ellipse(x,y-2*u,W*.05,H*.018,0,0,7);c.fill();
csGlow(c,x,y-H*.1+off,H*(sel?.3:.18),s.c+(sel?'aa':'55'));const bob=Math.abs(Math.sin(t*(sel?5:3)+k*1.7))*(sel?H*.045:H*.018);cvEmo(c,SP[k].e,x,y-H*.1-bob+off,H*.17*sz);
if(sel){for(let i=0;i<6;i++){const an=t*2+i*1.05;star4(c,x+Math.cos(an)*H*.16,y-H*.1+off+Math.sin(an)*H*.1,8*u+3*Math.sin(t*5+i)*u,'rgba(255,250,200,.9)')}}
const tw=W*.15,th=sel?H*.1:H*.07,tx=x-tw/2,ty=H*.31-(sel?H*.03:0);c.fillStyle=sel?'rgba(20,12,40,.9)':'rgba(20,12,40,.7)';c.beginPath();c.roundRect(tx,ty,tw,th,14*u);c.fill();c.strokeStyle=s.c;c.lineWidth=(sel?5:3)*u;c.stroke();
c.textAlign='center';c.textBaseline='middle';c.font='bold '+(H*.032)+'px "DejaVu Sans",system-ui,sans-serif';c.fillStyle='#fff';c.fillText(SP[k].n,x,ty+H*.028);c.font=(H*.022)+'px "DejaVu Sans",system-ui,sans-serif';c.fillStyle=s.c;c.fillText(SP[k].t.toUpperCase(),x,ty+H*.056);
if(sel){c.fillStyle='#ffe9a0';c.fillText('HP '+SP[k].hp+' · ATQ '+SP[k].at,x,ty+H*.084)}c.restore()}
const ax=W*.13,ay=H*.86;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(ax,ay,60*u,14*u,0,0,7);c.fill();drawChar(c,ax,ay,1,t,false,ALBA.A,H/150+Math.sin(t*2)*.04);
const bx=W*.03,by=H*.05,bw=Math.min(W*.46,H*1.0),bh=H*.23;c.fillStyle='#fffdf5';c.strokeStyle='#4a2a10';c.lineWidth=5*u;c.beginPath();c.roundRect(bx,by,bw,bh,22*u);c.fill();c.stroke();cpoly(c,[[ax-30*u,by+bh-2],[ax+20*u,by+bh-2],[ax+4*u,H*.4]],'#fffdf5');
c.fillStyle='#d9363e';c.font='bold '+(H*.026)+'px "DejaVu Sans",system-ui,sans-serif';c.textAlign='left';c.textBaseline='alphabetic';c.fillText('Profª Alba',bx+22*u,by+H*.04);
c.fillStyle='#2a1a10';const fs=H*.03;c.font=fs+'px "DejaVu Sans",system-ui,sans-serif';const ws=iText.split(' '),lines=[];let ln='';ws.forEach(w=>{const q=ln?ln+' '+w:w;if(c.measureText(q).width>bw-44*u&&ln){lines.push(ln);ln=w}else ln=q});lines.push(ln);let left=Math.floor(iShown),yy=by+H*.085;lines.forEach(l=>{if(left>0)c.fillText(l.slice(0,left),bx+22*u,yy);left-=l.length+1;yy+=fs*1.3});
if(Math.floor(iShown)<iText.length&&Math.floor(t*6)%2==0){c.fillStyle='#d9363e';c.fillText('▌',bx+bw-34*u,by+bh-14*u)}
if(iSel<0&&iCer==0){c.textAlign='center';c.font='bold '+(H*.028)+'px "DejaVu Sans",system-ui,sans-serif';c.fillStyle='rgba(255,255,255,'+(.6+.4*Math.sin(t*4))+')';c.fillText('👆 Toque num monstro para escolher',W*.5,H*.775)}
if(ct>0){if(ct>1.1&&ct<1.6){c.fillStyle='rgba(255,255,255,'+(1-(ct-1.1)/.5)*.85+')';c.fillRect(0,0,W,H)}if(ct>1.2){const rc=rng(8);for(let i=0;i<70;i++){const x=rc()*W,sp=120+rc()*260,y=((ct-1.2)*sp+rc()*H*.4)%H-H*.1;c.fillStyle=['#ff5a5a','#ffd23a','#4aa0ff','#5ae07a','#d06aff'][i%5];c.save();c.translate(x,y);c.rotate(ct*3+i);c.fillRect(-5*u,-3*u,10*u,6*u);c.restore()}}}}
function introLoop(){if(!introOn)return;const cv=document.getElementById('ic'),now=performance.now(),dt=Math.min(.05,(now-iLast)/1000);iLast=now;const ar=Math.max(1,Math.min(2.6,(cv.clientWidth/cv.clientHeight)||1.78)),W=Math.round(900*ar);if(cv.width!==W)cv.width=W;cv.height=900;iShown=Math.min(iText.length,iShown+dt*42);
const ct=iCer?(now-iCer)/1000:0;drawIntro(icx,cv.width,900,(now-capaT0)/1000,ct);if(iCer&&ct>2.9){finishStarter();return}requestAnimationFrame(introLoop)}
function finishStarter(){introOn=false;hc=document.getElementById('ihc').checked;team=[mon(iSel,3)];balls=5;document.getElementById('intro').hidden=true;begin();save()}
document.querySelectorAll('.spick').forEach(b=>b.onclick=()=>{if(iCer)return;iSel=+b.dataset.i;iSay(ST3[iSel].d);sfx('pick');const g=document.getElementById('iGo');g.disabled=false;g.textContent='✅ Iniciar aventura com '+SP[iSel].n});
document.getElementById('iGo').onclick=()=>{if(iSel<0||iCer)return;iCer=performance.now();iSay('Ótima escolha! Cuide bem do '+SP[iSel].n+'. Boa sorte, Caçador!');sfx('quest');sfx('chime',1.1);document.getElementById('iGo').disabled=true};
/* ===== história e missões ===== */
const QS=[
{t:'Bem-vindo, Caçador!',o:'Fale com a Profª Alba, perto da sua casa.',k:'Fale com a Profª Alba',g:['talk',1],r:{balls:5},x:'Profª Alba: "Que bom que chegou! Os Selos Elementais que prendem o dragão Astorof estão enfraquecendo. Preciso de um caçador de confiança. Comece pelo básico: treine seu time!"'},
{t:'Primeira Caçada',o:'Vença 3 batalhas.',k:'Vença batalhas',g:['win',3],r:{maca:3},x:'Profª Alba: "Muito bem! Você já sabe lutar. Monstros fortes vêm de treino constante."'},
{t:'Hora de Capturar',o:'Capture 1 monstro.',k:'Capture monstros',g:['cap',1],r:{balls:5},x:'Profª Alba: "Um bom caçador não só vence: ele monta um time! Cada espécie protege uma região."'},
{t:'Cuide do seu time',o:'Cure o time numa mesa de cura (casa ou hospital).',k:'Cure no hospital',g:['heal',1],r:{uva:2},x:'Profª Alba: "Existe um hospital de monstros em cada bioma. Use-os sempre que o time estiver cansado!"'},
{t:'Visual de Caçador',o:'Visite uma loja de roupas (prédio roxo 👕).',k:'Visite uma loja',g:['shop',1],r:{banana:2},x:'Profª Alba: "Estilo também importa! Cada região tem sua loja, e a Liga adora caçadores elegantes."'},
{t:'Explorador',o:'Descubra 5 biomas novos.',k:'Descubra biomas',g:['biome',5],r:{balls:8},x:'Profª Alba: "Viu como o mundo é variado? Mas há sombras: o mago Vorak quebra os Selos para despertar Astorof e dominar as 20 regiões..."'},
{t:'O Primeiro Selo',o:'Derrote um Guardião num Altar de Selo (círculo brilhante em cada bioma).',k:'Conquiste um Selo',g:['seal',1],r:{balls:5,uva:2},x:'Profª Alba: "Incrível! O Selo brilha de novo. Há altares assim em todos os biomas, cada um guardado por um monstro raro."'},
{t:'Time Forte',o:'Tenha um monstro de nível 15.',k:'Alcance o Nv 15',g:['lvl',15],r:{banana:3,maca:3},x:'Profª Alba: "Seu time cresceu! Mas os Guardiões ficam mais fortes a cada Selo conquistado."'},
{t:'Caçador de Selos',o:'Tenha 5 Selos no total.',k:'Reúna 5 Selos',g:['sealsT',5],r:{balls:10},x:'Profª Alba: "Cinco Selos restaurados! Vorak percebeu a sua jornada... Cuidado onde pisa."'},
{t:'Grande Coleção',o:'Capture mais 8 monstros.',k:'Capture monstros',g:['cap',8],r:{uva:4,banana:4},x:'Profª Alba: "Sua equipe é admirável. Quanto mais variada, mais forte contra Vorak."'},
{t:'Contra o Tempo',o:'Tenha 10 Selos no total.',k:'Reúna 10 Selos',g:['sealsT',10],r:{balls:15,uva:5},x:'Profª Alba: "Dez Selos! Astorof começa a se agitar. Quando estiver pronto, volte a falar comigo."'},
{t:'O Despertar de Astorof',o:'Fale com a Profª Alba para enfrentar Astorof.',k:'Enfrente Astorof (fale com Alba)',g:['astorof',1],r:{balls:30},x:'Profª Alba: "Você acalmou o grande dragão! Vorak fugiu, e os Selos brilham como nunca. O mundo está salvo, graças a você, Caçador!"'}];
let forceBoss=0,altarLock=false,qT=0;const DQ=[];let DLGc=null;
function qBase(){card.q.b={win:card.win,cap:card.cap,heal:card.heal||0,shopn:card.shopn||0,bv:card.bv.length,sl:Object.keys(card.sl).length};card.q.talk=0;card.q.ast=0}
const maxLv=()=>team.reduce((a,m)=>Math.max(a,m.lvl),1);
function qProg(){const q=QS[card.q.s];if(!q)return[0,0];const b=card.q.b||{},ty=q.g[0],n=q.g[1],ns=Object.keys(card.sl).length;let c=0;
if(ty=='win')c=card.win-(b.win||0);else if(ty=='cap')c=card.cap-(b.cap||0);else if(ty=='heal')c=(card.heal||0)-(b.heal||0);else if(ty=='shop')c=(card.shopn||0)-(b.shopn||0);else if(ty=='biome')c=card.bv.length-(b.bv||0);else if(ty=='seal')c=ns-(b.sl||0);else if(ty=='sealsT')c=ns;else if(ty=='lvl')c=maxLv();else if(ty=='talk')c=card.q.talk?1:0;else if(ty=='astorof')c=card.q.ast?1:0;
return[Math.max(0,Math.min(c,n)),n]}
function qCheck(){for(let g=0;g<20;g++){const q=QS[card.q.s];if(!q)return;const p=qProg();if(p[0]<p[1])return;qDone()}}
function qDone(){sfx('quest');const q=QS[card.q.s],r=q.r||{};let tx='';const cq=40+card.q.s*20;coins+=cq;tx+=' +'+cq+' 🪙';if(r.balls){balls+=r.balls;tx+=' +'+r.balls+' 🔴'}['maca','banana','uva'].forEach(k=>{if(r[k]){inv[k]+=r[k];tx+=' +'+r[k]+' '+FR.find(f=>f.k==k).e}});
let ex='';if(q.g[0]=='astorof'){team.push(mon(24,Math.max(50,maxLv())));ex='\n\n🐉 Astorof, agora seu aliado, juntou-se ao seu time!\n\n🏆 FIM DA HISTÓRIA! Continue explorando, coletando Selos e monstros.'}
const cs={5:'vorak1',8:'vorak2',10:'astorofWake',11:'ending'}[card.q.s];card.q.s++;qBase();const nx=QS[card.q.s];if(cs)DQ.push({cut:cs});
DQ.push({title:'📜 Missão cumprida: '+q.t,text:q.x+(tx?'\n\nRecompensa:'+tx:'')+ex+(nx?'\n\n➡️ Próxima: '+nx.t+'\n'+nx.o:''),ok:'Continuar'});ui();save()}
function qBoss(f){if(f.boss==100){card.q.ast=1;qCheck();return' 🐉 Astorof foi pacificado!'}
if(!card.sl[f.boss]){card.sl[f.boss]=1;balls+=3;inv.uva+=1;coins+=100;save();DQ.push({cut:'seal',arg:f.boss});qCheck();return' 🏅 Selo de '+B[f.boss].n+' conquistado! +3 🔴 +1 🍇 +100 🪙'}return''}
function dlg(o){DQ.push(o)}
function dlgNext(){const o=DQ.shift();if(!o)return;if(o.cut){cutPlay(o.cut,o.arg);return}DLGc=o;openP('dlg')}
function drawDlg(){const o=DLGc||{title:'',text:''};$('dlgT').textContent=o.title;$('dlgX').textContent=o.text;$('dlgOk').textContent=o.ok||'Continuar';$('dlgNo').hidden=!o.no;$('dlgNo').textContent=o.no||''}
$('dlgOk').onclick=()=>{const o=DLGc;closeP();if(o&&o.fn)o.fn()};
$('dlgNo').onclick=()=>closeP();
function drawQst(){const q=QS[card.q.s],p=qProg();$('qCur').innerHTML=q?`<div class="ar"><b>${q.t}</b><span>${q.g[0]=='talk'||q.g[0]=='astorof'?'':p[0]+'/'+p[1]}</span></div><div class="hint" style="text-align:left">${q.o}</div><div class="bar"><i style="width:${p[1]?p[0]/p[1]*100:0}%"></i></div>`:'<b>🏆 História concluída!</b><div class="hint" style="text-align:left">Continue colecionando Selos e monstros.</div>';
$('qSeals').innerHTML=B.slice(1).map((b,i)=>`<button disabled style="min-width:0;flex:0 0 22%;padding:6px 2px;font-size:12px">${card.sl[i+1]?'🏅':'🔒'} ${b.e}</button>`).join('');
$('qLog').textContent='Selos: '+Object.keys(card.sl).length+'/20 · Missões concluídas: '+Math.min(card.q.s,QS.length)+'/'+QS.length}
$('qstb').onclick=()=>openP('qst');
$('admQ').onclick=()=>{if(QS[card.q.s]){qDone();closeP()}};
$('admSeals').onclick=()=>{for(let b=1;b<=20;b++)card.sl[b]=1;save();qCheck();drawAdm()};
function altarAsk(b){if(card.sl[b]){toast('🏅 Selo de '+B[b].n+' já conquistado');return}
const lv=Math.min(100,maxLv()+2+Object.keys(card.sl).length),sp=SP[24+b];
dlg({title:'🔮 Altar do Selo: '+B[b].n,text:'O Guardião '+sp.e+' '+sp.n+' (Nv '+lv+') protege este Selo. Cure seu time antes de lutar!\n\nQuer desafiá-lo?',ok:'⚔️ Desafiar',no:'Agora não',fn:()=>{forceSp=24+b;forceLv=lv;forceBoss=b;flash=.7;P.mov=false}})}
function albaTalk(){const q=QS[card.q.s];
if(!q){dlg({title:'Profª Alba',text:'Obrigada por salvar o mundo! Ainda há Selos para restaurar ('+Object.keys(card.sl).length+'/20) e monstros para capturar. Boa caçada!',ok:'Fechar'});return}
if(q.g[0]=='talk'){card.q.talk=1;qCheck();return}
if(q.g[0]=='astorof'){const lv=Math.min(100,Math.max(45,maxLv()+8));dlg({title:'Profª Alba',text:'Astorof acordou no coração do mundo! Ele está no Nv '+lv+'. Cure o time e leve frutas. Quer enfrentá-lo agora?',ok:'⚔️ Enfrentar Astorof',no:'Ainda não',fn:()=>cutPlay('astorofFight',0,()=>{forceSp=24;forceLv=lv;forceBoss=100;flash=.7;P.mov=false})});return}
const p=qProg();dlg({title:'Profª Alba',text:'Sua missão: '+q.o+(p[1]>1?' ('+p[0]+'/'+p[1]+')':''),ok:'Entendi'})}
let ap=[17*TS+32,22*TS+40];if(!free(ap[0],ap[1])){for(let d=1;d<8;d++){const c=[[ap[0]+d*TS,ap[1]],[ap[0]-d*TS,ap[1]],[ap[0],ap[1]+d*TS],[ap[0],ap[1]-d*TS]].find(q=>free(q[0],q[1]));if(c){ap=c;break}}}
const ALBA={x:ap[0],y:ap[1],cd:0,A:{skin:'#f1c9a5',hair:4,hairC:'#b8b8c8',cap:0,capC:'#ffffff',shirt:3,shirtC:'#f4f4f8',pants:0,pantsC:'#445566',shoeC:'#8a5a3a'}};
function drawAltar(px,py,b,ts){const cx=px+32,cy=py+50,c=B[b].o[2],done=card.sl[b],p=.5+.5*Math.sin(ts/400);
g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(cx,cy+4,30,9,0,0,7);g.fill();
g.fillStyle='#8a8f98';g.beginPath();g.roundRect(cx-24,cy-14,48,16,6);g.fill();g.fillStyle='#6e737c';g.beginPath();g.roundRect(cx-16,cy-30,32,18,5);g.fill();
const gl=g.createRadialGradient(cx,cy-52,4,cx,cy-52,46);gl.addColorStop(0,c+(done?'55':'cc'));gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(cx-50,cy-100,100,100);
g.fillStyle=done?'#7fe08a':c;g.beginPath();g.moveTo(cx,cy-82-p*3);g.lineTo(cx+14,cy-52);g.lineTo(cx,cy-34);g.lineTo(cx-14,cy-52);g.closePath();g.fill();
g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(cx,cy-82-p*3);g.lineTo(cx-14,cy-52);g.lineTo(cx-4,cy-52);g.closePath();g.fill();
g.font='20px serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(done?'✅':'⚔️',cx,cy-92-p*3)}
function QHUD(W,H){const q=QS[card.q.s];if(!q)return;const p=qProg(),tx='📜 '+q.k+(q.g[0]=='talk'||q.g[0]=='astorof'?'':' '+p[0]+'/'+p[1]);g.font='bold 22px system-ui';g.textAlign='left';g.textBaseline='alphabetic';const w=Math.min(W-250,g.measureText(tx).width+26);g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.roundRect(230,130,w,40,12);g.fill();g.fillStyle='#fff';g.fillText(tx,243,158)}
/* ===== loja de roupas ===== */
const MQ=[rndAp(101),rndAp(202),rndAp(303)];
const SHOPR=[['Cabelo','hair','hairC',['Curto','Longo','Rabo de cavalo','Espetado','Coque','Careca']],['Boné','cap','capC',['Sem boné','Boné','Boné de lado','Chapéu','Gorro','Coroa']],['Camiseta','shirt','shirtC',['Lisa','Listrada','Estampa ⭐','Jaqueta','Moletom']],['Calça','pants','pantsC',['Comprida','Bermuda','Saia','Jeans','Cargo']],['Tênis',null,'shoeC'],['Pele',null,'skin']];
let pvDir=2;
function prev(){const c=$('prev'),x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,250);gr.addColorStop(0,'#bfe4ff');gr.addColorStop(1,'#e8d9f5');x.fillStyle=gr;x.fillRect(0,0,220,250);drawChar(x,110,218,pvDir,0,false,card.ap,2.5)}
function drawShop(){$('shopRows').innerHTML=SHOPR.map(r=>`<div class="ar"><span>${r[0]}</span><span>${r[1]?`<button data-k="${r[1]}" data-d="-1">◀</button> <b>${r[3][card.ap[r[1]]]}</b> <button data-k="${r[1]}" data-d="1">▶</button> `:''}<input type="color" data-c="${r[2]}" value="${card.ap[r[2]]}"></span></div>`).join('');prev()}
$('shopRows').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const r=SHOPR.find(q=>q[1]==b.dataset.k);card.ap[r[1]]=(card.ap[r[1]]+ +b.dataset.d+r[3].length)%r[3].length;drawShop()};
$('shopRows').oninput=e=>{const t=e.target;if(t.dataset&&t.dataset.c){card.ap[t.dataset.c]=t.value;prev()}};
$('shopSpin').onclick=()=>{const o=[2,1,0,3];pvDir=o[(o.indexOf(pvDir)+1)%4];prev()};
$('shopRand').onclick=()=>{Object.assign(card.ap,rndAp(Math.floor(Math.random()*99999)));drawShop()};
/* ===== menu ADM ===== */
function drawAdm(){$('admTeam').innerHTML=team.length?team.map((m,i)=>`<div class="ar"><span>${m.sp.e} ${m.sp.n}</span><span><button data-d="${i},-5">−5</button><button data-d="${i},-1">−</button> <input data-i="${i}" type="number" min="1" max="100" value="${m.lvl}"> <button data-d="${i},1">+</button><button data-d="${i},5">+5</button></span></div>`).join(''):'<div class="hint">Time vazio. Adicione um monstro abaixo.</div>'}
function setLv(i,v){const m=team[i];if(!m)return;v=Math.max(1,Math.min(100,Math.round(+v)||1));const pre=m.stg||0,pn=m.sp.n;m.lvl=v;m.xp=0;stats(m);if((m.stg||0)>pre)DQ.push({cut:'evo',arg:{e:m.sp.e,a:pn,b:m.sp.n,t:m.sp.t}});m.hp=m.max;m.pp=null;m.st=null;ui();save();drawAdm()}
$('admTeam').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const d=b.dataset.d.split(',').map(Number);setLv(d[0],team[d[0]].lvl+d[1])};
$('admTeam').onchange=e=>{const t=e.target;if(t.dataset&&t.dataset.i!=null)setLv(+t.dataset.i,t.value)};
$('admSp').innerHTML=SP.map((s,i)=>`<option value="${i}">${s.e} ${s.n}</option>`).join('');
const admLv=()=>Math.max(1,Math.min(100,Math.round(+$('admLv').value)||1));
$('admb').onclick=()=>openP('adm');
$('admAdd').onclick=()=>{team.push(mon(+$('admSp').value||0,admLv()));ui();save();drawAdm()};
$('admAst').onclick=()=>{team.push(mon(24,50));ui();save();drawAdm()};
$('admHeal').onclick=()=>{team.forEach(m=>{m.hp=m.max;m.pp=null;m.st=null});ui();save()};
$('admBalls').onclick=()=>{balls+=99;ui();save()};
$('admFruit').onclick=()=>{inv.maca+=10;inv.banana+=10;inv.uva+=10;save()};
$('admFight').onclick=()=>{if(!team.some(m=>m.hp>0))team.forEach(m=>m.hp=m.max);const sp=+$('admSp').value||0,lv=admLv();closeP();forceSp=sp;forceLv=lv;flash=.7;P.mov=false};
