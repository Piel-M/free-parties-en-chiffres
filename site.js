{
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nb=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const dateLongue=d=>{const[a,m,j]=d.split('-');return(j?(+j===1?'1er ':+j+' '):'')+(m?MOIS[m-1]+' ':'')+a};
const an=e=>+e.d.slice(0,4);
const plat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const nomPays=c=>(PAYS[c]&&PAYS[c].n)||AUTRES_NOMS[c]||c;
const FIAB={O:['Bilan officiel',3,'Rapport public, préfecture ou police, parfois cité par la presse.'],P:['Presse',2,'Un ou plusieurs médias, sans document officiel retrouvé.'],C:['Chronologie',1,'Tenue par des passionnés, des associations ou une encyclopédie. L’affluence vient souvent des participants.'],A:['Annonce ou témoignage',0,'Annonce de fête ou message isolé. Rien ne prouve que la fête a eu lieu. Visible seulement avec « Toutes les données ».']};
const fiab=f=>`<span class="fia">${[1,2,3].map(i=>`<i class="${i<=FIAB[f][1]?'p':''}"></i>`).join('')}&nbsp;${FIAB[f][0]}</span>`;
const STATUT={a:['Autorisée','Accord d’une administration ou fête déclarée sans interdiction.'],t:['Tolérée','Accord du propriétaire ou compromis avec les autorités, sans autorisation officielle connue.'],n:['Non autorisée','Interdite, non déclarée ou arrêtée faute d’autorisation, d’après les sources.'],r:['Avant toute règle','En France, aucune déclaration n’était prévue avant mai 2002, date d’application de la loi de 2001. Ces fêtes n’étaient donc ni autorisées ni soumises à autorisation.'],i:['Statut non précisé','Les sources ne disent pas si la fête était autorisée. Ce n’est donc pas compté comme autorisé.']};
const statut=e=>e.st||(e.c==='FR'&&e.d<'2002-05-03'?'r':'i');
let tout=false;try{tout=localStorage.getItem('fp-mode')==='tout'}catch(x){}
const admis=e=>tout||!e.el;
const plage=p=>p[0]===p[1]?nb(p[1]):`${nb(p[0])} à ${nb(p[1])}`;
const blesses=e=>(e.bf||0)+(e.bp||0)+(e.bt||0);
const sources=s=>`<ul class="src">${s.map(i=>`<li><a href="${esc(SOURCES[i].u)}">${esc(SOURCES[i].t)}</a>${SOURCES[i].x?' <span class="small">(lue par extrait)</span>':''}</li>`).join('')}</ul>`;
const TOUT=[...EVENEMENTS.map(e=>({...e,t:'f'})),...LOIS.map(e=>({...e,t:'l'}))].sort((a,b)=>b.d<a.d?-1:b.d>a.d?1:0);
TOUT.forEach((e,i)=>{e.i=i;e.cherche=plat([e.n,e.l||'',e.x,e.d,nomPays(e.c),e.sai||'',e.t==='l'?'loi':STATUT[statut(e)][0]].join(' '))});
const FETES=TOUT.filter(e=>e.t==='f'),fetes=()=>FETES.filter(admis);

const fiche=e=>{const L=[];
 if(e.p)L.push(['Participants',plage(e.p)]);
 if(e.fo)L.push(['Forces déployées',nb(e.fo)]);
 if(e.v)L.push(['Amendes ou infractions',nb(e.v)]);
 if(e.a)L.push(['Interpellations ou gardes à vue',nb(e.a)]);
 if(e.vol)L.push(['Matériel saisi',nb(e.vol)+' m³']);
 if(e.sai)L.push(['Saisie',esc(e.sai)]);
 if(e.m)L.push(['Décès',e.m]);
 if(e.bp)L.push(['Blessés, participants',e.bp]);
 if(e.bf)L.push(['Blessés, forces de l’ordre',e.bf]);
 if(e.bt)L.push(['Blessés',e.bt]);
 if(e.sec)L.push(['Pris en charge par les secours',nb(e.sec)]);
 if(e.ss)L.push(['Sound systems',nb(e.ss)]);
 if(e.t==='f')L.unshift(['Statut',STATUT[statut(e)][0]]);
 return `<p>${esc(e.x)}</p>${L.length?`<dl>${L.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`:''}${e.f?`<div class="ligne" style="justify-content:start">${fiab(e.f)}${e.el?'<span class="frag">Donnée fragile</span>':''}</div>`:''}${sources(e.s)}`};

/* Mur de son */
const MES={fetes:['Fêtes recensées',50,'50 fêtes','fêtes recensées'],participants:['Participants',20000,'20 000 participants','participants'],interventions:['Interventions de gendarmerie',250,'250 interventions'],saisies:['Saisies de matériel',5,'5 saisies'],doc:['Fêtes détaillées sur ce site',1,'une fête']};
const SRC={fetes:()=>`<a href="${SOURCES.dumont.u}">rapport Dumont</a> jusqu’en 2007, <a href="${SOURCES.senat.u}">Sénat</a> depuis 2017${tout?`. En pointillé, l’estimation de l’association Freeform pour 2015, fêtes déclarées comprises (<a href="${SOURCES.senat.u}">citée par le Sénat</a>)`:''}`,participants:()=>SRC.fetes().split('. En')[0],interventions:()=>`<a href="${SOURCES.senat.u}">Sénat</a>`,saisies:()=>`comptages minimaux des collectifs : <a href="${SOURCES.street.u}">fonds de soutien juridique</a> (2014), <a href="${SOURCES.basta.u}">Basta!</a> (2019 et 2020), <a href="${SOURCES.manif.u}">Tekno Anti Rep</a> (2024 et <a href="${SOURCES.antirep.u}">2025</a>)`,doc:()=>'la chronologie de ce site. Ce n’est pas un total national, seulement les fêtes dont une trace a été retrouvée'};
const EST={2015:1500};
const serie=()=>{if(mes!=='doc')return FRANCE[mes];const D={};fetes().filter(e=>e.c==='FR').forEach(e=>{const a=an(e);if(a>1999)D[a]=(D[a]||0)+1});return D};
const ANS=[...Array(27)].map((_,i)=>2000+i);
let mes='fetes',sel=2025;
$('mm').innerHTML=Object.entries(MES).map(([k,v])=>`<button data-k="${k}">${v[0]}</button>`).join('');
const mur=()=>{const s=$('mur');s.style.height='';const W=s.clientWidth;let H=s.clientHeight;if(!W)return;
 const D=serie(),est=tout&&mes==='fetes'?EST:{},NB=ANS.length,U=MES[mes][1],max=Math.max(...Object.values(D),...Object.values(est)),pas=W/NB,w=pas*(W<600?.86:.8),h=Math.min((H-50)/(max/U),w*2.1);H=Math.min(H,Math.max(130,Math.ceil(h*max/U)+50));s.style.height=H+'px';const sol=H-24;
 let o='';const haut=h>w*1.35,cx=w/2,r=Math.min(w*.36,h*(haut?.27:.38));
 const caisse=`<g id="caisse"><rect width="${w}" height="${h-1.5}" rx="${Math.min(2,w*.1)}" fill="var(--wall)"/><circle cx="${cx}" cy="${haut?h*.64:h*.48}" r="${r}" fill="none" stroke="var(--cone)" stroke-width="${Math.max(1,r*.16)}"/><circle cx="${cx}" cy="${haut?h*.64:h*.48}" r="${r*.34}" fill="var(--cone)"/>${haut?`<rect x="${w*.2}" y="${h*.12}" width="${w*.6}" height="${h*.14}" rx="1" fill="var(--cone)"/>`:''}</g>`;
 ANS.forEach((a,i)=>{const x=i*pas+(pas-w)/2,v=D[a];
  if(v){const t=v/U*h;o+=`<clipPath id="k${i}"><rect x="${x}" y="${sol-t}" width="${w}" height="${t}"/></clipPath><g clip-path="url(#k${i})"${a===sel?' style="--wall:var(--pop)"':''}>`;for(let j=0;j<Math.ceil(v/U);j++)o+=`<use href="#caisse" x="${x}" y="${sol-(j+1)*h+.75}"/>`;o+='</g>'}
  if(est[a])for(let j=0;j<Math.ceil(est[a]/U);j++)o+=`<rect x="${x+.75}" y="${sol-(j+1)*h+1}" width="${w-1.5}" height="${h-2}" fill="none" stroke="${a===sel?'var(--pop)':'var(--heroink)'}" stroke-dasharray="2 2"/>`;
  if(W>700||a%5===0||a===sel)if(!(W<=700&&a!==sel&&Math.abs(a-sel)<3))o+=`<text x="${Math.max(16,Math.min(W-16,i*pas+pas/2))}" y="${H-6}" text-anchor="middle"${a===sel?' style="font-weight:700"':''}>${a}</text>`});
 let deb=null;const rien=mes==='saisies'?['aucun comptage trouvé',['aucun','comptage','trouvé']]:['aucun chiffre national publié',['aucun','chiffre','publié']];
 for(let i=0;i<=NB;i++){const v=i<NB&&!D[2000+i]&&!est[2000+i];if(v&&deb===null)deb=i;if(!v&&deb!==null){const x1=deb*pas+4,x2=i*pas-4,m=(x1+x2)/2;if(x2-x1>80){o+=`<line x1="${x1}" x2="${x2}" y1="${sol-3}" y2="${sol-3}" stroke="var(--heroink)" stroke-width="2" stroke-dasharray="3 5"/>`;const T=x2-x1>230?[rien[0]]:rien[1];T.forEach((l,k)=>o+=`<text x="${m}" y="${sol-14-(T.length-1-k)*16}" text-anchor="middle">${l}</text>`)}deb=null}}
 if(D[sel]&&W>=600){const i=sel-2000;o+=`<text x="${Math.max(24,Math.min(W-24,i*pas+pas/2))}" y="${sol-D[sel]/U*h-7}" text-anchor="middle" style="font-size:16px;font-weight:700">${nb(D[sel])}</text>`}
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=`<defs>${caisse}</defs>`+o+`<line x1="0" x2="${W}" y1="${sol}" y2="${sol}" stroke="var(--heroink)" stroke-width="2"/>`;
 [...$('mm').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===mes));
 $('unite').innerHTML=`Une enceinte représente ${MES[mes][2]}. Touchez une année pour lire ses chiffres. Sources : ${SRC[mes]()}.`;
 const f=FRANCE.fetes[sel],p=FRANCE.participants[sel],n=FRANCE.interventions[sel],au=FRANCE.autorisees[sel],de=FRANCE.deces[sel],sa=FRANCE.saisies[sel],ici=fetes().filter(e=>e.c==='FR'&&an(e)===sel).length,lois=LOIS.filter(l=>l.c==='FR'&&an(l)===sel);
 $('lu').innerHTML=`<b>${sel}</b>`+(f||p||n||sa?[f&&`<span>${nb(f)} fêtes recensées</span>`,au&&f&&`<span>dont ${nb(au[0])} autorisées</span>`,p&&`<span>${nb(p)} participants</span>`,f&&p&&`<span>${nb(p/f)} personnes par fête en moyenne</span>`,n&&`<span>${nb(n)} interventions</span>`,sa&&`<span>au moins ${sa} saisies</span>`,de!==undefined&&`<span>${de||'aucun'} décès</span>`,ici&&`<span>${ici} fête${ici>1?'s':''} détaillée${ici>1?'s':''} ici</span>`].filter(Boolean).join(''):`<span>Aucun chiffre national publié</span><span>${ici} fête${ici>1?'s':''} détaillée${ici>1?'s':''} ici</span>`)+(lois.length?`<em>${lois.map(l=>'Loi : '+esc(l.n)).join('. ')}.</em>`:sel===2020?'<em>Année des confinements.</em>':sel===2012?'<em>Seul chiffre officiel de l’année : 43 fêtes dans six départements, dont 10 déclarées.</em>':sel===2015?'<em>Estimation de l’association Freeform : environ 1 500 fêtes, déclarées ou non.</em>':sel>2003&&sel<2008?'<em>Chiffres de la gendarmerie seule.</em>':'')};
$('mm').onclick=e=>{const b=e.target.closest('button');if(b){mes=b.dataset.k;if(!serie()[sel])sel=2025;mur()}};
const viser=e=>{const r=$('mur').getBoundingClientRect(),a=2000+Math.max(0,Math.min(26,Math.floor((e.clientX-r.left)/r.width*27)));if(a!==sel){sel=a;mur()}};
$('mur').addEventListener('click',viser);$('mur').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')viser(e)});
$('mur').addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();sel=Math.max(2000,Math.min(2026,sel+k));mur()}});
const vu=v=>v?nb(v):'–';
$('tabfr').innerHTML=`<table><thead><tr><th>Année</th><th>Fêtes</th><th>Participants</th><th>Interventions</th><th>Autorisées</th></tr></thead><tbody>${ANS.filter(a=>FRANCE.fetes[a]).map(a=>`<tr><td>${a}</td><td>${vu(FRANCE.fetes[a])}</td><td>${vu(FRANCE.participants[a])}</td><td>${vu(FRANCE.interventions[a])}</td><td>${FRANCE.autorisees[a]?FRANCE.autorisees[a][0]:'–'}</td></tr>`).join('')}</tbody></table>`;

