import {DEPARTEMENTS, SERIES} from '../donnees/france.js';
import {lier, trouver} from './outils.js';

const CHIFFRES = [
  ['90 %', 'des fêtes de 2025 ont réuni moins de 500 personnes, et 63 % moins de 200.', {senat: 'Sénat', impact: 'Étude d’impact'}],
  ['5 h 25', 'de durée moyenne pour une intervention qui met fin à une fête en 2025, contre 14 minutes pour un tapage nocturne.', {senat: 'Sénat'}],
  ['10 à 15 %', 'des fêtes donnent lieu à une saisie, selon les procureurs. Le Sénat précise que ce taux vient d’articles de presse.', {senat: 'Sénat'}],
  ['1 129', 'contraventions pour 2 717 fêtes entre 2019 et 2024.', {senat: 'Sénat'}],
  ['4 décès', 'et environ 1 000 prises en charge par les secours de 2023 à 2025, selon le bilan présenté avec la loi RIPOST.', {impact: 'Étude d’impact', antirep: 'Tekno Anti Rep'}],
  ['70 %', 'des fêtes ont lieu sur un terrain privé. Le sud et l’ouest en concentrent plus de la moitié.', {senat: 'Sénat'}],
  ['66 %', 'des participants travaillent, 21 % étudient et 10 % sont au chômage.', {senat: 'Sénat'}],
  ['5', 'fêtes autorisées en 2007 en zone gendarmerie, sur 140 recensées.', {dumont: 'Rapport Dumont'}]
];

const construireChiffre = ([valeur, texte, sources]) => `<div><b>${valeur}</b><p>${texte} <span class="note">${Object.entries(sources).map(([cle, nom]) => lier(cle, nom)).join(', ')}</span></p></div>`;

const construirePart = ([annee, [autorisees, total]]) => `<div><span>${annee}${annee === '2012' ? ', partiel' : ''}</span><span class="part"><i style="width:${autorisees / total * 100}%"></i></span><b>${autorisees} sur ${total}</b></div>`;

function construireTableauDesDepartements() {
  const lignes = Object.values(DEPARTEMENTS)
    .sort((a, b) => b.fetes[0] + b.fetes[1] - a.fetes[0] - a.fetes[1] || a.nom.localeCompare(b.nom, 'fr'))
    .map(({nom, fetes}) => `<tr><td>${nom}</td>${fetes.map(n => `<td>${n || '–'}</td>`).join('')}</tr>`).join('');
  return `<table><thead><tr><th>Département</th><th>2006</th><th>2007</th></tr></thead><tbody>${lignes}</tbody></table>`;
}

export function remplirFrance() {
  trouver('chiffres-france').innerHTML = CHIFFRES.map(construireChiffre).join('');
  trouver('fetes-autorisees').innerHTML = Object.entries(SERIES.autorisees).map(construirePart).join('');
  trouver('departements').innerHTML = construireTableauDesDepartements();
}
