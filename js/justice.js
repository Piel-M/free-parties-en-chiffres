import {JUSTICE} from '../donnees/justice.js';
import {nommerPays} from './chronologie.js';
import {accorder, echapper, ecouterBoutons, formaterDateCourte, listerSources, marquerBouton, remplirBoutons, trouver} from './outils.js';

const ISSUES = {
  condamnation: 'Condamnation',
  confiscation: 'Matériel perdu',
  relaxe: 'Relaxe ou acquittement',
  restitution: 'Matériel rendu',
  etat: 'Police ou État en cause',
  attente: 'Pas de décision définitive'
};

const FILTRES = {
  toutes: {nom: 'Toutes', issues: Object.keys(ISSUES)},
  contre: {nom: 'Contre les fêtards', issues: ['condamnation', 'confiscation']},
  pour: {nom: 'Relaxes et matériel rendu', issues: ['relaxe', 'restitution']},
  etat: {nom: 'Police et État', issues: ['etat']},
  attente: {nom: 'En attente', issues: ['attente']}
};

const compter = issues => JUSTICE.filter(({issue}) => issues.includes(issue)).length;

function construireAffaire({date, pays, issue, nom, fete, texte, sources}) {
  const bouton = fete ? `<button type="button" class="bouton" data-entree="${fete}">Voir la fête</button>` : '';
  return `<details class="entree"><summary>
    <time datetime="${date}">${formaterDateCourte(date)}</time>
    <div><h3>${echapper(nom)}</h3><span class="lieu">${ISSUES[issue]}, ${nommerPays(pays)}</span></div>
  </summary><div class="fiche"><p>${echapper(texte)}</p>${bouton}${listerSources(sources)}</div></details>`;
}

function afficherAffaires(filtre) {
  marquerBouton(trouver('filtres-justice'), filtre);
  const affaires = JUSTICE.filter(({issue}) => FILTRES[filtre].issues.includes(issue)).map(construireAffaire);
  const milieu = Math.ceil(affaires.length / 2);
  trouver('affaires').innerHTML = `<div>${affaires.slice(0, milieu).join('')}</div><div>${affaires.slice(milieu).join('')}</div>`;
}

export function lancerJustice() {
  trouver('bilan-justice').textContent = `${accorder(JUSTICE.length, 'affaire')} retrouvées depuis 1994 : ${compter(FILTRES.contre.issues)} finissent par une condamnation ou la perte du matériel, ${compter(FILTRES.pour.issues)} par une relaxe ou un matériel rendu, ${compter(['etat'])} mettent en cause la police ou l’État. Ce n’est pas une statistique : la presse suit surtout les grosses affaires.`;
  remplirBoutons(trouver('filtres-justice'), Object.entries(FILTRES).map(([cle, {nom, issues}]) => [cle, `${nom} (${compter(issues)})`]));
  ecouterBoutons(trouver('filtres-justice'), afficherAffaires);
  afficherAffaires('toutes');
}
