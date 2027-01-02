// Moteur de dessin « bande dessinée » : aplats, encrage noir, ombres franches. Une case = 300 x 300.
const BD=(()=>{
const K='#0d0a14',N=n=>Math.round(n*10)/10;
const hx=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),mix=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')},omb=(c,t=.62)=>mix(c,'#120d1f',t),lum=(c,t=.35)=>mix(c,'#fff1d6',t);
const g=(x,y,s,c,f=1,r=0,o='')=>`<g transform="translate(${N(x)} ${N(y)})${r?` rotate(${r})`:''} scale(${Math.round(s*1000)/1000*f} ${Math.round(s*1000)/1000})" ${o}>${c}</g>`;
const a=(d,f,w=2.200,x='')=>`<path d="${d}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}" stroke-linejoin="round"`:''} ${x}/>`;// aplat encré
const p=(d,f,o=1)=>`<path d="${d}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;// aplat nu
const l=(d,w=2,c=K,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
const c=(x,y,r,f,w=0,o=1)=>`<circle cx="${N(x)}" cy="${N(y)}" r="${r}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}${o<1?` opacity="${o}"`:''}/>`,e=(x,y,q,b,f,w=0,o=1)=>`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${q}" ry="${b}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}${o<1?` opacity="${o}"`:''}/>`,r=(x,y,w,h,f,i=0,o=1)=>`<rect x="${N(x)}" y="${N(y)}" width="${w}" height="${h}" fill="${f}"${i?` stroke="${K}" stroke-width="${i}"`:''}${o<1?` opacity="${o}"`:''}/>`;
const rnd=s=>{let z=s*9301+49297;return()=>(z=(z*9301+49297)%233280)/233280};
/* ciel en bandes franches, trames */
const ciel=(L,x='')=>{const n=L.length;return L.map((k,i)=>i?p(`M0 ${N(i*230/n)}${Array.from({length:7},(_,j)=>`L${j*50} ${N(i*230/n+((i*37+j*53)%13)-6)}`).join('')}V300H0z`,k):r(0,0,300,300,k)).join('')+x};
const trame=(d,o=.22)=>`<path d="${d}" fill="url(#tr)" opacity="${o}"/>`,hach=(d,o=.5)=>`<path d="${d}" fill="url(#hc)" opacity="${o}"/>`;
const defs=()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="tr" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="2.500" cy="2.500" r="1.350" fill="${K}"/></pattern><pattern id="hc" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(48)"><rect width="1.500" height="5" fill="${K}"/></pattern><radialGradient id="vg" cx=".5" cy=".46" r=".75"><stop offset=".55" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}" stop-opacity=".55"/></radialGradient></defs></svg>`;
const vign=(o=1)=>`<rect width="300" height="300" fill="url(#vg)" opacity="${o}"/>`;

/* tête de personnage en pied, tournée vers la droite ; origine à la base du cou */
function tete(o){const{sk='#b07a4c',hr:h='#221814',b=0,t='',tc='#d9c7a0',fem=0}=o,s=omb(sk,.6);let q='';
 if(t==='voile')q+=a('M-11 14L-14 -6L-13 -20L-5 -30L5 -30L12 -22L11 -12L6 4L10 18L-4 22z',tc);else if(fem)q+=a('M-10 18L-13 -6L-12 -20L-4 -28L6 -28L11 -20L8 -8L2 16z',h);
 if(t==='nemes')q+=a('M-13 14L-14 -14L-7 -27L6 -28L11 -20L9 -10L10 14L3 16L-4 6z','#e0b23c')+l('M-13 6L2 8M-13.500 -1L-2 1M-13.500 -8L-5 -7',2,'#1d4e8f');
 q+=a('M-5 3L-6 -8L5 -8L5 4z',s,1.500);
 q+=a('M-5 -3L-8 -12L-6 -22L2 -25L8 -22L9 -16L12 -10.500L9 -9L9 -4.500L5 0L-1 1z',sk,1.800);
 q+=p('M-5 -3L-8 -12L-6 -20L-1 -17L0 -10L3 -5L2 .5L-1 1z',s);
 q+=p('M2.500 -16L9 -16.500L9.500 -13L6 -12L3 -12.500z',K,.85)+c(6.800,-13.600,.8,'#f4e8d0');
 if(o.oeil==='ferme')q+=p('M2.500 -16L9 -16.500L9.500 -12.500L3 -12z',s)+l('M3.500 -13L8.500 -13',1.200);
 q+=b?a(b>1?'M-3 -9L2 -7L9 -7.500L10 -4L8 9L3 15L-3 6L-5 -2z':'M-3 -9L2 -7L9 -7.500L9.500 -3L6 5L0 5L-4 -1z',o.bc||h,1.500)+p(b>1?'M-3 -9L1 -6L2 6L0 11L-3 6L-5 -2z':'M-3 -9L1 -6L1 5L0 5L-4 -1z',K,.35):l('M5 -5.200L8.800 -5.800',1.100);
 if(t==='')q+=a('M-8 -5L-11 -16L-8 -25L0 -29.500L8 -27L10 -20.500L7 -20L1 -21L-2 -15L-4 -9z',h,1.500)+l('M-6 -23L2 -27',1,lum(h,.4),.6);
 if(t==='voile')q+=a('M-9 -2L-12 -18L-5 -30L5 -30L12 -23L10 -19L3 -23L-2 -19L-3 -8z',tc,1.800)+p('M-9 -2L-12 -18L-8 -25L-5 -16L-3 -8z',K,.45);
 if(t==='turban')q+=a('M-10 -14L-12 -23L-5 -33L6 -33L13 -25L11 -18L2 -20z',tc)+l('M-9 -19L8 -30M-3 -20L12 -25',1.500)+p('M-10 -14L-12 -23L-7 -30L-5 -18z',K,.4);
 if(t==='casque')q+=a('M-10 -10L-11 -22L-3 -32L6 -31L12 -21L11 -17L3 -19L2 -9L-4 -8z',tc)+p('M-10 -10L-11 -22L-6 -28L-4 -8z',K,.5)+(o.cimier?a('M-13 -18Q-15 -40 4 -41L9 -35L3 -31L-6 -27z',o.cimier,1.800):l('M1 -32L3 -39',3));
 if(t==='nemes')q+=a('M-10 -14L-9 -26L4 -30L12 -21L10 -18L0 -20z','#e0b23c',1.800)+l('M-8 -21L9 -25',2,'#1d4e8f')+a('M8 -23Q15 -27 11 -33L8 -29z','#e0b23c',1.200);
 if(t==='couronne'||o.cour)q+=a('M-10 -19L-13 -33L-5 -27L0 -36L5 -28L13 -33L11 -19L1 -22z',o.cour||'#e3b341',1.800);
 return q}
/* bras : épaule -> main, coude calculé */
function bras(sx,sy,m,co,sk,o={}){const L=o.L||28,dx=m[0]-sx,dy=m[1]-sy;let d=Math.hypot(dx,dy);const k=Math.min(1,(2*L-1)/d),X=sx+dx*k,Y=sy+dy*k;d=Math.min(d,2*L-1);const H=Math.sqrt(Math.max(0,L*L-d*d/4)),nx=-dy/(d/k||1)*k,ny=dx/(d/k||1)*k,sg=o.haut?-1:1,u=Math.hypot(nx,ny)||1,ex=(sx+X)/2+nx/u*H*sg*(o.inv||1),ey=(sy+Y)/2+ny/u*H*sg*(o.inv||1);
 const seg=(x1,y1,x2,y2,w1,w2)=>{const q=Math.hypot(x2-x1,y2-y1)||1,a1=-(y2-y1)/q,b1=(x2-x1)/q;return[[x1+a1*w1,y1+b1*w1],[x2+a1*w2,y2+b1*w2],[x2-a1*w2,y2-b1*w2],[x1-a1*w1,y1-b1*w1]]},P=A=>'M'+A.map(z=>N(z[0])+' '+N(z[1])).join('L')+'z';
 const t=o.nu?.05:.62,mx=ex+(X-ex)*t,my=ey+(Y-ey)*t,ang=Math.atan2(Y-ey,X-ex)*180/Math.PI,sc=o.nu?sk:co,s2=omb(sc,.62);
 const av=seg(ex+(X-ex)*(t-.1),ey+(Y-ey)*(t-.1),X,Y,3.600,2.800),up=seg(sx,sy,ex,ey,o.nu?5.500:7,o.nu?4.500:6.500),fo=seg(ex,ey,mx,my,o.nu?4.500:6.500,o.nu?4:9);
 return a(P(av),sk,1.700)+g(X,Y,1,a('M-1 -3L5 -4.500L11 -3L12 -1L8 0L11 2L7 4L1 4z',sk,1.500),1,ang)+a(P(up),sc,2)+c(ex,ey,o.nu?4.400:6.200,sc)+a(P(fo),sc,2)+p(P([up[0],up[1],[ex,ey],[sx,sy]]),s2)+p(P([fo[0],fo[1],[(fo[1][0]+fo[2][0])/2,(fo[1][1]+fo[2][1])/2],[ex,ey]]),s2)}
/* personnage en pied. h=hauteur, d=direction (1 droite, -1 gauche), pose, m1 main avant, m2 main arrière */
function F(x,y,o={}){const{h=150,d=1,pose='debout',co='#a8492f',cape=0,sk='#b07a4c',ce='#d9b25a',l:le=0,vent=0}=o,s=omb(co),sm=.0;let q='',sx=le,sy=-122,hp=-78;
 if(pose==='genou'){sy=-88}if(pose==='assis'){sy=-88}if(pose==='prosterne'){sx=34;sy=-40}
 const bs=pose==='genou'||pose==='assis',pr=m=>m&&bs&&m[1]<=-100&&m[1]>=-106&&m[0]>=17&&m[0]<=19?[m[0]+3,m[1]+33]:m,back=pr(o.m2)||[sx-14,sy+50],fr=pr(o.m1)||[sx+16,sy+50],leve=pose!=='prosterne'&&fr[1]<sy-1,avant=()=>pose==='prosterne'?bras(30,-36,o.m1||[62,-3],co,sk):bras(sx-6,sy+6,fr,co,sk,{haut:o.h1,nu:o.nu,inv:o.i1});
 q+=e(4,1,pose==='debout'||pose==='marche'?30:40,5,K,0,.5);
 if(cape){const v=vent;q+=pose==='prosterne'?'':a(`M${sx-13} ${sy-3}L${sx+13} ${sy-4}L${16+v*.1} ${sy+48}L${10-v*.4} -6L${-10-v} ${-2-Math.abs(v)*.5}L${-30-v} ${-10-Math.abs(v)*.7}L${-24-v*.5} ${sy+60}z`,cape)+p(`M${sx-13} ${sy-3}L${-24-v*.5} ${sy+60}L${-30-v} ${-10-Math.abs(v)*.7}L${-18-v} ${-6-Math.abs(v)*.5}L${-12-v*.4} ${sy+58}z`,K,.55)}
 if(pose!=='prosterne')q+=bras(sx+7,sy+5,back,omb(co,.35),omb(sk,.35),{haut:o.h2,nu:o.nu,inv:o.i2});
 if(pose==='marche'||pose==='court'){const k=pose==='court'?1.500:1;q+=a(`M${-20*k} 0L${-26*k} -5L-10 -40L4 -40L-10 -4z`,omb(sk,.4),1.700)+a(`M${20*k} -1L${12*k} -4L4 -42L16 -42L${22*k} -8L${30*k} -1z`,sk,1.700)+a(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx+7} ${sy-3}L${sx+16} ${sy+8}L18 -86L${28*k} -22L${14*k} -30L4 -20L${-14*k} -26L${-26*k} -14L-19 -84z`,co)+p(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx-3} ${sy}L-7 -88L-2 -52L-8 -24L${-14*k} -26L${-26*k} -14L-19 -84z`,s)+l(`M6 -84L16 -34M-1 -80L6 -30`,1.600)}
 else if(pose==='genou')q+=a(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx+7} ${sy-3}L${sx+16} ${sy+8}L17 -50L36 -40L38 -4L30 0L-34 0L-36 -8L-20 -34z`,co)+p(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx-3} ${sy}L-6 -50L8 -22L6 0L-34 0L-36 -8L-20 -34z`,s)+l('M16 -48L10 -22L20 -4M33 -38L30 -6',1.600);
 else if(pose==='assis')q+=a(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx+7} ${sy-3}L${sx+16} ${sy+8}L16 -54L38 -50L42 -4L36 0L22 0L18 -28L-18 -26L-20 -50z`,co)+p(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx-3} ${sy}L-5 -52L10 -38L18 -28L22 0L18 0L14 -24L-18 -26L-20 -50z`,s)+l('M16 -52L22 -32L26 -6M36 -48L34 -8',1.600);
 else if(pose==='prosterne')q+=a('M-34 0L-36 -14L-26 -36L-4 -48L22 -50L40 -42L44 -30L34 -24L20 -22L22 0z',co)+p('M-34 0L-36 -14L-26 -30L-10 -26L6 -14L8 0z',s)+l('M-22 -34L-8 -20M0 -46L12 -24',1.600);
 else q+=(o.court?a('M-12 0L-14 -46L-3 -46L-3 -2L4 0z',omb(sk,.45),1.700)+a('M5 0L4 -46L15 -46L13 -3L21 0z',sk,1.700):e(-6,-1,9,3.500,'#4a2f1d',1.500)+e(10,-1,9,3.500,'#4a2f1d',1.500))+a(o.court?`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx+7} ${sy-3}L${sx+16} ${sy+8}L15 -86L20 -42L8 -46L-4 -41L-19 -45L-15 -84z`:`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx+7} ${sy-3}L${sx+16} ${sy+8}L16 -86L23 -6L12 -2L0 -6L-12 -1L-23 -5L-16 -84z`,co)+p(o.court?`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx-3} ${sy}L-7 -86L-3 -62L-8 -43L-19 -45L-15 -84z`:`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx-3} ${sy}L-8 -88L-2 -58L-9 -30L-5 -4L-12 -1L-23 -5L-16 -84z`,s)+(o.court?l('M8 -82L13 -48',1.600):l('M9 -82L14 -40L11 -8M2 -78L6 -46',1.600));
 if(ce&&pose!=='prosterne'){const wy=pose==='debout'||pose==='marche'||pose==='court'?-84:-50;q+=a(`M-16 ${wy-3}L16 ${wy-4}L17 ${wy+3}L-17 ${wy+4}z`,ce,1.600)+p(`M-16 ${wy-3}L-5 ${wy-3.500}L-5 ${wy+3.500}L-17 ${wy+4}z`,K,.45)}
 if(o.cuir)q+=a(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx+7} ${sy-3}L${sx+16} ${sy+8}L17 -86L10 -78L0 -82L-9 -78L-17 -85z`,o.cuir)+p(`M${sx-17} ${sy+8}L${sx-8} ${sy-3}L${sx-3} ${sy}L-6 -84L-9 -78L-17 -85z`,K,.5)+l(`M${sx-13} ${sy+12}L${sx+14} ${sy+11}M-14 -98L15 -99`,1.300);
 if(cape&&pose!=='prosterne')q+=a(`M${sx-17} ${sy+2}L${sx-8} ${sy-6}L${sx+10} ${sy-6}L${sx+17} ${sy+3}L${sx+5} ${sy+12}L${sx-6} ${sy+12}z`,cape,1.800);
 q+=o.objet||'';
 if(o.arme){const A={baton:()=>l('M0 78L0 -52',5.500)+l('M0 77L0 -51',3,'#8a5f38'),houlette:()=>l('M0 80L0 -56Q0 -70 11 -68Q19 -64 14 -55',5.500)+l('M0 79L0 -56Q0 -70 11 -68Q19 -64 14 -55',3,'#8a5f38'),lance:()=>l('M0 84L0 -96',4.500)+l('M0 83L0 -96',2.500,'#7a5636')+a('M-5 -94L0 -118L5 -94z','#c9ced6',1.800),epee:()=>a('M-3 -8L-3 -66L0 -76L4 -66L4 -8z','#cfd5dd',1.800)+p('M-3 -8L-3 -66L0 -76L0 -8z','#6d7686')+a('M-10 -10L11 -10L11 -5L-10 -5z','#b98a3a',1.500),torche:()=>l('M0 22L0 -26',6)+l('M0 21L0 -26',3.500,'#7a5636')+a('M-8 -26Q-13 -42 -2 -58Q1 -48 7 -52Q14 -38 8 -26z','#ff9d2e',1.800)+p('M-4 -27Q-6 -36 0 -44Q7 -36 4 -27z','#ffe08a')}[o.arme];q+=g(fr[0]+7,fr[1],1,A(),1,o.ra||0)}
 if(leve)q+=avant();q+=g(sx+2,sy-3,1,tete(o),1,o.tr||0);if(!leve)q+=avant();
 return g(x,y,h/150,q+(o.devant||''),d,o.rot||0)}