/* Carte et chronologie */
const etat={pays:'',annee:null,type:'',q:'',max:12};
const CH=['','FR','GB','IT','ES','CZ'];
$('cp').innerHTML=CH.map(c=>`<button data-c="${c}">${c?nomPays(c):'Europe'}</button>`).join('')+`<select id="cs" aria-label="Autre pays" style="width:auto;flex:1 1 130px"><option value="">Autre pays</option>${[...Object.keys(PAYS),...Object.keys(AUTRES_NOMS)].filter(c=>!CH.includes(c)).map(c=>[c,nomPays(c)]).sort((a,b)=>a[1].localeCompare(b[1],'fr')).map(([c,n])=>`<option value="${c}">${n}</option>`).join('')}</select>`;
const duPays=e=>!etat.pays||e.c===etat.pays||e.c2===etat.pays;
const duType=e=>({'':1,f:e.t==='f',l:e.t==='l',c:e.cle,b:e.m||blesses(e),s:e.vol||e.sai,a:e.st==='a'||e.st==='t',n:e.st==='n',i:e.t==='f'&&statut(e)==='i',r:e.t==='f'&&statut(e)==='r'})[etat.type];
const duMot=e=>!etat.q||plat(etat.q).split(/\s+/).every(m=>e.cherche.includes(m));
const base=()=>TOUT.filter(e=>admis(e)&&duPays(e)&&duType(e)&&duMot(e));
const EUROPE=[24,62,800,734];
let vue=[...EUROPE],anim=0;
const eu=$('eu'),NS='http://www.w3.org/2000/svg';
eu.innerHTML=`<g id="terres">${PAYS_TRACES.map(p=>`<path d="${p.d}" data-c="${p.c}" fill="var(--t${PAYS[p.c]?PAYS[p.c].niv:0})"><title>${nomPays(p.c)}</title></path>`).join('')}</g><g id="pts"></g>`;
FETES.forEach(e=>{[e.X,e.Y]=projeter(e.lo,e.la)});
const echelle=()=>{const r=eu.getBoundingClientRect();return Math.min(r.width/vue[2],r.height/vue[3])||1};
const rayon=e=>e.p?Math.max(4,Math.sqrt(e.p[1])*.062+2):4;
const visibles=()=>base().filter(e=>e.t==='f'&&(etat.annee===null||an(e)===etat.annee));
const points=()=>{const k=echelle(),ok=new Set(visibles().map(e=>e.i)),fantomes=etat.annee!==null?base().filter(e=>e.t==='f'&&an(e)<etat.annee):[];
 const tri=[...FETES].filter(e=>ok.has(e.i)).sort((a,b)=>rayon(b)-rayon(a));
 $('pts').innerHTML=fantomes.map(e=>`<circle cx="${e.X.toFixed(1)}" cy="${e.Y.toFixed(1)}" r="${2.5/k}" fill="var(--ink)" opacity=".28" pointer-events="none"/>`).join('')
 +tri.map(e=>`<circle data-i="${e.i}" cx="${e.X.toFixed(1)}" cy="${e.Y.toFixed(1)}" r="${rayon(e)/k}" fill="${choisi.includes(e.i)?'var(--pop)':e.p?'var(--ink)':'var(--bg)'}" fill-opacity="${e.p?.82:1}" stroke="${e.p?'var(--bg)':'var(--ink)'}" stroke-width="${1.6/k}"${e.el?` stroke-dasharray="${2/k}"`:''}><title>${esc(e.n)}, ${an(e)}</title></circle>`).join('')};
