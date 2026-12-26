# Free parties en chiffres

Site de données sur les free parties et les teknivals en Europe, de 1990 à 2026 : fêtes recensées, participants, forces déployées, saisies de matériel, blessés, suites judiciaires, coûts, lois. Chaque chiffre renvoie à sa source.

Site en ligne : https://piel-m.github.io/free-parties-en-chiffres/

## Lancer le site

Le site n’a ni installation ni compilation. Il lui faut seulement un serveur local, car les navigateurs refusent de charger des modules JavaScript depuis un fichier ouvert directement.

```bash
npm run servir
```

Ouvrir ensuite http://localhost:8000.

## Organisation

| Dossier | Contenu |
|---|---|
| `index.html`, `css/` | La page et sa mise en forme |
| `js/` | Un module par section de la page. `principal.js` les démarre |
| `donnees/fetes.js` | Les fêtes, avec leurs chiffres, leur statut et leurs sources |
| `donnees/lois.js` | Les textes de loi placés dans la chronologie |
| `donnees/pays.js` | La loi et les comptages connus, pays par pays |
| `donnees/france.js` | Les séries annuelles françaises et les départements |
| `donnees/justice.js` | Les décisions de justice et les enquêtes, reliées à leur fête |
| `donnees/couts.js` | Les montants retrouvés, payés par l’État ou par les participants |
| `donnees/reperes.js` | L’histoire en onze dates et le glossaire |
| `donnees/fetes.csv` | Toutes les fêtes en tableau, produit par `outils/exporter.js` |
| `donnees/sources.js` | Le titre et l’adresse de chaque source |
| `donnees/fond-de-carte.js` | Les contours des pays, tirés de Natural Earth (domaine public) |
| `outils/verifier.js` | Le contrôle automatique des données : sources, dates, positions, doublons, liens |
| `apercu.png` | L’image affichée quand le lien est partagé |
| `polices/` | Saira et Saira Stencil One, sous licence SIL Open Font |

## Ajouter ou corriger une fête

1. Ajouter la source dans `donnees/sources.js`, avec une clé courte.
2. Ajouter la fête dans `donnees/fetes.js`. Le début de ce fichier explique chaque champ.
3. Mettre à jour le tableau CSV :

```bash
npm run exporter
```

4. Lancer le contrôle :

```bash
npm run verifier
```

Une fête annoncée mais jamais confirmée porte `fiabilite: 'annonce'` et `fragile: true`. Elle n’apparaît qu’avec « Toutes les données ».

Pour signaler une erreur sans toucher au code, ouvrir un ticket : https://github.com/Piel-M/free-parties-en-chiffres/issues

## Limites

Les chiffres viennent de la police, de la gendarmerie, de la presse, d’associations et de chronologies tenues par des passionnés. Ils ne comptent pas toujours la même chose. La page les affiche avec leur niveau de preuve et ne les additionne jamais entre pays.
