import {LOIS} from '../donnees/lois.js';
import {lancerCarte, ouvrirEntree} from './carte.js';
import {compterFragiles, listerFetes} from './chronologie.js';
import {lancerClassement} from './classement.js';
import {remplirArgent} from './argent.js';
import {lancerFiabilite} from './fiabilite.js';
import {remplirFrance} from './france.js';
import {lancerJustice} from './justice.js';
import {afficheTout, choisirJeu, surChangementDeJeu} from './jeu.js';
import {lireStatut} from './libelles.js';
import {lancerMur} from './mur.js';
import {ecouterBoutons, marquerBouton, remplirBoutons, trouver} from './outils.js';
import {lancerPays} from './pays.js';
import {remplirReperes} from './reperes.js';

function afficherIntroduction() {
  const fetes = listerFetes();
  const compter = statut => fetes.filter(f => lireStatut(f) === statut).length;
  const pays = new Set(fetes.map(f => f.pays)).size;
  trouver('introduction').textContent = `${fetes.length} fêtes et ${LOIS.length} textes de loi dans ${pays} pays, de 1990 à 2026. ${compter('non-autorisee')} n’étaient pas autorisées, ${compter('autorisee')} l’étaient, ${compter('toleree')} étaient tolérées et ${compter('avant-regle')} datent d’avant toute règle en France. Pour les ${compter('inconnu')} autres, les sources ne le disent pas.`;
}

function afficherJeu() {
  const tout = afficheTout();
  const bouton = trouver('bascule-jeu');
  bouton.innerHTML = tout ? 'Tout<span>es les données</span>' : '<span>Données s</span><b>S</b>ourcées';
  bouton.classList.toggle('actif', tout);
  bouton.setAttribute('aria-label', tout ? 'Toutes les données affichées. Revenir aux données sourcées' : 'Données sourcées affichées. Voir toutes les données');
  marquerBouton(trouver('choix-du-jeu'), tout ? 'tout' : 'sourcees');
  trouver('explication-jeu').textContent = tout
    ? `Vous voyez aussi ${compterFragiles()} données fragiles : annonces jamais vérifiées, pages illisibles, fêtes payantes ou d’un genre voisin. Elles sont entourées de pointillés sur la carte.`
    : 'Fêtes citées par un bilan officiel, la presse ou une chronologie connue du milieu.';
  afficherIntroduction();
}

function lancerJeu() {
  remplirBoutons(trouver('choix-du-jeu'), [['sourcees', 'Données sourcées'], ['tout', 'Toutes les données']]);
  ecouterBoutons(trouver('choix-du-jeu'), valeur => choisirJeu(valeur === 'tout'));
  trouver('bascule-jeu').addEventListener('click', () => choisirJeu(!afficheTout()));
  surChangementDeJeu(afficherJeu);
  afficherJeu();
}

function suivreLesSections() {
  const menu = document.querySelector('nav');
  const liens = [...menu.querySelectorAll('a')];
  const observateur = new IntersectionObserver(sections => {
    for (const {isIntersecting, target} of sections) {
      if (!isIntersecting) continue;
      for (const lien of liens) {
        const actif = lien.hash === `#${target.id}`;
        if (!actif) {
          lien.removeAttribute('aria-current');
          continue;
        }
        lien.setAttribute('aria-current', 'true');
        menu.scrollTo({left: lien.offsetLeft - (menu.clientWidth - lien.clientWidth) / 2});
      }
    }
  }, {rootMargin: '-45% 0px -50%'});
  for (const section of document.querySelectorAll('main > section')) observateur.observe(section);
}

const suivreAdresse = () => ouvrirEntree(location.hash.slice(1));

lancerJeu();
lancerMur();
lancerCarte();
lancerClassement();
remplirFrance();
lancerJustice();
remplirArgent();
lancerPays();
remplirReperes();
lancerFiabilite();
suivreLesSections();
document.addEventListener('click', evenement => {
  const bouton = evenement.target.closest('[data-entree]');
  if (bouton) ouvrirEntree(bouton.dataset.entree);
});
addEventListener('hashchange', suivreAdresse);
suivreAdresse();
