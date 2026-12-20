/* x.js : carte walletfr chiffrée. La page donne NK (clé, jamais publiée) et NI (nom du paquet nas/c/NI.js chargé avant).
   Déchiffre (ChaCha20) la carte du Synology, l'exécute, puis charge wr.js du même commit. */
(()=>{const s=document.currentScript,b=s?s.src.replace(/x\.js[^/]*$/,''):'';
const msg=t=>{const g=document.getElementById('w');if(g)g.innerHTML='<div style="color:#888;font:13px sans-serif;padding:8px">'+t+'</div>'};
const go=n=>{const e=window.NC&&NC[window.NI];if(!e){if(n<40)return setTimeout(()=>go(n+1),250);return msg('Carte incomplète : relance walletfr')}
try{const u=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),k=u(NK.replace(/-/g,'+').replace(/_/g,'/')),d=u(e),S=new Uint32Array(16),w=new Uint32Array(16),o=new Uint8Array(d.length),r=(v,c)=>v<<c|v>>>32-c,q=(a,b,c,e)=>{w[a]+=w[b];w[e]=r(w[e]^w[a],16);w[c]+=w[e];w[b]=r(w[b]^w[c],12);w[a]+=w[b];w[e]=r(w[e]^w[a],8);w[c]+=w[e];w[b]=r(w[b]^w[c],7)};
S.set([0x61707865,0x3320646e,0x79622d32,0x6b206574]);for(let i=0;i<8;i++){const j=4*i%16;S[4+i]=(k[j]|k[j+1]<<8|k[j+2]<<16|k[j+3]<<24)>>>0}
for(let p=0;p<d.length;p+=64){w.set(S);for(let i=0;i<10;i++){q(0,4,8,12);q(1,5,9,13);q(2,6,10,14);q(3,7,11,15);q(0,5,10,15);q(1,6,11,12);q(2,7,8,13);q(3,4,9,14)}for(let i=0;i<64&&p+i<d.length;i++)o[p+i]=d[p+i]^(w[i>>2]+S[i>>2]>>>8*(i&3))&255;S[12]++}
(0,eval)(new TextDecoder().decode(o))}catch(x){return msg('Carte illisible : relance walletfr')}
const z=document.createElement('script');z.src=b+'wr.js';z.onerror=()=>msg('Dessin de la carte non chargé : relance walletfr');document.head.appendChild(z)};go(0)})();
