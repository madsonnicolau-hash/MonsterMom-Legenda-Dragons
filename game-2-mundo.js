/* ===== 20 biomas ===== */
const bm=(n,e,gk,g1,g2,t1,t2,lk,l1,l2,ok,o1,o2,p,gt,wt,tp,to,tint,fl)=>({n,e,gk,g:[g1,g2],t:[t1,t2],l:[lk,l1,l2],o:[ok,o1,o2],p,gt,wt,tp,to,tint,fl,mm:g1});
const B=[{n:'Vila Inicial',e:'🏡',p:['fogo','água','planta','elétrico','terra'],tint:'',fl:1,mm:'#5bb45c'},
bm('Floresta Densa','🌲','grass','#3d8b45','#2d6e38','#2a6a33','#1d4f28','water','#3f8fd0','#2d6fb0','pine','#1f6b35','#2f8a45',['planta','terra'],.5,.78,.16,.68,'rgba(0,40,0,.12)',1),
bm('Pântano','🐸','soil','#5f7a3a','#4a6230','#3f6a2f','#2f5424','swamp','#5a7a3a','#46602a','dead','#4a3a2a','#6a5a3a',['planta','água'],.45,.6,.06,.8,'rgba(30,50,0,.18)',0),
bm('Deserto','🏜️','sand','#e6c27a','#d4a95a','#c9a050','#b0883e','quick','#d0a050','#b88a3a','cactus','#3f9a4a','#2f7a3a',['terra','fogo'],.62,.95,.05,.8,'rgba(255,180,60,.12)',0),
bm('Savana','🦁','grass','#c9b04a','#b09a38','#a98a2a','#8f7420','water','#4aa0d0','#3a80b0','acacia','#7a5a2a','#6a9a3a',['terra','fogo'],.55,.82,.04,.8,'rgba(255,200,80,.1)',0),
bm('Montanha','⛰️','rock','#8a8f98','#6e737c','#7a7f88','#5a5f68','water','#4a8fc0','#3a6f9a','rock','#8a8f98','#5e636c',['terra','elétrico'],.58,.85,.12,.62,'rgba(20,30,50,.1)',0),
bm('Tundra Gelada','❄️','snow','#eef4fa','#cfe0f0','#b8d0e8','#98b8d8','ice','#9fd4f0','#6fb4e0','pine','#e8f4ff','#8fb8d8',['água','elétrico'],.52,.7,.07,.78,'rgba(150,200,255,.14)',0),
bm('Praia','🏖️','sand','#f0e2b0','#e0cc90','#d8c080','#c4a860','water','#3fb0e0','#2a90c8','palm','#7a5a2a','#3fae4a',['água','terra'],.6,.52,.04,.85,'',0),
bm('Vulcão','🌋','ash','#4a3a3a','#2e2424','#5a3030','#3a1e1e','lava','#ff7a1a','#c02a0a','rock','#3a2a2a','#7a3a2a',['fogo','terra'],.55,.7,.1,.7,'rgba(255,60,0,.14)',0),
bm('Caverna de Cristal','💎','cave','#2a2c4a','#1c1e38','#3a3a7a','#2a2a5a','water','#4a6ae0','#3a4ac0','crystal','#7a8aff','#d6a0ff',['elétrico','terra'],.55,.82,.1,.7,'rgba(60,40,140,.2)',0),
bm('Campo de Flores','🌸','flower','#6cc46c','#58b058','#4aa04a','#389038','water','#5ab8e8','#3a98d0','tree','#e88ab8','#ff9ac8',['planta'],.5,.85,.05,.82,'',1),
bm('Selva Tropical','🌴','grass','#2f9a3f','#1f7a30','#1e7a2c','#145c20','water','#2fa8b0','#1f8890','palm','#6a4a2a','#2fbf4f',['planta','fogo'],.45,.8,.18,.6,'rgba(0,60,0,.14)',0),
bm('Planície Elétrica','⚡','grass','#9aaa4a','#848f3a','#7a8a30','#5f6e24','water','#6ab0e8','#4a90c8','rod','#8a8a9a','#f2e04a',['elétrico'],.58,.9,.05,.85,'rgba(255,255,120,.08)',0),
bm('Terras Vermelhas','🏔️','soil','#b0603a','#944a2a','#8a4426','#6e341c','water','#b87a5a','#9a5a3a','rock','#a8582e','#7a3a1e',['terra','fogo'],.6,.9,.1,.7,'rgba(200,80,20,.1)',0),
bm('Floresta de Cogumelos','🍄','mush','#4a3a6a','#382c54','#5a3a7a','#44285e','water','#4a5ac0','#3a44a0','mushroom','#d9363e','#f2d0a0',['planta','terra'],.5,.78,.14,.66,'rgba(120,40,160,.14)',0),
bm('Lago Cristalino','💧','grass','#5ab86a','#48a058','#3a9a50','#2a7a3c','water','#3fb8e8','#2090c8','tree','#2f9a4a','#4abf5a',['água'],.6,.55,.04,.88,'',0),
bm('Ruínas Antigas','🏛️','stone','#9a9a8a','#7a7a6a','#6a7a5a','#4a5a3a','water','#4a8a8a','#3a6a6a','pillar','#b0b0a0','#6a8a5a',['terra','elétrico'],.58,.85,.1,.7,'rgba(60,60,40,.1)',0),
bm('Cemitério Sombrio','🪦','soil','#4a4a52','#34343c','#3a3a46','#26262e','water','#3a4a5a','#2a3a4a','tomb','#8a8a94','#5a5a64',['terra','fogo'],.55,.8,.12,.7,'rgba(20,10,40,.25)',0),
bm('Recife de Coral','🪸','sand','#f5deb0','#e8c898','#f0c890','#e0a870','water','#2fb8d8','#1a90b8','coral','#ff6a8a','#ffb04a',['água'],.62,.5,.08,.78,'rgba(0,160,200,.1)',0),
bm('Jardim Celeste','☁️','flower','#bfe4ff','#a0d0f0','#a8d8ff','#88b8e8','ice','#e8f4ff','#c8e0f8','crystal','#ffd0ff','#a0e0ff',['elétrico','planta'],.52,.82,.08,.7,'rgba(255,255,255,.12)',1),
bm('Vale Sombrio','🌑','soil','#3a2a4a','#2a1e38','#4a2a5a','#341e44','swamp','#3a2a5a','#2a1e44','dead','#2a1e30','#5a3a6a',['terra','planta','fogo'],.52,.7,.14,.66,'rgba(40,0,70,.28)',0)];
function mkG(k,c1,c2,seed,tall){return mk(128,128,seed,(x,w,h,r)=>{x.fillStyle=c1;x.fillRect(0,0,w,h);
if(k=='grass'||k=='flower')blades(x,w,h,r,tall?900:500,[c2,'rgba(255,255,255,.2)','rgba(0,0,0,.22)',c1],tall?26:12,tall?3:2);
else{for(let i=0;i<(tall?700:420);i++){x.fillStyle=pick(r,[c2,'rgba(255,255,255,.18)','rgba(0,0,0,.18)']);const s=1+r()*(k=='rock'||k=='stone'?5:3);x.fillRect(r()*w,r()*h,s,s)}
if(k=='rock'||k=='stone'){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(r()*w,r()*h);x.lineTo(r()*w,r()*h);x.stroke()}}
if(tall)blades(x,w,h,r,300,[c2,'rgba(0,0,0,.3)'],20,2.5)}
const E={ash:'#ff6a2a',cave:'#8aa0ff',mush:'#d8a0ff',snow:'#ffffff'}[k];if(E){x.fillStyle=E;x.globalAlpha=.8;for(let i=0;i<26;i++){x.beginPath();x.arc(r()*w,r()*h,1+r()*1.8,0,7);x.fill()}x.globalAlpha=1}
if(k=='flower')for(let i=0;i<14;i++){x.fillStyle=pick(r,['#ff7aa8','#ffe14d','#ffffff','#c08aff']);x.beginPath();x.arc(r()*w,r()*h,2.4,0,7);x.fill()}})}
function mkL(k,c1,c2,seed){return mk(128,128,seed,(x,w,h,r)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);x.fillStyle=gr;x.fillRect(0,0,w,h);
if(k=='water'||k=='ice'){x.strokeStyle=k=='ice'?'rgba(255,255,255,.6)':'rgba(255,255,255,.38)';x.lineWidth=3;for(let i=0;i<16;i++){x.beginPath();x.arc(r()*w,r()*h,6+r()*8,Math.PI*1.1,Math.PI*1.9);x.stroke()}if(k=='ice'){x.strokeStyle='rgba(90,140,200,.6)';x.lineWidth=2;for(let i=0;i<7;i++){x.beginPath();x.moveTo(r()*w,r()*h);x.lineTo(r()*w,r()*h);x.stroke()}}}
else if(k=='lava'){x.strokeStyle='#ffd23a';x.lineWidth=3;for(let i=0;i<12;i++){x.beginPath();let a=r()*w,b=r()*h;x.moveTo(a,b);for(let j=0;j<3;j++){a+=(r()-.5)*40;b+=(r()-.5)*40;x.lineTo(a,b)}x.stroke()}x.fillStyle='rgba(40,10,0,.45)';for(let i=0;i<9;i++)x.fillRect(r()*w,r()*h,8+r()*14,6+r()*10)}
else{x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=2.5;for(let i=0;i<(k=='swamp'?14:9);i++){x.beginPath();x.arc(r()*w,r()*h,4+r()*(k=='swamp'?7:22),0,k=='swamp'?7:4);x.stroke()}x.fillStyle=k=='swamp'?'rgba(150,200,80,.3)':'rgba(255,255,255,.12)';for(let i=0;i<30;i++)x.fillRect(r()*w,r()*h,3,3)}})}
function mkO(k,c1,c2,seed){return mk(128,192,seed,(x,w,h,r)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(64,176,40,11,0,0,7);x.fill();
const C=(a,b,rr,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,rr,0,7);x.fill()},Pg=(pts,c)=>{x.fillStyle=c;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()},Ln=(a,b,c0,d,c,lw)=>{x.strokeStyle=c;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(c0,d);x.stroke()};
if(k=='tree'){x.fillStyle='#7a4b2a';x.fillRect(56,100,16,76);C(64,70,50,c1);C(36,98,32,c1);C(92,98,32,c1);C(54,58,36,c2);C(44,92,20,c2)}
else if(k=='pine'){x.fillStyle='#6a4326';x.fillRect(56,140,16,36);[[150,52],[118,44],[86,36],[58,28]].forEach((q,i)=>Pg([[64,q[0]-56],[64-q[1],q[0]],[64+q[1],q[0]]],i%2?c2:c1))}
else if(k=='cactus'){x.fillStyle=c1;x.beginPath();x.roundRect(48,40,32,136,16);x.fill();x.beginPath();x.roundRect(22,84,36,16,8);x.roundRect(22,56,16,44,8);x.roundRect(70,100,36,16,8);x.roundRect(90,72,16,44,8);x.fill();x.fillStyle=c2;x.fillRect(58,48,5,120);for(let i=0;i<24;i++)C(50+r()*28,50+r()*120,1.6,'#fff')}
else if(k=='rock'){Pg([[20,176],[34,120],[64,100],[96,118],[110,176]],c1);Pg([[34,120],[64,100],[70,130],[44,142]],'rgba(255,255,255,.22)');Pg([[80,176],[90,140],[112,146],[120,176]],c2)}
else if(k=='crystal'){const gr=x.createRadialGradient(64,130,10,64,130,70);gr.addColorStop(0,c2+'88');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,60,128,130);[[40,90],[64,130],[90,80]].forEach(q=>{Pg([[q[0]-14,176],[q[0]-12,176-q[1]*.6],[q[0],176-q[1]],[q[0]+12,176-q[1]*.6],[q[0]+14,176]],c1);Pg([[q[0],176-q[1]],[q[0]+12,176-q[1]*.6],[q[0]+14,176],[q[0],176]],c2);Ln(q[0]-6,176-q[1]*.7,q[0]-4,176-q[1]*.3,'#fff',2)})}
else if(k=='mushroom'){x.fillStyle=c2;x.beginPath();x.roundRect(52,100,24,76,10);x.fill();x.fillStyle=c1;x.beginPath();x.ellipse(64,104,58,44,0,Math.PI,0);x.fill();x.fillRect(8,100,112,8);[[36,82,9],[66,68,11],[90,88,8],[56,92,6]].forEach(q=>C(q[0],q[1],q[2],'#fff'))}
else if(k=='palm'){x.strokeStyle=c1;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(60,176);x.quadraticCurveTo(84,120,64,60);x.stroke();for(let i=0;i<7;i++){const a=-2.8+i*.5;x.strokeStyle=c2;x.lineWidth=10;x.beginPath();x.moveTo(64,60);x.quadraticCurveTo(64+Math.cos(a)*40,60+Math.sin(a)*40-24,64+Math.cos(a)*66,60+Math.sin(a)*40+8);x.stroke()}C(60,66,6,'#7a4b2a')}
else if(k=='dead'){Ln(64,176,64,70,c1,12);Ln(64,110,30,60,c1,7);Ln(64,92,100,52,c1,7);Ln(64,130,98,104,c1,6);Ln(30,60,18,44,c2,4);Ln(100,52,112,40,c2,4);Ln(64,70,56,40,c1,6)}
else if(k=='pillar'){x.fillStyle=c1;x.fillRect(44,70,40,106);x.fillRect(36,60,56,14);x.fillRect(36,168,56,10);Pg([[44,70],[58,48],[70,66],[84,50],[84,70]],c1);x.fillStyle=c2;for(let i=0;i<10;i++){x.beginPath();x.arc(44+r()*40,80+r()*90,3+r()*6,0,7);x.fill()}Ln(60,90,70,140,'rgba(0,0,0,.35)',2)}
else if(k=='tomb'){x.fillStyle=c1;x.beginPath();x.moveTo(36,176);x.lineTo(36,96);x.arc(64,96,28,Math.PI,0);x.lineTo(92,176);x.fill();x.fillStyle=c2;x.fillRect(60,84,8,38);x.fillRect(50,94,28,8);x.fillStyle='rgba(60,100,60,.5)';x.fillRect(36,160,56,16)}
else if(k=='coral'){for(let i=0;i<5;i++){x.strokeStyle=i%2?c1:c2;x.lineWidth=12;x.lineCap='round';const a=40+i*12;x.beginPath();x.moveTo(a,176);x.quadraticCurveTo(a+(i-2)*10,120,a+(i-2)*16,70+i%2*20);x.stroke();C(a+(i-2)*16,68+i%2*20,9,i%2?c2:c1)}}
else if(k=='acacia'){x.fillStyle=c1;x.beginPath();x.moveTo(56,176);x.lineTo(60,90);x.lineTo(70,90);x.lineTo(74,176);x.fill();x.fillStyle=c2;x.beginPath();x.ellipse(64,84,60,20,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(58,76,40,10,0,0,7);x.fill()}
else if(k=='rod'){x.fillStyle=c1;x.fillRect(60,50,8,126);x.fillRect(44,168,40,10);C(64,44,16,c2);Ln(64,20,56,36,c2,4);Ln(56,36,68,36,c2,4);Ln(68,36,60,56,c2,4)}})}
const BT=B.map((b,i)=>i?{g:mkG(b.gk,b.g[0],b.g[1],100+i,0),t:mkG(b.gk,b.t[0],b.t[1],200+i,1),l:mkL(b.l[0],b.l[1],b.l[2],300+i),o:mkO(b.o[0],b.o[1],b.o[2],400+i)}:{g:T.grass,t:T.tall,l:T.water,o:T.tree});
const bio=[],seeds=[[20,20]];
for(let i=1;i<=20;i++){let sx=0,sy=0;for(let k=0;k<300;k++){sx=4+hash(i,k,77)*(N-8);sy=4+hash(i,k,78)*(N-8);if(Math.hypot(sx-20,sy-20)>28&&seeds.every(s=>Math.hypot(sx-s[0],sy-s[1])>19))break}seeds.push([sx,sy])}
for(let y=0;y<N;y++){bio[y]=[];for(let x=0;x<N;x++){if(Math.hypot(x-20,y-20)<21){bio[y][x]=0;continue}const wx=x+(vn(x/7,y/7,31)-.5)*10,wy=y+(vn(x/7,y/7,32)-.5)*10;let bi=1,bd=1e9;for(let i=1;i<=20;i++){const d=Math.hypot(wx-seeds[i][0],wy-seeds[i][1]);if(d<bd){bd=d;bi=i}}bio[y][x]=bi}}
for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const bi=bio[y][x],t0=world[y][x];if(t0==5)continue;if(x%40==20||y%40==20){world[y][x]=4;continue}if(!bi||t0==4)continue;const b=B[bi];let t=0;if(vn(x/4,y/4,2+bi*3)>b.gt)t=1;if(vn(x/6,y/6,1+bi)>b.wt)t=2;else if(hash(x,y,3+bi)<b.tp||vn(x/5,y/5,4+bi)>b.to)t=3;world[y][x]=t}
const bioAt=(x,y)=>{const a=Math.floor(x/TS),b=Math.floor(y/TS);return(bio[b]&&bio[b][a])||0};
function pickAt(x,y){const bi=bioAt(x,y);if(bi>0&&Math.random()<.4)return 24+bi;const pl=B[bi].p,c=[];for(let i=0;i<NSP;i++)if(pl.includes(SP[i].t))c.push(i);return c.length?c[Math.floor(Math.random()*c.length)]:Math.floor(Math.random()*NSP)}
/* ===== hospital de monstros em cada bioma ===== */
const roadX=(a,b)=>{for(let v=a;v<=b;v++)if(v%40==20)return true;return false};
for(let b=1;b<=20;b++){let hx=0,hy=0,found=false;
for(let r=0;r<=30&&!found;r+=2)for(let dy=-r;dy<=r&&!found;dy+=2)for(let dx=-r;dx<=r&&!found;dx+=2){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const x0=Math.round(seeds[b][0])-1+dx,y0=Math.round(seeds[b][1])-2+dy;if(x0<4||y0<4||x0>N-8||y0>N-9||roadX(x0-3,x0+4)||roadX(y0-2,y0+5))continue;let all=true;for(const q of[[x0-3,y0-2],[x0+4,y0-2],[x0-3,y0+5],[x0+4,y0+5],[x0,y0],[x0+1,y0+3]])if(bio[q[1]][q[0]]!=b)all=false;if(all){hx=x0;hy=y0;found=true}}
if(!found){hx=Math.max(4,Math.min(N-8,Math.round(seeds[b][0])-1));hy=Math.max(4,Math.min(N-9,Math.round(seeds[b][1])-2))}
for(let y=hy-2;y<=hy+5;y++)for(let x=hx-3;x<=hx+4;x++)if(world[y]&&world[y][x]!==undefined&&world[y][x]!=4)world[y][x]=0;
world[hy][hx]=world[hy][hx+1]=world[hy+1][hx]=world[hy+1][hx+1]=5;world[hy+2][hx]=world[hy+2][hx+1]=world[hy+3][hx]=world[hy+3][hx+1]=4;
HS.push([hx,hy,1]);T.hs.push(T.house)}
/* ===== lojas de roupa ===== */
T.shop=mk(256,256,6,x=>{x.drawImage(T.house,0,0);x.fillStyle='#7b3fa0';x.beginPath();x.moveTo(12,130);x.lineTo(128,22);x.lineTo(244,130);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=4;for(let k=1;k<6;k++){x.beginPath();x.moveTo(12+k*8,130-k*5);x.lineTo(244-k*8,130-k*5);x.stroke()}x.font='64px serif';x.textAlign='center';x.fillText('👕',128,108)});
for(let y=23;y<=27;y++)for(let x=21;x<=24;x++)if(world[y][x]!=4)world[y][x]=0;
world[24][22]=world[24][23]=world[25][22]=world[25][23]=5;world[26][22]=world[26][23]=world[27][22]=world[27][23]=4;HS.push([22,24,2]);T.hs.push(T.shop);
for(let b=1;b<=20;b++){const hs=HS.find(h=>h[2]==1&&bio[h[1]][h[0]]==b);if(!hs)continue;let best=null,bd=1e9;
for(let y0=3;y0<N-8;y0++)for(let x0=3;x0<N-8;x0++){if(roadX(x0-1,x0+2)||roadX(y0-1,y0+3))continue;const d=Math.hypot(x0-hs[0],y0-hs[1]);if(d>=bd||d<7)continue;
let all=true;for(const q of[[x0-1,y0-1],[x0+2,y0-1],[x0-1,y0+3],[x0+2,y0+3],[x0,y0]])if(bio[q[1]][q[0]]!=b)all=false;
if(all&&HS.every(o=>Math.abs(o[0]-x0)>=7||Math.abs(o[1]-y0)>=8)){best=[x0,y0];bd=d}}
if(!best)continue;const hx=best[0],hy=best[1];
for(let y=hy-1;y<=hy+3;y++)for(let x=hx-1;x<=hx+2;x++)if(world[y][x]!=4)world[y][x]=0;
world[hy][hx]=world[hy][hx+1]=world[hy+1][hx]=world[hy+1][hx+1]=5;world[hy+2][hx]=world[hy+2][hx+1]=world[hy+3][hx]=world[hy+3][hx+1]=4;HS.push([hx,hy,2]);T.hs.push(T.shop)}
/* garante acesso a todos os prédios */
(function(){const D=[[1,0],[-1,0],[0,1],[0,-1]],reach=()=>{const seen=new Uint8Array(N*N),q=[20*N+20];seen[20*N+20]=1;while(q.length){const i=q.pop(),x=i%N,y=(i/N)|0;for(const d of D){const a=x+d[0],b=y+d[1];if(a<0||b<0||a>=N||b>=N)continue;const j=b*N+a;if(seen[j])continue;const t=world[b][a];if(t==2||t==3||t==5)continue;seen[j]=1;q.push(j)}}return seen};
let seen=reach();
HS.forEach(h=>{const fx=h[0],fy=h[1]+3;if(seen[fy*N+fx])return;const par=new Int32Array(N*N).fill(-2),q=[fy*N+fx];par[fy*N+fx]=-1;let hit=-1;
while(q.length&&hit<0){const i=q.shift(),x=i%N,y=(i/N)|0;for(const d of D){const a=x+d[0],b=y+d[1];if(a<1||b<1||a>=N-1||b>=N-1||world[b][a]==5)continue;const j=b*N+a;if(par[j]!=-2)continue;par[j]=i;if(seen[j]){hit=j;break}q.push(j)}}
if(hit>=0){for(let i=par[hit];i>=0;i=par[i]){const x=i%N,y=(i/N)|0;if(world[y][x]!=5)world[y][x]=4}seen=reach()}})})();
/* altares de selo (um por bioma) */
const ALT=[];
(function(){const D=[[1,0],[-1,0],[0,1],[0,-1]];
for(let b=1;b<=20;b++){const hs=HS.find(h=>h[2]==1&&bio[h[1]][h[0]]==b);if(!hs)continue;
const dist=new Int16Array(N*N).fill(-1),q=[(hs[1]+3)*N+hs[0]];dist[q[0]]=0;let best=null,bs=1e9;
for(let qi=0;qi<q.length;qi++){const i=q[qi],x=i%N,y=(i/N)|0,d=dist[i];
if(d>=12&&d<=60&&bio[y][x]==b&&world[y][x]==0&&HS.every(h=>Math.abs(h[0]-x)>6||Math.abs(h[1]-y)>6)&&D.every(e=>{const t=world[y+e[1]][x+e[0]];return t!=2&&t!=3&&t!=5})){const sc=Math.abs(d-24);if(sc<bs){bs=sc;best=[x,y]}}
for(const e of D){const a=x+e[0],c=y+e[1];if(a<1||c<1||a>=N-1||c>=N-1)continue;const j=c*N+a;if(dist[j]>=0)continue;const t=world[c][a];if(t==2||t==3||t==5)continue;dist[j]=d+1;q.push(j)}}
if(best){world[best[1]][best[0]]=6;ALT.push({b,x:best[0],y:best[1]})}}})();
/* ===== baús espalhados pelo mapa ===== */
const CH=[],LF=[],CHRESP=15*60*1000;
function mkChest(t,open){const C=[['#a8692f','#7a4a1f','#f2c14e'],['#aab4c0','#707a88','#f4f8ff'],['#f0b020','#b07a0a','#fff6b0'],['#8a46b8','#52287a','#ffa8ff']][t];return mk(96,96,50+t,(x,w,h,r)=>{
x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(48,88,34,8,0,0,7);x.fill();
x.fillStyle=C[1];x.beginPath();x.roundRect(14,50,68,36,6);x.fill();x.fillStyle=C[0];x.beginPath();x.roundRect(14,50,68,30,6);x.fill();
x.fillStyle=C[1];x.fillRect(14,62,68,4);x.fillRect(30,50,6,36);x.fillRect(60,50,6,36);
if(!open){x.fillStyle=C[0];x.beginPath();x.moveTo(14,50);x.quadraticCurveTo(48,14,82,50);x.closePath();x.fill();x.strokeStyle=C[1];x.lineWidth=4;x.beginPath();x.moveTo(14,50);x.quadraticCurveTo(48,14,82,50);x.stroke();x.fillStyle=C[2];x.fillRect(42,46,12,14);x.fillStyle='#222';x.fillRect(46,51,4,5)}
else{x.fillStyle='#1a1008';x.fillRect(18,52,60,10);x.fillStyle=C[0];x.beginPath();x.moveTo(14,50);x.lineTo(20,16);x.quadraticCurveTo(48,6,76,16);x.lineTo(82,50);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.2)';x.fillRect(22,22,52,4);x.fillStyle=C[2];x.globalAlpha=.9;for(let i=0;i<5;i++){x.beginPath();x.arc(26+i*11,54,3,0,7);x.fill()}x.globalAlpha=1}
if(t>=2){x.fillStyle=C[2];x.fillRect(14,50,68,3)}})}
const CT=[0,1,2,3].map(t=>[mkChest(t,0),mkChest(t,1)]);
(function(){const D=[[1,0],[-1,0],[0,1],[0,-1]],seen=new Uint8Array(N*N),q=[20*N+20];seen[20*N+20]=1;
while(q.length){const i=q.pop(),x=i%N,y=(i/N)|0;for(const d of D){const a=x+d[0],b=y+d[1];if(a<0||b<0||a>=N||b>=N)continue;const j=b*N+a;if(seen[j])continue;const t=world[b][a];if(t==2||t==3||t==5)continue;seen[j]=1;q.push(j)}}
for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){if((world[y][x]!=0&&world[y][x]!=1)||!seen[y*N+x]||hash(x,y,41)>=.03)continue;const dd=Math.hypot(x-20,y-20);if(dd<9)continue;
if(!HS.every(h=>Math.abs(h[0]+1-x)>4||Math.abs(h[1]+1-y)>5))continue;if(!D.every(e=>{const t=world[y+e[1]][x+e[0]];return t!=2&&t!=3&&t!=5}))continue;
const rv=hash(x,y,42),bn=Math.min(.02,dd/6000);CH.push({id:y*N+x,x:x*TS+32,y:y*TS+46,t:0,r:rv+bn*3})}})();
CH.slice().sort((a,b)=>b.r-a.r).forEach((c,k)=>{c.t=k<CH.length*.03?3:k<CH.length*.11?2:k<CH.length*.42?1:0});
const chOpen=ch=>{const t=card.oc&&card.oc[ch.id];return !!t&&Date.now()-t<CHRESP};
function lootRoll(t){const R=Math.random,pk=a=>a[Math.floor(R()*a.length)],L=[];let c=0;
if(t==0){c=20+Math.floor(R()*40);if(R()<.5)L.push(['maca',1]);if(R()<.35)L.push(['c',1+Math.floor(R()*2)])}
else if(t==1){c=60+Math.floor(R()*80);L.push([pk(['maca','banana','uva']),1+Math.floor(R()*2)]);if(R()<.6)L.push(['c',2+Math.floor(R()*3)]);if(R()<.2)L.push(['sb',1])}
else if(t==2){c=150+Math.floor(R()*150);L.push(['sb',R()<.4?2:1]);if(R()<.5)L.push(['rev',1]);L.push(['uva',1+Math.floor(R()*2)])}
else{c=400+Math.floor(R()*300);L.push(['ub',R()<.5?2:1]);L.push(['rev',1]);L.push(['uva',3]);if(R()<.3)L.push(['sb',2])}
return{coins:c,items:L}}
function openCh(ch){card.oc[ch.id]=Date.now();card.nch=(card.nch||0)+1;const L=lootRoll(ch.t);coins+=L.coins;L.items.forEach(i=>mkAdd(i[0],i[1]));
const txt='🪙'+L.coins+' '+L.items.map(i=>MK.find(m=>m.k==i[0]).e+'x'+i[1]).join(' ');for(let i=LF.length-1;i>=0;i--)if(Date.now()-LF[i].t0>2300)LF.splice(i,1);LF.push({x:ch.x,y:ch.y,txt,t0:Date.now()});
toast('📦 '+['Baú comum','Baú de prata','Baú dourado','Baú lendário'][ch.t]+': '+txt);sfx(ch.t>=2?'quest':'pick');ui();save();
if(Math.random()<.06){toast('⚠️ Era uma armadilha! Um monstro apareceu!');forceSp=pickAt(P.x,P.y);forceLv=Math.min(100,maxLv()+1);flash=.7;P.mov=false;sfx('alert')}}
function drawChestDots(){for(const ch of CH){if(chOpen(ch)||Math.hypot(ch.x-P.x,ch.y-P.y)>TS*22)continue;g.fillStyle=['#e0a050','#c8d4e0','#ffd23a','#e070ff'][ch.t];g.beginPath();g.arc(14+ch.x/WP*200,130+ch.y/WP*200,3.4,0,7);g.fill()}}
let curB=-1;
const MM=mk(N,N,1,x=>{for(let y=0;y<N;y++)for(let q=0;q<N;q++){const t=world[y][q],b=B[bio[y][q]];x.fillStyle=t==5?'#e0393e':t==4?'#d9c28f':t==2?'#3a7bd5':t==3?'#1f3a2a':b.mm;x.fillRect(q,y,1,1)}});
const FLW=[];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(world[y][x]==0&&hash(x,y,21)<.08&&B[bio[y][x]].fl)FLW.push({x:x*TS+hash(x,y,22)*TS,y:y*TS+TS*.6+hash(x,y,23)*TS*.3,e:['🌼','🌸','🌷'][Math.floor(hash(x,y,24)*3)]});
const NM=['Rita','Beto','Lia','Caio','Nina','Davi','Mara','Theo','Bia','Lucas','Yara','Hugo','Alice','Pedro'],NK=[['#2d7dd2','#1f5fa8','#174a85'],['#3aa655','#2c8a43','#1f6b32'],['#e0a31a','#b8820f','#8f640a'],['#7b3fa0','#5f2e7d','#472260'],['#d2691e','#a8520f','#7f3c08'],['#17a2b8','#12808f','#0d6070']];
const LN=['Oi! Estou caçando monstros!','Vi um raro no mato alto!','Boa sorte na caçada!','Já passou na casa de cura?','Cuidado com o mato escuro!','Capturei três hoje!'];
const free=(x,y)=>!solid(x-10,y-6)&&!solid(x+10,y-6)&&!solid(x-10,y+6)&&!solid(x+10,y+6);
function rpos(w){for(let i=0;i<300;i++){const x=(2+Math.random()*(N-4))*TS,y=(2+Math.random()*(N-4))*TS;if(free(x,y)&&(!w||tile(x,y)==1)&&Math.hypot(x-(20*TS+32),y-(20*TS+40))>200)return[x,y]}return[20*TS+200,20*TS+40]}
const NPCS=NM.map((nm,i)=>{const p=rpos(i%2==0);return{nm,K:NK[i],A:rndAp(i+3),x:p[0],y:p[1],dir:2,t:Math.random()*9,mov:false,tx:p[0],ty:p[1],st:'walk',w:0,pick:1,sayT:-8,say:'',e:'',res:0}});
const WM=Array.from({length:70},()=>{const p=rpos(true);return{x:p[0],y:p[1],tx:p[0],ty:p[1],sp:pickAt(p[0],p[1]),cd:0,w:0,b:Math.random()*6}});
let curW=null,forceSp=-1,forceLv=0,curH=0;
function respawnW(){if(curW){const p=rpos(true);curW.x=curW.tx=p[0];curW.y=curW.ty=p[1];curW.sp=pickAt(curW.x,curW.y);curW.cd=Date.now()+20000;curW=null}}
function npcUpdate(dt){const now=Date.now();for(const ch of CH){if(Math.abs(P.x-ch.x)<44&&Math.abs(P.y-ch.y)<44&&!chOpen(ch)){openCh(ch);break}}const bi=bioAt(P.x,P.y);if(bi!==curB){curB=bi;toast(B[bi].e+' '+B[bi].n);if(!card.bv.includes(bi)){card.bv.push(bi);save();qCheck()}}
if(!card.q.intro&&card.q.s==0){card.q.intro=1;save();DQ.push({cut:'intro'})}
if(tile(P.x,P.y)==6){if(!altarLock){altarLock=true;altarAsk(bi)}}else altarLock=false;
if(ALBA.cd>0)ALBA.cd-=dt;else if(Math.hypot(P.x-ALBA.x,P.y-ALBA.y)<80){ALBA.cd=10;albaTalk()}
if((qT+=dt)>1){qT=0;qCheck()}
for(const n of NPCS){n.t+=dt;n.sayT-=dt;
if(Math.hypot(n.x-P.x,n.y-P.y)<100&&n.sayT<=-8){n.say=LN[Math.floor(Math.random()*LN.length)];n.sayT=3}
if(n.st!='walk'){n.w-=dt;n.mov=false;if(n.w<=0){n.st='walk';n.pick=1}continue}
if(n.pick||Math.hypot(n.tx-n.x,n.ty-n.y)<10){
if(!n.pick&&tile(n.x,n.y)==1&&Math.random()<.7){n.st='hunt';n.w=2.6;n.e=SP[Math.floor(Math.random()*NSP)].e;n.res=Math.random()<.6;n.say=n.res?'Capturei um '+n.e+'!':'Fugiu! 😅';n.sayT=2.6;n.mov=false;continue}
if(!n.pick&&Math.random()<.4){n.st='idle';n.w=1+Math.random()*2;continue}
n.pick=0;for(let k=0;k<12;k++){const x=n.x+(Math.random()-.5)*TS*14,y=n.y+(Math.random()-.5)*TS*14;if(free(x,y)&&(k>7||tile(x,y)==1)){n.tx=x;n.ty=y;break}}}
const dx=n.tx-n.x,dy=n.ty-n.y,l=Math.hypot(dx,dy)||1,sp=75*dt,nx=n.x+dx/l*sp,ny=n.y+dy/l*sp;n.mov=true;
if(Math.abs(dx)>Math.abs(dy))n.dir=dx>0?1:3;else n.dir=dy>0?2:0;
if(free(nx,n.y))n.x=nx;else n.pick=1;if(free(n.x,ny))n.y=ny;else n.pick=1}
for(const w of WM){if(w.cd>now)continue;w.w-=dt;if(w.w<=0){w.w=2+Math.random()*3;const x=w.x+(Math.random()-.5)*TS*4,y=w.y+(Math.random()-.5)*TS*4;if(free(x,y)&&tile(x,y)==1){w.tx=x;w.ty=y}}
const dx=w.tx-w.x,dy=w.ty-w.y,l=Math.hypot(dx,dy);if(l>4){w.x+=dx/l*40*dt;w.y+=dy/l*40*dt}
if(Math.hypot(P.x-w.x,P.y-w.y)<40){curW=w;forceSp=w.sp;w.cd=now+9e9;flash=.7;P.mov=false;break}}}
function drawLife(objs,cx,cy,W,H,ts){g.textAlign='center';g.textBaseline='alphabetic';
for(const f of FLW){const x=f.x-cx,y=f.y-cy;if(x<-20||y<-20||x>W+20||y>H+20)continue;g.font='20px serif';g.fillText(f.e,x+Math.sin(ts/600+f.x)*2,y)}
for(const n of NPCS){const x=n.x-cx,y=n.y-cy;if(x<-60||y<-120||x>W+60||y>H+60)continue;objs.push({y:n.y,f:()=>{person(x,y,n.dir,n.t,n.mov,n.A);g.font='bold 15px system-ui';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.6)';g.strokeText(n.nm,x,y-78);g.fillStyle='#fff';g.fillText(n.nm,x,y-78);
if(n.st=='hunt'){const p=1-n.w/2.6,bx=x+30,by=y-20;g.font='30px serif';if(p<.8)g.fillText(n.e,bx,by);if(p<.4){g.font='18px serif';g.fillText('🔴',x+(bx-x)*p/.4,y-50-Math.sin(p/.4*Math.PI)*30)}else{g.font='28px serif';g.fillText(n.res?'✨':'💨',bx,by-30)}}
if(n.sayT>0&&n.say){const t=n.nm+': '+n.say;g.font='bold 20px system-ui';const w=g.measureText(t).width+16;g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.roundRect(x-w/2,y-118,w,30,10);g.fill();g.fillStyle='#222';g.fillText(t,x,y-97)}}})}
{const x=ALBA.x-cx,y=ALBA.y-cy;if(x>-60&&y>-130&&x<W+60&&y<H+60)objs.push({y:ALBA.y,f:()=>{person(x,y,2,0,false,ALBA.A);g.font='bold 15px system-ui';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.6)';g.strokeText('Profª Alba',x,y-78);g.fillStyle='#fff';g.fillText('Profª Alba',x,y-78);const g0=QS[card.q.s]&&QS[card.q.s].g[0];g.font='26px serif';g.fillText(g0=='talk'||g0=='astorof'?'❗':'💬',x,y-96-Math.abs(Math.sin(ts/300))*5)}})}
{const now=Date.now();for(const ch of CH){const x=ch.x-cx,y=ch.y-cy;if(x<-60||y<-80||x>W+60||y>H+60)continue;const op=chOpen(ch);objs.push({y:ch.y,f:()=>{if(ch.t>=2&&!op)csGlow(g,x,y-22,46+Math.sin(ts/300)*6,ch.t==3?'rgba(220,120,255,.55)':'rgba(255,210,80,.5)');g.globalAlpha=op?.55:1;g.drawImage(CT[ch.t][op?1:0],x-32,y-58,64,64);g.globalAlpha=1}})}
for(const f of LF){const a=(now-f.t0)/2200;if(a>1)continue;const x=f.x-cx,y=f.y-cy-30-a*46;objs.push({y:1e8,f:()=>{g.globalAlpha=1-a*a;g.font='bold 22px system-ui';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(f.txt,x,y);g.fillStyle='#ffe27a';g.fillText(f.txt,x,y);g.globalAlpha=1}})}}
for(const w of WM){if(w.cd>Date.now())continue;const x=w.x-cx,y=w.y-cy;if(x<-40||y<-60||x>W+40||y>H+40)continue;objs.push({y:w.y,f:()=>{g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,y,16,6,0,0,7);g.fill();g.font='34px serif';g.fillText(SP[w.sp].e,x,y-8-Math.abs(Math.sin(ts/300+w.b))*5)}})}
for(let k=0;k<6;k++)objs.push({y:1e9,f:()=>{g.font='22px serif';g.fillText('🦋',P.x+Math.sin(ts/2000+k*2)*420-cx,P.y+Math.cos(ts/1700+k*3)*300-cy+Math.sin(ts/150+k)*4)}})}
