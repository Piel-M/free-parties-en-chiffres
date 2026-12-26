import {ESTIMATIONS, SERIES} from '../donnees/france.js';
import {LOIS} from '../donnees/lois.js';
import {listerFetes} from './chronologie.js';
import {afficheTout, surChangementDeJeu} from './jeu.js';
import {accorder, ecouterBoutons, formaterNombre, lier, lireAnnee, marquerBouton, remplirBoutons, trouver} from './outils.js';

const PREMIERE_ANNEE = 2000;
const DERNIERE_ANNEE = 2026;
const ANNEES = Array.from({length: DERNIERE_ANNEE - PREMIERE_ANNEE + 1}, (_, i) => PREMIERE_ANNEE + i);
const ANNEE_PAR_DEFAUT = 2025;
const LARGEUR_ORDINATEUR = 700;

const citerComptagesOfficiels = () => `${lier('dumont', 'rapport Dumont')} jusqu’en 2007, ${lier('senat', 'Sénat')} depuis 2017`;

const MESURES = {
  fetes: {
    nom: 'Fêtes recensées', unite: 50, legende: '50 fêtes', vide: 'aucun chiffre national publié',
    citer: () => citerComptagesOfficiels() + (afficheTout() ? `. En pointillé, l’estimation de l’association Freeform pour 2015, fêtes déclarées comprises (${lier('senat', 'citée par le Sénat')})` : '')
  },
  participants: {nom: 'Participants', unite: 20000, legende: '20 000 participants', vide: 'aucun chiffre national publié', citer: citerComptagesOfficiels},
  interventions: {nom: 'Interventions de gendarmerie', unite: 250, legende: '250 interventions', vide: 'aucun chiffre national publié', citer: () => lier('senat', 'Sénat')},
  saisies: {
    nom: 'Saisies de matériel', unite: 5, legende: '5 saisies', vide: 'aucun comptage trouvé',
    citer: () => `comptages minimaux des collectifs : ${lier('street', 'fonds de soutien juridique')} (2014), ${lier('basta', 'Basta!')} (2019 et 2020), ${lier('manif', 'Tekno Anti Rep')} (2024 et ${lier('antirep', '2025')})`
  },
  site: {
    nom: 'Fêtes détaillées sur ce site', unite: 1, legende: 'une fête', vide: 'aucune fête détaillée',
    citer: () => 'la chronologie de ce site. Ce n’est pas un total national, seulement les fêtes dont une trace a été retrouvée'
  }
};

const PRECISIONS = {
  2004: 'Chiffres de la gendarmerie seule.', 2005: 'Chiffres de la gendarmerie seule.', 2007: 'Chiffres de la gendarmerie seule.',
  2012: 'Seul chiffre officiel de l’année : 43 fêtes dans six départements, dont 10 déclarées.',
  2015: 'Estimation de l’association Freeform : environ 1 500 fêtes, déclarées ou non.',
  2020: 'Année des confinements.'
};

const mur = trouver('mur');
let mesure = 'fetes';
let annee = ANNEE_PAR_DEFAUT;

const compterFetesDuSite = a => listerFetes().filter(f => f.pays === 'FR' && f.annee === a).length;

const lireSerie = () => mesure === 'site' ? Object.fromEntries(ANNEES.map(a => [a, compterFetesDuSite(a)]).filter(([, n]) => n)) : SERIES[mesure];

function calculerCadre(serie, estimations) {
  mur.style.height = '';
  const largeur = mur.clientWidth;
  const {unite} = MESURES[mesure];
  const maximum = Math.max(...Object.values(serie), ...Object.values(estimations)) / unite;
  const pas = largeur / ANNEES.length;
  const largeurCaisse = pas * (largeur < 600 ? .86 : .8);
  const hauteurCaisse = Math.min((mur.clientHeight - 50) / maximum, largeurCaisse * 2.1);
  const hauteur = Math.min(mur.clientHeight, Math.max(130, Math.ceil(hauteurCaisse * maximum) + 50));
  mur.style.height = `${hauteur}px`;
  return {largeur, hauteur, sol: hauteur - 24, pas, largeurCaisse, hauteurCaisse, unite};
}

function dessinerModeleDeCaisse({largeurCaisse: l, hauteurCaisse: h}) {
  const haute = h > l * 1.35;
  const rayon = Math.min(l * .36, h * (haute ? .27 : .38));
  const centre = haute ? h * .64 : h * .48;
  const aigu = haute ? `<rect x="${l * .2}" y="${h * .12}" width="${l * .6}" height="${h * .14}" rx="1" fill="var(--membrane)"/>` : '';
  return `<g id="caisse"><rect width="${l}" height="${h - 1.5}" rx="${Math.min(2, l * .1)}" fill="var(--caisse)"/>
    <circle cx="${l / 2}" cy="${centre}" r="${rayon}" fill="none" stroke="var(--membrane)" stroke-width="${Math.max(1, rayon * .16)}"/>
    <circle cx="${l / 2}" cy="${centre}" r="${rayon * .34}" fill="var(--membrane)"/>${aigu}</g>`;
}

