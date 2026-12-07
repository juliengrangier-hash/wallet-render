window.XR=function(X){var f=function(x){return Math.abs(x)>=1000?Math.round(x).toLocaleString('fr-FR').replace(/\s/g,' '):String(+x)},V=function(c){return'var(--text-'+c+')'},
C=function(v,w){return'<td class=c><i style="min-width:'+w+'ch">'+v+'</i></td>'},
W=function(a,k){return Math.max.apply(null,a.map(function(o){return String(k(o)).length}).concat([3]))},
h='<style>#x{font-family:sans-serif;color:'+V('primary')+';font-size:13px}#x table{border-collapse:collapse;width:100%}#x td,#x th{padding:3px 6px;text-align:center;font-weight:inherit;white-space:nowrap}#x th{color:'+V('secondary')+';border-bottom:1px solid var(--border);font-size:12px}#x .l{text-align:left}#x i{display:inline-block;text-align:right;font-style:normal}#x .n{color:'+V('danger')+'}#x .p{color:'+V('success')+'}#x .t{border-top:1px solid var(--border);font-weight:700;font-size:15px}#x h3{font-size:16px;margin:14px 0 6px;font-weight:600}#x .s{color:'+V('secondary')+'}</style>';
if(X.title)h+='<div style="font-size:18px;font-weight:700;margin-bottom:6px">'+X.title+'</div>';
h+='<h3>Screening du jour ('+X.date+')</h3>';var S=X.screening||[];
if(S.length){var K=[['entree','Entrée'],['tp','TP'],['sl','SL']],w={};K.forEach(function(k){w[k[0]]=W(S,function(o){return f(o[k[0]])})});
var tt=S.reduce(function(a,o){return a+o.taille},0),tr=S.reduce(function(a,o){return a+Math.abs(o.risque)},0),wt=W(S,function(o){return f(o.taille)}),wr=W(S,function(o){return f(Math.abs(o.risque))})+1;
h+='<table><tr><th class=l>Ticker</th><th>Expire</th>'+K.map(function(k){return'<th>'+k[1]+'</th>'}).join('')+'<th>Levier</th><th>Taille $</th><th>Risque $</th></tr>';
S.forEach(function(o){h+='<tr><td class=l><b>'+o.ticker+'</b> <span class='+(o.sens=='SHORT'?'n':'p')+' style="font-size:11px">'+o.sens+'</span><br><span class=s style="font-size:10px">['+o.moteur+']</span></td>'+C(o.expire,5)+K.map(function(k){return C(f(o[k[0]]),w[k[0]])}).join('')+C(o.levier+'x',3)+C(f(o.taille),wt)+'<td class=c><i class=n style="min-width:'+wr+'ch">−'+f(Math.abs(o.risque))+'</i></td></tr>'});
h+='<tr class=t><td class=l>Total</td><td></td><td></td><td></td><td></td><td></td>'+C(f(tt),wt)+'<td><i class=n style="min-width:'+wr+'ch">−'+f(tr)+'</i></td></tr></table>'}else h+='<div class=s>aucun ordre</div>';
[['win','WIN','p','+','Gain'],['sl','SL','n','−','Perte']].forEach(function(z){var L=X[z[0]]||[];h+='<h3>'+z[1]+'</h3>';if(!L.length){h+='<div class=s>aucun</div>';return}
var t=L.reduce(function(a,o){return a+Math.abs(o.usd)},0),ww=Math.max(W(L,function(o){return f(Math.abs(o.usd))}),f(t).length)+1;
h+='<table><tr><th class=l>Ticker</th><th>Compte</th><th>'+z[4]+' $</th></tr>';
L.forEach(function(o){h+='<tr><td class=l><b>'+o.ticker+'</b></td><td>'+o.compte+'</td><td><i class='+z[2]+' style="min-width:'+ww+'ch">'+z[3]+f(Math.abs(o.usd))+'</i></td></tr>'});
h+='<tr class=t><td class=l>Total</td><td></td><td><i class='+z[2]+' style="min-width:'+ww+'ch">'+z[3]+f(t)+'</i></td></tr></table>'});
document.getElementById('x').innerHTML=h};if(window.XD)XR(window.XD);