const cadrer=()=>{const t=etat.pays&&PAYS_TRACES.find(p=>p.c===etat.pays);let b=[...EUROPE];
 if(t){const[a,c,d,f]=[Math.max(0,t.b[0]),Math.max(0,t.b[1]),Math.min(CARTE_L,t.b[2]),Math.min(CARTE_H,t.b[3])],w=Math.max(d-a,110),h=Math.max(f-c,110),m=22;b=[(a+d)/2-w/2-m,(c+f)/2-h/2-m,w+2*m,h+2*m]}
 cancelAnimationFrame(anim);const dep=[...vue],t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden?0:450;
 const pas=t=>{const f=dur?Math.min(1,(t-t0)/dur):1,g=1-(1-f)**3;vue=dep.map((v,i)=>v+(b[i]-v)*g);eu.setAttribute('viewBox',vue.map(v=>v.toFixed(1)).join(' '));points();if(f<1)anim=requestAnimationFrame(pas)};
 if(dur)anim=requestAnimationFrame(pas);else pas(t0)};
let choisi=[],rang=0;
const popup=()=>{const p=$('pop');if(!choisi.length){p.hidden=true;return}
 const e=TOUT[choisi[rang]];p.hidden=false;
 p.innerHTML=`<div class="tete"><div><h3>${esc(e.n)}</h3><span class="small">${esc(e.l)}, ${nomPays(e.c)}, ${dateLongue(e.d)}</span></div><button class="btn" data-x aria-label="Fermer la fiche">×</button></div><div class="fiche">${choisi.length>1?`<div class="ligne"><span class="small">Fête ${rang+1} sur ${choisi.length} à cet endroit</span><button class="btn" data-s>Fête suivante</button></div>`:''}${fiche(e)}</div>`};
