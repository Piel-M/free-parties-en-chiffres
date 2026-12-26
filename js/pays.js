import {PAYS, PAYS_SANS_DONNEES} from '../donnees/pays.js';
import {reinitialiserFiltres} from './carte.js';
import {concernePays, listerFetes} from './chronologie.js';
import {surChangementDeJeu} from './jeu.js';
import {echapper, listerSources, trouver} from './outils.js';

const NIVEAUX = ['Connu de nom', 'Événements isolés', 'Bilans et comptages partiels', 'Séries annuelles'];
const REGLES = [['seuil', 'Déclaration ou seuil'], ['organisateur', 'Organisateur'], ['participant', 'Participant'], ['materiel', 'Matériel']];

function construirePays([code, pays], ouverts) {
  const nombre = listerFetes().filter(f => concernePays(f, code)).length;
  const regles = REGLES.filter(([champ]) => pays[champ]).map(([champ, nom]) => `<div><dt>${nom}</dt><dd>${echapper(pays[champ])}</dd></div>`).join('');
  const barres = [1, 2, 3].map(rang => `<i class="${rang <= pays.documentation ? 'plein' : ''}"></i>`).join('');
  return `<details class="pays" data-code="${code}"${ouverts.has(code) ? ' open' : ''}>
    <summary><div><h3>${pays.nom}</h3><span class="lieu">${pays.statutLegal || 'Loi non étudiée'}</span></div><span class="niveau" role="img" aria-label="${NIVEAUX[pays.documentation]}">${barres}</span></summary>
    <div class="fiche"><p>${echapper(pays.texte)}</p>${regles ? `<dl>${regles}</dl>` : ''}
    ${nombre ? `<button type="button" class="bouton" data-voir="${code}">Voir ${nombre > 1 ? `les ${nombre} fêtes` : 'la fête'} sur la carte</button>` : ''}${listerSources(pays.sources)}</div></details>`;
}

function afficherPays(ouverts) {
  const pays = Object.entries(PAYS).map(entree => construirePays(entree, ouverts));
  const milieu = Math.ceil(pays.length / 2) - 2;
  trouver('liste-pays').innerHTML = `<div>${pays.slice(0, milieu).join('')}</div><div>${pays.slice(milieu).join('')}</div>`;
}

const lirePaysOuverts = () => new Set([...trouver('liste-pays').querySelectorAll('details[open]')].map(d => d.dataset.code));

export function lancerPays() {
  afficherPays(new Set(['FR']));
  trouver('pays-sans-donnees').textContent = `Aucun événement documenté ni chiffre trouvé pour : ${Object.values(PAYS_SANS_DONNEES).sort((a, b) => a.localeCompare(b, 'fr')).join(', ')}.`;
  trouver('liste-pays').addEventListener('click', e => {
    const bouton = e.target.closest('[data-voir]');
    if (!bouton) return;
    reinitialiserFiltres({pays: bouton.dataset.voir});
    trouver('carte').scrollIntoView();
  });
  surChangementDeJeu(() => afficherPays(lirePaysOuverts()));
}
