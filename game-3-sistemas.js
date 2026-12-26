/* ===== mecânicas estilo Pokémon ===== */
const MV={fogo:[['Brasa',40,100,25,'burn',.1],['Lança-chamas',75,90,15,'burn',.2],['Inferno',100,75,8,'burn',.3]],'água':[['Jato de Água',40,100,25],['Hidro Bomba',75,90,15],['Tsunami',100,75,8]],planta:[['Folha Navalha',45,95,25],['Pólen Sonífero',60,90,15,'sleep',.4],['Chicote de Vinha',90,85,8]],'elétrico':[['Choque',40,100,25,'para',.1],['Trovão',80,85,15,'para',.3],['Tempestade',100,75,8,'para',.3]],terra:[['Tapa de Lama',35,100,25],['Terremoto',80,90,15],['Avalanche',100,75,8]]};
const SE={burn:'🔥',para:'⚡',sleep:'💤'},SN={burn:'queimado 🔥',para:'paralisado ⚡',sleep:'dormindo 💤'};
const TCC={normal:'#9aa0a6',fogo:'#e8643c','água':'#3c8fe8',planta:'#4cb85c','elétrico':'#f2c93a',terra:'#a8825a'};
function spd(m){return(m.sp.n.length*3+m.sp.n.charCodeAt(0))%9+5+m.lvl}
function ensureMv(m){const L=m.lvl,u=[1,5,9],mv=[{n:'Investida',p:40,a:100,pp:35,t:'normal',ok:1}];MV[m.sp.t].forEach((x,i)=>mv.push({n:x[0],p:x[1],a:x[2],pp:x[3],s:x[4],c:x[5],t:m.sp.t,ok:L>=u[i],lv:u[i]}));if(!m.pp)m.pp=mv.map(x=>x.pp);m.mv=mv}
function pickMv(m){ensureMv(m);const c=m.mv.map((x,i)=>x.ok&&m.pp[i]>0?i:-1).filter(i=>i>=0);if(!c.length)return 0;const d=m===foe?lead():foe;c.sort((a,b)=>sc(m,d,b)-sc(m,d,a));return Math.random()<.7?c[0]:c[Math.floor(Math.random()*c.length)]}
function eff(t,d){return t=='normal'?1:BEATS[t]==d.sp.t?2:BEATS[d.sp.t]==t?.5:1}
function sc(a,d,i){const x=a.mv[i];return x.p*eff(x.t,d)*(x.t==a.sp.t?1.5:1)*x.a/100*rnd(.8,1.2)}
function calc(a,d,mv){const L=a.lvl,A=a.atk*(a.st=='burn'?.5:1),D=4+Math.round(d.sp.hp/6)+d.lvl,b=Math.floor(Math.floor(2*L/5+2)*mv.p*A/D/25)+2,e=eff(mv.t,d),cr=Math.random()<1/12;return{d:Math.max(1,Math.round(b*e*(mv.t==a.sp.t?1.5:1)*(cr?1.5:1)*rnd(.85,1))),e,cr}}
function mvUI(){const m=lead();if(!m)return;if(BALLS[ballSel].n()<=0&&ballSel!='c')ballSel='c';$('bBall2').textContent=BALLS[ballSel].e+' ×'+BALLS[ballSel].n();ensureMv(m);document.querySelectorAll('#mv button').forEach((b,i)=>{const x=m.mv[i];b.style.setProperty('--ty',TCC[x.t]||'#888');if(x.ok){b.innerHTML=x.n+'<small>'+m.pp[i]+'/'+x.pp+' PP · '+x.p+'</small>';b.disabled=m.pp[i]<=0}else{b.innerHTML='🔒<small>Nv'+x.lv+'</small>';b.disabled=true}})}
async function doAct(a,d,i,side){const mv=a.mv[i],A=side=='me'?'meEm':'foeEm',Dn=side=='me'?'foeEm':'meEm';
if(a.st=='sleep'){a.sl--;if(a.sl>0){say(a.sp.n+' está dormindo... 💤');await wait(900);return 0}a.st=null;say(a.sp.n+' acordou!');ui();await wait(800)}
if(a.st=='para'&&Math.random()<.25){say(a.sp.n+' está paralisado e não consegue se mover! ⚡');await wait(1000);return 0}
if(a.pp[i]>0)a.pp[i]--;
sfx('swing');say(a.sp.n+' usou '+mv.n+'!');fx(A,'atk'+side,450);await wait(550);
if(Math.random()*100>mv.a){sfx('miss');say('Mas errou!');await wait(900);return 0}
const r=calc(a,d,mv);d.hp=Math.max(0,d.hp-r.d);fx(Dn,'hit',400);sfx(r.cr?'crit':r.e>1?'super':r.e<1?'weak':'hit');ui();
let t=r.e>1?' Foi super efetivo!':r.e<1?' Não foi muito efetivo...':'';if(r.cr)t+=' Golpe crítico!';say('−'+r.d+' HP.'+t);await wait(1050);
if(d.hp>0&&mv.s&&!d.st&&Math.random()<mv.c){d.st=mv.s;if(mv.s=='sleep')d.sl=1+Math.floor(Math.random()*3);sfx('st_'+mv.s);say(d.sp.n+' ficou '+SN[mv.s]+'!');ui();await wait(1000)}
if(d.hp<=0)return await faint(d,side=='me'?'foe':'me');return 0}
async function faint(d,ds){sfx('faint');fx(ds=='foe'?'foeEm':'meEm','faint',700);await wait(850);
if(ds=='foe'){sfx('win',.9);const me=lead(),pre0=me.stg||0,pn0=me.sp.n,xp=Math.round(foe.lvl*6+foe.sp.hp/4);me.xp+=xp;card.win++;let s=foe.sp.n+' foi derrotado! +'+xp+' XP.';const cg=Math.round((foe.lvl*5+4+Math.random()*8)*(foe.boss?3:1));coins+=cg;s+=' +'+cg+' 🪙.';
while(me.xp>=me.lvl*10){me.xp-=me.lvl*10;me.lvl++;sfx('levelup',1.6);stats(me);me.hp=Math.min(me.max,me.hp+6);s+=' '+me.sp.n+' subiu para o Nv'+me.lvl+'!';ensureMv(me);const nw=me.mv.find(x=>x.lv>1&&x.lv==me.lvl);if(nw)s+=' Aprendeu '+nw.n+'!'}
if(foe.boss)s+=qBoss(foe);if((me.stg||0)>pre0){s+=' ✨ '+pn0+' evoluiu para '+me.sp.n+'!';DQ.push({cut:'evo',arg:{e:me.sp.e,a:pn0,b:me.sp.n,t:me.sp.t}})}say(s);ui();await wait(2200);endB();return'end'}
if(ai()<0){say('Todos os seus monstros desmaiaram!');await wait(1500);defeat();return'end'}
say(d.sp.n+' desmaiou! Vai '+lead().sp.n+'!');ui();await wait(1000);return'stop'}
async function eot(){for(const[m,s]of[[lead(),'me'],[foe,'foe']]){if(m.st=='burn'&&m.hp>0){const d=Math.max(1,Math.floor(m.max/8));m.hp=Math.max(0,m.hp-d);say(m.sp.n+' sofreu com a queimadura 🔥 −'+d);fx(s=='me'?'meEm':'foeEm','hit',350);ui();await wait(950);if(m.hp<=0){const r=await faint(m,s);return r=='end'?'end':0}}}return 0}
async function foePhase(){const r=await doAct(foe,lead(),pickMv(foe),'foe');if(r=='end')return;if(await eot()=='end')return;lock=false;btns(true)}
async function turn(mi){if(lock)return;const me=lead();ensureMv(me);if(!me.mv[mi].ok||me.pp[mi]<=0)return;lock=true;btns(false);
const fi=pickMv(foe),sm=spd(me)*(me.st=='para'?.5:1),sf=spd(foe)*(foe.st=='para'?.5:1),first=sm>sf||(sm==sf&&Math.random()<.5);
for(const w of first?['me','foe']:['foe','me']){const r=w=='me'?await doAct(me,foe,mi,'me'):await doAct(foe,lead(),fi,'foe');if(r=='end')return;if(r=='stop')break}
if(await eot()=='end')return;lock=false;btns(true)}
async function ball2(){if(lock)return;if(foe.boss){say('Não dá para capturar um Guardião!');return}const bk=BALLS[ballSel];if(bk.n()<=0){say('Sem '+bk.nm+'! Compre no Mercado dos hospitais.');return}
lock=true;btns(false);bk.use();ui();sfx('throw');say('Você lançou a bola... 🔴');
const rt=Math.max(.3,.9-(foe.sp.hp+foe.sp.at)/70),a=((3*foe.max-2*foe.hp)/(3*foe.max))*rt*(foe.st?1.5:1),p=Math.max(.05,Math.min(.95,a*1.25*bk.m)),q=Math.pow(p,1/3);
let w=0;while(w<3&&Math.random()<q)w++;const ok=w==3;
if(TH&&TH.ball&&TH.ball.children[0])TH.ball.children[0].material.color.setHex(bk.hex);for(let i=0;i<w;i++)sfx('wobble',1.45+i*.6);if(TH&&A3.foe)await throw3d(w,ok);else await wait(1800);
if(ok){sfx('catch');foe.xp=0;foe.st=null;team.push(foe);card.cap++;say('Capturou '+foe.sp.n+'! 🎉');ui();await wait(1700);endB();return}
sfx('escape');say(w==0?'Oh não! Ele escapou da bola!':w==1?'Quase! Ele escapou...':'Argh! Estava quase!');await wait(1000);await foePhase()}
async function fruitB(){if(lock)return;const me=lead(),f=FR.slice().reverse().find(x=>x.h>0&&inv[x.k]>0);if(!f){say('Você não tem frutas! Colete no mapa 🍎');return}if(me.hp>=me.max&&!me.st){say(me.sp.n+' não precisa de fruta agora.');return}
lock=true;btns(false);inv[f.k]--;me.hp=Math.min(me.max,me.hp+f.h);me.st=null;say(me.sp.n+' comeu '+f.e+' e se recuperou!');ui();await wait(1100);await foePhase()}
let fleeN=0;
async function run2(){if(lock)return;lock=true;btns(false);fleeN++;const f=(spd(lead())*128/spd(foe)+30*fleeN)%256;if(f>Math.random()*256||Math.random()<.2){sfx('flee');say('Você fugiu em segurança!');await wait(900);endB()}else{say('Não conseguiu fugir!');await wait(800);await foePhase()}}
async function swap2(i){if(!inB||lock)return;const m=team[i];if(!m||m.hp<=0||m===lead())return;lock=true;btns(false);team.splice(i,1);team.unshift(m);say('Vai, '+m.sp.n+'!');ui();await wait(900);await foePhase()}
document.querySelectorAll('#mv button').forEach(b=>b.onclick=()=>turn(+b.dataset.m));$('bBall2').onclick=ball2;$('bFruit').onclick=fruitB;$('bRun2').onclick=run2;
/* ===== 3D (three.js, modelos procedurais) ===== */
let TH=null,A3={},an={},bt=null,run3=false;
const BP={me:[-2.1,0,1.1,1.15],foe:[2.3,0,-2.4,-.9]};
const TC={fogo:[0xe8643c,0xffc98a],'água':[0x3c8fe8,0xbfe3ff],planta:[0x4cb85c,0xd6f5a8],'elétrico':[0xf2c93a,0xfff2a0],terra:[0xa8825a,0xe3cfa8]};
const now3=()=>performance.now()/1000;
function buildMon(m){const i=m.sp.i,r=rng(i*977+13),t=m.sp.t,[c1,c2]=TC[t],G=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c}),S=(g,mt,x,y,z)=>{const o=new THREE.Mesh(g,mt);o.position.set(x,y,z);G.add(o);return o},Sp=(r0,w=14,h=10)=>new THREE.SphereGeometry(r0,w,h);
const bw=.7+r()*.35,bh=.65+r()*.4,bd=.6+r()*.3,hr=.45+r()*.2,hy=bh*2+.25+hr*.5;
S(Sp(1,20,16),L(c1),0,bh+.2,0).scale.set(bw,bh,bd);S(Sp(1,16,12),L(c2),0,bh*.9+.15,bd*.55).scale.set(bw*.65,bh*.7,bd*.5);
S(Sp(hr,18,14),L(c1),0,hy,.1);
[-1,1].forEach(s=>{S(Sp(.12,10,8),L(0xffffff),s*hr*.42,hy+.08,hr*.82);S(Sp(.065,8,6),L(0x111111),s*hr*.42,hy+.08,hr*.82+.09);S(Sp(.2,10,8),L(c2),s*bw*.55,.18,.25);S(Sp(.15,10,8),L(c1),s*(bw+.1),bh+.2,.15)});
const ek=Math.floor(r()*3);[-1,1].forEach(s=>{if(ek==0)S(new THREE.ConeGeometry(.16,.5,10),L(c1),s*hr*.6,hy+hr*.9,0);else if(ek==1)S(Sp(.2,10,8),L(c1),s*hr*.8,hy+hr*.6,0);else{const h=S(new THREE.ConeGeometry(.1,.45,8),L(c2),s*hr*.55,hy+hr*.85,.05);h.rotation.z=-s*.4}});
const tl=.5+r()*.5;S(new THREE.ConeGeometry(.16,tl,10),L(c1),0,.55,-bd-.1).rotation.x=-1.9;const ty=.55-.16*tl+.15,tz=-bd-.1-.475*tl-.05;
if(t=='fogo')S(new THREE.ConeGeometry(.2,.45,8),new THREE.MeshLambertMaterial({color:0xff9a1f,emissive:0xff5a00}),0,ty+.1,tz).userData.keepE=1;
if(t=='água')S(new THREE.ConeGeometry(.2,.55,8),L(c2),0,bh*2+.05,-bd*.5).scale.x=.25;
if(t=='planta'){S(Sp(.3,10,8),L(0x2f9e4a),0,hy+hr+.02,0).scale.set(1.5,.25,.7);S(Sp(.09,8,6),L(0xff7aa8),0,hy+hr+.12,0)}
if(t=='elétrico'){[-1,1].forEach(s=>S(Sp(.11,8,6),L(0xff5a5a),s*hr*.85,hy-.12,hr*.55));S(new THREE.BoxGeometry(.1,.5,.06),L(0xffe14d),0,ty+.1,tz).rotation.z=.6}
if(t=='terra')for(let k=0;k<3;k++)S(new THREE.ConeGeometry(.12,.3,6),L(0x7a5c3a),0,bh*2+.1-k*.05,-.05-k*.22);
G.userData.sc=.85+m.sp.hp/110;return G}
/* ===== música de fundo ===== */
let mp={on:true,vol:.5,mode:'game'};try{Object.assign(mp,JSON.parse(localStorage.getItem('cm2mus'))||{})}catch(e){}
const MU={el:new Audio(),ctx:null,gain:null,step:0,tm:0,name:'',has:false,started:false};MU.el.loop=true;
const msave=()=>{try{localStorage.setItem('cm2mus',JSON.stringify(mp))}catch(e){}};
function idb(cb){try{const q=indexedDB.open('cm2db',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>cb(q.result);q.onerror=()=>cb(null)}catch(e){cb(null)}}
function idbPut(blob,name){idb(db=>{if(!db)return;try{db.transaction('f','readwrite').objectStore('f').put({blob,name},'bgm')}catch(e){}})}
function idbGet(cb){idb(db=>{if(!db)return cb(null);try{const r=db.transaction('f').objectStore('f').get('bgm');r.onsuccess=()=>cb(r.result||null);r.onerror=()=>cb(null)}catch(e){cb(null)}})}
function useBlob(blob,name){if(MU.el.src)URL.revokeObjectURL(MU.el.src);MU.el.src=URL.createObjectURL(blob);MU.name=name;MU.has=true}
idbGet(r=>{if(r&&r.blob){useBlob(r.blob,r.name);if(MU.started)musApply()}});
const NOTE=n=>440*Math.pow(2,(n-69)/12),PAT={calm:{lead:[72,76,79,76,74,77,81,77,72,76,79,84,83,79,76,74],bass:[48,48,55,55,53,53,52,52]},fight:{lead:[76,79,83,79,76,79,84,79,74,77,81,77,72,76,79,76],bass:[45,45,45,52,43,43,43,50]}};
function musStep(){const c=MU.ctx;if(!c||!mp.on||!(mp.mode=='game'||!MU.has))return;const p=inB?PAT.fight:PAT.calm,i=MU.step++,t=c.currentTime+.05,dur=inB?.16:.24;
const n=(f,type,v,len)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(MU.gain);o.start(t);o.stop(t+len+.02)};
n(NOTE(p.lead[i%16]),'square',.07,dur*.9);if(i%2==0)n(NOTE(p.bass[(i/2|0)%8]),'triangle',.12,dur*1.8);MU.tm=setTimeout(musStep,dur*1000)}
function musApply(){MU.el.pause();clearTimeout(MU.tm);if(MU.ctx&&MU.ctx.state=='running'&&!(mp.on&&MU.started))MU.ctx.suspend();if(!mp.on||!MU.started)return;
if(mp.mode=='file'&&MU.has){MU.el.volume=mp.vol;MU.el.play().catch(()=>{});if(MU.ctx)MU.ctx.suspend()}
else{if(!MU.ctx){MU.ctx=new(window.AudioContext||window.webkitAudioContext)();MU.gain=MU.ctx.createGain();MU.gain.connect(MU.ctx.destination)}MU.ctx.resume();MU.gain.gain.value=mp.vol;MU.step=0;musStep()}}
function musStart(){if(MU.started)return;MU.started=true;try{musApply()}catch(e){}}
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,musStart,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){MU.el.pause();clearTimeout(MU.tm);if(MU.ctx)MU.ctx.suspend()}else if(MU.started)musApply()});
function drawMus(){$('musPlay').textContent=mp.on?'⏸ Pausar':'▶ Tocar';$('musVol').value=Math.round(mp.vol*100);$('musSrc').textContent=mp.mode=='file'?(MU.has?'Tocando: '+MU.name:'Nenhum arquivo escolhido ainda: tocando a música do jogo.'):'Tocando: música original do jogo (muda na batalha).'}
$('musb').onclick=()=>openP('mus');
$('musPlay').onclick=()=>{mp.on=!mp.on;msave();MU.started=true;musApply();drawMus()};
$('musVol').oninput=e=>{mp.vol=e.target.value/100;msave();MU.el.volume=mp.vol;if(MU.gain)MU.gain.gain.value=mp.vol};
$('musGame').onclick=()=>{mp.mode='game';mp.on=true;msave();MU.started=true;musApply();drawMus()};
$('musFile').onclick=()=>$('musPick').click();
$('musPick').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;useBlob(f,f.name);idbPut(f,f.name);mp.mode='file';mp.on=true;msave();MU.started=true;musApply();drawMus()};
/* ===== barra lateral ===== */
try{if(localStorage.getItem('cm2side')=='1')$('side').classList.add('min')}catch(e){}
$('sideT').onclick=()=>{const b=$('side');b.classList.toggle('min');try{localStorage.setItem('cm2side',b.classList.contains('min')?'1':'0')}catch(e){}};
/* ===== moedas e mercado ===== */
let coins=0,ballSel='c',mkTab='buy',mkMsg='';
const BALLS={c:{nm:'Bola comum',e:'🔴',m:1,hex:0xe0393e,n:()=>balls,use:()=>{balls--}},s:{nm:'Super Bola',e:'🔵',m:1.6,hex:0x3a7bd5,n:()=>inv.sb||0,use:()=>{inv.sb--}},u:{nm:'Ultra Bola',e:'🟡',m:2.4,hex:0xf2c93a,n:()=>inv.ub||0,use:()=>{inv.ub--}}};
const MK=[{k:'c',e:'🔴',n:'Bola comum',d:'Captura básica',p:20},{k:'sb',e:'🔵',n:'Super Bola',d:'Captura x1,6',p:60},{k:'ub',e:'🟡',n:'Ultra Bola',d:'Captura x2,4',p:140},{k:'maca',e:'🍎',n:'Maçã',d:'Cura 20 HP',p:15},{k:'banana',e:'🍌',n:'Banana',d:'Cura 35 HP',p:30},{k:'uva',e:'🍇',n:'Uva',d:'Cura 50 HP',p:50},{k:'rev',e:'💊',n:'Reviver',d:'Revive um monstro com metade da vida',p:120}];
const mkGet=k=>k=='c'?balls:(inv[k]||0),mkAdd=(k,n)=>{if(k=='c')balls+=n;else inv[k]=(inv[k]||0)+n};
function drawMkt(){$('mktC').textContent='🪙 '+coins;$('mktMsg').textContent=mkMsg;
$('mktTabs').innerHTML=[['buy','Comprar'],['sell','Vender (metade do preço)']].map(t=>`<button data-t="${t[0]}" class="${mkTab==t[0]?'sel':''}">${t[1]}</button>`).join('');
$('mktList').innerHTML=MK.filter(it=>mkTab=='buy'||mkGet(it.k)>0).map(it=>`<div class="ar"><span style="text-align:left">${it.e} <b>${it.n}</b> <small>(tem ${mkGet(it.k)})</small><br><small>${it.d}</small></span><span><small>${mkTab=='buy'?it.p:Math.floor(it.p/2)} 🪙</small> <button data-k="${it.k}">${mkTab=='buy'?'Comprar':'Vender'}</button></span></div>`).join('')||'<div class="hint">Você não tem itens para vender.</div>'}
$('mktTabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;mkTab=b.dataset.t;mkMsg='';drawMkt()};
$('mktList').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const it=MK.find(x=>x.k==b.dataset.k);
if(mkTab=='buy'){if(coins<it.p){mkMsg='Moedas insuficientes.';sfx('miss')}else{coins-=it.p;mkAdd(it.k,1);mkMsg='Comprou '+it.e+' '+it.n+'!';sfx('pick')}}
else if(mkGet(it.k)>0){coins+=Math.floor(it.p/2);mkAdd(it.k,-1);mkMsg='Vendeu '+it.e+' '+it.n+'.';sfx('pick')}
ui();save();drawMkt()};
$('bBallSw').onclick=()=>{const o=['c','s','u'],i=o.indexOf(ballSel);for(let k=1;k<=3;k++){const t=o[(i+k)%3];if(t=='c'||BALLS[t].n()>0){ballSel=t;break}}mvUI()};
$('admCoins').onclick=()=>{coins+=1000;ui();save();drawAdm()};
/* ===== Pokédex ===== */
const DXN=[],DXM=[[5,{balls:5}],[10,{balls:10,uva:2}],[20,{balls:15,banana:3}],[30,{balls:20,uva:4}],[45,{balls:30,uva:5,banana:5,maca:5}]];
let dxF='all',dxSel=-1;
const dexN=st=>{let n=0;for(let i=0;i<SP.length;i++)if((card.dx[i]||0)>=st)n++;return n};
function dexMark(i,st){if(i<0||!card.dx)return;if((card.dx[i]||0)>=st)return;card.dx[i]=st;if(st==2){DXN.push(i);dexRewards()}}
function dexSync(){if(!card.dx)return;for(const m of team)dexMark(m.sp.i,2)}
function dexNote(){if(DXN.length){toast('📖 Pokédex: '+DXN.map(i=>SP[i].e+' '+SP[i].n).join(', '));DXN.length=0}}
function dexRewards(){const n=dexN(2);while(card.dxr<DXM.length&&n>=DXM[card.dxr][0]){const d=DXM[card.dxr++],r=d[1];let tx='';if(r.balls){balls+=r.balls;tx+=' +'+r.balls+' 🔴'}['maca','banana','uva'].forEach(k=>{if(r[k]){inv[k]+=r[k];tx+=' +'+r[k]+' '+FR.find(f=>f.k==k).e}});DQ.push({title:'📖 Pokédex: '+d[0]+' espécies!',text:'Você registrou '+d[0]+' espécies diferentes na Pokédex.\n\nRecompensa:'+tx,ok:'Continuar'});sfx('quest')}}
function drawDexDet(){const i=dxSel,el=$('dexDet');if(i<0){el.innerHTML='<div class="hint">Toque numa espécie para ver os detalhes.</div>';return}const s=SP[i],st=card.dx[i]||0;let hab;
if(i==24)hab='🐉 Lendário: só aparece na batalha final da história.';else if(i>24)hab='⭐ Exclusivo do bioma '+B[i-24].e+' '+B[i-24].n+'. Procure no mato alto de lá.';else{const l=[];for(let b=1;b<B.length;b++)if(B[b].p.includes(s.t))l.push(B[b].e+' '+B[b].n);hab='Habitat: '+l.slice(0,4).join(', ')+(l.length>4?' e mais '+(l.length-4):'')+'. Também na vila inicial.'}
el.innerHTML=`<div class="ar"><span style="font-size:48px;${st==2?'':'filter:brightness(0) opacity(.5)'}">${st?s.e:'❔'}</span><span style="flex:1;text-align:left;font-size:14px"><b>#${i+1} ${st?s.n:'???'}</b><br>${st?'Tipo: '+s.t+' · HP '+s.hp+' · ATQ '+s.at:'Tipo desconhecido'}<br>${st==2?'✅ Capturado':st==1?'👁 Visto, ainda não capturado':'Ainda não encontrado'}</span></div><div class="hint" style="text-align:left">${hab}</div>${i==24?'':`<div class="hint" style="text-align:left">🔼 Evolui: Nv16 → ${s.n} Alfa · Nv32 → ${s.n} Ômega</div>`}`}
function drawDex(){let ex=0;for(let i=25;i<SP.length;i++)if((card.dx[i]||0)>=2)ex++;
$('dexCnt').textContent='Vistos '+dexN(1)+'/'+SP.length+' · Capturados '+dexN(2)+'/'+SP.length+' · Exclusivos '+ex+'/20';
$('dexTabs').innerHTML=[['all','Todos'],['cap','Capturados'],['ex','Exclusivos']].map(t=>`<button data-f="${t[0]}" class="${dxF==t[0]?'sel':''}">${t[1]}</button>`).join('');
$('dexGrid').innerHTML=SP.map((s,i)=>{const st=card.dx[i]||0;if(dxF=='cap'&&st<2)return'';if(dxF=='ex'&&i<25)return'';return`<button class="dx s${st}${dxSel==i?' on':''}" data-i="${i}"><span class="e">${st?s.e:'❔'}</span><small>${String(i+1).padStart(2,'0')}</small></button>`}).join('');drawDexDet()}
$('dexb').onclick=()=>openP('dex');
$('dexTabs').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;dxF=b.dataset.f;drawDex()};
$('dexGrid').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;dxSel=+b.dataset.i;document.querySelectorAll('#dexGrid .dx').forEach(x=>x.classList.toggle('on',+x.dataset.i==dxSel));drawDexDet()};
$('admDex').onclick=()=>{SP.forEach((q,i)=>dexMark(i,2));ui();drawAdm()};