$('pop').onclick=e=>{if(e.target.closest('[data-x]')){choisi=[];points();popup()}else if(e.target.closest('[data-s]')){rang=(rang+1)%choisi.length;popup()}};
eu.addEventListener('click',ev=>{const r=eu.getBoundingClientRect(),k=echelle(),ox=r.left+(r.width-vue[2]*k)/2,oy=r.top+(r.height-vue[3]*k)/2,x=(ev.clientX-ox)/k+vue[0],y=(ev.clientY-oy)/k+vue[1];
 const proches=visibles().map(e=>({e,d:Math.hypot(e.X-x,e.Y-y)*k-rayon(e)})).filter(o=>o.d<10).sort((a,b)=>a.d-b.d);
 if(proches.length){const o=proches[0].e;choisi=visibles().filter(e=>Math.hypot(e.X-o.X,e.Y-o.Y)*k<5).map(e=>e.i);choisi=[o.i,...choisi.filter(i=>i!==o.i)];rang=0;points();popup();$('pop').scrollIntoView({block:'nearest'});return}
 const c=ev.target.dataset&&ev.target.dataset.c;if(c)poser({pays:c===etat.pays?'':c})});
const ligne=e=>`<details class="ev${e.t==='l'?' loi':''}" data-i="${e.i}"><summary><time datetime="${e.d}">${e.d.length>4?dateLongue(e.d).replace(/^(?:\d+|1er) /,'').replace(/^(.{3,4}?)\S* (\d{4})$/,(m,a,b)=>({janvier:'janv.','février':'févr.',mars:'mars',avril:'avril',mai:'mai',juin:'juin',juillet:'juil.','août':'août',septembre:'sept.',octobre:'oct.',novembre:'nov.','décembre':'déc.'}[m.split(' ')[0]]+' '+b)):e.d}</time><div><h3>${esc(e.n)}</h3><span class="ou">${e.l?esc(e.l)+', ':''}${nomPays(e.c)}${e.t==='f'?`. ${STATUT[statut(e)][0]}`:''}</span>${e.el?'<span class="frag">Donnée fragile</span>':''}</div><span class="val">${e.p?nb(e.p[1]):''}</span></summary><div class="fiche"></div></details>`;
const histo=()=>{
 const h=$('hist'),W=h.clientWidth-108||300,B=base().filter(e=>e.t==='f'),N={};B.forEach(e=>N[an(e)]=(N[an(e)]||0)+1);const m=Math.max(1,...Object.values(N)),t=(W-26)/36;
 h.setAttribute('viewBox',`0 0 ${h.clientWidth} 46`);h.innerHTML=[...Array(37)].map((_,i)=>{const a=1990+i,v=N[a]||0,H=v/m*42;return`<rect data-a="${a}" x="${54+13+i*t-t*.4}" y="${46-Math.max(H,1.5)}" width="${t*.8}" height="${Math.max(H,1.5)}" fill="${a===etat.annee?'var(--pop)':'var(--ink)'}"/>`}).join('');};
