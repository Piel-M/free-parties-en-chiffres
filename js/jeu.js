const CLE_STOCKAGE = 'fp-mode';
const reactions = [];
let toutes = lireChoix();

function lireChoix() {
  try {
    return localStorage.getItem(CLE_STOCKAGE) === 'tout';
  } catch {
    return false;
  }
}

export const afficheTout = () => toutes;

export const estVisible = entree => toutes || !entree.fragile;

export const surChangementDeJeu = reaction => reactions.push(reaction);

export function choisirJeu(tout) {
  toutes = tout;
  try {
    localStorage.setItem(CLE_STOCKAGE, tout ? 'tout' : 'sur');
  } catch {}
  for (const reagir of reactions) reagir();
}
