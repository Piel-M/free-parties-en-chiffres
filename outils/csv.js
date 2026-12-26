import {FETES} from '../donnees/fetes.js';
import {PAYS} from '../donnees/pays.js';
import {SOURCES} from '../donnees/sources.js';
import {FIABILITES, STATUTS, lireStatut} from '../js/libelles.js';

const COLONNES = {
  'Date': f => f.date,
  'Pays': f => PAYS[f.pays].nom,
  'Fête': f => f.nom,
  'Lieu': f => f.lieu,
  'Latitude': f => f.lat,
  'Longitude': f => f.lon,
  'Statut': f => STATUTS[lireStatut(f)].nom,
  'Participants, estimation basse': f => f.participants?.[0],
  'Participants, estimation haute': f => f.participants?.[1],
  'Sound systems': f => f.soundSystems,
  'Forces déployées': f => f.forces,
  'Amendes ou infractions': f => f.amendes,
  'Interpellations': f => f.interpellations,
  'Volume saisi en m3': f => f.volume,
  'Matériel saisi': f => f.saisie,
  'Pris en charge par les secours': f => f.secours,
  'Blessés, participants': f => f.blessesParticipants,
  'Blessés, forces de l’ordre': f => f.blessesForces,
  'Décès': f => f.deces,
  'Niveau de preuve': f => FIABILITES[f.fiabilite].nom,
  'Donnée fragile': f => f.fragile ? 'oui' : '',
  'Résumé': f => f.texte,
  'Sources': f => f.sources.map(cle => SOURCES[cle].url).join(' ')
};

const encadrer = valeur => /[";\n]/.test(valeur) ? `"${valeur.replace(/"/g, '""')}"` : valeur;

/** Builds a semicolon-separated table with a byte order mark, as French Excel expects. */
export function construireCsv() {
  const lignes = [Object.keys(COLONNES), ...FETES.map(fete => Object.values(COLONNES).map(lire => String(lire(fete) ?? '')))];
  return `\ufeff${lignes.map(ligne => ligne.map(encadrer).join(';')).join('\n')}\n`;
}
