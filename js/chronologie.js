import {FETES} from '../donnees/fetes.js';
import {LOIS} from '../donnees/lois.js';
import {PAYS, PAYS_SANS_DONNEES} from '../donnees/pays.js';
import {projeter} from '../donnees/fond-de-carte.js';
import {estVisible} from './jeu.js';
import {creerIdentifiant, lireAnnee, normaliser} from './outils.js';
import {STATUTS, lireStatut} from './libelles.js';

export const nommerPays = code => PAYS[code]?.nom || PAYS_SANS_DONNEES[code] || code;

function preparer(entree, genre) {
  const annee = lireAnnee(entree.date);
  const [x, y] = genre === 'fete' ? projeter(entree.lon, entree.lat) : [];
  const libelleStatut = genre === 'fete' ? STATUTS[lireStatut(entree)].nom : 'loi';
  return {
    ...entree, genre, annee, x, y,
    id: `${genre}-${creerIdentifiant(entree.nom)}-${annee}`,
    recherche: normaliser([entree.nom, entree.lieu, entree.texte, entree.date, entree.saisie, nommerPays(entree.pays), libelleStatut].filter(Boolean).join(' '))
  };
}

export const ENTREES = [...FETES.map(f => preparer(f, 'fete')), ...LOIS.map(l => preparer(l, 'loi'))].sort((a, b) => b.date.localeCompare(a.date));

export const ENTREES_PAR_ID = new Map(ENTREES.map(e => [e.id, e]));

const TOUTES_LES_FETES = ENTREES.filter(e => e.genre === 'fete');

export const listerFetes = () => TOUTES_LES_FETES.filter(estVisible);

export const compterFragiles = () => TOUTES_LES_FETES.filter(f => f.fragile).length;

export const compterBlesses = fete => (fete.blessesForces || 0) + (fete.blessesParticipants || 0);

export const concernePays = (entree, code) => !code || entree.pays === code || entree.paysFrontalier === code;