const liste=()=>{const L=base().filter(e=>etat.annee===null||an(e)===etat.annee),f=L.filter(e=>e.t==='f').length,l=L.length-f;
 const pays=etat.pays?PAYS[etat.pays]:null;
 $('nb').textContent=L.length?`${[f&&`${f} fête${f>1?'s':''}`,l&&`${l} loi${l>1?'s':''}`].filter(Boolean).join(' et ')}.${f?' À droite, l’affluence la plus haute citée.':''}${etat.pays==='FR'&&FRANCE.fetes[etat.annee]&&!etat.type&&!etat.q?` La police et la gendarmerie en ont recensé ${nb(FRANCE.fetes[etat.annee])} cette année-là, surtout de petites fêtes.`:''}`:'';
 $('liste').innerHTML=L.length?L.slice(0,etat.max).map(ligne).join(''):`<p>${etat.pays&&!TOUT.some(e=>admis(e)&&duPays(e))?esc(pays?pays.x+(TOUT.some(duPays)?' Activez « Toutes les données » pour voir les annonces et les cas mal documentés.':''):nomPays(etat.pays)+' : aucune fête documentée et aucun chiffre trouvé.'):'Rien ne correspond à ces filtres.'} </p><button class="btn" id="raz" style="margin-top:14px">Effacer les filtres</button>`;
 $('suite').hidden=L.length<=etat.max;$('suite').textContent=`Afficher la suite (${L.length-etat.max})`;
 histo();
 $('anlab').textContent=etat.annee??'1990 à 2026';$('annee').value=etat.annee??2026;$('toutes').setAttribute('aria-pressed',etat.annee===null);
 [...$('cp').querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===etat.pays));$('cs').value=CH.includes(etat.pays)?'':etat.pays;
 eu.querySelectorAll('path').forEach(p=>p.classList.toggle('on',p.dataset.c===etat.pays))};
