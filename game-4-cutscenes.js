/* ===== cutscenes ===== */
let CUT=null,SX=null;
let stepAcc=0;
function sfx(k,dl){if(!ST.sfx)return;try{if(!SX){SX=new(window.AudioContext||window.webkitAudioContext)();SX.mg=SX.createGain();SX.mg.connect(SX.destination);const bf=SX.createBuffer(1,Math.floor(SX.sampleRate*.5),SX.sampleRate),d=bf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SX.nb=bf}
const c=SX;c.resume();c.mg.gain.value=ST.sv;const t0=c.currentTime+(dl||0)+.01;
const T=(f0,f1,d,ty,v,at)=>{const o=c.createOscillator(),g2=c.createGain(),t=t0+(at||0);o.type=ty||'square';o.frequency.setValueAtTime(f0,t);if(f1&&f1!=f0)o.frequency.exponentialRampToValueAtTime(f1,t+d);g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(v,t+.008);g2.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g2);g2.connect(c.mg);o.start(t);o.stop(t+d+.02)};
const Nz=(d,v,fq,ty,at,f1)=>{const s0=c.createBufferSource(),fl=c.createBiquadFilter(),g2=c.createGain(),t=t0+(at||0);s0.buffer=c.nb;fl.type=ty||'lowpass';fl.frequency.setValueAtTime(fq,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+d);g2.gain.setValueAtTime(v,t);g2.gain.exponentialRampToValueAtTime(.0001,t+d);s0.connect(fl);fl.connect(g2);g2.connect(c.mg);s0.start(t);s0.stop(t+d+.02)};
const A=(fs,d,ty,v,gap)=>fs.forEach((f,i)=>T(f,f,d,ty||'triangle',v||.2,i*(gap||.1)));
switch(k){
case 'click':T(880,660,.05,'square',.07);break;
case 'open':T(520,780,.09,'triangle',.18);break;
case 'close':T(700,440,.09,'triangle',.16);break;
case 'step':Nz(.05,.07,700);break;
case 'stepw':Nz(.05,.09,500);T(110,90,.05,'triangle',.08);break;
case 'grass':Nz(.09,.06,2800,'bandpass',0,1200);break;
case 'stairs':A([392,330,262],.07,'square',.1,.07);break;
case 'pick':T(660,1320,.12,'triangle',.2);T(990,1980,.12,'triangle',.14,.08);break;
case 'swing':Nz(.18,.1,500,'bandpass',0,2400);break;
case 'hit':Nz(.12,.3,1800,'lowpass',0,300);T(190,55,.16,'sawtooth',.28);break;
case 'weak':Nz(.1,.14,900,'lowpass');T(140,70,.12,'triangle',.18);break;
case 'super':Nz(.14,.34,2200,'lowpass',0,300);T(210,50,.2,'sawtooth',.32);A([880,1175,1568],.09,'triangle',.16,.06);break;
case 'crit':Nz(.16,.38,3000,'lowpass',0,300);T(220,45,.22,'sawtooth',.34);T(1800,300,.25,'square',.12);break;
case 'miss':Nz(.22,.12,400,'highpass',0,3000);break;
case 'faint':T(440,70,.75,'triangle',.3);T(330,55,.8,'sine',.2,.05);break;
case 'throw':Nz(.35,.12,400,'bandpass',0,2800);break;
case 'wobble':T(320,260,.09,'square',.12);Nz(.04,.1,1500,'lowpass');break;
case 'catch':A([523,659,784,1046,1318],.14,'triangle',.22,.1);break;
case 'escape':A([523,392,294],.16,'sawtooth',.14,.14);break;
case 'levelup':A([523,659,784,1046,784,1046,1318],.12,'square',.14,.09);break;
case 'win':A([392,523,659,784],.16,'triangle',.22,.12);break;
case 'flee':Nz(.3,.14,600,'bandpass',0,2200);T(500,900,.2,'triangle',.1);break;
case 'heal':A([523,659,784,1046,1318,1568],.18,'sine',.2,.12);break;
case 'door':Nz(.12,.2,400);T(120,70,.18,'triangle',.25);break;
case 'quest':A([659,784,988,1318],.16,'triangle',.22,.1);T(330,330,.5,'sine',.1);break;
case 'alert':T(900,900,.07,'square',.14);T(1300,1300,.1,'square',.14,.09);break;
case 'battle':T(200,800,.25,'sawtooth',.2);Nz(.3,.2,900,'lowpass',.05,200);T(110,50,.3,'triangle',.3,.2);break;
case 'st_burn':Nz(.5,.18,2500,'bandpass');T(300,120,.4,'sawtooth',.1);break;
case 'st_para':T(1600,120,.3,'square',.16);T(900,100,.25,'square',.12,.06);break;
case 'st_sleep':T(500,250,.7,'sine',.18);T(400,200,.7,'sine',.12,.2);break;
case 'boom':T(110,28,1.3,'sawtooth',.45);Nz(.5,.4,300);break;
case 'zap':T(1400,90,.4,'square',.2);break;
case 'chime':A([523,659,784,1046],.5,'triangle',.2,.12);break}}catch(e){}}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))sfx('click')});
const CC={'Narrador':'#ffd23a','Profª Alba':'#7fd0ff','Vorak':'#d08aff','Astorof':'#ff8a5a','Você':'#9affb0'};
function csCap(c,W,H,sp,full,n,bb){const fs=Math.max(24,Math.round(H*.034)),x=W*.07,w=W*.86;c.textAlign='left';c.textBaseline='alphabetic';c.font='bold '+Math.round(fs*.9)+'px system-ui';c.fillStyle=CC[sp]||'#fff';c.fillText(sp,x,H-bb+fs*1.5);c.font=fs+'px system-ui';
const lines=[];let line='';full.split(' ').forEach(wd=>{const t2=line?line+' '+wd:wd;if(c.measureText(t2).width>w&&line){lines.push(line);line=wd}else line=t2});lines.push(line);
let left=n,y=H-bb+fs*2.8;c.fillStyle='#fff';lines.forEach(l=>{if(left>0)c.fillText(l.slice(0,left),x,y);left-=l.length+1;y+=fs*1.3})}
function csSky(c,W,H,a,b){const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(-W,-H,W*3,H*3)}
function csStars(c,W,H,t,n){const r=rng(5);for(let i=0;i<n;i++){const x=r()*W,y=r()*H*.6;c.fillStyle='rgba(255,255,255,'+(.3+.7*(.5+.5*Math.sin(t*2+i)))+')';c.fillRect(x,y,2.2,2.2)}}
function csMount(c,W,H,y,col,seed,amp){const r=rng(seed);c.fillStyle=col;c.beginPath();c.moveTo(-W,H*2);for(let x=-W*.2;x<=W*1.2;x+=36)c.lineTo(x,y-(Math.sin(x/110+seed)*.5+.5)*amp-r()*amp*.4);c.lineTo(W*1.2,H*2);c.fill()}
function csGlow(c,x,y,r,col){const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)}
function csFx(c,W,H,t,col,n){const r=rng(9);for(let i=0;i<n;i++){const x=r()*W,sp=20+r()*60,y=H-(t*sp+r()*H)%H;c.fillStyle=col;c.globalAlpha=.4+.4*Math.sin(t*3+i);c.fillRect(x+Math.sin(t+i)*12,y,3,3)}c.globalAlpha=1}
function csSeals(c,x,y,R,t,n,bad){for(let i=0;i<20;i++){const a=i/20*6.283+t*.25,px=x+Math.cos(a)*R,py=y+Math.sin(a)*R*.55,col=B[i+1].o[2],lit=i<n,br=i>=20-bad;
csGlow(c,px,py,lit&&!br?46:26,lit&&!br?col+'aa':'rgba(120,120,140,.25)');c.fillStyle=br?'#444':(lit?col:'#555a6a');c.beginPath();c.moveTo(px,py-17);c.lineTo(px+10,py);c.lineTo(px,py+17);c.lineTo(px-10,py);c.closePath();c.fill();
if(br){c.strokeStyle='#ff4040';c.lineWidth=2;c.beginPath();c.moveTo(px-6,py-8);c.lineTo(px+2,py);c.lineTo(px-3,py+8);c.stroke()}}}
function drawDragon(c,x,y,s,t,mode){c.save();c.translate(x,y);c.scale(s,s);const br=Math.sin(t*1.6)*4;c.fillStyle='#05040c';
if(mode=='sleep'){c.beginPath();c.ellipse(0,0,260,90+br,0,0,7);c.fill();c.beginPath();c.ellipse(250,30,80,50,.2,0,7);c.fill();[[230,-20],[270,-14]].forEach(h=>{c.beginPath();c.moveTo(h[0]-12,h[1]+12);c.lineTo(h[0]+4,h[1]-50);c.lineTo(h[0]+16,h[1]+12);c.fill()});
c.beginPath();c.moveTo(-240,20);c.quadraticCurveTo(-380,130,-200,120);c.quadraticCurveTo(-330,80,-230,60);c.fill();c.beginPath();c.moveTo(-120,-60);c.lineTo(-20,-190-br);c.lineTo(60,-70);c.lineTo(120,-150-br);c.lineTo(150,-50);c.closePath();c.fill();c.strokeStyle='#ff6a1a';c.lineWidth=3;c.beginPath();c.moveTo(262,24);c.lineTo(292,22);c.stroke()}
else{const wing=Math.sin(t*2)*14;[-1,1].forEach(sd=>{c.beginPath();c.moveTo(sd*40,-170);c.lineTo(sd*330,-330+wing);c.lineTo(sd*300,-200);c.lineTo(sd*230,-190);c.lineTo(sd*210,-110);c.lineTo(sd*140,-120);c.lineTo(sd*60,-60);c.closePath();c.fill()});
c.beginPath();c.moveTo(-80,60);c.quadraticCurveTo(-120,-120,-30,-220);c.lineTo(60,-250);c.quadraticCurveTo(110,-230,90,-190);c.quadraticCurveTo(40,-170,60,-100);c.quadraticCurveTo(110,-20,80,60);c.closePath();c.fill();
c.beginPath();c.ellipse(70,-225,62,38,-.3,0,7);c.fill();[[40,-250],[75,-260]].forEach(h=>{c.beginPath();c.moveTo(h[0]-8,h[1]);c.lineTo(h[0]-30,h[1]-60);c.lineTo(h[0]+10,h[1]-6);c.fill()});
csGlow(c,96,-228,34,'rgba(255,190,40,.95)');c.fillStyle='#ffe14d';c.beginPath();c.ellipse(96,-228,9,5,-.3,0,7);c.fill();csGlow(c,120,-205,90+wing*2,'rgba(255,90,20,.5)')}
c.restore()}
function drawVorak(c,x,y,s,t,al){c.save();c.globalAlpha=al==null?1:al;c.translate(x,y+Math.sin(t*2)*6);c.scale(s,s);csGlow(c,0,-130,140,'rgba(150,60,220,.35)');c.fillStyle='#0b0614';
c.beginPath();c.moveTo(-70,0);for(let i=0;i<=7;i++)c.lineTo(-70+i*20,i%2?-4:8+Math.sin(t*3+i)*6);c.lineTo(70,0);c.quadraticCurveTo(54,-110,0,-150);c.quadraticCurveTo(-54,-110,-70,0);c.fill();
c.beginPath();c.arc(0,-130,36,Math.PI,0);c.lineTo(34,-110);c.quadraticCurveTo(0,-90,-34,-110);c.fill();c.fillStyle='#000';c.beginPath();c.ellipse(0,-120,24,26,0,0,7);c.fill();
[-9,9].forEach(e=>{csGlow(c,e,-122,16,'rgba(220,120,255,.9)');c.fillStyle='#f0d0ff';c.beginPath();c.ellipse(e,-122,4,2.5,0,0,7);c.fill()});
c.strokeStyle='#3a2a50';c.lineWidth=6;c.beginPath();c.moveTo(78,10);c.lineTo(78,-170);c.stroke();csGlow(c,78,-184,48,'rgba(200,90,255,.8)');c.fillStyle='#e8b0ff';c.beginPath();c.arc(78,-184,13,0,7);c.fill();c.restore()}
const BG={night:(c,W,H,t)=>{csSky(c,W,H,'#070b2a','#2a1a4a');csStars(c,W,H,t,90)},dusk:(c,W,H)=>csSky(c,W,H,'#2a1a4a','#e8803a'),dawn:(c,W,H)=>csSky(c,W,H,'#6a8fe0','#ffd8a0'),
storm:(c,W,H,t)=>{csSky(c,W,H,'#12081f','#4a1030');csFx(c,W,H,t,'#ff6a3a',40)},
aurora:(c,W,H,t)=>{csSky(c,W,H,'#0a1a3a','#1a4a5a');csStars(c,W,H,t,60);for(let i=0;i<3;i++){const q=c.createLinearGradient(0,0,0,H*.6);q.addColorStop(0,'rgba(120,255,200,0)');q.addColorStop(.5,['rgba(120,255,200,.35)','rgba(160,140,255,.3)','rgba(255,160,220,.25)'][i]);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.beginPath();c.moveTo(-W,H*.62);for(let x=-W*.1;x<=W*1.1;x+=60)c.lineTo(x,H*.22+i*H*.05+Math.sin(x/160+t*.8+i)*H*.06);c.lineTo(W*1.1,H*.62);c.fill()}}};
function csGround(c,W,H,col){csMount(c,W,H,H*.5,'rgba(40,30,70,.55)',2,70);c.fillStyle=col;c.fillRect(-W,H*.62,W*3,H)}
function csVill(c,W,H){csGround(c,W,H,'#4a9a4a');[[.06,.26],[.72,.28]].forEach(h=>c.drawImage(T.house,W*h[0],H*h[1],H*.4,H*.4))}
function csPair(c,W,H,t){const s=H/165;drawChar(c,W*.34,H*.74,1,t,false,ALBA.A,s);drawChar(c,W*.66,H*.74,3,t,false,card.ap,s)}
const RING=(W,H)=>Math.min(W*.42,H*.75);
const CUTS={
intro:{shots:[
{d:7,z:[1,1.12],cap:['Narrador','Há muito tempo, o Dragão Gigante Astorof protegia todas as terras do mundo.'],draw:(c,W,H,t)=>{BG.night(c,W,H,t);csMount(c,W,H,H*.6,'#0c0a1c',3,90);csMount(c,W,H,H*.7,'#050410',7,60);drawDragon(c,W*.5,H*.7,W/950,t,'sleep')}},
{d:7,z:[1.12,1],cap:['Narrador','Mas ele adormeceu, preso por 20 Selos Elementais, um em cada região do mundo.'],draw:(c,W,H,t)=>{BG.night(c,W,H,t);csSeals(c,W/2,H*.34,RING(W,H),t,20,0);csMount(c,W,H,H*.72,'#050410',7,50);drawDragon(c,W/2,H*.76,W/1500,t,'sleep')}},
{d:8,sk:5,fl:[2.6,5.4],sx:[[2.6,'zap'],[5.4,'boom']],cap:['Narrador','Até que uma sombra surgiu... O mago Vorak quer quebrar os Selos e dominar o mundo!'],draw:(c,W,H,t)=>{BG.storm(c,W,H,t);csSeals(c,W/2,H*.3,RING(W,H),t,20,Math.min(9,Math.floor(t*1.2)));drawVorak(c,W/2,H*.76,H/400,t)}},
{d:8,cap:['Narrador','Mas nem tudo está perdido: um novo caçador da Liga começa sua jornada. Procure a Profª Alba (❗) na vila!'],draw:(c,W,H,t)=>{BG.dawn(c,W,H,t);csVill(c,W,H);csPair(c,W,H,t)}}]},
vorak1:{shots:[
{d:6,z:[1,1.08],cap:['Profª Alba','Você já descobriu muito do mundo, caçador. Mas as sombras estão crescendo...'],draw:(c,W,H,t)=>{BG.dusk(c,W,H,t);csVill(c,W,H);csPair(c,W,H,t)}},
{d:6,sk:5,fl:[1],sx:[[1,'boom']],cap:['Vorak','Pequeno caçador... Os Selos serão meus!'],draw:(c,W,H,t)=>{BG.storm(c,W,H,t);csSeals(c,W/2,H*.3,RING(W,H),t,20,Math.min(4,1+Math.floor(t)));drawVorak(c,W/2,H*.76,H/400,t)}},
{d:6,cap:['Profª Alba','Vorak! Precisamos restaurar os Selos. Procure os altares brilhantes nos biomas!'],draw:(c,W,H,t)=>{BG.dusk(c,W,H,t);csVill(c,W,H);csPair(c,W,H,t)}}]},
vorak2:{shots:[
{d:6,sx:[[.5,'zap']],fl:[.5],cap:['Vorak','Cinco Selos... Impressionante. Mas eu quebrarei os outros!'],draw:(c,W,H,t,k)=>{BG.dusk(c,W,H,t);csVill(c,W,H);csFx(c,W,H,t,'#b070ff',30);drawChar(c,W*.34,H*.74,1,t,false,card.ap,H/165);drawVorak(c,W*.66,H*.74,H/380,t,Math.min(1,t/1))}},
{d:5,z:[1,1.15],cap:['Você','Não vou deixar! Vou restaurar cada Selo!'],draw:(c,W,H,t,k)=>{BG.dusk(c,W,H,t);csVill(c,W,H);csFx(c,W,H,t,'#b070ff',20);drawChar(c,W*.5,H*.74,2,t,false,card.ap,H/150);drawVorak(c,W*.7,H*.74,H/380,t,Math.max(0,1-t/2))}}]},
astorofWake:{shots:[
{d:6,sk:4,cap:['Narrador','Dez Selos restaurados... mas a fúria de Vorak desperta o gigante adormecido!'],draw:(c,W,H,t)=>{BG.night(c,W,H,t);csMount(c,W,H,H*.6,'#0c0a1c',3,90);csSeals(c,W/2,H*.3,RING(W,H),t,Math.floor(10+Math.sin(t*9)*2),0);drawDragon(c,W*.5,H*.72,W/950,t,'sleep')}},
{d:7,sk:12,skt:3,fl:[3.1],sx:[[3,'boom']],cap:['Astorof','GRAAAAWR!'],draw:(c,W,H,t,k)=>{BG.storm(c,W,H,t);csMount(c,W,H,H*.7,'#05040c',4,80);drawDragon(c,W/2,H*.95-Math.min(1,t/3)*H*.17,H/560,t,'rise')}},
{d:6,cap:['Profª Alba','Astorof acordou! Cure seu time e venha falar comigo quando estiver pronto.'],draw:(c,W,H,t)=>{BG.dusk(c,W,H,t);csVill(c,W,H);csPair(c,W,H,t)}}]},
astorofFight:{shots:[
{d:5,sk:5,fl:[.3],sx:[[.3,'boom']],z:[1,1.1],cap:['Astorof','Quem ousa perturbar o meu sono? Mostre sua força, caçador!'],draw:(c,W,H,t)=>{BG.storm(c,W,H,t);drawDragon(c,W*.45,H*1.05,H/430,t,'rise')}}]},
ending:{shots:[
{d:8,sx:[[.5,'chime']],cap:['Astorof','Você provou ser digno, caçador. Os Selos brilham de novo e eu voltarei a proteger o mundo.'],draw:(c,W,H,t)=>{BG.aurora(c,W,H,t);csSeals(c,W/2,H*.3,RING(W,H),t,20,0);csMount(c,W,H,H*.7,'#05040c',4,60);drawDragon(c,W/2,H*.8,H/700,t,'rise');csFx(c,W,H,t,'#ffe9a0',40)}},
{d:6,cap:['Profª Alba','Obrigada por tudo! O mundo está salvo, graças a você.'],draw:(c,W,H,t)=>{BG.dawn(c,W,H,t);csVill(c,W,H);csPair(c,W,H,t)}},
{d:7,sx:[[.3,'chime']],draw:(c,W,H,t,k)=>{BG.aurora(c,W,H,t);csFx(c,W,H,t,'#ffe9a0',50);const a=Math.min(1,t/1.5);c.globalAlpha=a;c.textAlign='center';c.fillStyle='#fff';c.font='bold '+Math.round(H*.16)+'px system-ui';c.fillText('FIM',W/2,H*.45);c.font=Math.round(H*.04)+'px system-ui';c.fillStyle='#ffe9a0';c.fillText('Obrigado por jogar! Astorof agora é seu aliado.',W/2,H*.56);c.globalAlpha=1}}]},
seal:{shots:[
{d:5,z:[1,1.1],sx:[[.3,'chime']],fl:[.3],cap:a=>['Narrador','🏅 Selo de '+B[a].n+' restaurado! ('+Object.keys(card.sl).length+'/20)'],draw:(c,W,H,t,k,a)=>{BG.night(c,W,H,t);const col=B[a].o[2];csGlow(c,W/2,H*.4,H*.6,col+'88');csSeals(c,W/2,H*.3,RING(W,H),t,Object.keys(card.sl).length,0);const y=H*.5-Math.min(1,t/2)*H*.1;csGlow(c,W/2,y,H*.3,col+'cc');c.fillStyle=col;c.beginPath();c.moveTo(W/2,y-H*.13);c.lineTo(W/2+H*.07,y);c.lineTo(W/2,y+H*.13);c.lineTo(W/2-H*.07,y);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(W/2,y-H*.13);c.lineTo(W/2-H*.07,y);c.lineTo(W/2-H*.015,y);c.closePath();c.fill();csFx(c,W,H,t,col,40)}}]}};
const EVC={fogo:'#ff8a3a','água':'#4aa0ff',planta:'#5ae07a','elétrico':'#ffe14d',terra:'#d0a060'};
CUTS.evo={shots:[
{d:5,sx:[[.2,'zap']],cap:a=>['Narrador',a.a+' está brilhando... Algo incrível está acontecendo!'],draw:(c,W,H,t,k,a)=>{BG.night(c,W,H,t);const col=EVC[a.t]||'#ffffff';csGlow(c,W/2,H*.4,H*(.25+k*.3),col+'aa');csFx(c,W,H,t*2,col,60);c.textAlign='center';c.fillStyle='#fff';c.font=Math.round(H*(.26+.02*Math.sin(t*6)))+'px serif';c.fillText(a.e,W/2,H*.52);c.globalAlpha=.2+.5*k;csGlow(c,W/2,H*.4,H*.5,'#ffffff');c.globalAlpha=1}},
{d:6,fl:[.1],sx:[[.1,'levelup']],cap:a=>['Narrador','Parabéns! '+a.a+' evoluiu para '+a.b+'! ✨'],draw:(c,W,H,t,k,a)=>{BG.aurora(c,W,H,t);const col=EVC[a.t]||'#ffffff';csGlow(c,W/2,H*.4,H*.5,col+'88');csFx(c,W,H,t,'#ffffff',50);c.textAlign='center';c.font=Math.round(H*.34)+'px serif';c.fillText(a.e,W/2,H*.55);c.font=Math.round(H*.05)+'px serif';for(let i=0;i<8;i++){const an=i/8*6.283+t;c.fillText('✨',W/2+Math.cos(an)*H*.3,H*.4+Math.sin(an)*H*.2)}}}]};
function cutPlay(id,arg,after){const sc=CUTS[id];if(!sc){if(after)after();return}CUT={sc,arg,after,i:0,t:0,typed:0,fade:1,tAll:0,fx:{}};$('cutSkip').hidden=false;document.body.classList.add('cut');jx=jy=0}
function cutEnd(){const a=CUT&&CUT.after;CUT=null;$('cutSkip').hidden=true;document.body.classList.remove('cut');if(a)a()}
const cutCap=q=>{const sh=q.sc.shots[q.i];return typeof sh.cap=='function'?sh.cap(q.arg):sh.cap};
function cutAdv(){if(!CUT)return;const cp=cutCap(CUT),full=cp?cp[1].length:0;if(CUT.typed<full){CUT.typed=full;return}CUT.i++;CUT.t=0;CUT.typed=0;CUT.fade=1;if(CUT.i>=CUT.sc.shots.length)cutEnd()}
function cutRender(ts,dt){const q=CUT,ar=Math.max(.5,Math.min(2.6,(cv.clientWidth/cv.clientHeight)||1)),W=Math.round(ar>=1?VP*ar:VP),H=Math.round(ar>=1?VP:VP/ar);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;g.imageSmoothingQuality='high'}
const sh=q.sc.shots[q.i],cp=cutCap(q);q.t+=dt;q.tAll+=dt;q.typed=Math.min(cp?cp[1].length:0,q.typed+dt*38);
(sh.sx||[]).forEach((a,j)=>{const key=q.i+':'+j;if(q.t>=a[0]&&!q.fx[key]){q.fx[key]=1;sfx(a[1])}});
const k=Math.min(1,q.t/sh.d),z=sh.z?sh.z[0]+(sh.z[1]-sh.z[0])*k:1;let sx=0,sy=0;if(sh.sk){const a=sh.sk*(sh.skt?Math.max(0,1-Math.abs(q.t-sh.skt)/.8):1);sx=(Math.random()-.5)*a;sy=(Math.random()-.5)*a}
g.save();g.fillStyle='#000';g.fillRect(0,0,W,H);g.translate(W/2+sx,H/2+sy);g.scale(z,z);g.translate(-W/2,-H/2);g.textBaseline='alphabetic';sh.draw(g,W,H,q.t,k,q.arg);g.restore();
(sh.fl||[]).forEach(f=>{const d=q.t-f;if(d>0&&d<.5){g.fillStyle='rgba(255,255,255,'+(1-d/.5)*.85+')';g.fillRect(0,0,W,H)}});
const bt=H*.09,bb=H*.21,e=Math.min(1,q.tAll/.8);g.fillStyle='#000';g.fillRect(0,0,W,bt*e);g.fillRect(0,H-bb*e,W,bb*e);
if(cp&&e>=1)csCap(g,W,H,cp[0],cp[1],Math.floor(q.typed),bb);
q.fade=Math.max(0,q.fade-dt*2);if(q.fade>0){g.fillStyle='rgba(0,0,0,'+q.fade+')';g.fillRect(0,0,W,H)}
if(q.typed>=(cp?cp[1].length:0)&&q.t>=sh.d+(cp?1.2:0))cutAdv()}
cv.addEventListener('pointerdown',()=>{if(CUT)cutAdv()});
$('cutSkip').onclick=()=>{if(CUT){CUT.i=CUT.sc.shots.length;cutEnd()}};
$('admCuts').onclick=()=>{['intro','vorak1','vorak2','astorofWake','astorofFight','ending'].forEach(id=>DQ.push({cut:id}));DQ.push({cut:'seal',arg:3});closeP()};
$('setb').onclick=()=>openP('set');
$('setQ').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;ST.q=+b.dataset.q;ST.adj=0;saveSet();setApply(true);drawSet()};
$('set3d').onclick=()=>{ST.td=ST.td?0:1;saveSet();setApply(true);drawSet()};
$('setFps').onclick=()=>{ST.fps=ST.fps?0:1;saveSet();drawSet()};
$('setSfx').onclick=()=>{ST.sfx=ST.sfx?0:1;saveSet();drawSet();if(ST.sfx)sfx('catch')};
$('setSv').oninput=e=>{ST.sv=e.target.value/100;saveSet();if(SX)SX.mg.gain.value=ST.sv};$('setSv').onchange=()=>sfx('pick');
document.getElementById('fps').hidden=!ST.fps;