function dessinerColonne(cadre, rang, valeur, choisie) {
  const x = rang * cadre.pas + (cadre.pas - cadre.largeurCaisse) / 2;
  const hauteur = valeur / cadre.unite * cadre.hauteurCaisse;
  const caisses = Array.from({length: Math.ceil(valeur / cadre.unite)}, (_, i) => `<use href="#caisse" x="${x}" y="${cadre.sol - (i + 1) * cadre.hauteurCaisse + .75}"/>`).join('');
  return `<clipPath id="colonne${rang}"><rect x="${x}" y="${cadre.sol - hauteur}" width="${cadre.largeurCaisse}" height="${hauteur}"/></clipPath>
    <g clip-path="url(#colonne${rang})"${choisie ? ' style="--caisse:var(--accent)"' : ''}>${caisses}</g>`;
}

function dessinerEstimation(cadre, rang, valeur) {
  const x = rang * cadre.pas + (cadre.pas - cadre.largeurCaisse) / 2;
  return Array.from({length: Math.ceil(valeur / cadre.unite)}, (_, i) => `<rect x="${x + .75}" y="${cadre.sol - (i + 1) * cadre.hauteurCaisse + 1}" width="${cadre.largeurCaisse - 1.5}" height="${cadre.hauteurCaisse - 2}" fill="none" stroke="var(--encre-mur)" stroke-dasharray="2 2"/>`).join('');
}

function dessinerAnnees({largeur, hauteur, pas}) {
  const serre = largeur <= LARGEUR_ORDINATEUR;
  return ANNEES.filter(a => a === annee || !serre || (a % 5 === 0 && Math.abs(a - annee) >= 3)).map(a => {
    const x = Math.max(16, Math.min(largeur - 16, (a - PREMIERE_ANNEE + .5) * pas));
    return `<text x="${x}" y="${hauteur - 6}" text-anchor="middle"${a === annee ? ' font-weight="700"' : ''}>${a}</text>`;
  }).join('');
}

function trouverPeriodesVides(serie, estimations) {
  const periodes = [];
  for (const [rang, a] of ANNEES.entries()) {
    if (serie[a] || estimations[a]) continue;
    const derniere = periodes.at(-1);
    if (derniere && derniere.fin === rang) derniere.fin++;
    else periodes.push({debut: rang, fin: rang + 1});
  }
  return periodes;
}

function dessinerPeriodeVide({pas, sol}, {debut, fin}) {
  const gauche = debut * pas + 4;
  const droite = fin * pas - 4;
  if (droite - gauche < 80) return '';
  const {vide} = MESURES[mesure];
  const lignes = droite - gauche > 230 ? [vide] : vide.replace(' national', '').split(/ (?=[^ ]+$)| (?=chiffre|comptage|fête)/);
  const texte = lignes.map((ligne, i) => `<text x="${(gauche + droite) / 2}" y="${sol - 14 - (lignes.length - 1 - i) * 16}" text-anchor="middle">${ligne}</text>`).join('');
  return `<line x1="${gauche}" x2="${droite}" y1="${sol - 3}" y2="${sol - 3}" stroke="var(--encre-mur)" stroke-width="2" stroke-dasharray="3 5"/>${texte}`;
}

function dessinerValeur({largeur, pas, sol, unite, hauteurCaisse}, valeur) {
  if (!valeur || largeur < 600) return '';
  const x = Math.max(24, Math.min(largeur - 24, (annee - PREMIERE_ANNEE + .5) * pas));
  return `<text class="valeur" x="${x}" y="${sol - valeur / unite * hauteurCaisse - 7}" text-anchor="middle">${formaterNombre(valeur)}</text>`;
}

function decrireAnnee() {
  const {fetes, participants, interventions, saisies, autorisees, deces} = SERIES;
  const surLeSite = compterFetesDuSite(annee);
  const national = fetes[annee] || saisies[annee];
  const morceaux = [
    fetes[annee] && `${formaterNombre(fetes[annee])} fêtes recensées`,
    !national && 'Aucun chiffre national publié',
    participants[annee] && `${formaterNombre(participants[annee])} participants`,
    participants[annee] && `${formaterNombre(participants[annee] / fetes[annee])} personnes par fête en moyenne`,
    interventions[annee] && `${formaterNombre(interventions[annee])} interventions`,
    saisies[annee] && `au moins ${saisies[annee]} saisies`,
    annee in deces && (deces[annee] ? `${deces[annee]} décès` : 'aucun décès'),
    surLeSite && `${accorder(surLeSite, 'fête')} détaillée${surLeSite > 1 ? 's' : ''} ici`
  ].filter(Boolean);
  const phrases = LOIS.filter(l => l.pays === 'FR' && lireAnnee(l.date) === annee).map(l => `Loi : ${l.nom}.`);
  if (autorisees[annee] && fetes[annee]) phrases.push(`En zone gendarmerie, ${autorisees[annee][0]} fêtes autorisées sur ${autorisees[annee][1]}.`);
  if (PRECISIONS[annee]) phrases.push(PRECISIONS[annee]);
  return {morceaux, phrases};
}