const poser=o=>{const cp='pays'in o&&o.pays!==etat.pays;Object.assign(etat,{max:12},o);if(cp||'annee'in o||'type'in o||'q'in o){choisi=[];popup()}liste();if(cp)cadrer();else points()};
$('liste').addEventListener('toggle',ev=>{const d=ev.target;if(!d.open)return;const e=TOUT[d.dataset.i],f=d.querySelector('.fiche');if(!f.innerHTML)f.innerHTML=fiche(e);if(e.t==='f'){choisi=[e.i];rang=0;points();choisi=[e.i]}},true);
$('liste').addEventListener('click',e=>{if(e.target.id==='raz'){$('q').value='';$('type').value='';poser({pays:'',annee:null,type:'',q:''})}});
$('cp').addEventListener('click',e=>{const b=e.target.closest('button');if(b)poser({pays:b.dataset.c})});
$('cs').addEventListener('change',e=>poser({pays:e.target.value}));
$('suite').onclick=()=>{etat.max+=24;liste()};
$('q').addEventListener('input',e=>poser({q:e.target.value.trim()}));
$('type').addEventListener('change',e=>poser({type:e.target.value}));
let film=0;const stop=()=>{clearInterval(film);film=0;$('lecture').textContent='Lecture'};
$('annee').addEventListener('input',e=>{stop();poser({annee:+e.target.value})});
$('moins').onclick=()=>{stop();poser({annee:Math.max(1990,(etat.annee??2027)-1)})};
$('plus').onclick=()=>{stop();poser({annee:Math.min(2026,(etat.annee??1989)+1)})};
$('toutes').onclick=()=>{stop();poser({annee:null})};
$('hist').addEventListener('click',e=>{const a=e.target.dataset.a;if(a){stop();poser({annee:+a})}});
$('lecture').onclick=()=>{if(film){stop();return}let a=etat.annee===null||etat.annee===2026?1990:etat.annee;poser({annee:a});$('lecture').textContent='Pause';film=setInterval(()=>{if(++a>2026){stop();return}poser({annee:a})},1100)};
const intro=()=>{const F=fetes(),c=k=>F.filter(e=>statut(e)===k).length;$('intro').textContent=`${F.length} fêtes et ${LOIS.length} textes de loi dans ${new Set(F.map(e=>e.c)).size} pays, de 1990 à 2026. ${c('n')} n’étaient pas autorisées, ${c('a')} l’étaient, ${c('t')} étaient tolérées et ${c('r')} datent d’avant toute règle en France. Pour les ${c('i')} autres, les sources ne le disent pas.`};

/* Comparaison */
const CRIT={
 p:['Participants',e=>e.p&&e.p[1],v=>nb(v),'Estimation la plus haute citée. Les records datent des teknivals encadrés par l’État, entre 2003 et 2006.'],
 vol:['m³ saisis',e=>e.vol,v=>nb(v)+' m³',()=>{const L=fetes().filter(e=>e.vol);return`${nb(L.reduce((a,e)=>a+e.vol,0))} m³ en ${L.length} saisies, les seules dont le volume a été rendu public. D’autres saisies sont connues en nombre d’enceintes ou en euros : filtrez la chronologie sur « Avec saisie de matériel ».`}],
 fo:['Forces déployées',e=>e.fo,v=>nb(v),'Policiers, gendarmes ou militaires, au maximum annoncé.'],
 r:['Policiers pour 100 personnes',e=>e.fo&&e.p&&e.fo/e.p[1]*100,v=>v.toFixed(v<10?1:0).replace('.',','),'Calcul du site : forces déployées divisées par l’affluence la plus haute. Une petite fête mobilise bien plus, par personne, qu’un grand teknival.'],
 v:['Amendes et infractions',e=>e.v,v=>nb(v),'Les services ne comptent pas tous la même chose : amendes, procès-verbaux ou infractions relevées.'],
 a:['Interpellations',e=>e.a,v=>nb(v),'Arrestations, gardes à vue ou mises en cause.'],
 b:['Blessés',e=>blesses(e)||0,v=>nb(v),'Participants et forces de l’ordre réunis, dans les bilans publiés. Les blessés parmi les participants sont souvent sous-comptés : à Redon, Amnesty parle de dizaines.'],
 m:['Décès',e=>e.m,v=>v,()=>`${fetes().reduce((a,e)=>a+(e.m||0),0)} décès dans les fêtes documentées ici, dont des accidents de la route, des overdoses et une noyade. Ce n’est pas un total européen.`],
 sec:['Secours',e=>e.sec,v=>nb(v),'Personnes prises en charge, du pansement à l’urgence absolue. Les bilans ne sont pas toujours comparables.'],
 ss:['Sound systems',e=>e.ss,v=>nb(v),'Nombre annoncé par les organisateurs ou les chronologies.']};