/* gros plan de visage, trois quarts droite ; environ 200 de haut, origine au menton */
function V(x,y,s,o={}){const{sk='#b07a4c',hr:h='#221814',b=0,bc,co='#a8492f',t='',tc='#d9c7a0',ex='grave',d=1,fem=0,cape}=o,sh=omb(sk,.62),li=lum(sk,.3),bb=bc||h;let q='';
 if(t==='voile')q+=a('M-62 66L-78 -40L-66 -118L-26 -156L30 -154L62 -118L62 -64L50 20L66 74z',tc,4);else if(fem)q+=a('M-60 60L-68 -40L-58 -110L-20 -146L32 -142L58 -104L48 -30L40 60z',h,4);
 q+=a('M-26 10L-30 -30L26 -30L28 14z',sh,3);
 q+=a('M-120 92L-104 40L-34 8L-4 30L30 10L96 38L118 92z',co,4)+p('M-120 92L-104 40L-34 8L-14 24L-30 92z',omb(co))+l('M-4 30L-10 92M40 18L56 92M70 30L88 92',3);
 if(cape)q+=a('M-124 94L-110 38L-40 4L-58 50L-52 94zM120 94L100 36L34 6L64 48L70 94z',cape,3.500);
 q+=a('M-40 -28L-52 -70L-44 -116L-8 -134L32 -126L47 -100L45 -82L50 -62L46 -40L45 -18L28 3L2 7L-24 -8z',sk,3.400);
 q+=p('M-40 -28L-52 -70L-44 -112L-22 -108L-14 -78L-22 -50L-6 -28L-8 2L-24 -8z',sh)+p('M20 -124L34 -122L43 -100L30 -96z',li,.7);
 const br={grave:[-88,-90],dur:[-92,-82],peur:[-86,-98],joie:[-92,-96],priere:[-86,-90],triste:[-84,-96]}[ex];
 const oy=-74;q+=ex==='priere'?p('M-8 -84L16 -86L14 -68L-6 -68zM28 -86L46 -84L44 -70L30 -70z',sh)+l('M-6 -71Q4 -66 15 -71M29 -71Q37 -67 45 -72',3.500):
  p(`M-12 ${oy-13}L18 ${oy-14}L17 ${oy+7}L-6 ${oy+9}zM27 ${oy-14}L47 ${oy-12}L45 ${oy+6}L29 ${oy+7}z`,sh)+a(`M-6 ${oy}Q4 ${oy-(ex==='peur'?11:7)} 15 ${oy-1}Q5 ${oy+(ex==='peur'?7:5)} -6 ${oy}z`,'#efe3cc',2.200)+a(`M29 ${oy}Q37 ${oy-(ex==='peur'?10:6.500)} 45 ${oy-1}Q38 ${oy+(ex==='peur'?6:4)} 29 ${oy}z`,'#efe3cc',2.200)+c(6,oy-1.500,ex==='peur'?3.200:4.200,o.iris||'#3a2416')+c(38,oy-1.500,ex==='peur'?3:4,o.iris||'#3a2416')+c(7,oy-2.500,1.100,'#fff')+c(39,oy-2.500,1.100,'#fff');
 q+=fem?l(`M-10 ${br[0]}Q0 ${br[0]-7} 17 ${br[1]}M29 ${br[1]}Q38 ${br[0]-6} 46 ${br[0]}`,3.200,h):a(`M-14 ${br[0]}L-4 ${br[0]-7}L18 ${br[1]}L17 ${br[1]+6}L-3 ${br[0]}zM27 ${br[1]}L42 ${br[0]-5}L49 ${br[0]}L41 ${br[0]+2}L28 ${br[1]+6}z`,b>1?'#d8cfc0':h,1.500);
 q+=p('M20 -82L24 -58L16 -44L34 -38L48 -42L38 -46L30 -56L28 -82z',sh)+l('M26 -80L46 -46L34 -38L20 -42',3);
 q+=ex==='joie'?l('M10 -24Q28 -14 45 -27',3.500)+p('M14 -21Q28 -13 41 -23L38 -16Q27 -10 16 -16z',sh):ex==='peur'?a('M18 -26Q28 -33 40 -27Q42 -12 30 -10Q18 -11 18 -26z','#3a1418',3):ex==='triste'?l('M12 -20Q27 -28 43 -21',3.500):l('M12 -23L28 -25.500L43 -22',3)+(fem?p('M15 -24L28 -27.500L41 -23L30 -15L22 -15z',mix(sk,'#8f2f2a',.55))+l('M13 -23L28 -23.500L42 -22',2.200):l('M20 -14L35 -15',2,K,.6));
 if(!fem&&(ex==='dur'||b>1||ex==='triste'))q+=l('M-18 -58L-26 -48M-10 -40L-4 -28M20 -98L19 -108M26 -98L28 -107',2,K,.65);
 if(b){q+=a(b>1?'M-44 -56L-28 -50L-8 -34L12 -36L28 -32L46 -36L52 -46L56 -10L44 40L18 72L-8 60L-34 24L-46 -14z':'M-44 -56L-28 -50L-10 -34L12 -36L28 -32L46 -36L51 -46L53 -12L36 18L8 24L-22 8L-42 -18z',bb,4)+p(b>1?'M-44 -56L-28 -50L-16 -20L-10 20L4 62L-8 60L-34 24L-46 -14z':'M-44 -56L-28 -50L-16 -22L-8 16L-22 8L-42 -18z',K,.45)+(ex==='peur'?a('M16 -24Q28 -30 40 -25Q40 -13 29 -12Q18 -13 16 -24z','#3a1418',2.500):l('M14 -22L30 -24L44 -21',3.500)+p('M18 -17L38 -18L34 -11L22 -11z',sh))+[[0,-6,-4,16],[14,-4,14,b>1?36:14],[28,-4,30,b>1?30:10],[40,-10,42,b>1?14:2],[-14,-18,-20,4]].map(([x1,y1,x2,y2])=>l(`M${x1} ${y1}L${x2} ${y2}`,2,lum(bb,.45),.55)).join('')}
 if(t==='')q+=fem?a('M-46 -36L-60 -84L-44 -126L-2 -146L38 -134L54 -98L44 -92L24 -116L-14 -112L-30 -84L-32 -50z',h,4):a('M-44 -34L-62 -72L-54 -122L-16 -150L30 -146L56 -112L46 -90L36 -112L4 -116L-22 -108L-28 -72L-34 -48z',h,4);
 if(t==='')q+=l('M-46 -112L-8 -136M-40 -98L-14 -122M6 -136L36 -128',2.500,lum(h,.5),.6);
 if(t==='voile')q+=a('M-48 -8L-66 -66L-58 -118L-22 -150L28 -148L58 -112L50 -92L30 -116L-10 -118L-32 -88L-34 -44z',tc,4)+p('M-48 -8L-66 -66L-58 -112L-42 -110L-44 -66L-34 -44z',K,.5)+l('M-50 -118L-10 -136L34 -132',2.500);
 if(t==='turban')q+=a('M-50 -78L-64 -112L-40 -160L18 -170L62 -142L60 -98L34 -112L-18 -108z',tc,4)+l('M-52 -100L40 -160M-30 -108L60 -132M-60 -122L0 -166',3)+p('M-50 -78L-64 -112L-50 -144L-34 -112z',K,.45);
 if(t==='nemes')q+=a('M-54 60L-74 10L-68 -90L-42 -148L24 -154L62 -112L54 -88L34 -114L-20 -112L-36 -80L-34 0L-20 60z','#e0b23c',4)+[0,1,2,3,4,5].map(i=>l(`M${-70+i} ${-80+i*22}L-36 ${-76+i*22}`,6,'#1d4e8f')).join('')+a('M24 -128Q44 -140 34 -166L20 -150z','#e0b23c',3);
 if(t==='casque')q+=a('M-46 -20L-60 -76L-50 -128L-8 -158L34 -152L60 -112L54 -90L38 -108L-8 -106L-24 -80L-26 -26z',tc,4)+p('M-46 -20L-60 -76L-50 -128L-34 -128L-38 -80L-26 -26z',K,.5)+(o.cimier?a('M-62 -96Q-70 -196 24 -192L52 -170L20 -156L-34 -138z',o.cimier,4):'');
 if(t==='couronne'||o.cour)q+=a('M-54 -100L-66 -168L-34 -140L-14 -184L12 -146L46 -178L50 -140L58 -104L36 -120L-16 -118z',o.cour||'#e3b341',4)+c(-12,-132,5,'#8f1f2e',2)+c(28,-136,5,'#8f1f2e',2);
 return g(x,y,s,q+(o.devant||''),d,o.rot||0)}
/* main ouverte en gros plan (paume vers le haut) */
const MAIN=(x,y,s,o={})=>g(x,y,s,a('M-130 40L-60 14L-20 -4L10 -22L22 -16L8 -2L50 -14L82 -14L84 -4L58 2L92 2L98 11L64 14L92 18L92 27L56 27L78 34L74 42L30 42L-20 52L-60 60L-130 88z',o.sk||'#b07a4c',4)+p('M-130 88L-60 60L-20 52L30 42L74 42L40 36L-10 34L-60 38L-130 62z',omb(o.sk||'#b07a4c'))+a('M-150 34L-84 10L-70 66L-150 104z',o.co||'#a8492f',4)+l('M50 2L20 8M62 14L24 18M54 27L22 28',2.500)+(o.objet||''),o.d||1,o.rot||0);
return{K,N,mix,omb,lum,g,a,p,l,c,e,r,rnd,ciel,trame,hach,defs,vign,tete,bras,F,V,MAIN}})();
