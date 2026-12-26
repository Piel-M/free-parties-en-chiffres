import {COUTS} from '../donnees/couts.js';
import {echapper, formaterNombre, listerSources, trouver} from './outils.js';

const maximum = Math.max(...COUTS.map(({montant}) => montant));

function formaterMontant(montant) {
  if (montant < 1000000) return `${formaterNombre(montant)} €`;
  return `${(montant / 1000000).toFixed(1).replace('.0', '').replace('.', ',')} M€`;
}

function construireCout({annee, nom, montant, origine, estimation, texte, sources}) {
  const precisions = [origine && `Montant publié : ${origine}, converti par ce site au taux moyen de l’année.`, estimation && 'Estimation, sans confirmation par un document public.'].filter(Boolean).join(' ');
  return `<details class="entree barre"><summary>
    <div><h3>${echapper(nom)}</h3><span class="lieu">${annee}${estimation ? ', estimation' : ''}${origine ? ', converti' : ''}</span></div>
    <span class="valeur">${formaterMontant(montant)}</span>
    <span class="piste"><i style="width:${montant / maximum * 100}%"></i></span>
  </summary><div class="fiche"><p>${echapper(texte)}</p>${precisions ? `<p class="note">${precisions}</p>` : ''}${listerSources(sources)}</div></details>`;
}

export function remplirArgent() {
  for (const [id, charge] of [['couts-etat', 'etat'], ['couts-public', 'public']]) {
    trouver(id).innerHTML = COUTS.filter(cout => cout.charge === charge).sort((a, b) => b.montant - a.montant).map(construireCout).join('');
  }
}
