
const NSP=24;const $=id=>document.getElementById(id);
const cv=$("c"),g=cv.getContext("2d");g.imageSmoothingQuality="high";
const TS=64,N=110,WP=N*TS;let VP=1024;
/* ===== configurações de desempenho ===== */
const QL=[{n:'Baixa',vp:576,tex:256,seg:14,pr:1,aa:false},{n:'Média',vp:768,tex:512,seg:26,pr:1.5,aa:false},{n:'Alta',vp:1024,tex:1024,seg:40,pr:2,aa:true}];
let ST={q:-1,td:1,fps:0,adj:0,sfx:1,sv:.7};try{Object.assign(ST,JSON.parse(localStorage.getItem('cm2set'))||{})}catch(e){}
const SET={},FP={f:0,t:0,v:60,slow:0};
const saveSet=()=>{try{localStorage.setItem('cm2set',JSON.stringify(ST))}catch(e){}};
function autoQ(){const m=navigator.deviceMemory,c=navigator.hardwareConcurrency||4;return m===undefined?(c>=6?2:1):(m>=6&&c>=8?2:(m>=3&&c>=6?1:0))}
function applySet(){const q=ST.q<0?Math.max(0,Math.min(2,autoQ()+(ST.adj||0))):ST.q;Object.assign(SET,QL[q],{td:ST.td,q});VP=SET.vp}
applySet();
function hard3d(){if(TH){try{TH.rd.domElement.remove();TH.rd.dispose()}catch(e){}}TH=null;A3={};an={};bt=null;run3=false;const ar=document.getElementById('arena');if(ar)ar.classList.remove('t3')}
function setApply(hard){applySet();if(hard&&!inB)hard3d()}
function fpsTick(ts){FP.f++;if(ts-FP.t>=500){FP.v=Math.round(FP.f*1000/(ts-FP.t));FP.f=0;FP.t=ts;if(ST.fps)document.getElementById('fps').textContent=FP.v+' FPS · '+QL[SET.q].n;
if(ST.q<0&&playing&&!CUT){if(FP.v<20){if(++FP.slow>=6&&SET.q>0){ST.adj=(ST.adj||0)-1;saveSet();setApply(true);FP.slow=0;toast('⚙️ Qualidade reduzida automaticamente')}}else FP.slow=0}}}
function drawSet(){const q=ST.q;document.getElementById('setQ').innerHTML=[['Auto',-1],['Baixa',0],['Média',1],['Alta',2]].map(a=>`<button data-q="${a[1]}" class="${q==a[1]?'sel':''}">${a[0]}</button>`).join('');
document.getElementById('setInfo').textContent='Em uso: '+QL[SET.q].n+' · mapa '+SET.vp+'px · texturas '+SET.tex+'px'+(ST.q<0?' (automático)':'');
document.getElementById('set3d').textContent='Monstros 3D: '+(ST.td?'ligado':'desligado');document.getElementById('setFps').textContent='Mostrar FPS: '+(ST.fps?'sim':'não');document.getElementById('fps').hidden=!ST.fps;document.getElementById('setSfx').textContent='Efeitos sonoros: '+(ST.sfx?'ligados':'desligados');document.getElementById('setSv').value=Math.round(ST.sv*100)}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- texturas procedurais (128px, desenhadas a 64px = nítidas) ---------- */
function R(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mk(w,h,seed,fn){const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h,R(seed));return c}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
function blades(x,w,h,r,n,cols,len,lw){x.lineWidth=lw;x.lineCap="round";for(let i=0;i<n;i++){const a=r()*w,b=r()*h;x.strokeStyle=pick(r,cols);x.beginPath();x.moveTo(a,b);x.lineTo(a+(r()-.5)*8,b-len*(.5+r()));x.stroke()}}
const T={};
T.grass=mk(128,128,1,(x,w,h,r)=>{x.fillStyle="#5bb45c";x.fillRect(0,0,w,h);blades(x,w,h,r,500,["#4fa34f","#6cc66c","#64bb60","#4a9a4c"],12,2)});
T.tall=mk(128,128,2,(x,w,h,r)=>{x.fillStyle="#3b9345";x.fillRect(0,0,w,h);blades(x,w,h,r,900,["#2d7a38","#46a650","#58bd5f","#256e33"],26,3)});
T.water=mk(128,128,3,(x,w,h,r)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#48a4e8");gr.addColorStop(1,"#2f7dc6");x.fillStyle=gr;x.fillRect(0,0,w,h);x.strokeStyle="rgba(255,255,255,.38)";x.lineWidth=3;for(let i=0;i<16;i++){const a=r()*w,b=r()*h;x.beginPath();x.arc(a,b,6+r()*8,Math.PI*1.1,Math.PI*1.9);x.stroke()}});
T.path=mk(128,128,4,(x,w,h,r)=>{x.fillStyle="#dbc490";x.fillRect(0,0,w,h);for(let i=0;i<420;i++){x.fillStyle=pick(r,["#cbb27b","#e8d6a8","#c2a76d"]);x.beginPath();x.arc(r()*w,r()*h,1+r()*3,0,7);x.fill()}});
T.tree=mk(128,192,5,(x,w,h,r)=>{x.fillStyle="rgba(0,0,0,.25)";x.beginPath();x.ellipse(64,176,42,12,0,0,7);x.fill();x.fillStyle="#7a4b2a";x.fillRect(54,108,20,68);x.fillStyle="#5e3820";x.fillRect(54,108,7,68);
[[64,70,54,"#2c8a3d"],[34,98,34,"#2c8a3d"],[94,98,34,"#2c8a3d"],[58,60,40,"#3a9f4a"],[40,92,22,"#3a9f4a"],[50,48,18,"#52b85c"]].forEach(c=>{x.fillStyle=c[3];x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});
for(let i=0;i<60;i++){x.fillStyle=pick(r,["#256f33","#4cb056","#60c668"]);x.beginPath();x.arc(20+r()*88,30+r()*80,2+r()*4,0,7);x.fill()}});
T.house=mk(256,256,6,(x,w,h,r)=>{x.fillStyle="rgba(0,0,0,.22)";x.beginPath();x.ellipse(128,240,112,14,0,0,7);x.fill();
x.fillStyle="#f3e5c6";x.fillRect(30,120,196,118);x.fillStyle="#e2d0aa";x.fillRect(30,120,196,10);
x.fillStyle="#d9363e";x.beginPath();x.moveTo(12,130);x.lineTo(128,22);x.lineTo(244,130);x.closePath();x.fill();
x.strokeStyle="#b52a31";x.lineWidth=4;for(let i=1;i<6;i++){x.beginPath();x.moveTo(12+i*8,130-i*5);x.lineTo(244-i*8,130-i*5);x.stroke()}
x.fillStyle="#fff";x.beginPath();x.arc(128,84,22,0,7);x.fill();x.fillStyle="#d9363e";x.fillRect(120,68,16,32);x.fillRect(112,76,32,16);
x.fillStyle="#7a4b2a";x.fillRect(108,168,40,70);x.fillStyle="#f2c14e";x.beginPath();x.arc(140,205,4,0,7);x.fill();
x.fillStyle="#8fd3ff";[[46,150],[170,150]].forEach(p=>{x.fillRect(p[0],p[1],40,36);x.strokeStyle="#7a4b2a";x.lineWidth=4;x.strokeRect(p[0],p[1],40,36)})});
/* ---------- mundo ---------- */
function hash(ix,iy,s){let h=Math.imul(ix,374761393)^Math.imul(iy,668265263)^Math.imul(s,1013904223);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967295}
function vn(x,y,s){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,a=hash(ix,iy,s),b=hash(ix+1,iy,s),c=hash(ix,iy+1,s),d=hash(ix+1,iy+1,s),u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const HX=22,HY=17,world=[]; // 0 grama 1 mato 2 água 3 árvore 4 trilha 5 casa
for(let y=0;y<N;y++){world[y]=[];for(let x=0;x<N;x++){
let t=0;const d=Math.hypot(x-20,y-20);
if(vn(x/4,y/4,2)>.55)t=1;
if(vn(x/6,y/6,1)>.66&&d>6)t=2;
else if((hash(x,y,3)<.07||vn(x/5,y/5,4)>.74)&&d>4)t=3;
if(x==20||y==20)t=4;
if(x<1||y<1||x>=N-1||y>=N-1)t=3;
if(x>=HX-1&&x<=HX+2&&y>=HY-1&&y<=HY+2&&t!=4)t=0;
if(x>=HX&&x<=HX+1&&y>=HY&&y<=HY+1)t=5;
world[y][x]=t}}
const tile=(x,y)=>{const a=Math.floor(x/TS),b=Math.floor(y/TS);return(a<0||b<0||a>=N||b>=N)?3:world[b][a]};
const solid=(x,y)=>{const t=tile(x,y);return t==2||t==3||t==5};
const hit=(x,y)=>{const s=inside?isol:solid;return s(x-13,y-7)||s(x+13,y-7)||s(x-13,y+7)||s(x+13,y+7)};
/* ---------- monstros ---------- */
const SP=[["Flamix","🦊","fogo",22,6],["Aquabo","🐸","água",26,5],["Folhito","🐛","planta",24,5],["Brasar","🐲","fogo",30,7],["Marlim","🐙","água",28,6],["Cipó","🦎","planta",27,6],["Cinzar","🐗","fogo",32,6],["Tubar","🦈","água",30,7],["Tortelo","🐢","água",34,4],["Borbolé","🦋","planta",22,7],["Voltix","🐭","elétrico",20,8],["Zunzum","🐝","elétrico",18,9],["Relampo","🐺","elétrico",28,7],["Espinho","🦔","terra",28,6],["Ursolo","🐻","terra",36,6],["Escarva","🦂","terra",24,8],["Cobrix","🐍","terra",26,7],["Patolo","🦆","água",26,6],["Pingol","🐧","água",28,6],["Musgolo","🐌","planta",32,4],["Cactor","🌵","planta",30,6],["Loro","🦜","planta",24,7],["Rubrio","🦅","fogo",24,8],["Leonix","🦁","fogo",30,8],["Astorof","🐉","fogo",120,30],["Cervalho","🦌","planta",34,7],["Jacarego","🐊","água",38,7],["Dunário","🐫","terra",36,6],["Girafo","🦒","terra",34,6],["Bodar","🐐","terra",30,8],["Mamutim","🦣","água",40,7],["Caranguelo","🦀","água",28,8],["Magmarex","🦖","fogo",44,9],["Cristalbat","🦇","elétrico",22,9],["Floratto","🐇","planta",24,6],["Macaquim","🐒","planta",28,8],["Trovelo","🐎","elétrico",34,8],["Rinoceron","🦏","terra",42,8],["Cogumolho","🍄","planta",26,5],["Cisnalto","🦢","água",28,6],["Golemita","🗿","terra",46,7],["Espectrilho","👻","terra",24,9],["Peixalho","🐠","água",24,7],["Unicórnio","🦄","elétrico",32,8],["Corujão","🦉","terra",30,8]].map((a,i)=>({n:a[0],e:a[1],t:a[2],hp:a[3],at:a[4],i}));
const BEATS={fogo:"planta",planta:"água",água:"fogo",elétrico:"água",terra:"elétrico"};
let team=[],balls=5,P={x:20*TS+32,y:20*TS+40,dir:2,mov:false,t:0},foe=null,inB=false,lock=false,acc=0,flash=0,playing=false,inHeal=false,toastT=0;
const mon=(i,l)=>{const m={sp:SP[i],lvl:l,xp:0};stats(m);m.hp=m.max;return m};
function spForm(i,g){const b=SP[i];if(!g||b.hp>100)return b;b.ev=b.ev||[];if(!b.ev[g]){const o=Object.create(b);o.n=b.n+(g==1?' Alfa':' Ômega');b.ev[g]=o}return b.ev[g]}
function stats(m){const b=SP[m.sp.i],g=b.hp>100?0:(m.lvl>=32?2:m.lvl>=16?1:0);m.stg=g;m.sp=spForm(b.i,g);m.max=Math.round((b.hp+m.lvl*4)*[1,1.2,1.45][g]);m.atk=Math.round((b.at+m.lvl)*[1,1.15,1.35][g])}
function evoRow(r,g){if(!g)return r;const q=r.slice();q[1]=shade(r[1],-.08*g);q[3]=shade(r[3],.12*g);return q}
const ai=()=>team.findIndex(m=>m.hp>0),lead=()=>team[Math.max(0,ai())];
function save(){try{localStorage.setItem("cm2",JSON.stringify({team:team.map(m=>({i:m.sp.i,l:m.lvl,x:m.xp,h:m.hp})),balls,hc,inv,coins,x:inside?outP.x:P.x,y:inside?outP.y:P.y}));localStorage.setItem("cm2id",JSON.stringify(card))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem("cm2"));if(!s||!s.team||!s.team.length)return false;team=s.team.map(o=>{const m=mon(o.i,o.l);m.xp=o.x;m.hp=o.h;return m});balls=s.balls;hc=!!s.hc;coins=s.coins||0;inv=Object.assign({maca:0,banana:0,uva:0,rev:0,sb:0,ub:0},s.inv);if(team.every(m=>m.hp<=0))team.forEach(m=>m.hp=m.max);P.x=s.x;P.y=s.y;return true}catch(e){return false}}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),2200)}
const plate=m=>`<b>${m.sp.n}</b> Nv${m.lvl} · ${m.sp.t} ${m.st?SE[m.st]:''}<div class="bar"><i style="width:${Math.max(0,m.hp/m.max*100)}%"></i></div><small>${Math.max(0,m.hp)}/${m.max} HP</small>`;
function ui(){dexSync();$("balls").textContent="🪙 "+coins+" · 🔴 "+balls+((inv.sb||0)?" 🔵"+inv.sb:"")+((inv.ub||0)?" 🟡"+inv.ub:"");
$("team").innerHTML=team.map((m,i)=>`<button class="chip ${i==ai()?"on":""} ${m.hp<=0?"ko":""}" data-i="${i}">${m.sp.e} ${m.hp}/${m.max}</button>`).join("");
if(inB){$("meEm").textContent=lead().sp.e;$("meInfo").innerHTML=plate(lead());$("foeEm").textContent=foe.sp.e;$("foeInfo").innerHTML=plate(foe);sync3d()}}
/* ---------- controles ---------- */
const keys={};let jx=0,jy=0;
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=1;if(e.key.startsWith("Arrow"))e.preventDefault()});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=0);
const st=$("stick");let act=false;
function js(e){const r=st.getBoundingClientRect(),sx=e.clientX-r.left-r.width/2,sy=e.clientY-r.top-r.height/2,rt=document.body.classList.contains("rot"),dx=rt?sy:sx,dy=rt?-sx:sy,m=r.width/2,l=Math.min(1,Math.hypot(dx,dy)/m),a=Math.atan2(dy,dx);jx=Math.cos(a)*l;jy=Math.sin(a)*l;if(l<.15)jx=jy=0;$("knob").style.transform=`translate(${Math.cos(a)*l*45}px,${Math.sin(a)*l*45}px)`}
st.onpointerdown=e=>{act=true;st.setPointerCapture(e.pointerId);js(e)};
st.onpointermove=e=>{if(act)js(e)};
st.onpointerup=st.onpointercancel=()=>{act=false;jx=jy=0;$("knob").style.transform=""};
/* ---------- desenho ---------- */
function shade(h,k){const n=parseInt(h.slice(1),16),f=k<0?0:255,p=Math.abs(k),m=v=>Math.round(v+(f-v)*p);return'rgb('+m(n>>16)+','+m((n>>8)&255)+','+m(n&255)+')'}
function drawChar(c,x,y,dir,t,mov,A,s){s=s||1;A=A||card.ap;const sw=mov?Math.sin(t*14)*6:0,bob=mov?Math.abs(Math.sin(t*14))*3:0,fl=dir==3;if(fl)dir=1;
c.save();c.translate(x,y);c.scale(fl?-s:s,s);
const R=(a,b,w,h,col,r)=>{c.fillStyle=col;c.beginPath();c.roundRect(a,b,w,h,r||0);c.fill()},E=(a,b,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()},Pg=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()},
sk=A.skin,sc=A.shirtC,pc=A.pantsC,hc=A.hairC,cc=A.capC,top=-44-bob,hy=top-12,dk=shade(sc,-.2),lt=shade(sc,.28);
E(0,0,17,7,'rgba(0,0,0,.28)');
const leg=(lx,lh)=>{const w=A.pants==4?10:8;if(A.pants==1||A.pants==2){R(lx,-18,w,lh,sk,3);if(A.pants==1)R(lx,-18,w,10+(lh-18)*.3,pc,3)}else{R(lx,-18,w,lh,pc,3);if(A.pants==3)R(lx+w/2-.5,-16,1,lh-6,shade(pc,.3));if(A.pants==4)R(lx+1,-10,w-2,5,shade(pc,-.2),2)}E(lx+w/2,lh-19,6.5,3.6,A.shoeC)};
if(dir==1){leg(-4+sw*.6,18-sw*.3);leg(-4-sw*.6,18+sw*.3)}else{leg(-10,18+sw*.35);leg(2,18-sw*.35)}
if(A.pants==2)Pg([[-14,-17],[14,-17],[18,-5],[-18,-5]],pc);
const arm=(ax,ay)=>{const lg=A.shirt>=3;R(ax,ay,8,lg?20:10,sc,4);if(!lg)R(ax,ay+9,8,11,sk,4);E(ax+4,ay+21,4.5,4.5,sk)};
if(dir==0&&A.shirt==4)E(0,top+1,13,8,dk);
R(-13,top,26,28,sc,8);R(-13,top+18,26,10,dk,6);
if(dir!=0){if(A.shirt==1)for(let k=0;k<4;k++)R(-13,top+4+k*7,26,3,lt);
if(A.shirt==2){c.fillStyle='#fff';c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-1.57,r=k%2?2.6:6;c.lineTo(Math.cos(a)*r,top+13+Math.sin(a)*r)}c.fill()}
if(A.shirt==3){R(-5,top+2,10,26,lt,3);R(-1,top,2,28,dk)}
if(A.shirt==4){E(0,top+2,12,6,dk);R(-7,top+16,14,8,dk,3)}}
if(dir==1)arm(-4+sw*.5,top+3);else{arm(-21,top+3-sw*.3);arm(13,top+3+sw*.3)}
R(-4,top-4,8,6,sk);E(0,hy,12.5,12,sk);
if(dir==2){E(-12.5,hy+1,2.8,3.5,sk);E(12.5,hy+1,2.8,3.5,sk)}
const hair=()=>{if(A.hair==5)return;const o=A.hair;
if(dir==0){E(0,hy,12.9,12.7,hc);if(o==1)R(-14,hy-4,28,26,hc,8);if(o==2)E(0,hy+12,5,10,hc);if(o==4)E(0,hy-14,6,6,hc)}
else{c.fillStyle=hc;c.beginPath();c.arc(0,hy-1,13.4,Math.PI,0);c.fill();if(dir==2)R(-12.5,hy-6,25,6,hc,3);else R(-13,hy-6,12,16,hc,4);
if(o==1)dir==2?(R(-15,hy-4,5,22,hc,3),R(10,hy-4,5,22,hc,3)):R(-14,hy-4,10,24,hc,4);
if(o==2)dir==2?E(14,hy+6,4,8,hc):E(-15,hy+4,5,9,hc);if(o==4)E(dir==2?0:-3,hy-14,6,6,hc)}
if(o==3)for(let k=-2;k<=2;k++)Pg([[k*5-3,hy-9],[k*5+3,hy-9],[k*5,hy-21-(k%2?0:3)]],hc)};
hair();
if(dir==2){E(-4.5,hy+1,1.9,2.7,'#222');E(4.5,hy+1,1.9,2.7,'#222');E(-4,hy,.8,.8,'#fff');E(5,hy,.8,.8,'#fff');E(-8,hy+5,2.6,1.6,'rgba(255,90,90,.3)');E(8,hy+5,2.6,1.6,'rgba(255,90,90,.3)');c.strokeStyle='#8a4a3a';c.lineWidth=1.4;c.beginPath();c.arc(0,hy+5,3,.2,2.9);c.stroke()}
if(dir==1){E(5.5,hy+1,1.9,2.7,'#222');E(5.8,hy,.8,.8,'#fff');E(12,hy+3,2.2,2,sk);E(-2,hy+2,2.6,3.4,shade(sk,-.12))}
const cp=A.cap;if(cp==1||cp==2){c.fillStyle=cc;c.beginPath();c.arc(0,hy-1.5,13.6,Math.PI,0);c.fill();const bk=shade(cc,-.22);if(dir==2)R(cp==2?6:-13,hy-3,cp==2?15:26,5,bk,2);else if(dir==1)R(cp==2?-19:2,hy-4,cp==2?13:16,5,bk,2);else if(cp==2)R(8,hy-3,12,5,bk,2)}
else if(cp==3){E(0,hy-4,19,5,cc);R(-10,hy-17,20,14,cc,5);R(-10,hy-8,20,3,shade(cc,-.25))}
else if(cp==4){c.fillStyle=cc;c.beginPath();c.arc(0,hy-2,14,Math.PI,0);c.fill();R(-14,hy-4,28,5,shade(cc,-.2),2);E(0,hy-17,4.6,4.6,'#fff')}
else if(cp==5){Pg([[-11,hy-8],[-11,hy-18],[-5,hy-12],[0,hy-21],[5,hy-12],[11,hy-18],[11,hy-8]],'#f2c14e');E(0,hy-11,1.8,1.8,'#d9363e')}
c.restore()}
function person(x,y,dir,t,mov,A){drawChar(g,x,y,dir,t,mov,A)}
function render(ts){if(inside){renderIn(ts);return}
const ar=Math.max(.5,Math.min(2.6,(cv.clientWidth/cv.clientHeight)||1)),W=Math.round(ar>=1?VP*ar:VP),H=Math.round(ar>=1?VP:VP/ar);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;g.imageSmoothingQuality="high"}const cx=Math.max(0,Math.min(WP-W,P.x-W/2)),cy=Math.max(0,Math.min(WP-H,P.y-H/2));
const x0=Math.floor(cx/TS),y0=Math.floor(cy/TS),objs=[];
for(let ty=y0;ty<=y0+Math.ceil(H/TS)&&ty<N;ty++)for(let tx=x0;tx<=x0+Math.ceil(W/TS)&&tx<N;tx++){
const t=world[ty][tx],px=tx*TS-cx,py=ty*TS-cy;
const bz=BT[bio[ty][tx]];g.drawImage(t==1?bz.t:t==2?bz.l:t==4?T.path:bz.g,px,py,TS,TS);
if(t==2){g.fillStyle=`rgba(255,255,255,${.06+.05*Math.sin(ts/500+tx+ty)})`;g.fillRect(px,py,TS,TS)}
if(t==6)objs.push({y:(ty+1)*TS,f:()=>drawAltar(px,py,bio[ty][tx],ts)});
if(t==3){const ob=BT[bio[ty][tx]].o;objs.push({y:(ty+1)*TS,f:()=>g.drawImage(ob,px-2,py+TS-98,68,102)})}
const hk=t==5?HS.findIndex(h=>h[0]==tx&&h[1]==ty):-1;if(hk>=0)objs.push({y:(ty+2)*TS,f:()=>g.drawImage(T.hs[hk],px,py,TS*2,TS*2)})}
drawLife(objs,cx,cy,W,H,ts);
fruits.forEach(f=>{if(f.cd>Date.now())return;const fx0=f.x-cx,fy0=f.y-cy;if(fx0<-40||fy0<-40||fx0>W+40||fy0>H+40)return;objs.push({y:f.y,f:()=>{g.fillStyle="rgba(0,0,0,.22)";g.beginPath();g.ellipse(fx0,fy0,14,5,0,0,7);g.fill();g.font="30px serif";g.textAlign="center";g.textBaseline="alphabetic";g.fillText(FR[f.t].e,fx0,fy0-6-Math.abs(Math.sin(ts/400+f.x))*4)}})});
objs.push({y:P.y,f:()=>{person(P.x-cx,P.y-cy,P.dir,P.t,P.mov);if(tile(P.x,P.y)==1){const tx=Math.floor(P.x/TS),ty=Math.floor(P.y/TS);g.drawImage(BT[bioAt(P.x,P.y)].t,0,64,128,64,tx*TS-cx,ty*TS-cy+32,TS,32)}
if(flash>0){g.font="bold 54px system-ui";g.textAlign="center";g.fillStyle="#e0393e";g.strokeStyle="#fff";g.lineWidth=6;g.strokeText("!",P.x-cx,P.y-cy-92);g.fillText("!",P.x-cx,P.y-cy-92)}}});
objs.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
const bt2=B[bioAt(P.x,P.y)];if(bt2.tint){g.fillStyle=bt2.tint;g.fillRect(0,0,W,H)}
g.imageSmoothingEnabled=false;g.globalAlpha=.92;g.drawImage(MM,14,130,200,200);g.globalAlpha=1;g.imageSmoothingEnabled=true;g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(14,130,200,200);g.fillStyle='#e0393e';g.beginPath();g.arc(14+P.x/WP*200,130+P.y/WP*200,6,0,7);g.fill();drawChestDots();QHUD(W,H)}
/* ---------- loop ---------- */
let last=0;
function frame(ts){const dt=Math.min(.05,(ts-last)/1000);last=ts;
fpsTick(ts);if(CUT){cutRender(ts,dt)}else if(playing){update(dt);if(!inB&&!pan)render(ts)}requestAnimationFrame(frame)}
function update(dt){if(DQ.length&&!pan&&!inB&&!lock&&flash<=0&&healT<=0&&playing&&!CUT)dlgNext();
if(healT>0){healT-=dt;if(healT<=0)finishHeal();return}
if(flash>0){flash-=dt;if(flash<=0)startBattle();return}
if(inB||pan)return;
let vx=jx+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),vy=jy+(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
const l=Math.hypot(vx,vy);P.mov=l>.1;
if(P.mov){if(l>1){vx/=l;vy/=l}
if(Math.abs(vx)>Math.abs(vy))P.dir=vx>0?1:3;else P.dir=vy>0?2:0;
const sp=(running||keys.shift?380:230)*dt,nx=P.x+vx*sp,ny=P.y+vy*sp,ox=P.x,oy=P.y;
if(!hit(nx,P.y))P.x=nx;if(!hit(P.x,ny))P.y=ny;
P.t+=dt;const dd=Math.hypot(P.x-ox,P.y-oy);stepAcc+=dd;if(stepAcc>48){stepAcc=0;sfx(inside?'stepw':(tile(P.x,P.y)==1?'grass':'step'))}
if(!inside&&tile(P.x,P.y)==1){acc+=dd;if(acc>130){acc=0;if(Math.random()<.22){flash=.7;P.mov=false;sfx('alert')}}}}
const now=Date.now();if(!inside)for(const f of fruits)if(f.cd<now&&Math.hypot(P.x-f.x,P.y-f.y)<36){f.cd=now+90000;const F=FR[f.t];inv[F.k]++;card.fruit++;sfx('pick');toast(F.e+" +1 "+F.n);save()}
const hi=inside?-1:HS.findIndex(h=>Math.hypot(P.x-(h[0]+1)*TS,P.y-(h[1]+2)*TS-8)<70),hz=hi>=0;
if(hz&&!inHeal)enterHouse(hi);inHeal=hz;if(inside)inUpdate();else npcUpdate(dt)}
/* ---------- batalha ---------- */
const say=t=>$("log").textContent=t,btns=on=>{["bAtk","bSp","bBall","bRun"].forEach(i=>$(i).disabled=!on);document.querySelectorAll('#acts2 button').forEach(b=>b.disabled=!on);if(on)mvUI()};
async function fx(id,cls,ms){a3(id,cls);const e=$(id);e.classList.add(cls);await wait(ms);e.classList.remove(cls)}
function startBattle(){reset3d();sfx('battle');const L=lead().lvl;foe=mon(forceSp>=0?forceSp:pickAt(P.x,P.y),forceLv||Math.max(1,L+Math.floor(rnd(-1,2))));forceSp=-1;forceLv=0;if(forceBoss){foe.boss=forceBoss;if(forceBoss<100)foe.max=Math.round(foe.max*1.6);foe.hp=foe.max;forceBoss=0}dexMark(foe.sp.i,1);
inB=true;$("wrap").hidden=$("ctl").hidden=$("hint").hidden=true;$("battle").hidden=false;$("foeEm").classList.remove("gone");$("ballfx").hidden=true;
say(`Um ${foe.sp.n} selvagem apareceu!`);btns(true);ui();fx("foeEm","enter",500)}
function endB(){inB=false;lock=false;respawnW();team.forEach(m=>m.st=null);let lost=0;if(hc){const n=team.length;team=team.filter(m=>m.hp>0);lost=n-team.length}$("battle").hidden=true;$("wrap").hidden=$("ctl").hidden=$("hint").hidden=false;ui();save();dexNote();if(lost)toast("💀 "+lost+" monstro(s) perdido(s) para sempre")}
function dmg(a,d,mul=1){let m=mul,t="";if(BEATS[a.sp.t]==d.sp.t){m*=1.5;t=" Super efetivo!"}else if(BEATS[d.sp.t]==a.sp.t){m*=.7;t=" Pouco efetivo..."}return[Math.max(1,Math.round(a.atk*rnd(.8,1.3)*m)),t]}
async function foeTurn(){await wait(600);const me=lead();fx("foeEm","atkfoe",300);await wait(200);
const[d,t]=dmg(foe,me);me.hp=Math.max(0,me.hp-d);say(`${foe.sp.n} atacou! −${d} HP.${t}`);fx("meEm","hit",350);ui();await wait(900);
if(me.hp<=0){fx("meEm","faint",600);await wait(700);if(ai()<0){say("Todos os seus monstros desmaiaram!");await wait(1500);defeat();return}
say(`${me.sp.n} desmaiou! Vai ${lead().sp.n}!`);ui();fx("meEm","enter",500);await wait(900)}
lock=false;btns(true)}
async function atk(special){if(lock)return;lock=true;btns(false);const me=lead();
fx("meEm","atkme",300);await wait(200);
if(special&&Math.random()<.4){say(`${me.sp.n} usou Especial, mas errou!`);await wait(900);await foeTurn();return}
const[d,t]=dmg(me,foe,special?1.9:1);foe.hp=Math.max(0,foe.hp-d);say(`${me.sp.n} ${special?"usou Especial":"atacou"}! −${d} HP.${t}`);fx("foeEm","hit",350);ui();await wait(900);
if(foe.hp<=0){fx("foeEm","faint",600);await wait(700);const xp=foe.lvl*5;me.xp+=xp;card.win++;let s=`${foe.sp.n} foi derrotado! +${xp} XP.`;
while(me.xp>=me.lvl*10){me.xp-=me.lvl*10;me.lvl++;sfx('levelup',1.6);stats(me);me.hp=Math.min(me.max,me.hp+6);s+=` ${me.sp.n} subiu para o Nv${me.lvl}!`}
say(s);ui();await wait(1900);endB();return}
await foeTurn()}
async function ball(){if(lock)return;if(balls<=0){say("Sem bolas! Volte à casa 🏠.");return}
lock=true;btns(false);balls--;ui();say("Você lançou a bola... 🔴");
const b=$("ballfx");b.className="";b.hidden=false;void b.offsetWidth;b.classList.add("throw");await wait(950);$("foeEm").classList.add("gone");b.classList.remove("throw");b.classList.add("wob");await wait(1900);
if(Math.random()<Math.min(.95,.15+.75*(1-foe.hp/foe.max))){foe.xp=0;team.push(foe);card.cap++;say(`Capturou ${foe.sp.n}! 🎉`);ui();await wait(1700);endB();return}
b.hidden=true;b.className="";$("foeEm").classList.remove("gone");fx("foeEm","enter",500);say(`${foe.sp.n} escapou da bola!`);await wait(900);await foeTurn()}
async function run(){if(lock)return;lock=true;btns(false);if(Math.random()<.7){say("Você fugiu em segurança!");await wait(900);endB()}else{say("Não conseguiu fugir!");await wait(800);await foeTurn()}}
async function swap(i){if(!inB||lock)return;const m=team[i];if(!m||m.hp<=0||m==lead())return;lock=true;btns(false);team.splice(i,1);team.unshift(m);say(`Vai, ${m.sp.n}!`);ui();fx("meEm","enter",500);await foeTurn()}
$("bAtk").onclick=()=>atk(false);$("bSp").onclick=()=>atk(true);$("bBall").onclick=ball;$("bRun").onclick=run;
$("team").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const i=+b.dataset.i;if(inB)swap2(i);else if(team[i].hp>0){team.unshift(team.splice(i,1)[0]);ui();save()}};
/* ---------- início ---------- */
function begin(){$("start").hidden=true;$("intro").hidden=true;introOn=false;$("top").hidden=$("wrap").hidden=$("ctl").hidden=$("hint").hidden=false;playing=true;ui();toast("🔄 Paisagem forçada. Toque em ⛶ para tela cheia")}
$("opts").innerHTML=[0,1,2].map(i=>`<button data-i="${i}">${SP[i].e}<small>${SP[i].n}</small><small>${SP[i].t}</small></button>`).join("");
$("opts").onclick=e=>{const b=e.target.closest("button");if(!b)return;team=[mon(+b.dataset.i,3)];balls=5;hc=$("hc").checked;begin();save()};
$("reset").onclick=()=>{try{localStorage.removeItem("cm2")}catch(e){}team=[];P.x=20*TS+32;P.y=20*TS+40;playing=false;showStarter();$("top").hidden=$("wrap").hidden=$("ctl").hidden=$("hint").hidden=true};
async function toggleFS(){const d=document,el=d.documentElement;
if(!d.body.classList.contains("fs")){d.body.classList.add("fs");const rq=el.requestFullscreen||el.webkitRequestFullscreen;
if(rq){try{await rq.call(el);try{await screen.orientation.lock("landscape")}catch(e){}}catch(e){toast("Tela cheia indisponível aqui: abra o link direto no navegador")}}
else if(innerHeight>innerWidth)toast("Gire o celular para o modo paisagem")}
else{d.body.classList.remove("fs");try{if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);screen.orientation.unlock()}catch(e){}}}
$("fs").onclick=toggleFS;
["fullscreenchange","webkitfullscreenchange"].forEach(ev=>document.addEventListener(ev,()=>{if(!document.fullscreenElement&&!document.webkitFullscreenElement)document.body.classList.remove("fs")}));
const HS=[[HX,HY],[12,11],[29,12],[11,28],[28,28],[33,22],[8,15]];
HS.forEach((h,i)=>{if(!i)return;for(let y=h[1]-1;y<=h[1]+3;y++)for(let x=h[0]-1;x<=h[0]+2;x++)world[y][x]=0;world[h[1]][h[0]]=world[h[1]][h[0]+1]=world[h[1]+1][h[0]]=world[h[1]+1][h[0]+1]=5;world[h[1]+2][h[0]]=world[h[1]+2][h[0]+1]=world[h[1]+3][h[0]]=world[h[1]+3][h[0]+1]=4});
const RC=['#d9363e','#2d7dd2','#e0a31a','#7b3fa0','#2f9e5a','#d2691e','#17a2b8'];
T.hs=HS.map((h,i)=>i?mk(256,256,6,x=>{x.drawImage(T.house,0,0);x.fillStyle=RC[i];x.beginPath();x.moveTo(12,130);x.lineTo(128,22);x.lineTo(244,130);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=4;for(let k=1;k<6;k++){x.beginPath();x.moveTo(12+k*8,130-k*5);x.lineTo(244-k*8,130-k*5);x.stroke()}}):T.house);
/* rng e rndAp precisam existir antes do game-2 (NPCs) */
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function rndAp(s){const r=rng(s*977+11),P0=['#e8453c','#2d7dd2','#3aa655','#e0a31a','#7b3fa0','#d2691e','#17a2b8','#f0f0f0','#222222','#ff7aa8'],H0=['#3a2414','#111111','#c9a050','#8a4a1a','#e8e0d0','#b02a2a','#6a3aa0','#2a6ab0'],S0=['#f4c9a0','#e0a878','#c68a5a','#8d5a3a','#5a3a24'],pk=a=>a[Math.floor(r()*a.length)];
return{skin:pk(S0),hair:Math.floor(r()*6),hairC:pk(H0),cap:Math.floor(r()*6),capC:pk(P0),shirt:Math.floor(r()*5),shirtC:pk(P0),pants:Math.floor(r()*5),pantsC:pk(['#2b3a67','#3a3a3a','#6a4a2a','#2a5a3a','#7a2a2a','#445566','#c9b28a']),shoeC:pk(['#222222','#ffffff','#c62828','#2d7dd2'])}}
