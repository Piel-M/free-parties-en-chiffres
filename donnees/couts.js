/*
Lists the amounts found, in euros.
origine keeps the published amount when it was in another currency; the euro value then uses the average rate of that year.
charge is etat (paid by the state or local authorities) or public (paid or lost by participants and organisers).
estimation: true marks an amount that no public body confirmed.
*/
export const COUTS = [
{annee: 1994, nom: 'Procès de Castlemorton', charge: 'etat', montant: 5150000, origine: '4 millions de livres', estimation: true, texte: 'Procès des treize membres de Spiral Tribe, tous acquittés.', sources: ['castle']},
{annee: 2005, nom: 'Police au CzechTek', charge: 'etat', montant: 1050000, origine: '31,3 millions de couronnes', texte: 'Coût de l’intervention d’un millier de policiers.', sources: ['drbna', 'ct24']},
{annee: 2006, nom: 'Teknival de Vannes', charge: 'etat', montant: 900000, estimation: true, texte: 'Coût pour l’État d’un teknival qu’il avait autorisé.', sources: ['ofvannes']},
{annee: 2015, nom: 'Enquête sur Scumoween', charge: 'etat', montant: 775000, origine: '562 667 livres', texte: 'Enquête de la police de Londres après une seule fête d’Halloween.', sources: ['mixscum']},
{annee: 2014, nom: 'Teknival de Reims', charge: 'etat', montant: 600000, estimation: true, texte: 'Chiffre d’un député. La préfecture a refusé d’en donner un.', sources: ['ici14']},
{annee: 2003, nom: 'Teknival du Larzac', charge: 'etat', montant: 320000, estimation: true, texte: 'Sans compter le déplacement des forces de l’ordre.', sources: ['q24568']},
{annee: 2017, nom: 'Pompiers et routes à Pernay', charge: 'etat', montant: 170000, texte: '80 pompiers pendant quatre jours et les services du département. L’État n’a pas publié sa part.', sources: ['ici17']},
{annee: 2026, nom: 'Agriculteurs de Cornusse', charge: 'etat', montant: 150000, texte: 'Indemnités minimales pour une trentaine d’agriculteurs, au bord d’un champ de tir militaire.', sources: ['icicher']},
{annee: 2024, nom: 'Dégâts à l’aéroport de Quimper', charge: 'etat', montant: 130000, texte: 'Remise en état après le teknival de Pâques.', sources: ['of24', 'ici24']},
{annee: 2018, nom: 'Police au Czarotek', charge: 'etat', montant: 33000, origine: '850 000 couronnes', texte: 'Terrain privé et propriétaire d’accord : 30 fois moins cher que le CzechTek de 2005.', sources: ['czjust', 'czaro18']},
{annee: 2024, nom: 'Amendes de Pluguffan', charge: 'public', montant: 1706400, texte: '12 640 amendes à 135 €. Montant demandé, pas forcément payé.', sources: ['of24', 'tplus']},
{annee: 2009, nom: 'Matériel saisi à Bouafles', charge: 'public', montant: 1600000, estimation: true, texte: 'Valeur des 27 sound systems saisis.', sources: ['tplus', 'proto']},
{annee: 2024, nom: 'Amendes de Parnay', charge: 'public', montant: 650000, texte: '5 180 infractions. 65 % des 740 amendes pour bruit ont été payées, au moins en partie.', sources: ['q3329']},
{annee: 2025, nom: 'Matériel saisi à Viroulou', charge: 'public', montant: 200000, texte: '168 enceintes, 8 amplificateurs et 6 véhicules.', sources: ['medialot', 'impact']},
{annee: 2015, nom: 'Condamnation de la Rav’olt', charge: 'public', montant: 191000, texte: 'Somme demandée à deux organisateurs.', sources: ['tplus']},
{annee: 2022, nom: 'Matériel saisi à Modène', charge: 'public', montant: 150000, texte: 'Plus de cent pièces.', sources: ['fatto22']},
{annee: 2025, nom: 'Frais de gendarmerie à Castanet', charge: 'public', montant: 20500, texte: 'Trois organisateurs doivent rembourser l’État pour la fête de 2024.', sources: ['senat']},
{annee: 2026, nom: 'Matériel détruit à Saint-Servais', charge: 'public', montant: 10000, texte: 'Sonorisation détruite sur ordre du procureur.', sources: ['ofservais']}
];
