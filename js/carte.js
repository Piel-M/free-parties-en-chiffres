import {CONTOURS, HAUTEUR, LARGEUR} from '../donnees/fond-de-carte.js';
import {PAYS, PAYS_SANS_DONNEES} from '../donnees/pays.js';
import {SERIES} from '../donnees/france.js';
import {JUSTICE} from '../donnees/justice.js';
import {ENTREES, ENTREES_PAR_ID, compterBlesses, concernePays, nommerPays} from './chronologie.js';
import {construireFiche, remplirFicheOuverte} from './fiche.js';
import {choisirJeu, estVisible, surChangementDeJeu} from './jeu.js';
import {ETIQUETTE_FRAGILE, STATUTS, lireStatut} from './libelles.js';
import {accorder, echapper, ecouterBoutons, formaterDate, formaterDateCourte, formaterNombre, marquerBouton, normaliser, remplirBoutons, trouver} from './outils.js';

const PREMIERE_ANNEE = 1990;
const DERNIERE_ANNEE = 2026;
const VUE_EUROPE = [24, 62, 800, 734];
const RACCOURCIS = ['', 'FR', 'GB', 'IT', 'ES', 'CZ'];
const TAILLE_DE_PAGE = 24;
const DUREE_DU_ZOOM = 450;
const RAYON_INCONNU = 4;

const FETES_JUGEES = new Set(JUSTICE.map(affaire => affaire.fete));

const TYPES = {
  '': () => true,
  'fetes': e => e.genre === 'fete',
  'lois': e => e.genre === 'loi',
  'marquantes': e => e.marquante,
  'blesses': e => e.deces || compterBlesses(e),
  'saisies': e => e.volume || e.saisie,
  'justice': e => FETES_JUGEES.has(e.id),
  'non-autorisee': e => e.genre === 'fete' && lireStatut(e) === 'non-autorisee',
  'autorisee': e => e.genre === 'fete' && ['autorisee', 'toleree'].includes(lireStatut(e)),
  'avant-regle': e => e.genre === 'fete' && lireStatut(e) === 'avant-regle',
  'inconnu': e => e.genre === 'fete' && lireStatut(e) === 'inconnu'
};

const carte = trouver('europe');
const liste = trouver('liste');
const fiche = trouver('fiche-carte');
const filtres = {pays: '', annee: null, type: '', mots: []};
let vue = [...VUE_EUROPE];
let animation = 0;
let lecture = 0;
let nombreAffiche = TAILLE_DE_PAGE;
let choisies = [];

const filtrerSansAnnee = () => ENTREES.filter(e => estVisible(e) && concernePays(e, filtres.pays) && TYPES[filtres.type](e) && filtres.mots.every(mot => e.recherche.includes(mot)));

const estDansLAnnee = e => filtres.annee === null || e.annee === filtres.annee;

const listerResultats = () => filtrerSansAnnee().filter(estDansLAnnee);

const calculerRayon = fete => fete.participants ? Math.max(RAYON_INCONNU, Math.sqrt(fete.participants[1]) * .062 + 2) : RAYON_INCONNU;

function calculerEchelle() {
  const {width, height} = carte.getBoundingClientRect();
  return Math.min(width / vue[2], height / vue[3]) || 1;
}

function dessinerPays() {
  const traces = CONTOURS.map(({code, trace}) => `<path d="${trace}" data-pays="${code}" class="documentation-${PAYS[code]?.documentation || 0}"><title>${nommerPays(code)}</title></path>`).join('');
  carte.innerHTML = `<g>${traces}</g><g id="points"></g>`;
}

function dessinerPoints() {
  const passees = filtres.annee === null ? [] : filtrerSansAnnee().filter(e => e.genre === 'fete' && e.annee < filtres.annee);
  const actuelles = listerResultats().filter(e => e.genre === 'fete').sort((a, b) => calculerRayon(b) - calculerRayon(a));
  const fantomes = passees.map(f => `<circle class="passee" cx="${f.x}" cy="${f.y}" data-rayon="2.5"/>`).join('');
  const points = actuelles.map(f => {
    const classes = [f.participants ? 'connue' : 'inconnue', f.fragile && 'incertaine', choisies.includes(f.id) && 'choisie'].filter(Boolean).join(' ');
    return `<circle class="${classes}" cx="${f.x}" cy="${f.y}" data-rayon="${calculerRayon(f)}"><title>${echapper(f.nom)}, ${f.annee}</title></circle>`;
  }).join('');
  trouver('points').innerHTML = fantomes + points;
  ajusterPoints();
}

