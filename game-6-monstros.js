/* ===== monstros v2: textura 1024x1024 + malha de alta resolução, identidade por espécie ===== */
const S3=[
['quad','#f08030','#fff1d6','#ffd23a','fur',[1,.75,1.25,.6],'cone flame snout'],
['quad','#3aa0e0','#d9f1ff','#1d5fa8','spot',[1.1,.7,1,.65],'round flat bigeyes notail'],
['cater','#58c05a','#e6f7a8','#2f8f3f','band',[1,1,1,1],'antenna'],
['quad','#c93030','#ffd08a','#ff9a1f','scale',[1.05,.9,1.3,.6],'horn spikes wings flame snout'],
['octo','#3c6fe0','#cfe0ff','#8ac4ff','spot',[1,1,1,1],''],
['quad','#4fb36a','#e8f5a0','#2d7a45','stripe',[.7,.5,1.6,.5],'crest snout'],
['quad','#8a5a3c','#d9b48a','#3b2a1e','fur',[1.1,.9,1.2,.65],'round snout tusk'],
['fish','#4a80b8','#eaf3fa','#2a4a70','plain',[.8,.8,1.8,.6],''],
['quad','#5aa86a','#d9e8a0','#2f6a3a','scale',[1,.6,1.1,.45],'round shell flat'],
['fly','#8a5cd0','#f7d6ff','#ffd23a','spot',[1,1,1,1],'wings antenna'],
['quad','#f5d33a','#fff6c0','#e03a3a','plain',[.8,.9,.8,.6],'long bolt cheeks'],
['fly','#f2c93a','#3a2a10','#ffffff','band',[1,1,1,1],'wings antenna sting'],
['quad','#4a5fc0','#e8eeff','#f2e04a','fur',[.95,.8,1.4,.6],'cone bolt snout mane'],
['quad','#a8825a','#f0dcb8','#5a4020','fur',[.95,.8,1,.5],'round spikes snout'],
['quad','#8a6a4a','#d9bf9a','#4a3420','fur',[1.2,1.1,1.1,.7],'round'],
['quad','#7a5a3a','#d8b078','#c03a3a','scale',[.8,.5,1.2,.45],'six claws sting flat'],
['snake','#6a8a3a','#f2e8a0','#2a3a14','scale',[1,1,1,1],''],
['biped','#f0e060','#fff8c0','#f08a20','fur',[.9,.9,.9,.6],'beak'],
['biped','#2a3a60','#f4f8ff','#f0a030','plain',[.9,1.1,.8,.6],'beak'],
['cater','#a8c868','#f4f0c0','#5a8a2a','spot',[1,1,1,1],'shell antenna'],
['cactus','#3a9a58','#b0e0a0','#ff6aa0','stripe',[1,1,1,1],''],
['biped','#e03a3a','#fff0c0','#2a8ad0','band',[.8,1,.8,.6],'beak crest'],
['biped','#c0502a','#fff0d0','#f2c93a','fur',[.9,1,.8,.6],'beak crest'],
['quad','#e0a030','#f8e0a0','#a04a10','fur',[1.1,.9,1.3,.65],'mane round fluff'],
['quad','#2a2438','#7a2a3a','#ff6a1a','scale',[1.3,1.1,1.7,.75],'horn spikes wings flame snout'],
['quad','#a0703c','#f0dcb0','#6a4a2a','spot',[.9,.9,1.2,.55],'horn snout'],
['quad','#4a7a3a','#d8e8a0','#2a4a24','scale',[.7,.5,1.8,.6],'flat snout'],
['quad','#c9a060','#f0e0b0','#8a6a30','fur',[1,1.1,1.2,.6],'round'],
['quad','#e8c050','#fff0c0','#a05a20','spot',[.7,1.25,1.1,.5],'horn snout'],
['quad','#e8e4dc','#ffffff','#6a5a4a','fur',[.9,.8,1,.55],'horn snout'],
['quad','#7a8aa8','#d0dcf0','#e8e4d0','fur',[1.3,1.1,1.3,.75],'round tusk snout'],
['quad','#e8503a','#ffd8b0','#a02a1a','scale',[1.1,.45,1,.5],'six claws flat notail'],
['quad','#8a2a2a','#ffb070','#ffd23a','scale',[1.2,1,1.5,.7],'horn spikes snout flame'],
['fly','#5a4aa0','#c8b8ff','#ff9aff','spot',[1,1,1,1],'wings antenna'],
['quad','#f0b8d0','#ffffff','#e0608a','fur',[.7,.8,.8,.55],'long cheeks'],
['quad','#8a5a3a','#f0d0a8','#4a2a1a','fur',[.8,.9,.9,.6],'round'],
['quad','#e8e0a0','#ffffff','#f2c93a','fur',[.8,1,1.5,.55],'long mane bolt snout'],
['quad','#8a8a96','#c8c8d0','#d8d0b8','scale',[1.2,1,1.3,.65],'horn snout round'],
['cater','#d9363e','#f4f0e0','#ffffff','spot',[1,1,1,1],'shell antenna'],
['biped','#f8f8f8','#ffffff','#f08a20','plain',[.8,1.2,.8,.55],'beak'],
['cactus','#8a8a84','#c8c8c0','#5a8a4a','scale',[1,1,1,1],''],
['octo','#d8e4ff','#ffffff','#8aa0ff','plain',[1,1,1,1],''],
['fish','#ff9a3a','#fff0c0','#2a6ad0','stripe',[.7,.7,1.2,.5],''],
['quad','#f8e8ff','#ffffff','#c07aff','fur',[.8,.9,1.3,.55],'horn mane'],
['biped','#6a4a8a','#d8c0e8','#f2c93a','fur',[.9,1,.9,.7],'beak crest']];
function mkTex(R,t,i){const c=document.createElement('canvas');c.width=c.height=SET.tex;const x=c.getContext('2d'),r=rng(i*131+7),c1=R[1],c2=R[2],c3=R[3],pat=R[4];
x.scale(SET.tex/1024,SET.tex/1024);const g0=x.createLinearGradient(0,0,0,1024);g0.addColorStop(0,c1);g0.addColorStop(.62,c1);g0.addColorStop(1,c2);x.fillStyle=g0;x.fillRect(0,0,1024,1024);
if(pat=='fur'||pat=='plain'){x.lineWidth=1.5;for(let k=0;k<9000;k++){x.strokeStyle=r()<.5?'rgba(255,255,255,.14)':'rgba(0,0,0,.14)';const a=r()*1024,b=r()*1024;x.beginPath();x.moveTo(a,b);x.lineTo(a+(r()-.5)*6,b+8+r()*12);x.stroke()}}
if(pat=='stripe'){x.fillStyle=c3;x.globalAlpha=.75;for(let k=0;k<9;k++){const a=k*114+r()*20;x.beginPath();x.moveTo(a,0);for(let y=0;y<=1024;y+=64)x.lineTo(a+Math.sin(y/90+k)*18,y);for(let y=1024;y>=0;y-=64)x.lineTo(a+34+Math.sin(y/90+k)*18,y);x.fill()}x.globalAlpha=1}
if(pat=='spot'){for(let k=0;k<70;k++){const a=r()*1024,b=r()*900,s=14+r()*34;x.fillStyle=c3;x.globalAlpha=.8;x.beginPath();x.arc(a,b,s,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;x.stroke()}x.globalAlpha=1}
if(pat=='scale'){x.lineWidth=2.5;for(let y=0;y<1024;y+=34)for(let a=((y/34)%2)*17;a<1024;a+=34){x.strokeStyle='rgba(0,0,0,.28)';x.beginPath();x.arc(a,y,17,0,Math.PI);x.stroke();x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.arc(a,y,14,0,Math.PI);x.fill()}}
if(pat=='band'){x.fillStyle=c3;x.globalAlpha=.85;for(let y=60;y<1024;y+=150)x.fillRect(0,y,1024,60+r()*30);x.globalAlpha=1}
x.globalAlpha=.55;
if(t=='fogo'){for(let k=0;k<26;k++){const a=r()*1024,b=700+r()*320,h=60+r()*110,fg=x.createLinearGradient(0,b,0,b-h);fg.addColorStop(0,'#ffd23a');fg.addColorStop(1,'rgba(255,90,0,0)');x.fillStyle=fg;x.beginPath();x.moveTo(a-18,b);x.quadraticCurveTo(a-6,b-h*.6,a,b-h);x.quadraticCurveTo(a+8,b-h*.5,a+18,b);x.fill()}}
if(t=='água'){x.strokeStyle='#fff';x.lineWidth=3;for(let k=0;k<34;k++){x.beginPath();x.arc(r()*1024,r()*1024,10+r()*40,0,7);x.stroke()}}
if(t=='planta'){x.strokeStyle='#1d6a30';x.lineWidth=3;for(let k=0;k<24;k++){const a=r()*1024,b=r()*1024;x.beginPath();x.moveTo(a,b);x.lineTo(a+40,b+60);for(let j=1;j<4;j++){x.moveTo(a+j*10,b+j*15);x.lineTo(a+j*10+24,b+j*15+6);x.moveTo(a+j*10,b+j*15);x.lineTo(a+j*10-4,b+j*15+26)}x.stroke()}}
if(t=='elétrico'){x.strokeStyle='#fff7a0';x.lineWidth=5;for(let k=0;k<14;k++){let a=r()*1024,b=r()*900;x.beginPath();x.moveTo(a,b);for(let j=0;j<5;j++){a+=(r()-.5)*70;b+=22+r()*18;x.lineTo(a,b)}x.stroke()}}
if(t=='terra'){x.strokeStyle='rgba(40,25,10,.6)';x.lineWidth=3;for(let k=0;k<30;k++){let a=r()*1024,b=r()*1024;x.beginPath();x.moveTo(a,b);for(let j=0;j<4;j++){a+=(r()-.5)*50;b+=(r()-.3)*50;x.lineTo(a,b)}x.stroke()}}
x.globalAlpha=1;for(let k=0;k<3500;k++){x.fillStyle=r()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.07)';x.fillRect(r()*1024,r()*1024,2,2)}
const T0=new THREE.CanvasTexture(c);T0.anisotropy=4;return T0}
function buildMon2(m){const i=m.sp.i,R=evoRow(S3[i],m.stg||0),kind=R[0],c1=R[1],c2=R[2],c3=R[3],bw=R[5][0],bh=R[5][1],bd=R[5][2],hr=R[5][3],fg=R[6].split(' ').concat(R[0]=='quad'&&(m.stg||0)>0?[{fogo:'flame','água':'crest',planta:'spikes','elétrico':'bolt',terra:'horn'}[m.sp.t]].concat((m.stg||0)>1?['wings']:[]):[]),f=k=>fg.includes(k),G=new THREE.Group(),tx=mkTex(R,m.sp.t,i),
SM=o=>new THREE.MeshStandardMaterial(o),sk=SM({map:tx,bumpMap:tx,bumpScale:.5,roughness:.7}),s2=SM({color:c2,roughness:.7}),ac=SM({color:c3,roughness:.5}),wh=SM({color:0xffffff,roughness:.3}),dk=SM({color:0x15151c,roughness:.3}),
Sp=(r,mt,x,y,z,a=1,b=1,c=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,SET.seg,Math.round(SET.seg*.7)),mt);o.position.set(x,y,z);o.scale.set(a,b,c);G.add(o);return o},
Co=(r,h,mt,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,Math.round(SET.seg*.7)),mt);o.position.set(x,y,z);o.rotation.set(rx,0,rz);G.add(o);return o},
Cy=(r1,r2,h,mt,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,Math.max(8,Math.round(SET.seg*.6))),mt);o.position.set(x,y,z);o.rotation.set(rx,0,rz);G.add(o);return o},
face=(hx,hy,hz,H,k=1)=>[-1,1].forEach(s=>{const ex=hx+s*H*.46,ey=hy+H*.2,ez=hz+H*.76;Sp(H*.27*k,wh,ex,ey,ez);Sp(H*.17*k,ac,ex,ey,ez+H*.15*k);Sp(H*.09*k,dk,ex,ey,ez+H*.22*k);Sp(H*.04*k,wh,ex+H*.04,ey+H*.05,ez+H*.28*k)}),
wing=(p,mt,sx,sy,ox,oy,oz,rz)=>{const w=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),mt);w.scale.set(sx,sy,.05);w.position.set(ox,oy,oz);w.rotation.z=rz;p.add(w)};
G.userData.w=[];G.userData.wa='z';
if(kind=='quad'){const rx=bw*.75,ry=bh*.7,rz=bd*.8,y0=.45,by=y0+ry,H=hr*.8,hy=by+ry*.55,hz=rz*.8;
Sp(1,sk,0,by,0,rx,ry,rz);Sp(1,s2,0,by-ry*.25,rz*.2,rx*.8,ry*.75,rz*.8);Sp(H,sk,0,hy,hz,1,f('flat')?.75:1,1);
if(f('snout')){Sp(H*.55,s2,0,hy-H*.25,hz+H*.85,.8,.7,1.2);Sp(.08,dk,0,hy-H*.1,hz+H*1.7)}
face(0,hy,hz,H,f('bigeyes')?1.5:1);
if(f('crest'))for(let k=0;k<3;k++)Co(.07,.32,ac,0,hy+H*.92-k*.05,hz-.05-k*.22);
[-1,1].forEach(s=>{if(f('cone'))Co(H*.34,H*.95,sk,s*H*.6,hy+H*.95,hz-H*.1,0,-s*.25);else if(f('round'))Sp(H*.3,sk,s*H*.78,hy+H*.7,hz-H*.1);else if(f('long'))Co(H*.18,H*1.7,sk,s*H*.4,hy+H*1.4,hz-H*.1,0,-s*.2);else if(f('horn'))Co(H*.16,H*.8,ac,s*H*.5,hy+H*.95,hz-H*.2,-.4,-s*.2);
if(f('cheeks'))Sp(H*.2,SM({color:0xff4a4a}),s*H*.85,hy-H*.1,hz+H*.55);if(f('tusk'))Co(.07,.3,wh,s*H*.4,hy-H*.45,hz+H*1.4)});
const nl=f('six')?3:2,zs=nl==3?[.6,0,-.6]:[.6,-.6];for(let a=0;a<nl;a++)[-1,1].forEach(s=>{const z=rz*zs[a];Cy(.15,.12,y0+.05,sk,s*rx*.62,y0/2,z);Sp(.17,s2,s*rx*.62,.12,z+.05,1,.7,1.3)});
if(!f('notail')){const fl2=f('flame')||f('fluff'),st=f('sting'),tl=f('bolt')?[]:fl2?[.3,.36,.34,.28,.2]:st?[.14,.13,.12,.11,.1]:[.12,.1,.09,.07,.05];
tl.forEach((r,k)=>Sp(r*(f('fluff')?1.1:1),k>=3&&f('flame')?ac:sk,0,by+(st?k*k*.07+.1:k*.07),-rz-.1-k*(st?.15:.2)));const n=tl.length;
if(f('flame')){const ty=by+n*.07,tz=-rz-.1-n*.2;Co(.28,.7,SM({color:0xff7a1a,emissive:0xff5a00}),0,ty+.3,tz).userData.keepE=1;Co(.16,.45,SM({color:0xffe14d,emissive:0xffc800}),0,ty+.22,tz).userData.keepE=1}
if(st)Co(.09,.35,dk,0,by+n*n*.07,-rz-.1-n*.15,.5,0);
if(f('bolt'))for(let k=0;k<4;k++){const o=new THREE.Mesh(new THREE.BoxGeometry(.12,.5,.08),SM({color:0xffe14d,emissive:0x998000}));o.position.set(k%2?.18:-.18,by+.1+k*.3,-rz-.2);o.rotation.z=k%2?.6:-.6;o.userData.keepE=1;G.add(o)}}
if(f('spikes'))for(let k=0;k<7;k++){const z=rz*(.65-k*.2),y=by+ry*Math.sqrt(Math.max(0,1-(z/rz)**2));Co(.1,.35,ac,0,y+.1,z)}
if(f('mane'))for(let k=0;k<12;k++){const a=k/12*6.283;Sp(H*.38,ac,Math.sin(a)*H,hy+Math.cos(a)*H,hz-.25)}
if(f('shell'))Sp(1,ac,0,by+ry*.45,-.05,rx*1.08,ry*.95,rz*1.08);
if(f('claws')&&(f('sting')||f('six')))[-1,1].forEach(s=>{Cy(.1,.1,.6,sk,s*.55,y0+.3,rz+.2,1.3);Sp(.28,sk,s*.6,y0+.35,rz+.55,1,.6,1.4);Co(.12,.35,ac,s*.6,y0+.35,rz+.95,1.57,0)});
if(f('wings')){const wm=SM({map:tx,roughness:.7,side:THREE.DoubleSide});[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*rx*.6,by+ry*.7,-.05);G.add(p);wing(p,wm,.85,.55,s*.8,.2,0,s*.35);G.userData.w.push(p)})}}
else if(kind=='biped'){const rx=bw*.7,ry=bh*.75,rz=bd*.6,y0=.5,by=y0+ry,H=hr*.8,hy=by+ry+H*.55;
Sp(1,sk,0,by,0,rx,ry,rz);Sp(1,s2,0,by-.05,rz*.45,rx*.78,ry*.8,rz*.6);Sp(H,sk,0,hy,.1);face(0,hy,.1,H);
if(f('beak'))Co(H*.3,H*.9,ac,0,hy-H*.15,.1+H*1.2,1.57,0);
if(f('crest'))for(let k=0;k<3;k++)Co(.09,.4,ac,0,hy+H*.95,.1-k*.15,-.3,0);
[-1,1].forEach(s=>{Cy(.08,.07,y0,ac,s*rx*.4,y0/2,.05);Sp(.2,ac,s*rx*.4,.05,.15,1,.3,1.5);const p=new THREE.Group();p.position.set(s*rx*.95,by+ry*.3,0);G.add(p);const w=new THREE.Mesh(new THREE.SphereGeometry(1,28,16),sk);w.scale.set(.1,.7,.35);w.position.set(s*.1,-.35,0);p.add(w);G.userData.w.push(p)});
Co(.2,.5,sk,0,by-ry*.4,-rz-.1,-1.9,0)}
else if(kind=='fish'){const ry=bh*.65,rz=bd*.8,rx=bw*.65,by=.9;
Sp(1,sk,0,by,0,rx,ry,rz);Sp(1,s2,0,by-ry*.35,.25,rx*.85,ry*.7,rz*.85);face(0,by+ry*.1,rz*.7-.3,.55,.9);
Co(.35,.8,sk,0,by+ry+.3,0);[-1,1].forEach(s=>Co(.18,.7,sk,s*rx*.8,by-.2,.3,0,s*1.2));
Co(.28,.9,sk,0,by+.35,-rz-.35,-.9,0);Co(.22,.7,sk,0,by-.25,-rz-.25,-2.3,0);
for(let k=0;k<6;k++)Co(.04,.14,wh,(k-2.5)*.12,by-.2,rz*.92,Math.PI,0)}
else if(kind=='snake'){const pts=[];for(let k=0;k<18;k++){const t=k/17;pts.push([Math.sin(t*5.5)*.8,.3+Math.max(0,.9-t*6),1-t*2.6])}
pts.forEach((p,k)=>Sp(.36*(1-.75*k/17),sk,p[0],p[1],p[2],1,.9,1.2));const h0=pts[0];Sp(.42,sk,h0[0],h0[1]+.15,h0[2]+.1,1,.85,1.2);face(h0[0],h0[1]+.15,h0[2]+.1,.42);Co(.03,.25,SM({color:0xd02a2a}),h0[0],h0[1]+.1,h0[2]+.7,1.57,0)}
else if(kind=='octo'){Sp(1,sk,0,1.5,0,.95,1.05,.95);face(0,1.5,0,.95,.9);
for(let k=0;k<8;k++){const a=k*Math.PI/4;for(let j=0;j<7;j++){const r=.42+j*.2,y=.8-j*.1+Math.sin(j*1.2+k)*.06;Sp(.2*(1-j*.11),sk,Math.sin(a)*r,Math.max(.12,y),Math.cos(a)*r)}}}
else if(kind=='cater'){const sn=f('shell'),n=sn?3:5;for(let k=0;k<n;k++){const r=sn?.5-k*.05:.55-k*.04;Sp(r,sk,0,r*(sn?.8:1)+.12,-k*(sn?.5:.55),1,sn?.8:1,1)}
const H=.5,hz=.35,hy=sn?.75:.85;Sp(H,sk,0,hy,hz);face(0,hy,hz,H,sn?.6:1);
[-1,1].forEach(s=>{Cy(.03,.03,.5,dk,s*.2,hy+H+.2,hz-.1,0,-s*.3);Sp(.07,ac,s*.28,hy+H+.45,hz-.1)});
if(sn){Sp(.8,ac,0,1.0,-.9);[.62,.4,.2].forEach(r=>[-1,1].forEach(s=>{const o=new THREE.Mesh(new THREE.TorusGeometry(r,.05,10,40),dk);o.rotation.y=Math.PI/2;o.position.set(s*Math.sqrt(.64-r*r),1.0,-.9);G.add(o)}))}}
else if(kind=='cactus'){Sp(.9,ac,0,.15,0,1,.35,1);Cy(.55,.6,1.7,sk,0,1.0,0);Sp(.55,sk,0,1.85,0,1,.6,1);
[-1,1].forEach((s,j)=>{Cy(.17,.17,.55,sk,s*.75,1.05+j*.2,0,0,1.57);Cy(.17,.17,.6,sk,s*1.0,1.35+j*.2,0);Sp(.17,sk,s*1.0,1.68+j*.2,0)});
face(0,1.25,.1,.62);Sp(.18,SM({color:0xff6aa0}),0,2.25,0);for(let k=0;k<5;k++)Sp(.12,SM({color:0xff9ac0}),Math.cos(k*1.256)*.22,2.25,Math.sin(k*1.256)*.22);
for(let k=0;k<26;k++){const a=k*2.4;Co(.025,.14,wh,Math.sin(a)*.56,.5+(k*.05)%1.2,Math.cos(a)*.56)}}
else if(kind=='fly'){const bee=f('sting');G.userData.wa='y';
Sp(1,sk,0,.9,-.4,.42,.4,.9);Sp(.38,s2,0,.95,.35);Sp(.34,sk,0,1.0,.78);face(0,1.0,.78,.34);
[-1,1].forEach(s=>{Cy(.02,.02,.5,dk,s*.12,1.45,.85,0,-s*.3);Sp(.06,ac,s*.2,1.7,.85)});
if(bee)Co(.07,.3,dk,0,.85,-1.35,-1.57,0);
const wm=bee?SM({color:0xffffff,transparent:true,opacity:.6,side:THREE.DoubleSide}):SM({map:tx,roughness:.6,side:THREE.DoubleSide});
[-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(s*.2,1.15,.1);G.add(p);wing(p,wm,.95,.8,s*.95,.2,0,s*.2);wing(p,wm,.6,.5,s*.75,-.35,-.1,-s*.3);G.userData.w.push(p)})}
const bx=new THREE.Box3().setFromObject(G),sz=new THREE.Vector3();bx.getSize(sz);
G.userData.sc=Math.min(1.7,2.3/Math.max(sz.y*1.1,sz.x*.85,sz.z*.85,.5))*(.8+m.sp.hp/190)*(m.sp.hp>100?1.5:1)*[1,1.12,1.26][m.stg||0];
const sg=m.stg||0;if(sg>=1){const nn=sg==1?3:6,top=bx.max.y;for(let k=0;k<nn;k++)Co(.08+sg*.03,.28+sg*.14,ac,0,top*(k%2?.9:.96),(k/(nn-1)-.5)*sz.z*.5)}
if(sg==2){const au=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.MeshBasicMaterial({color:c3,transparent:true,opacity:.13}));au.position.y=(bx.min.y+bx.max.y)/2;au.scale.set(sz.x*.62,sz.y*.62,sz.z*.62);G.add(au);const rg=new THREE.Mesh(new THREE.TorusGeometry(Math.max(sz.x,sz.z)*.55,.05,8,40),new THREE.MeshBasicMaterial({color:c3,transparent:true,opacity:.7}));rg.rotation.x=Math.PI/2;rg.position.y=.06;G.add(rg)}
const sh=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28})),sr=Math.max(sz.x,sz.z)*.5;sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.scale.set(sr,sr,1);G.add(sh);return G}
const hx3=h=>parseInt(h.slice(1),16);
function buildTrainer(){const G=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c}),S=(g,m,x,y,z,p=G)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
S(new THREE.BoxGeometry(.22,.6,.22),L(hx3(card.ap.pantsC)),-.15,.3,0);S(new THREE.BoxGeometry(.22,.6,.22),L(hx3(card.ap.pantsC)),.15,.3,0);S(new THREE.BoxGeometry(.6,.7,.34),L(hx3(card.ap.shirtC)),0,.95,0);S(new THREE.SphereGeometry(.3,16,12),L(hx3(card.ap.skin)),0,1.55,0);
S(new THREE.SphereGeometry(.32,16,10,0,Math.PI*2,0,Math.PI/2),L(hx3(card.ap.cap?card.ap.capC:card.ap.hairC)),0,1.6,0);if(card.ap.cap==1||card.ap.cap==2)S(new THREE.BoxGeometry(.4,.05,.3),L(hx3(card.ap.capC)),0,1.6,.28);S(new THREE.BoxGeometry(.16,.55,.16),L(hx3(card.ap.shirtC)),-.38,.98,0);
const arm=new THREE.Group();arm.position.set(.38,1.2,0);G.add(arm);S(new THREE.BoxGeometry(.16,.55,.16),L(hx3(card.ap.shirtC)),0,-.2,0,arm);S(new THREE.SphereGeometry(.1,8,6),L(hx3(card.ap.skin)),0,-.5,0,arm);
G.position.set(-3.3,0,2.4);G.rotation.y=2.4;G.userData.arm=arm;return G}
function buildBall(){const G=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});G.add(new THREE.Mesh(new THREE.SphereGeometry(.2,16,10,0,Math.PI*2,0,Math.PI/2),L(0xe0393e)));G.add(new THREE.Mesh(new THREE.SphereGeometry(.2,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2),L(0xffffff)));
const bd=new THREE.Mesh(new THREE.TorusGeometry(.2,.02,6,20),L(0x111111));bd.rotation.x=Math.PI/2;G.add(bd);const bn=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),L(0xffffff));bn.position.set(0,0,.2);G.add(bn);return G}
function init3d(){const ar=$('arena'),rd=new THREE.WebGLRenderer({antialias:SET.aa});rd.setPixelRatio(Math.min(window.devicePixelRatio||1,SET.pr));rd.domElement.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:0';ar.prepend(rd.domElement);
const sc=new THREE.Scene();sc.background=new THREE.Color(0x8fd3ff);sc.fog=new THREE.Fog(0x8fd3ff,14,36);sc.add(new THREE.HemisphereLight(0xdff2ff,0x6fbf6f,.75));const dl=new THREE.DirectionalLight(0xffffff,.85);dl.position.set(3,6,4);sc.add(dl);
const L=c=>new THREE.MeshLambertMaterial({color:c}),gr=new THREE.Mesh(new THREE.PlaneGeometry(90,90),L(0x5bb45c));gr.rotation.x=-Math.PI/2;sc.add(gr);
[BP.me,BP.foe].forEach(p=>{const pl=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.6,.12,32),L(0x7fd36a));pl.position.set(p[0],.04,p[2]);sc.add(pl)});
for(let k=0;k<9;k++){const x=-14+k*3.5+Math.sin(k*5)*1.2,z=-8-(k%3)*2.5,tr=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,1,8),L(0x7a4b2a));tr.position.set(x,.5,z);sc.add(tr);const lf=new THREE.Mesh(new THREE.ConeGeometry(1,2.6,10),L(0x2f9e4a));lf.position.set(x,2.1,z);sc.add(lf)}
for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:0xffffff}));c.scale.set(2.6,.8,1);c.position.set(-9+k*6,7,-14);sc.add(c)}
const tr=buildTrainer(),ball=buildBall();ball.visible=false;sc.add(tr,ball);TH={rd,sc,cam:new THREE.PerspectiveCamera(40,1,.1,80),tr,ball,w:0,h:0};ar.classList.add('t3')}
function reset3d(){if(TH){[A3.me,A3.foe].forEach(o=>{if(o){TH.sc.remove(o);o.traverse(q=>{if(q.geometry)q.geometry.dispose();if(q.material){if(q.material.map)q.material.map.dispose();q.material.dispose()}})}});TH.ball.visible=false;TH.ball.scale.setScalar(1);TH.sc.remove(TH.tr);TH.tr=buildTrainer();TH.sc.add(TH.tr)}A3={};an={};bt=null;fleeN=0}
function sync3d(){if(typeof THREE=='undefined'||TH===false||!SET.td)return;if(!TH){try{init3d()}catch(e){TH=false;return}}
const me=lead();for(const[s,m]of[['me',me],['foe',foe]]){if(A3[s+'M']!==m){if(A3[s])TH.sc.remove(A3[s]);const g=buildMon2(m);TH.sc.add(g);A3[s]=g;A3[s+'M']=m;an[s]={k:'enter',t:now3(),d:.5}}}
if(!run3){run3=true;requestAnimationFrame(loop3)}}
function a3(id,cls){const s=id=='meEm'?'me':'foe',m={atkme:['atk',.45],atkfoe:['atk',.45],hit:['hit',.4],faint:['faint',.7],enter:['enter',.5]}[cls];if(m&&TH)an[s]={k:m[0],t:now3(),d:m[1]}}
function throw3d(w,ok){bt={t0:now3(),w,ok};return wait((.8+.35+.3+w*.6+.7)*1000)}
function loop3(){if(!inB||!TH){run3=false;return}requestAnimationFrame(loop3);const t=now3(),ar=$('arena'),w=ar.clientWidth,h=ar.clientHeight;
if(w&&(TH.w!==w||TH.h!==h)){TH.w=w;TH.h=h;TH.rd.setSize(w,h,false);TH.cam.aspect=w/h;TH.cam.updateProjectionMatrix();TH.cam.position.set(0,3,8.6+(1.5-Math.min(1.5,w/h))*6);TH.cam.lookAt(0,.9,-.3)}
let fk=1;const b=TH.ball,T3=TH.tr,arm=T3.userData.arm;T3.position.y=Math.sin(t*2)*.02;arm.rotation.x=0;
if(bt){const e=t-bt.t0,F=.8,A=.35,D=.3,Wd=bt.w*.6,hd=[-3.3,1.5,2.4],g=BP.foe;b.visible=true;arm.rotation.x=e<.3?-e/.3*2.6:e<.6?-2.6+(e-.3)/.3*2.6:0;
if(e<F){const p=e/F;b.position.set(hd[0]+(g[0]-hd[0])*p,hd[1]+(1.2-hd[1])*p+Math.sin(p*Math.PI)*1.6,hd[2]+(g[2]-hd[2])*p);b.rotation.set(p*12,0,0)}
else if(e<F+A){fk=1-(e-F)/A;b.position.set(g[0],1.2,g[2]);b.rotation.set(0,0,0)}
else{fk=0;const p=Math.min(1,(e-F-A)/D),wd=e-F-A-D;b.position.set(g[0],1.2-p,g[2]);b.rotation.set(0,0,wd>0&&wd<Wd?Math.sin(wd/.6*Math.PI*2)*.5:0);
if(wd>Wd+.1){if(bt.ok)b.scale.setScalar(1+.15*Math.sin(e*14));else{bt=null;b.visible=false;fk=1;an.foe={k:'enter',t:t,d:.5}}}}}
for(const s of['me','foe']){const g=A3[s];if(!g)continue;const bp=BP[s],a=an[s];let p=a?(t-a.t)/a.d:0,x=bp[0],y=bp[1]+Math.sin(t*2+(s=='me'?0:1.7))*.04,z=bp[2],k=1,rz=0,fl=0;
if(a){if(p>=1&&a.k!='faint')an[s]=null;else{p=Math.min(1,p);
if(a.k=='atk'){const dr=s=='me'?[1,-.77]:[-1,.77],d=Math.sin(p*Math.PI)*1.7;x+=dr[0]*d;z+=dr[1]*d;y+=Math.sin(p*Math.PI)*.4}
if(a.k=='hit'){x+=Math.sin(p*40)*.14*(1-p);fl=1-p}
if(a.k=='faint'){rz=p*1.5*(s=='me'?-1:1);y-=p*.35;k=1-p*.5}
if(a.k=='enter')k=p<.7?p/.7*1.15:1.15-(p-.7)/.3*.15}}
if(s=='foe')k*=fk;g.position.set(x,y,z);g.rotation.set(0,bp[3],rz);g.scale.setScalar(g.userData.sc*Math.max(k,.0001));
(g.userData.w||[]).forEach((w,j)=>{w.rotation[g.userData.wa]=(j?-1:1)*(Math.sin(t*9)*.4+.25)});
g.traverse(o=>{if(o.material&&o.material.emissive&&!o.userData.keepE)o.material.emissive.setRGB(fl*.8,fl*.1,fl*.1)})}
TH.rd.render(TH.sc,TH.cam)}
let inside=false,fl=1,sLock=false,hLock=false,healT=0,outP={x:0,y:0};
const IW=12,IH=9,HEAL=3.6,FN=['Porão','Térreo','2º andar','Sótão'];
const FL=[['############','#XX.....CXX#','#X........X#','#..........#','#...XX.....#','#...XX.....#','#..........#','#.U........#','############'],
['############','#KK......KK#','#.....TT...#','#.....HH...#','#..RRRRRR..#','#..RRRRRR..#','#D.......U.#','#..........#','#####EE#####'],
['############','#BB..KK..BB#','#BB......BB#','#..........#','#..RRRRRR..#','#..RRRRRR..#','#..........#','#D........U#','############'],
['############','#XX..KK..CX#','#X.........#','#..........#','#...XXX....#','#..........#','#X.........#','#.D.......X#','############']];
T.wood=mk(128,128,7,(x,w,h,r)=>{for(let i=0;i<4;i++){x.fillStyle=i%2?'#b0804f':'#c19564';x.fillRect(0,i*32,w,32);x.fillStyle='#7a5232';x.fillRect(0,i*32,w,2)}x.strokeStyle='rgba(90,55,30,.25)';x.lineWidth=1.5;for(let i=0;i<40;i++){const a=r()*w,b=r()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+10+r()*30,b);x.stroke()}});
T.stonef=mk(128,128,8,(x,w,h,r)=>{x.fillStyle='#4f535c';x.fillRect(0,0,w,h);for(let i=0;i<2;i++)for(let j=0;j<2;j++){x.fillStyle=pick(r,['#6c707a','#656974','#737782']);x.fillRect(j*64+2,i*64+2,60,60)}});
T.wallp=mk(128,128,9,(x,w,h,r)=>{x.fillStyle='#e8dab9';x.fillRect(0,0,w,h);x.fillStyle='#dccba4';for(let i=0;i<8;i++)x.fillRect(i*16,0,8,h);x.fillStyle='#8a5a36';x.fillRect(0,100,w,28);x.fillStyle='#6e4527';x.fillRect(0,100,w,4)});
T.brick=mk(128,128,10,(x,w,h,r)=>{x.fillStyle='#34373f';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=pick(r,['#555963','#4c505a','#5d616c']);x.fillRect(j*44-(i%2)*22+2,i*32+2,40,28)}});
FN[4]='Casa de vizinho';FL[4]=['############','#KK...BB..K#','#.....BB...#','#..........#','#..RRRR....#','#..RRRR....#','#..........#','#..........#','#####EE#####'];
FN[6]='Loja de Roupas';FL[6]=['############','#KK..KK..KK#','#..........#','#....MM....#','#..RRRRRR..#','#..RRRRRR..#','#..........#','#..........#','#####EE#####'];let mLock=false,sLockM=false;
FN[5]='Hospital de Monstros';FL[5]=['############','#KK......KK#','#.....TT...#','#.SS..HH...#','#..RRRRRR..#','#..RRRRRR..#','#..........#','#..........#','#####EE#####'];
const ich=(x,y)=>{const c=Math.floor(x/TS),r=Math.floor(y/TS);return(r<0||c<0||r>=IH||c>=IW)?'#':FL[fl][r][c]};
const isol=(x,y)=>'#TBKCX'.includes(ich(x,y));
function enterHouse(i=0){sfx('door');const h=HS[i];curH=i;outP={x:(h[0]+1)*TS,y:(h[1]+2)*TS+95};inside=true;fl=i?(h[2]==2?6:h[2]?5:4):1;P.x=6*TS;P.y=7*TS+32;P.dir=0;P.mov=false;sLock=false;hLock=false;toast('🏠 '+FN[fl])}
function exitHouse(){sfx('door');inside=false;P.x=outP.x;P.y=outP.y;P.mov=false}
function startHeal(){if(team.every(m=>m.hp>=m.max)&&balls>=5){toast('💚 Seu time já está saudável!');return}healT=HEAL;sfx('heal');P.dir=0;P.mov=false;toast('✨ Curando seu time...')}
function finishHeal(){team.forEach(m=>{m.hp=m.max;m.pp=null;m.st=null});card.heal=(card.heal||0)+1;setTimeout(qCheck,50);balls=Math.max(balls,5);ui();save();toast('💚 Time curado e bolas repostas!')}
function openChest(){sfx('pick');if(fl==0){inv.uva+=3;inv.banana+=3;coins+=100;toast('📦 Baú: 🍇x3 🍌x3 🪙100')}else{balls+=6;inv.maca+=5;coins+=150;toast('📦 Baú: 🔴x6 🍎x5 🪙150')}ui();save()}
function inUpdate(){const c=ich(P.x,P.y);
if(c=='E'){exitHouse();return}
if(c=='U'||c=='D'){if(!sLock){fl+=c=='U'?1:-1;const t=c=='U'?'D':'U';
outer:for(let r=0;r<IH;r++)for(let q=0;q<IW;q++)if(FL[fl][r][q]==t){P.x=q*TS+32;P.y=r*TS+32;break outer}
sLock=true;sfx('stairs');toast((c=='U'?'⬆️ ':'⬇️ ')+FN[fl])}}else sLock=false;
if(fl==4&&!card.ch['h'+curH]&&Math.hypot(P.x-6*TS,P.y-4*TS)<80){card.ch['h'+curH]=1;const k=['maca','banana','uva'][Math.floor(Math.random()*3)];inv[k]+=2;balls++;toast('🏡 Morador: Leve isto! +2 '+FR.find(f=>f.k==k).e+' +1 🔴');ui();save()}
if(c=='M'){if(!mLock){mLock=true;openP('shop')}}else mLock=false;
if(c=='S'){if(!sLockM){sLockM=true;openP('mkt')}}else sLockM=false;
if(c=='H'){if(!hLock){hLock=true;startHeal()}}else hLock=false;
for(let r=0;r<IH;r++)for(let q=0;q<IW;q++)if(FL[fl][r][q]=='C'){const k=fl+'_'+q;if(!card.ch[k]&&Math.hypot(P.x-(q*TS+32),P.y-(r*TS+32))<56){card.ch[k]=1;openChest()}}}
function table(px,py,ts){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(px+TS,py+TS-4,TS+6,10,0,0,7);g.fill();g.fillStyle='#6e4527';g.fillRect(px+8,py+30,10,34);g.fillRect(px+TS*2-18,py+30,10,34);g.fillStyle='#a8692f';g.beginPath();g.roundRect(px+2,py+8,TS*2-4,30,8);g.fill();g.fillStyle='#d9363e';g.fillRect(px+10,py+14,TS*2-20,14);
for(let i=0;i<6;i++){g.fillStyle='#fff';g.beginPath();g.arc(px+22+i*17,py+21,5,0,7);g.fill();g.fillStyle=healT>0&&((ts/150|0)+i)%2?'#6ef3a0':'#5c1a1a';g.beginPath();g.arc(px+22+i*17,py+21,2.6,0,7);g.fill()}}
function renderIn(ts){const ar=Math.max(.5,Math.min(2.6,(cv.clientWidth/cv.clientHeight)||1)),W=Math.round(ar>=1?VP*ar:VP),H=Math.round(ar>=1?VP:VP/ar);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;g.imageSmoothingQuality='high'}
g.fillStyle='#14161b';g.fillRect(0,0,W,H);g.textBaseline='alphabetic';const s=Math.min(W/(IW*TS+60),H/(IH*TS+60)),th=fl==0;
g.save();g.translate((W-IW*TS*s)/2,(H-IH*TS*s)/2);g.scale(s,s);
for(let r=0;r<IH;r++)for(let q=0;q<IW;q++){const c=FL[fl][r][q],px=q*TS,py=r*TS;
g.drawImage(c=='#'?(th?T.brick:T.wallp):(th?T.stonef:T.wood),px,py,TS,TS);
if(c=='#'&&r==0&&!th&&(q==3||q==8)){g.fillStyle='#8fd3ff';g.fillRect(px+12,py+10,40,40);g.strokeStyle='#6e4527';g.lineWidth=4;g.strokeRect(px+12,py+10,40,40)}
if(c=='R'){g.fillStyle='#a8433f';g.fillRect(px+2,py+2,TS-4,TS-4);g.strokeStyle='#e6c27a';g.lineWidth=3;g.strokeRect(px+8,py+8,TS-16,TS-16)}
if(c=='U'||c=='D'){g.fillStyle='#4a4036';g.fillRect(px+4,py+4,TS-8,TS-8);g.fillStyle='#8a7a66';for(let i=0;i<5;i++)g.fillRect(px+8,py+8+i*10,TS-16,6);g.fillStyle='#fff';g.font='bold 26px system-ui';g.textAlign='center';g.fillText(c=='U'?'▲':'▼',px+32,py+42)}
if(c=='E'){g.fillStyle='#7a4b2a';g.fillRect(px,py,TS,TS);g.fillStyle='#f2c14e';g.fillRect(px+(q==5?52:6),py+30,6,6)}
if(c=='S'){g.fillStyle='rgba(255,210,80,'+(.25+.25*(.5+.5*Math.sin(ts/300)))+')';g.beginPath();g.arc(px+32,py+32,24,0,7);g.fill();g.fillStyle='#fff';g.font='24px serif';g.textAlign='center';g.fillText('🛍️',px+32,py+40)}
if(c=='M'){g.fillStyle='rgba(255,120,200,'+(.25+.25*(.5+.5*Math.sin(ts/300)))+')';g.beginPath();g.arc(px+32,py+32,24,0,7);g.fill();g.fillStyle='#fff';g.font='24px serif';g.textAlign='center';g.fillText('👕',px+32,py+40)}
if(c=='H'){g.fillStyle='rgba(120,255,170,'+(.2+.25*(.5+.5*Math.sin(ts/300)))+')';g.beginPath();g.arc(px+32,py+32,22,0,7);g.fill()}
if(c=='K'){g.fillStyle='#6e4527';g.fillRect(px+2,py+2,TS-4,TS-4);for(let i=0;i<3;i++)for(let j=0;j<6;j++){g.fillStyle=['#d9363e','#2d5f8b','#f2c14e','#3aa655','#8a4fbf'][(i*3+j)%5];g.fillRect(px+6+j*9,py+8+i*18,7,14)}}
if(c=='X'){g.fillStyle='#9a6a3c';g.fillRect(px+4,py+4,TS-8,TS-8);g.strokeStyle='#5e3b1e';g.lineWidth=3;g.strokeRect(px+4,py+4,TS-8,TS-8);g.beginPath();g.moveTo(px+4,py+4);g.lineTo(px+TS-4,py+TS-4);g.moveTo(px+TS-4,py+4);g.lineTo(px+4,py+TS-4);g.stroke()}
if(c=='C'){const o=card.ch[fl+'_'+q];g.fillStyle=o?'#6e4527':'#a8692f';g.fillRect(px+6,py+16,TS-12,TS-26);g.fillStyle=o?'#222':'#f2c14e';g.fillRect(px+TS/2-5,py+22,10,12)}
if(c=='B'&&FL[fl][r][q-1]!='B'&&FL[fl][r-1][q]!='B'){g.fillStyle='#7a4b2a';g.fillRect(px+2,py+2,TS*2-4,TS*2-4);g.fillStyle='#f4f1e8';g.fillRect(px+8,py+8,TS*2-16,TS*2-16);g.fillStyle='#5aa0d8';g.fillRect(px+8,py+TS,TS*2-16,TS-8);g.fillStyle='#fff';g.fillRect(px+14,py+12,TS-8,24)}
if(c=='T'&&FL[fl][r][q-1]!='T')table(px,py,ts)}
if(fl==6){[[2,2],[9,2],[6,6]].forEach((q,k)=>drawChar(g,q[0]*TS+32,q[1]*TS+44,2,0,false,MQ[k],1));g.font='38px serif';g.textAlign='center';g.fillText('🧑‍💼',3*TS+32,5*TS+12)}
if(fl==5){g.fillStyle='#a8692f';g.fillRect(2*TS+4,2*TS+62,2*TS-8,14);g.fillStyle='#d9363e';g.fillRect(2*TS,2*TS-6,2*TS,16);g.fillStyle='#fff';g.font='bold 12px system-ui';g.textAlign='center';g.fillText('MERCADO',3*TS,2*TS+6);g.font='38px serif';g.fillText('🧑‍🌾',3*TS,2*TS+56)}
if(fl==5){g.font='38px serif';g.textAlign='center';g.fillText('👩‍⚕️',5*TS,2*TS+52)}if(fl==4){g.font='38px serif';g.textAlign='center';g.fillText(['🧓','👵','🧑‍🌾','👨‍🍳','🧙','👩‍🌾'][curH%6],6*TS,4*TS+12)}person(P.x,P.y,P.dir,P.t,P.mov);
if(fl==0||fl==3){g.fillStyle='rgba(10,10,40,.25)';g.fillRect(0,0,IW*TS,IH*TS)}
if(healT>0){const e=HEAL-healT,cx0=7*TS,cy0=2*TS+21,gl=Math.min(1,e/.6)*(e>2.9?Math.max(0,1-(e-2.9)/.7):1),gr=g.createRadialGradient(cx0,cy0,10,cx0,cy0,130);
gr.addColorStop(0,'rgba(140,255,190,'+.7*gl+')');gr.addColorStop(1,'rgba(140,255,190,0)');g.fillStyle=gr;g.fillRect(cx0-140,cy0-140,280,280);g.textAlign='center';
team.slice(0,6).forEach((m,i)=>{const p=Math.max(0,Math.min(1,(e-i*.12)/.5)),sx=406+i*17,sy=cy0-8;g.font='16px serif';
if(p>0)g.fillText('🔴',P.x+(sx-P.x)*p,P.y-44+(sy-P.y+44)*p-Math.sin(p*Math.PI)*50);
if(e>2.7){const u=e-2.7;g.globalAlpha=Math.max(0,1-u/.9);g.font='24px serif';g.fillText(m.sp.e,sx,cy0-20-u*40);g.globalAlpha=1}});
g.font='18px serif';for(let k=0;k<10;k++){g.globalAlpha=.8;g.fillText(k%2?'✨':'💚',cx0+Math.sin(k*2.1+e*2)*60,cy0-((e*55+k*21)%90))}g.globalAlpha=1}
g.restore();g.font='bold 24px system-ui';g.textAlign='center';g.fillStyle='#fff';g.fillText('🏠 '+FN[fl],W/2,H-16)}
const FR=[{k:"maca",e:"🍎",n:"Maçã",h:20},{k:"banana",e:"🍌",n:"Banana",h:35},{k:"uva",e:"🍇",n:"Uva",h:50},{k:"rev",e:"💊",n:"Reviver",h:0}];
let inv={maca:0,banana:0,uva:0,rev:0,sb:0,ub:0},pan=false,selF=null,running=false;
let card={name:"Caçador",id:"CM-"+(10000+Math.floor(Math.random()*89999)),cap:0,win:0,lose:0,fruit:0,since:Date.now()};
try{Object.assign(card,JSON.parse(localStorage.getItem("cm2id"))||{})}catch(e){}card.ch=card.ch||{};card.ap=Object.assign({skin:'#f4c9a0',hair:0,hairC:'#3a2414',cap:1,capC:'#c62828',shirt:0,shirtC:'#e8453c',pants:0,pantsC:'#2b3a67',shoeC:'#222222'},card.ap);card.sl=card.sl||{};card.bv=card.bv||[0];card.q=card.q||{s:0,b:null};if(!card.q.b)qBase();card.dx=card.dx||{};card.dxr=card.dxr||0;card.oc=card.oc||{};
const fruits=[];for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){if(world[y][x]==0&&hash(x,y,9)<.03&&Math.hypot(x-20,y-20)>3)fruits.push({x:x*TS+TS/2,y:y*TS+TS/2+8,t:Math.floor(hash(x,y,11)*3),cd:0})}
const rb=$("runb");rb.onpointerdown=e=>{running=true;rb.setPointerCapture(e.pointerId);rb.classList.add("on")};rb.onpointerup=rb.onpointercancel=()=>{running=false;rb.classList.remove("on")};rb.oncontextmenu=e=>e.preventDefault();
function openP(id){if(inB||lock||!playing||flash>0)return;sfx('open');pan=true;$("inv").hidden=$("idc").hidden=$("adm").hidden=$("shop").hidden=$("mus").hidden=$("dlg").hidden=$("qst").hidden=$("set").hidden=$("dex").hidden=$("mkt").hidden=true;$("wrap").hidden=$("ctl").hidden=$("hint").hidden=true;$(id).hidden=false;if(id=="inv")drawInv();else if(id=="adm")drawAdm();else if(id=="shop"){card.shopn=(card.shopn||0)+1;setTimeout(qCheck,50);drawShop()}else if(id=="mus")drawMus();else if(id=="dlg")drawDlg();else if(id=="qst")drawQst();else if(id=="set")drawSet();else if(id=="dex")drawDex();else if(id=="mkt")drawMkt();else drawCard()}
function closeP(){sfx('close');if(!$("idc").hidden)card.name=$("cName").value.trim()||"Caçador";pan=false;selF=null;$("inv").hidden=$("idc").hidden=$("adm").hidden=$("shop").hidden=$("mus").hidden=$("dlg").hidden=$("qst").hidden=$("set").hidden=$("dex").hidden=$("mkt").hidden=true;$("wrap").hidden=$("ctl").hidden=$("hint").hidden=false;ui();save()}
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeP);
$("invb").onclick=()=>openP("inv");$("idb").onclick=()=>openP("idc");
function drawInv(msg){$("invItems").innerHTML=`<button disabled>🪙 ${coins}</button><button disabled>🔴 x${balls}</button><button disabled>🔵 x${inv.sb||0}</button><button disabled>🟡 x${inv.ub||0}</button>`+FR.map(f=>`<button data-f="${f.k}" class="${selF==f.k?"sel":""}" ${inv[f.k]?"":"disabled"}>${f.e} ${f.n} x${inv[f.k]}<small>${f.h?'+'+f.h+' HP':'reviver'}</small></button>`).join("");
$("invTeam").innerHTML=selF?team.map((m,i)=>`<button data-m="${i}">${m.sp.e} ${m.sp.n} Nv${m.lvl} · ${m.hp}/${m.max}</button>`).join(""):"";
$("invHint").textContent=msg||(selF?"Escolha quem vai comer:":"Frutas curam seus monstros. Toque numa fruta e depois no monstro.")}
$("invItems").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;selF=selF==b.dataset.f?null:b.dataset.f;drawInv()};
$("invTeam").onclick=e=>{const b=e.target.closest("[data-m]");if(!b||!selF)return;const m=team[+b.dataset.m],f=FR.find(x=>x.k==selF);if(!inv[f.k])return;
if(f.k=="rev"){if(m.hp>0)return drawInv(m.sp.n+" não está desmaiado");m.hp=Math.ceil(m.max/2);m.st=null;inv.rev--;if(!inv.rev)selF=null;save();return drawInv(m.sp.n+" foi revivido!")}if(m.hp<=0)return drawInv(m.sp.n+" desmaiou: cure na casa 🏠");if(m.hp>=m.max)return drawInv(m.sp.n+" já está com a vida cheia");
m.hp=Math.min(m.max,m.hp+f.h);inv[f.k]--;if(!inv[f.k])selF=null;drawInv(m.sp.n+" comeu "+f.e+" e recuperou HP!");save()};
function drawCard(){const sc=card.cap*3+card.win,RK=[[0,"Iniciante"],[6,"Bronze"],[18,"Prata"],[40,"Ouro"],[80,"Mestre"]];let rk="Iniciante";RK.forEach(r=>{if(sc>=r[0])rk=r[1]});
const best=team.reduce((a,m)=>Math.max(a,m.lvl),0);
$("cRank").textContent="⭐ "+rk;$("cName").value=card.name;$("cId").textContent="ID "+card.id;$("cSince").textContent="Desde "+new Date(card.since).toLocaleDateString("pt-BR");
$("cStats").innerHTML=[["Capturados",card.cap],["Vitórias",card.win],["Derrotas",card.lose],["Pokédex",dexN(2)+"/"+SP.length],["Maior nível",best],["Frutas",card.fruit]].map(s=>`<div><b>${s[1]}</b>${s[0]}</div>`).join("")}
let hc=false;
function defeat(){respawnW();card.lose++;const lb=hc?0:Math.floor(balls/2);balls-=lb;const lc=hc?0:Math.floor(coins*.2);coins-=lc;inB=false;lock=false;$("battle").hidden=true;$("wrap").hidden=$("ctl").hidden=$("hint").hidden=true;
if(hc)team=[];else{team.forEach(m=>m.hp=m.max);P.x=20*TS+32;P.y=20*TS+40;balls=Math.max(balls,3)}
$("overTxt").textContent=hc?"Fim de jogo: seus monstros se foram para sempre.":`Você desmaiou e foi levado para casa. Seu time foi curado, mas você perdeu ${lb} bola(s) e ${lc} moeda(s) no caminho.`;
$("again").textContent=hc?"🔁 Novo jogo":"🏠 Voltar para casa";$("newg").hidden=!hc?false:true;$("over").hidden=false;ui();save()}
function resetGame(){try{localStorage.removeItem("cm2")}catch(e){}team=[];P.x=20*TS+32;P.y=20*TS+40;playing=false;inB=false;lock=false;inside=false;healT=0;card.oc={};card.ch={};card.q={s:0,b:null,intro:0};card.sl={};card.bv=[0];card.heal=0;card.shopn=0;qBase();coins=0;inv={maca:0,banana:0,uva:0,rev:0,sb:0,ub:0};$("over").hidden=true;$("battle").hidden=true;showStarter();$("top").hidden=$("wrap").hidden=$("ctl").hidden=$("hint").hidden=true}
$("reset").onclick=resetGame;$("newg").onclick=resetGame;
$("again").onclick=()=>{if(hc){resetGame();return}$("over").hidden=true;$("wrap").hidden=$("ctl").hidden=$("hint").hidden=false;ui()};
let forceRot=true;
function layout(){const por=innerHeight>innerWidth,rot=forceRot&&por,b=document.body.classList;b.toggle("rot",rot);b.toggle("ls",rot||!por)}
addEventListener("resize",layout);addEventListener("orientationchange",layout);
$("rotb").onclick=()=>{forceRot=!forceRot;layout();toast(forceRot?"🔄 Paisagem forçada ligada":"Paisagem forçada desligada")};
layout();
showTitle();
requestAnimationFrame(frame);
