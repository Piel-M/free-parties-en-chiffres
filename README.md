# Free parties en chiffres

Atlas interactif et sourcé des free parties, raves et teknivals en Europe, de 1990 à 2026 : fêtes recensées, participants, matériel saisi, forces déployées, amendes, blessés et lois de chaque pays.

Les recherches s'arrêtent au 26 décembre 2026. La carte montre les fêtes documentées, pas toutes les fêtes. Le site propose deux jeux de données : « Données sourcées » et « Toutes les données », qui ajoute les annonces et les cas mal documentés.

## Voir le site en local

Le site n'a ni dépendance à installer ni étape de construction. Ouvrir `index.html` dans un navigateur suffit.

## Fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | La page et ses styles |
| `site.js` | Les graphiques, la carte, les filtres et les classements |
| `donnees.js` | Les sources, les séries françaises, les fêtes, les lois et les pays |
| `carte.js` | Le fond de carte et la projection |

## Ajouter ou corriger une fête

1. Ajouter la source dans `SOURCES`, au début de `donnees.js`.
2. Ajouter la fête dans `EVENEMENTS`. Le commentaire placé au-dessus de la liste explique chaque champ.
3. Citer au moins une source et choisir le niveau de fiabilité `f` : `O` pour un bilan officiel, `P` pour la presse, `C` pour une chronologie, `A` pour une annonce ou un témoignage isolé.
4. Indiquer le statut `st` seulement si la source le donne : `a` pour autorisée, `t` pour tolérée, `n` pour non autorisée. Sans ce champ, le site affiche « Statut non précisé ».
5. Ajouter `el:1` à une donnée fragile. Elle apparaît alors seulement avec « Toutes les données ».

Une fête sans source n'est pas acceptée.

## Crédits

Le fond de carte vient de Natural Earth (domaine public), par le paquet world-atlas. Les sources des chiffres sont listées sur le site, dans la section « Fiabilité ».
