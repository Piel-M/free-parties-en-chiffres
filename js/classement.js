import {ENTREES_PAR_ID, compterBlesses, listerFetes, nommerPays} from './chronologie.js';
import {remplirFicheOuverte} from './fiche.js';
import {surChangementDeJeu} from './jeu.js';
import {echapper, ecouterBoutons, formaterNombre, marquerBouton, remplirBoutons, trouver} from './outils.js';

const NOMBRE_VISIBLE = 8;

const additionner = champ => listerFetes().reduce((total, f) => total + (f[champ] || 0), 0);

const CRITERES = {
  volume: {
    nom: 'm³ saisis', lire: f => f.volume, formater: n => `${formaterNombre(n)} m³`,
    expliquer: () => `${formaterNombre(additionner('volume'))} m³ en ${listerFetes().filter(f => f.volume).length} saisies, les seules dont le volume a été rendu public. D’autres saisies sont connues en nombre d’enceintes ou en euros : filtrez la chronologie sur « Avec saisie de matériel ».`
  },
  participants: {nom: 'Participants', lire: f => f.participants?.[1], expliquer: () => 'Estimation la plus haute citée. Les records datent des teknivals encadrés par l’État, entre 2003 et 2006.'},
  forces: {nom: 'Forces déployées', lire: f => f.forces, expliquer: () => 'Policiers, gendarmes ou militaires, au maximum annoncé.'},
  densite: {
    nom: 'Policiers pour 100 personnes', lire: f => f.forces && f.participants && f.forces / f.participants[1] * 100,
    formater: n => n.toFixed(n < 10 ? 1 : 0).replace('.', ','),
    expliquer: () => 'Calcul du site : forces déployées divisées par l’affluence la plus haute. Une petite fête mobilise bien plus, par personne, qu’un grand teknival.'
  },
  amendes: {nom: 'Amendes et infractions', lire: f => f.amendes, expliquer: () => 'Les services ne comptent pas tous la même chose : amendes, procès-verbaux ou infractions relevées.'},
  interpellations: {nom: 'Interpellations', lire: f => f.interpellations, expliquer: () => 'Arrestations, gardes à vue ou mises en cause.'},
  blesses: {nom: 'Blessés', lire: compterBlesses, expliquer: () => 'Participants et forces de l’ordre réunis, dans les bilans publiés. Les blessés parmi les participants sont souvent sous-comptés : à Redon, Amnesty parle de dizaines.'},
  deces: {nom: 'Décès', lire: f => f.deces, expliquer: () => `${additionner('deces')} décès dans les fêtes documentées ici, dont des accidents de la route, des overdoses et une noyade. Ce n’est pas un total européen.`},
  secours: {nom: 'Secours', lire: f => f.secours, expliquer: () => 'Personnes prises en charge, du pansement à l’urgence absolue. Les bilans ne sont pas toujours comparables.'},
  soundSystems: {nom: 'Sound systems', lire: f => f.soundSystems, expliquer: () => 'Nombre annoncé par les organisateurs ou les chronologies.'}
};

let critere = 'volume';
let complet = false;

function construireBarre(fete, maximum) {
  const {lire, formater = formaterNombre} = CRITERES[critere];
  const valeur = lire(fete);
  return `<details class="entree barre" data-id="${fete.id}"><summary>
    <div><h3>${echapper(fete.nom)}</h3><span class="lieu">${echapper(fete.lieu)}, ${nommerPays(fete.pays)}, ${fete.annee}</span></div>
    <span class="valeur">${formater(valeur)}</span>
    <span class="piste"><i style="width:${valeur / maximum * 100}%"></i></span>
  </summary><div class="fiche"></div></details>`;
}

function afficherClassement() {
  const {lire, expliquer} = CRITERES[critere];
  const fetes = listerFetes().filter(lire).sort((a, b) => lire(b) - lire(a));
  marquerBouton(trouver('criteres'), critere);
  trouver('explication-critere').textContent = expliquer();
  trouver('classement').innerHTML = fetes.slice(0, complet ? undefined : NOMBRE_VISIBLE).map(f => construireBarre(f, lire(fetes[0]))).join('');
  trouver('classement-complet').hidden = complet || fetes.length <= NOMBRE_VISIBLE;
  trouver('classement-complet').textContent = `Afficher tout le classement (${fetes.length})`;
}

export function lancerClassement() {
  remplirBoutons(trouver('criteres'), Object.entries(CRITERES).map(([cle, {nom}]) => [cle, nom]));
  ecouterBoutons(trouver('criteres'), cle => {
    critere = cle;
    complet = false;
    afficherClassement();
  });
  trouver('classement-complet').addEventListener('click', () => {
    complet = true;
    afficherClassement();
  });
  trouver('classement').addEventListener('toggle', e => remplirFicheOuverte(e, id => ENTREES_PAR_ID.get(id)), true);
  surChangementDeJeu(afficherClassement);
  afficherClassement();
}