function ajusterPoints() {
  const echelle = calculerEchelle();
  const groupe = trouver('points');
  groupe.style.setProperty('--trait', 1.6 / echelle);
  for (const point of groupe.children) point.setAttribute('r', point.dataset.rayon / echelle);
}

function cadrerVue(cible) {
  vue = cible;
  carte.setAttribute('viewBox', vue.map(v => v.toFixed(1)).join(' '));
  ajusterPoints();
}

function calculerVueDuPays(code) {
  const contour = CONTOURS.find(c => c.code === code);
  if (!contour) return [...VUE_EUROPE];
  const [gauche, haut, droite, bas] = [Math.max(0, contour.cadre[0]), Math.max(0, contour.cadre[1]), Math.min(LARGEUR, contour.cadre[2]), Math.min(HAUTEUR, contour.cadre[3])];
  const largeur = Math.max(droite - gauche, 110) + 44;
  const hauteur = Math.max(bas - haut, 110) + 44;
  return [(gauche + droite - largeur) / 2, (haut + bas - hauteur) / 2, largeur, hauteur];
}

function zoomer() {
  cancelAnimationFrame(animation);
  const depart = [...vue];
  const cible = calculerVueDuPays(filtres.pays);
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cadrerVue(cible);
    return;
  }
  const debut = performance.now();
  const avancer = maintenant => {
    const progres = Math.min(1, Math.max(0, maintenant - debut) / DUREE_DU_ZOOM);
    const douceur = 1 - (1 - progres) ** 3;
    cadrerVue(depart.map((v, i) => v + (cible[i] - v) * douceur));
    if (progres < 1) animation = requestAnimationFrame(avancer);
  };
  animation = requestAnimationFrame(avancer);
}

function dessinerHistogramme() {
  const histogramme = trouver('histogramme');
  const marge = 67;
  const pas = (histogramme.clientWidth - 2 * marge) / (DERNIERE_ANNEE - PREMIERE_ANNEE);
  if (pas <= 0) return;
  const comptes = {};
  for (const e of filtrerSansAnnee()) if (e.genre === 'fete') comptes[e.annee] = (comptes[e.annee] || 0) + 1;
  const maximum = Math.max(1, ...Object.values(comptes));
  const barres = [];
  for (let a = PREMIERE_ANNEE; a <= DERNIERE_ANNEE; a++) {
    const hauteur = Math.max(1.5, (comptes[a] || 0) / maximum * 42);
    barres.push(`<rect data-annee="${a}" x="${marge + (a - PREMIERE_ANNEE - .4) * pas}" y="${46 - hauteur}" width="${pas * .8}" height="${hauteur}"${a === filtres.annee ? ' class="choisie"' : ''}/>`);
  }
  histogramme.setAttribute('viewBox', `0 0 ${histogramme.clientWidth} 46`);
  histogramme.innerHTML = barres.join('');
}

function construireLigne(e) {
  const fete = e.genre === 'fete';
  const lieu = [e.lieu && echapper(e.lieu), nommerPays(e.pays)].filter(Boolean).join(', ');
  return `<details class="entree ${e.genre}" data-id="${e.id}"><summary>
    <time datetime="${e.date}">${formaterDateCourte(e.date)}</time>
    <div><h3>${echapper(e.nom)}</h3><span class="lieu">${lieu}${fete ? `. ${STATUTS[lireStatut(e)].nom}` : ''}</span>${e.fragile ? ETIQUETTE_FRAGILE : ''}</div>
    <span class="valeur">${e.participants ? formaterNombre(e.participants[1]) : ''}</span>
  </summary><div class="fiche"></div></details>`;
}

function decrireResultats(resultats) {
  const fetes = resultats.filter(e => e.genre === 'fete').length;
  const lois = resultats.length - fetes;
  const phrases = [[fetes && accorder(fetes, 'fête'), lois && accorder(lois, 'loi')].filter(Boolean).join(' et ') + '.'];
  if (fetes) phrases.push('À droite, l’affluence la plus haute citée.');
  const recensees = filtres.pays === 'FR' && !filtres.type && !filtres.mots.length && SERIES.fetes[filtres.annee];
  if (recensees) phrases.push(`Police et gendarmerie en ont recensé ${formaterNombre(recensees)} cette année-là, surtout de petites fêtes.`);
  return phrases.join(' ');
}

