/*
Stores the French national series by year.
No national count was found for 2008 to 2016.
saisies holds minimum counts made by the collectives.
autorisees holds [authorised, counted] for the gendarmerie area; 2012 covers six departments only.
*/
export const SERIES = {
  fetes: {2000: 582, 2001: 712, 2002: 372, 2003: 317, 2004: 293, 2005: 208, 2006: 145, 2007: 140, 2017: 690, 2018: 716, 2019: 679, 2020: 332, 2021: 407, 2022: 536, 2023: 437, 2024: 326, 2025: 337},
  participants: {2007: 178758, 2017: 270000, 2018: 210000, 2019: 190000, 2020: 91000, 2021: 120000, 2022: 178000, 2023: 235000, 2024: 150000, 2025: 103000},
  interventions: {2017: 2831, 2018: 3209, 2019: 2682, 2020: 2203, 2021: 3460, 2022: 3509, 2023: 2702, 2024: 2775, 2025: 1933},
  saisies: {2014: 10, 2019: 18, 2020: 32, 2024: 50, 2025: 75},
  autorisees: {2001: [60, 649], 2002: [70, 348], 2003: [51, 259], 2004: [161, 293], 2005: [10, 208], 2006: [10, 145], 2007: [5, 140], 2012: [10, 43]},
  deces: {2001: 4, 2002: 2, 2003: 1, 2004: 0, 2005: 4, 2006: 2, 2007: 0}
};

export const ESTIMATIONS = {2015: 1500};

/* Describes the 140 parties counted by the gendarmerie in 2007. */
export const PROFIL_2007 = {
  mois: [5, 9, 7, 20, 7, 25, 9, 12, 16, 16, 6, 8],
  tailles: [['Moins de 250', 85], ['251 à 500', 28], ['501 à 1 000', 12], ['1 001 à 2 000', 8], ['2 001 à 5 000', 0], ['Plus de 5 000', 7]],
  terrains: [['Forêt ou bois', 38], ['Terrain privé', 25], ['Terrain communal', 20], ['Terrain, sans précision', 16], ['Champ, terrain agricole, clairière', 12], ['Carrière, mine, bâtiment abandonné', 10], ['Aérodrome ou terrain militaire', 6], ['Autre lieu', 13]]
};

/* Stores [2006, 2007] counts by department, gendarmerie area only. */
export const DEPARTEMENTS = {
'01': {nom: 'Ain', fetes: [4, 4]},
'02': {nom: 'Aisne', fetes: [3, 3]},
'04': {nom: 'Alpes-de-Haute-Provence', fetes: [1, 0]},
'05': {nom: 'Hautes-Alpes', fetes: [1, 1]},
'06': {nom: 'Alpes-Maritimes', fetes: [0, 1]},
'07': {nom: 'Ardèche', fetes: [0, 5]},
'08': {nom: 'Ardennes', fetes: [0, 1]},
'09': {nom: 'Ariège', fetes: [0, 2]},
'10': {nom: 'Aube', fetes: [1, 0]},
'11': {nom: 'Aude', fetes: [2, 0]},
'12': {nom: 'Aveyron', fetes: [2, 0]},
'13': {nom: 'Bouches-du-Rhône', fetes: [2, 4]},
'14': {nom: 'Calvados', fetes: [0, 1]},
'16': {nom: 'Charente', fetes: [2, 3]},
'17': {nom: 'Charente-Maritime', fetes: [1, 3]},
'18': {nom: 'Cher', fetes: [1, 1]},
'21': {nom: 'Côte-d’Or', fetes: [1, 2]},
'22': {nom: 'Côtes-d’Armor', fetes: [8, 3]},
'23': {nom: 'Creuse', fetes: [0, 2]},
'25': {nom: 'Doubs', fetes: [1, 0]},
'26': {nom: 'Drôme', fetes: [2, 1]},
'27': {nom: 'Eure', fetes: [2, 2]},
'28': {nom: 'Eure-et-Loir', fetes: [3, 2]},
'29': {nom: 'Finistère', fetes: [2, 6]},
'30': {nom: 'Gard', fetes: [0, 2]},
'32': {nom: 'Gers', fetes: [0, 1]},
'34': {nom: 'Hérault', fetes: [9, 4]},
'35': {nom: 'Ille-et-Vilaine', fetes: [10, 4]},
'36': {nom: 'Indre', fetes: [0, 1]},
'37': {nom: 'Indre-et-Loire', fetes: [0, 1]},
'38': {nom: 'Isère', fetes: [1, 2]},
'39': {nom: 'Jura', fetes: [1, 0]},
'40': {nom: 'Landes', fetes: [3, 1]},
'42': {nom: 'Loire', fetes: [9, 0]},
'43': {nom: 'Haute-Loire', fetes: [1, 0]},
'44': {nom: 'Loire-Atlantique', fetes: [10, 6]},
'46': {nom: 'Lot', fetes: [0, 1]},
'47': {nom: 'Lot-et-Garonne', fetes: [1, 2]},
'48': {nom: 'Lozère', fetes: [0, 1]},
'49': {nom: 'Maine-et-Loire', fetes: [1, 0]},
'50': {nom: 'Manche', fetes: [1, 2]},
'51': {nom: 'Marne', fetes: [1, 2]},
'52': {nom: 'Haute-Marne', fetes: [3, 1]},
'53': {nom: 'Mayenne', fetes: [0, 1]},
'54': {nom: 'Meurthe-et-Moselle', fetes: [4, 4]},
'55': {nom: 'Meuse', fetes: [4, 1]},
'56': {nom: 'Morbihan', fetes: [1, 4]},
'57': {nom: 'Moselle', fetes: [1, 1]},
'58': {nom: 'Nièvre', fetes: [0, 2]},
'59': {nom: 'Nord', fetes: [1, 1]},
'60': {nom: 'Oise', fetes: [1, 8]},
'63': {nom: 'Puy-de-Dôme', fetes: [1, 0]},
'64': {nom: 'Pyrénées-Atlantiques', fetes: [1, 0]},
'65': {nom: 'Hautes-Pyrénées', fetes: [0, 1]},
'66': {nom: 'Pyrénées-Orientales', fetes: [1, 0]},
'67': {nom: 'Bas-Rhin', fetes: [10, 6]},
'68': {nom: 'Haut-Rhin', fetes: [1, 3]},
'69': {nom: 'Rhône', fetes: [2, 1]},
'70': {nom: 'Haute-Saône', fetes: [2, 2]},
'72': {nom: 'Sarthe', fetes: [1, 0]},
'77': {nom: 'Seine-et-Marne', fetes: [0, 5]},
'78': {nom: 'Yvelines', fetes: [1, 3]},
'79': {nom: 'Deux-Sèvres', fetes: [1, 0]},
'80': {nom: 'Somme', fetes: [0, 1]},
'81': {nom: 'Tarn', fetes: [0, 2]},
'82': {nom: 'Tarn-et-Garonne', fetes: [2, 0]},
'83': {nom: 'Var', fetes: [10, 3]},
'84': {nom: 'Vaucluse', fetes: [1, 2]},
'85': {nom: 'Vendée', fetes: [1, 0]},
'86': {nom: 'Vienne', fetes: [1, 1]},
'87': {nom: 'Haute-Vienne', fetes: [3, 2]},
'88': {nom: 'Vosges', fetes: [3, 0]},
'89': {nom: 'Yonne', fetes: [0, 2]},
'90': {nom: 'Territoire de Belfort', fetes: [1, 0]},
'91': {nom: 'Essonne', fetes: [0, 1]},
'95': {nom: 'Val-d’Oise', fetes: [0, 5]}
};
