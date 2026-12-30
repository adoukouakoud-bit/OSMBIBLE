// La route de la Quête : un seul paysage, de la Genèse à l'Apocalypse
const ROUTE=c=>{const{api,$,BD,EP,CH,SC,fait,ouvert,total,ets,vignette,cite,fil,pastille,calme}=c,{esc,app}=api,m=c.m;
const{g,a,p,l,r,e,PAL,arbre,palmier,mouton,lion,chameau,oiseau,poisson,serpent,arche,tente,maisons,muraille,feu,croix,barque,etoile,astres,lune,soleil,halo,eclats,nuee,roc,tables,couronne,autel,omb}=BD;
const N1=EP.length,H1=70+N1*158,HB=204,X1=[92,268,108,262,96],YT=H1+(CH.length-1)*HB;
const NO=[...EP.map((_,i)=>[X1[i],96+i*158]),...CH.slice(1).map((_,i)=>[i%2?96:264,H1+104+i*HB])];
/* un bandeau de paysage : couleur, bord découpé, décor */
const sol=(k,h,s,d='')=>{let q='M-4 26',x=-4,i=0;while(x<364){x+=34+(i*37+s*13)%26;q+=`L${Math.min(x,364)} ${8+(i*17+s*7)%22}`;i++}return a(q+`V${h+30}H-4z`,k,3)+d};
const tache=(x,y,w,k)=>p(`M${x-w} ${y}L${x-w*.6} ${y-w*.24}L${x+w*.3} ${y-w*.3}L${x+w} ${y-w*.05}L${x+w*.7} ${y+w*.2}L${x-w*.4} ${y+w*.26}z`,k,.5);
const herbe=(L,k='#3f5a2e')=>L.map(([x,y])=>l(`M${x} ${y}l-4 -9M${x} ${y}l1 -12M${x} ${y}l6 -8`,2,k)).join('');
const eau=(d,k='#2f6f8f')=>a(d,k,3),vague=L=>L.map(([x,y])=>l(`M${x} ${y}q7 -6 14 0t14 0`,2.200,'#cfe6ea',.8)).join('');
const DEC=[
()=>sol('#7f9f58',H1,1,tache(200,60,80,'#6f8f4e')+tache(80,250,90,'#94b06a')+tache(250,470,90,'#6f8f4e')+m('ve',arbre(334,104,.8))+m('ve',arbre(180,58,.5,'#5f7d42'),-1)+mouton(214,150,.55)+mouton(182,166,.42,-1)+herbe([[40,180],[150,120],[320,200],[30,330],[200,300],[334,400]])+m('ve',arbre(34,262,.85),-2)+serpent(170,196,.55)
 +m('ve',arbre(330,356,.9,'#24402f'),-1)+m('ve',arbre(196,390,.6,'#24402f'),-3)+roc(40,440,34,24)+eau('M-6 520L40 498L120 508L160 540L150 590L90 622L-6 612z')+vague([[14,540],[70,532],[104,566],[20,588],[60,604]])+m('fl',arche(76,574,.5))+tache(270,700,90,'#c98a4e')+tache(120,790,110,'#c98a4e')+maisons('#b98d58',[[288,716,24,30],[314,722,28,22],[262,722,22,18]])+herbe([[190,640],[30,690]])+m('fl',oiseau(200,470,.4),-1)),
()=>sol('#d9a45c',HB,2,tache(90,120,80,'#c98a4e')+tente(66,84,.5)+tente(140,150,.34,'#4a5a6a')+chameau(50,176,.62)+palmier(338,100,.55)+roc(190,60,26,16)),
()=>sol('#b9854a',HB,3,eau('M150 34L364 22V214L176 206L140 150L170 96z','#245a7c')+vague([[200,64],[290,54],[330,110],[210,130],[300,170],[230,180]])+tables(300,116,.62)+roc(40,150,28,18)),
()=>sol('#a9763e',HB,4,muraille(20,116,150,56,'#b98d58')+maisons('#c9a56a',[[36,60,26,22],[84,60,30,26]])+l('M128 84q8 18 0 40',4,'#0d0a14')+l('M128 84q8 18 0 40',2.500,'#d0252e')+palmier(330,184,.6)+palmier(212,64,.4)),
()=>sol('#c9a24e',HB,5,tache(250,120,90,'#d9b868')+[210,238,266,294,322].map(x=>BD.col(x,140,64,14)).join('')+a('M196 78L266 44L338 78z','#e0c27a',2.500)+a('M192 140h152v10h-152z','#b08a48',2.500)),
()=>sol('#4a5060',HB,6,m('nu',nuee(80,56,.7,'#2b303c'))+autel(66,154,.8)+m('ve',feu(66,122,.8))+roc(160,176,30,20)),
()=>sol('#6e2a22',HB,7,m('ve',feu(326,120,.7))+m('ve',feu(292,146,.45),-1)+lion(312,190,.6,-1)+muraille(190,70,90,30,'#4a2420')),
()=>sol('#c08a68',HB,8,muraille(16,140,66,50,'#c9a56a')+muraille(104,140,48,28,'#c9a56a',{sd:7})+roc(94,150,16,12)+m('ve',arbre(190,64,.4,'#6f8f4e'))),
()=>sol('#1f2a4d',HB,9,`<g transform="translate(0 30) scale(1.2 1)">${astres(40,5,80)}</g>`+m('ra',etoile(306,64,.6))+maisons('#5a4a58',[[240,166,34,40],[280,170,42,32],[326,166,28,46]])+mouton(214,180,.5)),
()=>sol('#8f3d3a',HB,10,m('ra',halo(90,70,34,'#eb9350'))+a('M-6 176L40 128L92 112L150 134L196 180z','#4a2028',3)+croix(92,122,.42)+croix(52,140,.3)+croix(134,142,.3)),
()=>sol('#6fa3b8',HB,11,eau('M170 60L364 40V214L190 208L150 150z','#2f6f8f')+vague([[210,90],[330,80],[220,170],[320,186]])+m('fl',barque(276,150,.62))+maisons('#c9a56a',[[196,64,26,24],[228,58,30,28]])),
()=>sol('#e2ae55',HB+20,12,m('ra',halo(80,96,60,'#fff1c4'))+[24,52,80,108,136].map((x,i)=>a(`M${x-13} 172V${96-(i%3)*18}L${x} ${80-(i%3)*18}L${x+13} ${96-(i%3)*18}V172z`,i%2?'#f0dfae':'#d8bd74',2.500)).join('')+m('ve',arbre(80,214,.6,'#5f8f4e')))];
const seg=i=>{const[x,y]=NO[i],[u,w]=NO[i+1],d=(w-y)*.56;return`M${x} ${y}C${x} ${y+d} ${u} ${w-d} ${u} ${w}`};
const X=v=>(v/360*100).toFixed(3)+'%',Y=v=>(v/YT*100).toFixed(3)+'%';
const pos=n=>Math.max(0,Math.min(N1,n|0));
let av=-1;
function carte(de){const n=total(),G=api.groupe();av=de>=0&&!calme()?de:-1;const ici=pos(n);
 app.innerHTML=api.tete('La Quête',`<p style="margin-top:8px">Comment Dieu reviendra-t-il habiter avec les hommes ? Suis le fil, de la Genèse à l’Apocalypse.</p>`)+`<div class="in" id="qgr"></div>
 <div class="rt" id="rt" style="aspect-ratio:360/${YT}">${DEC.map((f,i)=>{const h=i?HB:H1,y=i?H1+(i-1)*HB:0;return`<svg class="rb ${i?'loin':''}" viewBox="0 0 360 ${h+30}" style="top:${Y(y)};height:${Y(h+30)}" aria-hidden="true">${f()}</svg>`}).join('')}
 <svg class="rc" viewBox="0 0 360 ${YT}" aria-hidden="true">${NO.slice(1).map((_,i)=>`<path d="${seg(i)}" class="rx"/>`).join('')}${NO.slice(1).map((_,i)=>`<path d="${seg(i)}" class="rs ${i>=N1?'loin':''}"/>`).join('')}${NO.slice(1).map((_,i)=>i<n?`<path d="${seg(i)}" class="rf0" id="rg${i}" pathLength="1"/><path d="${seg(i)}" class="rf" id="rf${i}" pathLength="1"/>`:'').join('')}</svg>
 ${CH.slice(1).map((_,i)=>`<span class="nu" style="top:${Y(H1+i*HB+(i%2?46:30))};--w:${i%3*-4}s" aria-hidden="true"><svg viewBox="-100 -44 200 74">${nuee(0,0,1,'#e4e8ee')}</svg></span>`).join('')}
 <div class="tit" style="top:${Y(26)}"><small>Chapitre 1 · ${CH[0][1]}</small><b>${CH[0][0]}</b></div>
 ${NO.map(([x,y],i)=>i<N1?noeud(i,x,y):loin(i-N1+1,x,y)).join('')}<div id="ram"></div><div class="pion moi" id="moi" style="left:${X(NO[av>=0?av:ici][0])};top:${Y(NO[av>=0?av:ici][1])}">${pastille({nom:api.S.cfg.nom,moi:1})}<small>Toi</small></div></div>
 ${n<N1?`<div class="qgo"><button class="b" data-a="q" data-v="joue|${n}">${c.enSceau(n)?'Ouvrir le sceau':'Jouer l’épisode '+(n+1)}</button></div>`:''}`;
 amis();const z=$('rt'),but=i=>z.getBoundingClientRect().top+scrollY+NO[i][1]/YT*z.offsetHeight-innerHeight*.42;requestAnimationFrame(()=>{if(!$('rt'))return;if(av>=0){scrollTo(0,Math.max(0,but(av)));marche(av)}else if(n||c.enSceau(0))scrollTo(0,Math.max(0,but(ici)))})}
const cote=x=>x<180?`left:${X(x+58)};right:10px`:`right:${X(360-x+58)};left:10px;text-align:right`;
function noeud(i,x,y){const s=fait(i),o=ouvert(i),sc=c.enSceau(i),t=EP[i];return`<button class="rn ${s?'f':o?'ici':'non'}" id="rn${i}" style="left:${X(x)};top:${Y(y)}" data-a="q" data-v="joue|${i}" ${o?'':'disabled'} aria-label="Épisode ${i+1}, ${esc(t.t)}${s?', terminé, '+s+' étoiles sur 3':o?'':', verrouillé'}"><span class="qv">${vignette(t.vg())}</span><i>${s?'✓':o?i+1:'<svg viewBox="0 0 24 24"><path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v10h-13V10zM9.500 10h5V8a2.500 2.500 0 0 0-5 0z"/></svg>'}</i></button><div class="rl ${o?'':'non'}" style="top:${Y(y)};${cote(x)}"><small>Épisode ${i+1}</small><b>${t.t}</b>${s?ets(s):`<small>${sc?'Sceau à ouvrir':o?'À toi de jouer':t.ref}</small>`}</div>`}
function loin(i,x,y){const[t,ref,d,k]=CH[i];return`<span class="rn non" style="left:${X(x)};top:${Y(y)}"><span class="qv">${vignette(k?RECITS[k[0]].d[k[1]]():cite())}</span></span><div class="rl non" style="top:${Y(y)};${cote(x)}"><small>Chapitre ${i+1} · ${ref}</small><b>${t}</b><small>${i===1?'Bientôt':d}</small></div>`}
/* ma progression s'anime d'une étape à la suivante */
function marche(i){const P=$('moi'),q=$('rf'+i),z=$('rt'),nx=$('rn'+(i+1));if(!q||!P)return;const q0=$('rg'+i);q.classList.add('trace');q0.classList.add('trace');nx?.classList.add('ferme');const L=q.getTotalLength(),t0=performance.now()+650,s0=scrollY,d=(NO[i+1][1]-NO[i][1])/YT*z.offsetHeight;
 const f=t=>{if(!P.isConnected)return;const u=Math.max(0,Math.min(1,(t-t0)/1900)),k=u<.5?2*u*u:1-(2-2*u)**2/2,o=q.getPointAtLength(L*k);P.style.left=X(o.x);P.style.top=Y(o.y);q.style.strokeDashoffset=q0.style.strokeDashoffset=1-k;if(!marche.lib)scrollTo(0,s0+d*k);if(u<1)requestAnimationFrame(f);else{nx?.classList.remove('ferme');nx?.classList.add('neuf');P.classList.add('pose');av=-1}};
 marche.lib=0;addEventListener('touchstart',()=>marche.lib=1,{once:true,passive:true});addEventListener('wheel',()=>marche.lib=1,{once:true,passive:true});requestAnimationFrame(f)}
/* les amis sur la route */
const ordre=l=>[...l].sort((x,y)=>y.e-x.e);
function amis(){const h=$('qgr'),z=$('ram');if(!h||!z)return;const G=api.groupe(),n=total();
 h.innerHTML=G.ok?`${appels()}<button class="gpe" data-a="q" data-v="groupes"><span class="pls">${[{nom:api.S.cfg.nom,moi:1,e:n},...G.l].slice(0,5).map(pastille).join('')}</span><span><b>${esc(G.nom)}</b><small>${G.l.length?`${G.l.length+1} sur la route`:'Partage ton code pour avancer ensemble'}</small></span><i aria-hidden="true">›</i></button>`:G.dispo?`<button class="gpe" data-a="q" data-v="groupe"><span><b>Avancer avec tes amis</b><small>Vois où ils en sont et appelle-les à l’aide.</small></span><i aria-hidden="true">›</i></button>`:'';
 const par={};for(const x of G.l)(par[pos(x.e)]??=[]).push(x);const vu={};
 z.innerHTML=Object.entries(par).map(([k,L])=>{const[x,y]=NO[k],dr=x<180;return`<button class="ram" data-a="q" data-v="groupes" style="top:${Y(y+44)};${dr?`left:${X(x+58)}`:`right:${X(360-x+58)}`}" aria-label="${esc(L.map(o=>o.nom).join(', '))} ici">${L.slice(0,3).map(o=>`<span class="pion">${pastille(o)}<small>${esc(o.nom.slice(0,9))}</small></span>`).join('')}${L.length>3?`<b>+${L.length-3}</b>`:''}</button>`}).join('')}
function appels(){const G=api.groupe();return G.ok?G.appels.map(x=>`<div class="apl">${pastille(x)}<span><b>${esc(x.nom)} t’appelle à l’aide</b><small>Épisode ${x.i+1} : ${EP[x.i].t}</small></span>${x.fait?'<em>Aide envoyée</em>':`<button class="b" data-a="q" data-v="aider|${esc(x.id)}|${esc(x.k)}">Aider</button>`}</div>`).join(''):''}
function groupes(){const G=api.groupe(),d=$('dlg'),L=ordre([{nom:api.S.cfg.nom,moi:1,e:total()},...G.l]);d.innerHTML=`<h3>${esc(G.nom)}</h3><div class="gl">${L.map(x=>`<div>${pastille(x)}<span><b>${esc(x.nom)}${x.moi?' (toi)':''}</b><small>${x.e>=N1?'Chapitre 1 terminé':`Épisode ${pos(x.e)+1} : ${EP[pos(x.e)].t}`}</small></span></div>`).join('')}</div>${G.l.length?'':`<p style="margin-top:12px">Ton code : <b style="letter-spacing:2px">${esc(api.S.cfg.code)}</b></p>`}<button class="b2" data-a="ferme">Fermer</button>`;d.showModal()}
return{carte,amis,appels,groupes}};
