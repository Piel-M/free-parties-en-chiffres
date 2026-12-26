import {existsSync, readFileSync} from 'node:fs';
import {COUTS} from '../donnees/couts.js';
import {CONTOURS, projeter} from '../donnees/fond-de-carte.js';
import {FETES} from '../donnees/fetes.js';
import {JUSTICE} from '../donnees/justice.js';
import {LOIS} from '../donnees/lois.js';
import {PAYS} from '../donnees/pays.js';
import {REPERES} from '../donnees/reperes.js';
import {SOURCES} from '../donnees/sources.js';
import {FIABILITES, STATUTS} from '../js/libelles.js';
import {creerIdentifiant} from '../js/outils.js';
import {construireCsv} from './csv.js';

const FORMAT_DATE = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
const CHAMPS_NUMERIQUES = ['forces', 'amendes', 'interpellations', 'volume', 'secours', 'blessesParticipants', 'blessesForces', 'deces', 'soundSystems'];
const CHAMPS_CONNUS = new Set(['date', 'pays', 'paysFrontalier', 'nom', 'lieu', 'lat', 'lon', 'statut', 'participants', 'saisie', 'marquante', 'fragile', 'fiabilite', 'texte', 'sources', ...CHAMPS_NUMERIQUES]);
const ISSUES = ['condamnation', 'confiscation', 'relaxe', 'restitution', 'etat', 'attente'];
const CSV = new URL('../donnees/fetes.csv', import.meta.url);
const TOLERANCE_CARTE = 12;
const problemes = [];
const signaler = (entree, message) => problemes.push(`${entree.date || ''} ${entree.nom || entree} : ${message}`);

function verifierSources(entree) {
  if (!entree.sources?.length) signaler(entree, 'aucune source');
  for (const cle of entree.sources || []) if (!SOURCES[cle]) signaler(entree, `source inconnue « ${cle} »`);
}

function verifierTexte(entree) {
  if (!/[.!?»]$/.test(entree.texte || '')) signaler(entree, 'texte absent ou sans point final');
  if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(`${entree.nom} ${entree.texte} ${entree.lieu || ''}`)) signaler(entree, 'apostrophe droite dans un texte');
}

function verifierPosition(fete) {
  const [x, y] = projeter(fete.lon, fete.lat);
  const proche = [fete.pays, fete.paysFrontalier].filter(Boolean).some(code => {
    const contour = CONTOURS.find(c => c.code === code);
    if (!contour) return false;
    const [gauche, haut, droite, bas] = contour.cadre;
    return x > gauche - TOLERANCE_CARTE && x < droite + TOLERANCE_CARTE && y > haut - TOLERANCE_CARTE && y < bas + TOLERANCE_CARTE;
  });
  if (!proche) signaler(fete, `position hors du pays (${fete.lat}, ${fete.lon})`);
}

function verifierFete(fete) {
  for (const champ of Object.keys(fete)) if (!CHAMPS_CONNUS.has(champ)) signaler(fete, `champ inconnu « ${champ} »`);
  if (!FORMAT_DATE.test(fete.date)) signaler(fete, 'date invalide');
  if (!PAYS[fete.pays]) signaler(fete, `pays inconnu « ${fete.pays} »`);
  if (!FIABILITES[fete.fiabilite]) signaler(fete, 'fiabilité inconnue');
  if (fete.statut && !STATUTS[fete.statut]) signaler(fete, 'statut inconnu');
  if (fete.fiabilite === 'annonce' && !fete.fragile) signaler(fete, 'une annonce doit être marquée fragile');
  if (fete.participants && !(fete.participants.length === 2 && fete.participants[0] <= fete.participants[1])) signaler(fete, 'participants invalides');
  for (const champ of CHAMPS_NUMERIQUES) if (champ in fete && !(fete[champ] > 0)) signaler(fete, `${champ} invalide`);
  verifierPosition(fete);
}

const construireCle = entree => `${creerIdentifiant(entree.nom)}-${entree.date.slice(0, 4)}`;

function verifierDoublons(entrees) {
  const vus = new Set();
  for (const entree of entrees) {
    const cle = construireCle(entree);
    if (vus.has(cle)) signaler(entree, `identifiant en double « ${cle} »`);
    vus.add(cle);
  }
}

for (const fete of FETES) verifierFete(fete);
for (const entree of [...FETES, ...LOIS]) {
  verifierSources(entree);
  verifierTexte(entree);
}
for (const pays of Object.values(PAYS)) verifierSources(pays);
verifierDoublons(FETES);
verifierDoublons(LOIS);

const identifiants = new Set([...FETES.map(f => `fete-${construireCle(f)}`), ...LOIS.map(l => `loi-${construireCle(l)}`)]);
for (const affaire of JUSTICE) {
  verifierSources(affaire);
  verifierTexte(affaire);
  if (!ISSUES.includes(affaire.issue)) signaler(affaire, `issue inconnue « ${affaire.issue} »`);
  if (affaire.fete && !identifiants.has(affaire.fete)) signaler(affaire, `fête inconnue « ${affaire.fete} »`);
}
for (const cout of COUTS) {
  verifierSources(cout);
  verifierTexte(cout);
  if (!(cout.montant > 0)) signaler(cout, 'montant invalide');
}
for (const repere of REPERES) if (!identifiants.has(repere.entree)) signaler(repere.titre, `fiche inconnue « ${repere.entree} »`);
const utilisees = new Set([...FETES, ...LOIS, ...JUSTICE, ...COUTS, ...Object.values(PAYS)].flatMap(entree => entree.sources));
const citeesDansLaPage = ['index.html', 'js/mur.js', 'js/france.js'].map(chemin => readFileSync(new URL(`../${chemin}`, import.meta.url), 'utf8')).join('');
for (const [cle, source] of Object.entries(SOURCES)) if (!utilisees.has(cle) && !citeesDansLaPage.includes(source.url) && !citeesDansLaPage.includes(`'${cle}'`) && !citeesDansLaPage.includes(`${cle}: '`)) signaler(cle, 'source jamais utilisée');
if (!existsSync(CSV) || readFileSync(CSV, 'utf8') !== construireCsv()) signaler('donnees/fetes.csv', 'fichier périmé, lancer « npm run exporter »');
for (const [cle, source] of Object.entries(SOURCES)) if (!/^https?:\/\//.test(source.url)) signaler(cle, 'adresse invalide');

console.log(`${FETES.length} fêtes, ${LOIS.length} lois, ${Object.keys(PAYS).length} pays, ${JUSTICE.length} affaires, ${COUTS.length} montants, ${Object.keys(SOURCES).length} sources.`);
if (problemes.length) {
  console.error(problemes.join('\n'));
  process.exit(1);
}
console.log('Aucun problème trouvé.');
