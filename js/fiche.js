import {JUSTICE} from '../donnees/justice.js';
import {echapper, formaterDate, formaterNombre, listerSources} from './outils.js';
import {ETIQUETTE_FRAGILE, STATUTS, dessinerFiabilite, lireStatut} from './libelles.js';

const ADRESSE_PUBLIQUE = 'https://piel-m.github.io/free-parties-en-chiffres/';
const ADRESSE_DES_TICKETS = 'https://github.com/Piel-M/free-parties-en-chiffres/issues/new';

const formaterPlage = ([bas, haut]) => bas === haut ? formaterNombre(haut) : `${formaterNombre(bas)} à ${formaterNombre(haut)}`;

const LIGNES = [
  ['participants', 'Participants', formaterPlage],
  ['forces', 'Forces déployées', formaterNombre],
  ['amendes', 'Amendes ou infractions', formaterNombre],
  ['interpellations', 'Interpellations ou gardes à vue', formaterNombre],
  ['volume', 'Matériel saisi', n => `${formaterNombre(n)} m³`],
  ['saisie', 'Saisie', echapper],
  ['deces', 'Décès', formaterNombre],
  ['blessesParticipants', 'Blessés, participants', formaterNombre],
  ['blessesForces', 'Blessés, forces de l’ordre', formaterNombre],
  ['secours', 'Pris en charge par les secours', formaterNombre],
  ['soundSystems', 'Sound systems', formaterNombre]
];

function construireChiffres(entree) {
  const lignes = LIGNES.filter(([champ]) => entree[champ]).map(([champ, nom, formater]) => [nom, formater(entree[champ])]);
  if (entree.genre === 'fete') lignes.unshift(['Statut', STATUTS[lireStatut(entree)].nom]);
  if (!lignes.length) return '';
  return `<dl>${lignes.map(([nom, valeur]) => `<div><dt>${nom}</dt><dd>${valeur}</dd></div>`).join('')}</dl>`;
}

const listerSuites = entree => JUSTICE.filter(affaire => affaire.fete === entree.id);

const construireLienDeCorrection = entree => `<a href="${ADRESSE_DES_TICKETS}?title=${encodeURIComponent(`Correction : ${entree.nom}, ${entree.annee}`)}">Signaler une erreur</a>`;

export function construireFiche(entree) {
  const preuve = entree.fiabilite ? `<div class="preuve">${dessinerFiabilite(entree.fiabilite)}${entree.fragile ? ETIQUETTE_FRAGILE : ''}</div>` : '';
  const suites = listerSuites(entree).map(({date, texte}) => `<p><b>Suite judiciaire, ${formaterDate(date)}.</b> ${echapper(texte)}</p>`).join('');
  const sources = [...new Set([...entree.sources, ...listerSuites(entree).flatMap(affaire => affaire.sources)])];
  return `<p>${echapper(entree.texte)}</p>${construireChiffres(entree)}${suites}${preuve}${listerSources(sources)}
    <div class="actions"><button type="button" class="lien" data-copier="${entree.id}">Copier le lien</button>${construireLienDeCorrection(entree)}</div>`;
}

export function remplirFicheOuverte(evenement, trouverEntree) {
  const ligne = evenement.target;
  if (!ligne.open) return null;
  const entree = trouverEntree(ligne.dataset.id);
  const fiche = ligne.querySelector('.fiche');
  if (!fiche.innerHTML) fiche.innerHTML = construireFiche(entree);
  return entree;
}

document.addEventListener('click', async evenement => {
  const bouton = evenement.target.closest('[data-copier]');
  if (!bouton) return;
  const adresse = `${ADRESSE_PUBLIQUE}#${bouton.dataset.copier}`;
  try {
    await navigator.clipboard.writeText(adresse);
    bouton.textContent = 'Lien copié';
  } catch {
    bouton.outerHTML = `<input class="adresse" readonly aria-label="Lien vers cette fiche" value="${echapper(adresse)}">`;
  }
});