let crit='vol',tous=false;
$('cm').innerHTML=Object.entries(CRIT).map(([k,v])=>`<button data-k="${k}">${v[0]}</button>`).join('');
const barres=()=>{const[,g,f,x]=CRIT[crit],L=fetes().filter(e=>g(e)).sort((a,b)=>g(b)-g(a)||b.d.localeCompare(a.d)),m=g(L[0]),N=tous?L.length:8;
 [...$('cm').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===crit));$('cmx').textContent=typeof x==='function'?x():x;
 $('barres').innerHTML=L.slice(0,N).map(e=>`<details class="ev bar" data-i="${e.i}"><summary><div><h3>${esc(e.n)}</h3><span class="ou">${esc(e.l)}, ${nomPays(e.c)}, ${an(e)}</span></div><span class="val">${f(g(e))}</span><div class="piste"><i style="width:${g(e)/m*100}%"></i></div></summary><div class="fiche"></div></details>`).join('');
 $('bplus').hidden=L.length<=8||tous;$('bplus').textContent=`Afficher tout le classement (${L.length})`};
$('cm').onclick=e=>{const b=e.target.closest('button');if(b){crit=b.dataset.k;tous=false;barres()}};
$('bplus').onclick=()=>{tous=true;barres()};
$('barres').addEventListener('toggle',ev=>{const d=ev.target,f=d.querySelector('.fiche');if(d.open&&!f.innerHTML)f.innerHTML=fiche(TOUT[d.dataset.i])},true);

/* France en grand */
$('gros').innerHTML=[
 ['90 %','des fêtes de 2025 ont réuni moins de 500 personnes, et 63 % moins de 200.',['senat','impact']],
 ['5 h 25','de durée moyenne pour une intervention qui met fin à une fête en 2025, contre 14 minutes pour un tapage nocturne.',['senat']],
 ['10 à 15 %','des fêtes donnent lieu à une saisie, selon les procureurs. Le Sénat précise que ce taux vient d’articles de presse.',['senat']],
 ['1 129','contraventions pour 2 717 fêtes entre 2019 et 2024.',['senat']],
 ['4 décès','et environ 1 000 prises en charge par les secours de 2023 à 2025, selon le bilan présenté avec la loi RIPOST.',['impact','antirep']],
 ['70 %','des fêtes ont lieu sur un terrain privé. Le sud et l’ouest en concentrent plus de la moitié.',['senat']],
 ['66 %','des participants travaillent, 21 % étudient et 10 % sont au chômage.',['senat']],
 ['5','fêtes autorisées en 2007 en zone gendarmerie, sur 140 recensées.',['dumont']]
].map(([b,t,s])=>`<div><b>${b}</b><p>${t} <span class="small">${s.map(i=>`<a href="${SOURCES[i].u}">${{senat:'Sénat',impact:'Étude d’impact',antirep:'Tekno Anti Rep',dumont:'Rapport Dumont'}[i]}</a>`).join(', ')}</span></p></div>`).join('');

const AU=[...Object.entries(FRANCE.autorisees)].map(([a,[x,t]])=>[a,x,t]);
$('auto').innerHTML=AU.map(([a,x,t])=>`<div><span>${a}${a==='2012'?', partiel':''}</span><span class="part" title="${x} sur ${t}"><i style="width:${x/t*100}%"></i></span><b>${x} sur ${t}</b></div>`).join('');
$('deps').innerHTML=`<table><thead><tr><th>Département</th><th>2006</th><th>2007</th></tr></thead><tbody>${Object.entries(DEPARTEMENTS).sort((a,b)=>(b[1][0]+b[1][1])-(a[1][0]+a[1][1])||NOMS_DEP[a[0]].localeCompare(NOMS_DEP[b[0]],'fr')).map(([k,v])=>`<tr><td>${NOMS_DEP[k]}</td><td>${v[0]||'–'}</td><td>${v[1]||'–'}</td></tr>`).join('')}</tbody></table>`;