function expliquerAbsence() {
  const duPays = ENTREES.filter(e => concernePays(e, filtres.pays));
  if (!filtres.pays || duPays.some(estVisible)) return 'Rien ne correspond à ces filtres.';
  if (!PAYS[filtres.pays]) return `${nommerPays(filtres.pays)} : aucune fête documentée et aucun chiffre trouvé.`;
  return PAYS[filtres.pays].texte + (duPays.length ? ' Activez « Toutes les données » pour voir les annonces et les cas mal documentés.' : '');
}

function afficherListe() {
  const resultats = listerResultats();
  trouver('resume').textContent = resultats.length ? decrireResultats(resultats) : '';
  liste.innerHTML = resultats.length
    ? resultats.slice(0, nombreAffiche).map(construireLigne).join('')
    : `<p>${echapper(expliquerAbsence())}</p><button type="button" class="bouton" id="effacer">Effacer les filtres</button>`;
  afficherBoutonSuite(resultats.length);
}

function afficherBoutonSuite(total) {
  trouver('suite').hidden = total <= nombreAffiche;
  trouver('suite').textContent = `Afficher la suite (${total - nombreAffiche})`;
}

function allongerListe() {
  const resultats = listerResultats();
  liste.insertAdjacentHTML('beforeend', resultats.slice(nombreAffiche, nombreAffiche + TAILLE_DE_PAGE).map(construireLigne).join(''));
  nombreAffiche += TAILLE_DE_PAGE;
  afficherBoutonSuite(resultats.length);
}

function afficherCommandes() {
  trouver('annee-affichee').textContent = filtres.annee ?? `${PREMIERE_ANNEE} à ${DERNIERE_ANNEE}`;
  trouver('annee').value = filtres.annee ?? DERNIERE_ANNEE;
  trouver('toutes-les-annees').setAttribute('aria-pressed', filtres.annee === null);
  marquerBouton(trouver('pays-principaux'), filtres.pays);
  trouver('autre-pays').value = RACCOURCIS.includes(filtres.pays) ? '' : filtres.pays;
  for (const trace of [...carte.querySelectorAll('path')]) {
    const choisi = trace.dataset.pays === filtres.pays;
    trace.classList.toggle('choisi', choisi);
    if (choisi) trace.parentNode.append(trace);
  }
}

function afficherFiche(rang = 0) {
  fiche.hidden = !choisies.length;
  if (!choisies.length) return;
  const e = ENTREES_PAR_ID.get(choisies[rang]);
  const voisines = choisies.length > 1 ? `<div class="ligne"><span class="note">Fête ${rang + 1} sur ${choisies.length} à cet endroit</span><button type="button" class="bouton" data-suivante="${(rang + 1) % choisies.length}">Fête suivante</button></div>` : '';
  const lieu = [e.lieu && echapper(e.lieu), nommerPays(e.pays), formaterDate(e.date)].filter(Boolean).join(', ');
  fiche.innerHTML = `<div class="entete"><div><h3>${e.genre === 'loi' ? 'Loi : ' : ''}${echapper(e.nom)}</h3><span class="note">${lieu}</span></div><button type="button" class="bouton" data-fermer aria-label="Fermer la fiche">×</button></div><div class="fiche">${voisines}${construireFiche(e)}</div>`;
}

function choisirFetes(identifiants) {
  choisies = identifiants;
  dessinerPoints();
  afficherFiche();
}

function rafraichir() {
  nombreAffiche = TAILLE_DE_PAGE;
  choisies = [];
  afficherFiche();
  afficherListe();
  afficherCommandes();
  dessinerHistogramme();
  dessinerPoints();
}

export function filtrer(changements) {
  const changeDePays = 'pays' in changements && changements.pays !== filtres.pays;
  Object.assign(filtres, changements);
  rafraichir();
  if (changeDePays) zoomer();
}

export function reinitialiserFiltres(changements = {}) {
  trouver('recherche').value = '';
  trouver('type').value = '';
  filtrer({pays: '', annee: null, type: '', mots: [], ...changements});
}

export function ouvrirEntree(id) {
  const entree = ENTREES_PAR_ID.get(id);
  if (!entree) return false;
  if (!estVisible(entree)) choisirJeu(true);
  reinitialiserFiltres({pays: entree.pays});
  choisirFetes([id]);
  fiche.scrollIntoView({block: 'center'});
  return true;
}

function arreterLecture() {
  clearInterval(lecture);
  lecture = 0;
  trouver('lecture').textContent = 'Lecture';
}

