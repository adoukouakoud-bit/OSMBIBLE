// Ambiances et sons de réussite : morceaux composés pour l'application, joués par de vrais instruments (fichiers s/*.mp3)
const SON=(()=>{
const AMB={
 defi:{n:'Défi',d:'Basse, guitare et batterie : plateau de quiz',f:'defi',l:32*4*60/114,r:'do'},
 enquete:{n:'Enquête',d:'Contrebasse, clarinette et vibraphone',f:'enquete',l:32*4*60/104,r:'fa'},
 quete:{n:'Quête',d:'Tambours, cordes, flûte et cors : aventure',f:'quete',l:32*4*60/110,r:'do'},
 focus:{n:'Focus',d:'Rythme lo-fi, piano électrique et guitare',f:'focus',l:24*4*60/86,r:'re'}};
const M0=.25,G=1.700; // marge de 0,25 s de part et d'autre de la boucle, niveau général
let ctx=null,vol=null,duc=null,lim=null,P=null,nom='',v0=.5,FX=null,rg=0,cle='do',jeton=0;
const buf={},pos={};
const charge=f=>buf[f]??=(async()=>{const r=await fetch(`s/${f}.mp3`);if(!r.ok)throw 0;const a=await r.arrayBuffer();return new Promise((ok,no)=>{const p=ctx.decodeAudioData(a,ok,no);p?.catch?.(no)})})().catch(()=>{delete buf[f];return null});
const pret=()=>{try{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=2;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.15;lim.connect(ctx.destination);vol=ctx.createGain();vol.gain.value=0;duc=ctx.createGain();vol.connect(duc);duc.connect(lim)}if(ctx.state!=='running')ctx.resume().catch(()=>{})}catch{ctx=null}};
const vers=(p,x,s,t=ctx.currentTime)=>{const y=p.value;p.cancelScheduledValues(t);p.setValueAtTime(y,t);p.linearRampToValueAtTime(x,t+s)};
const tais=(s=.8)=>{const f=FX;FX=null;if(f&&ctx){vers(f.g.gain,0,s);setTimeout(()=>{try{f.s.stop()}catch{}f.g.disconnect()},s*1000+80)}};
// Arrêt en fondu ; le morceau reprendra là où il s'était arrêté
const lache=(s)=>{const p=P;P=null;if(!p||!ctx)return;pos[p.nom]=(p.o+ctx.currentTime-p.t)%AMB[p.nom].l;vers(p.g.gain,0,s);setTimeout(()=>{try{p.s.stop()}catch{}p.g.disconnect()},s*1000+100)};
const coupe=(s=.9)=>{jeton++;nom='';rg=0;tais();lache(s)};
const joue=(a,v)=>{v0=v;if(!ctx||!AMB[a]){coupe();return}vers(vol.gain,v*G,.4);if(nom===a)return;const j=++jeton;nom=a;rg=0;cle=AMB[a].r;tais();charge('r-'+cle);
 charge(AMB[a].f).then(b=>{if(j!==jeton)return;if(!b){nom='';return}lache(.8);const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime+.03,q=AMB[a].l/4,o=Math.floor((pos[a]||0)/q)*q;s.buffer=b;s.loop=true;s.loopStart=M0;s.loopEnd=M0+AMB[a].l;s.connect(g);g.connect(vol);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.7);s.start(t,M0+o);P={nom:a,s,g,t,o};
  const garde=[AMB[a].f,'r-'+cle];for(const k in buf)if(!garde.includes(k))delete buf[k]})};
// bon : six variantes qui montent ; fin ; victoire (avec 1,15 s de montée quand av est donné)
const fete=(quoi,v,av=0,max=quoi==='bon'?.35:.9)=>{pret();if(!ctx||!v)return;const n=quoi==='bon'?Math.min(rg++,5):0,[o,d]=quoi==='bon'?[n*3.5,3.450]:quoi==='fin'?[21,7.900]:av?[29,13]:[30.13,11.870],t0=ctx.currentTime;if(quoi==='bon')tais(.5);else coupe(quoi==='fin'?1.200:.9);const j=jeton;
 charge('r-'+cle).then(b=>{const late=ctx.currentTime-t0;if(!b||j!==jeton||late>max)return;const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime+.01,sk=av?late:0;s.buffer=b;s.connect(g);g.connect(lim);g.gain.value=v*G;s.start(t,o+sk,d-sk);const m=FX={g,s,quoi};s.onended=()=>{if(FX===m)FX=null;g.disconnect()};
  if(quoi==='bon'){const p=duc.gain,y=p.value;p.cancelScheduledValues(t);p.setValueAtTime(y,t);p.linearRampToValueAtTime(.45,t+.08);p.setValueAtTime(.45,t+.7);p.linearRampToValueAtTime(1,t+1.700)}})};
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else if(P||FX)ctx.resume().catch(()=>{})});
return{AMB,pret,joue,coupe,fete,etat:()=>({nom,joue:P?.nom||'',fete:FX?.quoi||'',ctx:ctx?.state,p:P?+((P.o+ctx.currentTime-P.t)%AMB[P.nom].l).toFixed(1):0,v:+(vol?.gain.value||0).toFixed(2)})}})();
