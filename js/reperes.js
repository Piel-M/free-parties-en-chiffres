import {GLOSSAIRE, REPERES} from '../donnees/reperes.js';
import {echapper, trouver} from './outils.js';

const construireRepere = ({annee, titre, texte, entree}) => `<li><b class="date">${annee}</b><div><h3>${echapper(titre)}</h3><p>${echapper(texte)}</p><button type="button" class="lien" data-entree="${entree}">Voir la fiche</button></div></li>`;

const construireDefinition = ([mot, texte]) => `<li><b>${echapper(mot)}.</b> ${echapper(texte)}</li>`;

export function remplirReperes() {
  trouver('histoire').innerHTML = REPERES.map(construireRepere).join('');
  trouver('glossaire').innerHTML = GLOSSAIRE.map(construireDefinition).join('');
}
