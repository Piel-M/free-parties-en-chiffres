import {echapper, formaterNombre, listerSources} from './outils.js';
import {ETIQUETTE_FRAGILE, STATUTS, dessinerFiabilite, lireStatut} from './libelles.js';

const ADRESSE_PUBLIQUE = 'https://piel-m.github.io/free-parties-en-chiffres/';

const formaterPlage = ([bas, haut]) => bas === haut ? formaterNombre(haut) : `${formaterNombre(bas)} à ${formaterNombre(haut)}`;

const LIGNES = [
  ['participants', 'Participants', formaterPlage],
  ['forces', 'Forces déployées', formaterNombre],
  ['amendes', 'Amendes ou infractions', formaterNombre],
  ['montant', 'Montant des amendes', n => `${formaterNombre(n)} €`],
  ['interpellations', 'Interpellations ou gardes à vue', formaterNombre],
  ['volume', 'Matériel saisi', n => `${formaterNombre(n)} m³`],
  ['saisie', 'Saisie', echapper],
  ['cout', 'Coût ou dégâts', echapper],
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

export function construireFiche(entree) {
  const preuve = entree.fiabilite ? `<div class="preuve">${dessinerFiabilite(entree.fiabilite)}${entree.fragile ? ETIQUETTE_FRAGILE : ''}</div>` : '';
  const suite = entree.suite ? `<p><b>Suites judiciaires.</b> ${echapper(entree.suite)}</p>` : '';
  return `<p>${echapper(entree.texte)}</p>${suite}${construireChiffres(entree)}${preuve}${listerSources(entree.sources)}
    <button type="button" class="lien" data-copier="${entree.id}">Copier le lien</button>`;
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