function lancerLecture() {
  let annee = filtres.annee === null || filtres.annee === DERNIERE_ANNEE ? PREMIERE_ANNEE : filtres.annee;
  filtrer({annee});
  trouver('lecture').textContent = 'Pause';
  lecture = setInterval(() => {
    annee++;
    if (annee > DERNIERE_ANNEE) arreterLecture();
    else filtrer({annee});
  }, 1100);
}

function choisirAnnee(annee) {
  arreterLecture();
  filtrer({annee: annee === null ? null : Math.max(PREMIERE_ANNEE, Math.min(DERNIERE_ANNEE, annee))});
}

function reagirAuClicSurLaCarte(evenement) {
  const {left, top, width, height} = carte.getBoundingClientRect();
  const echelle = calculerEchelle();
  const x = (evenement.clientX - left - (width - vue[2] * echelle) / 2) / echelle + vue[0];
  const y = (evenement.clientY - top - (height - vue[3] * echelle) / 2) / echelle + vue[1];
  const fetes = listerResultats().filter(e => e.genre === 'fete');
  const proches = fetes.map(f => ({f, distance: Math.hypot(f.x - x, f.y - y) * echelle - calculerRayon(f)})).filter(p => p.distance < 10).sort((a, b) => a.distance - b.distance);
  if (proches.length) {
    const {f: centre} = proches[0];
    const voisines = fetes.filter(f => f !== centre && Math.hypot(f.x - centre.x, f.y - centre.y) * echelle < 5);
    choisirFetes([centre, ...voisines].map(f => f.id));
    fiche.scrollIntoView({block: 'nearest'});
    return;
  }
  const {pays} = evenement.target.dataset;
  if (pays) filtrer({pays: pays === filtres.pays ? '' : pays});
}

function remplirChoixDePays() {
  remplirBoutons(trouver('pays-principaux'), RACCOURCIS.map(code => [code, code ? nommerPays(code) : 'Europe']));
  const autres = [...Object.keys(PAYS), ...Object.keys(PAYS_SANS_DONNEES)].filter(code => !RACCOURCIS.includes(code)).sort((a, b) => nommerPays(a).localeCompare(nommerPays(b), 'fr'));
  trouver('autre-pays').innerHTML = `<option value="">Autre pays</option>${autres.map(code => `<option value="${code}">${nommerPays(code)}</option>`).join('')}`;
}

export function lancerCarte() {
  dessinerPays();
  remplirChoixDePays();
  ecouterBoutons(trouver('pays-principaux'), pays => filtrer({pays}));
  trouver('autre-pays').addEventListener('change', e => filtrer({pays: e.target.value}));
  trouver('recherche').addEventListener('input', e => filtrer({mots: normaliser(e.target.value).split(/\s+/).filter(Boolean)}));
  trouver('type').addEventListener('change', e => filtrer({type: e.target.value}));
  trouver('annee').addEventListener('input', e => choisirAnnee(Number(e.target.value)));
  trouver('annee-precedente').addEventListener('click', () => choisirAnnee((filtres.annee ?? DERNIERE_ANNEE + 1) - 1));
  trouver('annee-suivante').addEventListener('click', () => choisirAnnee((filtres.annee ?? PREMIERE_ANNEE - 1) + 1));
  trouver('toutes-les-annees').addEventListener('click', () => choisirAnnee(null));
  trouver('lecture').addEventListener('click', () => lecture ? arreterLecture() : lancerLecture());
  trouver('histogramme').addEventListener('click', e => e.target.dataset.annee && choisirAnnee(Number(e.target.dataset.annee)));
  trouver('suite').addEventListener('click', allongerListe);
  carte.addEventListener('click', reagirAuClicSurLaCarte);
  fiche.addEventListener('click', e => {
    if (e.target.closest('[data-fermer]')) choisirFetes([]);
    const suivante = e.target.closest('[data-suivante]');
    if (suivante) afficherFiche(Number(suivante.dataset.suivante));
  });
  liste.addEventListener('click', e => e.target.id === 'effacer' && reinitialiserFiltres());
  liste.addEventListener('toggle', e => {
    const entree = remplirFicheOuverte(e, id => ENTREES_PAR_ID.get(id));
    if (entree?.genre !== 'fete') return;
    choisies = [entree.id];
    fiche.hidden = true;
    dessinerPoints();
  }, true);
  surChangementDeJeu(rafraichir);
  cadrerVue(vue);
  rafraichir();
  new ResizeObserver(() => {
    ajusterPoints();
    dessinerHistogramme();
  }).observe(carte);
}
