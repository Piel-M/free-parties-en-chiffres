import {SOURCES} from '../donnees/sources.js';

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const ENTITES = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};

export const trouver = id => document.getElementById(id);

const poserEspacesInsecables = texte => texte.replace(/« /g, '«\u00a0').replace(/ (?=[»:;!?%€])/g, '\u00a0');

export const echapper = texte => poserEspacesInsecables(String(texte)).replace(/[&<>"']/g, c => ENTITES[c]);

export const formaterNombre = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');

export const accorder = (n, mot) => `${formaterNombre(n)} ${mot}${n > 1 ? 's' : ''}`;

export const lireAnnee = date => Number(date.slice(0, 4));

export function formaterDate(date) {
  const [annee, mois, jour] = date.split('-').map(Number);
  if (!mois) return String(annee);
  const debut = jour ? `${jour === 1 ? '1er' : jour} ` : '';
  return `${debut}${MOIS[mois - 1]} ${annee}`;
}

export function formaterDateCourte(date) {
  const [annee, mois] = date.split('-').map(Number);
  return mois ? `${MOIS_COURTS[mois - 1]} ${annee}` : String(annee);
}

export const normaliser = texte => texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').toLowerCase();

export const creerIdentifiant = texte => normaliser(texte).replace(/[łø]/g, c => ({'ł': 'l', 'ø': 'o'})[c]).replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const lier = (cle, texte) => `<a href="${echapper(SOURCES[cle].url)}">${echapper(texte || SOURCES[cle].titre)}</a>`;

export const listerSources = cles => `<ul class="sources">${cles.map(cle => `<li>${lier(cle)}${SOURCES[cle].extrait ? ' <span class="note">(lue par extrait)</span>' : ''}</li>`).join('')}</ul>`;

export const construireParts = lignes => lignes.map(({nom, part, valeur}) => `<div><span>${echapper(nom)}</span><span class="part"><i style="width:${part * 100}%"></i></span><b>${valeur}</b></div>`).join('');

export function remplirBoutons(conteneur, choix) {
  conteneur.innerHTML = choix.map(([valeur, texte]) => `<button type="button" data-valeur="${valeur}">${echapper(texte)}</button>`).join('');
}

export function marquerBouton(conteneur, valeur) {
  for (const bouton of conteneur.querySelectorAll('button')) bouton.setAttribute('aria-pressed', bouton.dataset.valeur === valeur);
}

export function ecouterBoutons(conteneur, reagir) {
  conteneur.addEventListener('click', evenement => {
    const bouton = evenement.target.closest('button[data-valeur]');
    if (bouton) reagir(bouton.dataset.valeur);
  });
}
