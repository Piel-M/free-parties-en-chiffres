import {SOURCES} from '../donnees/sources.js';
import {listerFetes} from './chronologie.js';
import {surChangementDeJeu} from './jeu.js';
import {FIABILITES, STATUTS, dessinerFiabilite, lireStatut} from './libelles.js';
import {accorder, listerSources, trouver} from './outils.js';

const TYPES_DE_SOURCES = {officiel: 'Documents officiels', presse: 'Presse', association: 'Associations et collectifs', chronologie: 'Chronologies et encyclopédies'};

function afficherComptes() {
  const fetes = listerFetes();
  trouver('niveaux-de-preuve').innerHTML = Object.entries(FIABILITES).map(([cle, {texte}]) => `<li>${dessinerFiabilite(cle)}<br>${texte} ${accorder(fetes.filter(f => f.fiabilite === cle).length, 'fête')}.</li>`).join('');
  trouver('statuts').innerHTML = Object.entries(STATUTS).map(([cle, {nom, texte}]) => `<li><b>${nom}.</b> ${texte} ${accorder(fetes.filter(f => lireStatut(f) === cle).length, 'fête')}.</li>`).join('');
}

function afficherSources() {
  const cles = Object.keys(SOURCES);
  const extraits = cles.filter(cle => SOURCES[cle].extrait).length;
  trouver('titre-sources').textContent = `Voir les ${cles.length} sources`;
  trouver('sources-en-extrait').textContent = `${extraits} sources sur ${cles.length} n’ont pu être lues que par extrait, car leur site refuse les lecteurs automatiques ou la page n’a pas été ouverte en entier. Elles sont signalées partout où elles servent.`;
  trouver('sources').innerHTML = Object.entries(TYPES_DE_SOURCES).map(([type, nom]) => {
    const duType = cles.filter(cle => SOURCES[cle].type === type);
    return `<div class="fiche"><h3>${nom} (${duType.length})</h3>${listerSources(duType)}</div>`;
  }).join('');
}

export function lancerFiabilite() {
  afficherComptes();
  afficherSources();
  surChangementDeJeu(afficherComptes);
}