function afficherAnnee() {
  const {morceaux, phrases} = decrireAnnee();
  trouver('lecture-annee').innerHTML = `<b>${annee}</b>${morceaux.map(m => `<span>${m}</span>`).join('')}${phrases.length ? `<em>${phrases.join(' ')}</em>` : ''}`;
  mur.setAttribute('aria-valuenow', annee);
  mur.setAttribute('aria-valuetext', `${annee} : ${morceaux.join(', ')}`);
}

function dessinerMur() {
  if (!mur.clientWidth) return;
  const serie = lireSerie();
  const estimations = afficheTout() && mesure === 'fetes' ? ESTIMATIONS : {};
  const cadre = calculerCadre(serie, estimations);
  const colonnes = ANNEES.map((a, rang) => (serie[a] ? dessinerColonne(cadre, rang, serie[a], a === annee) : '') + (estimations[a] ? dessinerEstimation(cadre, rang, estimations[a]) : '')).join('');
  mur.setAttribute('viewBox', `0 0 ${cadre.largeur} ${cadre.hauteur}`);
  mur.innerHTML = `<defs>${dessinerModeleDeCaisse(cadre)}</defs>${colonnes}${dessinerAnnees(cadre)}
    ${trouverPeriodesVides(serie, estimations).map(p => dessinerPeriodeVide(cadre, p)).join('')}${dessinerValeur(cadre, serie[annee])}
    <line x1="0" x2="${cadre.largeur}" y1="${cadre.sol}" y2="${cadre.sol}" stroke="var(--encre-mur)" stroke-width="2"/>`;
  marquerBouton(trouver('mesures'), mesure);
  trouver('legende-mur').innerHTML = `Une enceinte représente ${MESURES[mesure].legende}. Touchez une année pour lire ses chiffres. Sources : ${MESURES[mesure].citer()}.`;
  afficherAnnee();
}

function choisirAnnee(nouvelle) {
  const bornee = Math.max(PREMIERE_ANNEE, Math.min(DERNIERE_ANNEE, nouvelle));
  if (bornee === annee) return;
  annee = bornee;
  dessinerMur();
}

function lireAnneeSousLePointeur(evenement) {
  const {left, width} = mur.getBoundingClientRect();
  return PREMIERE_ANNEE + Math.floor((evenement.clientX - left) / width * ANNEES.length);
}

function remplirTableau() {
  const lire = (serie, a) => serie[a] ? formaterNombre(serie[a]) : '–';
  const lignes = ANNEES.filter(a => SERIES.fetes[a]).map(a => `<tr><td>${a}</td><td>${lire(SERIES.fetes, a)}</td><td>${lire(SERIES.participants, a)}</td><td>${lire(SERIES.interventions, a)}</td></tr>`).join('');
  trouver('tableau-france').innerHTML = `<table><thead><tr><th>Année</th><th>Fêtes</th><th>Participants</th><th>Interventions</th></tr></thead><tbody>${lignes}</tbody></table>`;
}

export function lancerMur() {
  remplirBoutons(trouver('mesures'), Object.entries(MESURES).map(([cle, {nom}]) => [cle, nom]));
  ecouterBoutons(trouver('mesures'), cle => {
    mesure = cle;
    if (!lireSerie()[annee]) annee = ANNEE_PAR_DEFAUT;
    dessinerMur();
  });
  mur.addEventListener('click', e => choisirAnnee(lireAnneeSousLePointeur(e)));
  mur.addEventListener('pointermove', e => e.pointerType === 'mouse' && choisirAnnee(lireAnneeSousLePointeur(e)));
  mur.addEventListener('keydown', e => {
    const cible = {ArrowLeft: annee - 1, ArrowDown: annee - 1, ArrowRight: annee + 1, ArrowUp: annee + 1, Home: PREMIERE_ANNEE, End: DERNIERE_ANNEE}[e.key];
    if (!cible) return;
    e.preventDefault();
    choisirAnnee(cible);
  });
  remplirTableau();
  surChangementDeJeu(dessinerMur);
  new ResizeObserver(dessinerMur).observe(mur);
}