/* Pays */
const NIV=['Connu de nom','Événements isolés','Bilans et comptages partiels','Séries annuelles'];
const cartePays=([c,p])=>{const n=EVENEMENTS.filter(e=>admis(e)&&(e.c===c||e.c2===c)).length,D=[['Déclaration ou seuil',p.seuil],['Organisateur',p.orga],['Participant',p.part],['Matériel',p.mat]].filter(d=>d[1]);
 return`<details class="pays" id="p-${c}"${c==='FR'?' open':''}><summary><div><h3>${p.n}</h3><span class="ou">${p.st||'Loi non étudiée'}</span></div><span class="niv" role="img" aria-label="${NIV[p.niv]}">${[1,2,3].map(i=>`<i class="${i<=p.niv?'p':''}"></i>`).join('')}</span></summary><div class="fiche"><p>${esc(p.x)}</p>${D.length?`<dl>${D.map(d=>`<div><dt>${d[0]}</dt><dd>${esc(d[1])}</dd></div>`).join('')}</dl>`:''}${n?`<button class="btn" data-voir="${c}" style="justify-self:start">Voir ${n>1?`les ${n} fêtes`:'la fête'} sur la carte</button>`:''}${sources(p.s)}</div></details>`};
const EP=Object.entries(PAYS),mi=13;
const listePays=()=>{const o=new Set([...document.querySelectorAll('#lp details[open]')].map(d=>d.id));$('lp').innerHTML=`<div>${EP.slice(0,mi).map(cartePays).join('')}</div><div>${EP.slice(mi).map(cartePays).join('')}</div>`;if(o.size)document.querySelectorAll('#lp details').forEach(d=>d.open=o.has(d.id))};
$('sans').textContent=`Aucun événement documenté ni chiffre trouvé pour : ${Object.values(AUTRES_NOMS).sort((a,b)=>a.localeCompare(b,'fr')).join(', ')}.`;
$('lp').addEventListener('click',e=>{const b=e.target.closest('[data-voir]');if(b){poser({pays:b.dataset.voir,annee:null,type:'',q:''});$('q').value='';$('type').value='';$('carte').scrollIntoView()}});

/* Fiabilité */
const niveaux=()=>$('nivs').innerHTML=['O','P','C','A'].map(k=>`<li>${fiab(k)}<br>${FIAB[k][2]} ${EVENEMENTS.filter(e=>e.f===k).length} fêtes.</li>`).join('');
$('stats').innerHTML=['a','t','n','r','i'].map(k=>`<li><b>${STATUT[k][0]}.</b> ${STATUT[k][1]}</li>`).join('');
const K={off:'Documents officiels',presse:'Presse',asso:'Associations et collectifs',chrono:'Chronologies et encyclopédies'};
$('stitre').textContent=`Voir les ${Object.keys(SOURCES).length} sources`;$('extr').textContent=`${Object.values(SOURCES).filter(s=>s.x).length} sources sur ${Object.keys(SOURCES).length} n’ont pu être lues que par extrait, car leur site refuse les lecteurs automatiques ou la page n’a pas été ouverte en entier. Elles sont signalées partout où elles servent.`;
$('srcs').innerHTML=Object.entries(K).map(([k,t])=>{const S=Object.keys(SOURCES).filter(i=>SOURCES[i].k===k);return`<div class="fiche"><h3>${t} (${S.length})</h3>${sources(S)}</div>`}).join('');

/* Navigation */
const liens=[...document.querySelectorAll('nav a')],vueSec=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting)liens.forEach(a=>{const on=a.hash==='#'+e.target.id;if(on){a.setAttribute('aria-current','true');const n=a.parentNode;n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.clientWidth/2,behavior:'auto'})}else a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50%'});
document.querySelectorAll('main>section').forEach(s=>vueSec.observe(s));
const modes=[$('mode'),...document.querySelectorAll('#ms button')];
const appliquer=()=>{document.documentElement.classList.toggle('tout',tout);$('mode').innerHTML=tout?'Tout<span>es les données</span>':'<span>Données s</span><b>S</b>ourcées';$('mode').setAttribute('aria-pressed',tout);document.querySelectorAll('#ms button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='tout')===tout));
 $('mx').textContent=tout?`Vous voyez aussi ${EVENEMENTS.filter(e=>e.el).length} données fragiles : annonces jamais vérifiées, pages illisibles, fêtes payantes ou d’un genre voisin. Elles sont entourées de pointillés sur la carte.`:'Fêtes citées par un bilan officiel, la presse ou une chronologie connue du milieu.';
 choisi=[];popup();intro();liste();points();barres();listePays();niveaux();mur()};
const changer=v=>{tout=v;try{localStorage.setItem('fp-mode',v?'tout':'sur')}catch(x){}appliquer()};
$('mode').onclick=()=>changer(!tout);$('ms').onclick=e=>{const b=e.target.closest('button');if(b)changer(b.dataset.m==='tout')};
cadrer();appliquer();
const roMur=new ResizeObserver(mur);roMur.observe($('mur'));
const roCarte=new ResizeObserver(()=>{points();histo()});roCarte.observe(eu);
}
