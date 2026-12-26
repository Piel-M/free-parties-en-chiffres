/*
documentation goes from 0 (known by name only) to 3 (yearly series).
Countries without any data are listed in PAYS_SANS_DONNEES.
*/
export const PAYS = {
FR: {nom: 'France', documentation: 3, statutLegal: 'Délit depuis août 2026', seuil: '250 personnes attendues', organisateur: '2 ans et 30 000 €', participant: '6 mois et 7 500 €, ou 500 € d’amende forfaitaire', materiel: 'Confiscation obligatoire, sauf décision motivée du juge', texte: 'Pays le plus touché et le mieux documenté : 337 fêtes recensées en 2025, dont 91 % en zone gendarmerie et environ 90 % sous 500 personnes.', sources: ['senat', 'cc', 'viepub']},
GB: {nom: 'Royaume-Uni', documentation: 2, statutLegal: 'Loi spéciale depuis 1994', seuil: '20 personnes, la nuit', organisateur: '3 mois et amende de niveau 4', participant: 'Même peine en cas de refus de partir', materiel: 'Saisie possible sur place', texte: '628 signalements en 2016 et plus de 680 en 2017, mais seules 14 polices régionales ont répondu. À Londres, 70 projets de rave repérés en 2016, 133 en 2017, puis 39 fêtes signalées en 2019, dont 15 arrêtées. Aucune série récente.', sources: ['mixmag17', 'polpro', 'met20', 's63']},
IT: {nom: 'Italie', documentation: 2, statutLegal: 'Délit depuis octobre 2022', seuil: 'Aucun : occupation d’un terrain avec danger', organisateur: '3 à 6 ans et 1 000 à 10 000 €', participant: '1 à 3 ans et 103 à 1 032 €', materiel: 'Confiscation obligatoire', texte: '66 fêtes entre octobre 2021 et octobre 2022 selon des chiffres repris par la presse. En 2023, 21 procédures ouvertes avec le nouveau délit et, en avril 2024, aucune condamnation définitive. À la fin de 2026, tout le public est dénoncé à la justice à Borgone et à Rovegno.', sources: ['sussid', 'post24', 'impact', 'borgone', 'rovegno2']},
ES: {nom: 'Espagne', documentation: 2, statutLegal: 'Pas de loi spéciale', seuil: 'Pas de loi spéciale trouvée', organisateur: 'Sanctions administratives, poursuites au cas par cas', participant: 'Sanctions administratives', materiel: 'Interception au cas par cas', texte: 'Le grand rendez-vous est la fête du Nouvel An, chaque année depuis 2022. Les arrestations passent de 4 à 63 en quatre éditions. En août 2026, une rave de 3 000 personnes tient une semaine près de Cáceres.', sources: ['xataka', 'debate', 'granada', 'quees']},
CZ: {nom: 'Tchéquie', documentation: 2, statutLegal: 'Pas de loi spéciale trouvée', seuil: 'Pas de loi spéciale trouvée', organisateur: 'Accord du propriétaire indispensable', participant: 'Pas de sanction propre trouvée', materiel: 'Pas de règle spéciale trouvée', texte: 'Terre du CzechTek, passé de 300 personnes en 1994 à 40 000 ou 50 000 en 2006, puis du Czarotek. Depuis 2015, la musique en plein air ne compte plus comme « bruit » au sens de la loi.', sources: ['cswiki', 'finance']},
BE: {nom: 'Belgique', documentation: 1, statutLegal: 'Pas de loi spéciale trouvée', seuil: 'Pas de loi spéciale trouvée', organisateur: 'Poursuites pour intrusion ou atteinte à l’environnement', participant: 'Contrôles routiers et stupéfiants', materiel: 'Au cas par cas', texte: 'Aucun total national trouvé. Après Brustem en 2023, la police fédérale prépare une méthode commune.', sources: ['vrt', 'vrt24']},
NL: {nom: 'Pays-Bas', documentation: 1, statutLegal: 'Pas de loi spéciale trouvée', seuil: 'Pas de loi spéciale trouvée', organisateur: 'Règles communales', participant: 'Contraventions locales', materiel: 'Saisies signalées par la police', texte: 'Ni la police ni les communes ne comptent les raves, selon la télévision publique NOS. Des fêtes auraient lieu chaque semaine.', sources: ['nos', 'polnl']},
DE: {nom: 'Allemagne', documentation: 1, statutLegal: 'Pas de loi fédérale trouvée', seuil: 'Règles de chaque Land', organisateur: 'Règles de chaque Land', participant: 'Contraventions locales', materiel: 'Au cas par cas', texte: 'Aucune statistique nationale. À Berlin, la police a dissous 13 fêtes dans un seul parc en deux semaines à l’été 2020.', sources: ['taz', 'tagess']},
CH: {nom: 'Suisse', documentation: 1, statutLegal: 'Pas de loi fédérale trouvée', seuil: 'Règles de chaque canton', organisateur: 'Poursuites cantonales', participant: 'Au cas par cas', materiel: 'Saisie sur décision du parquet cantonal', texte: 'Aucun total national trouvé. En août 2026, 80 policiers interviennent sur un alpage vaudois où près de 1 000 personnes font la fête.', sources: ['rts', 'ballai']},
PT: {nom: 'Portugal', documentation: 1, statutLegal: 'Pas de loi spéciale trouvée', seuil: 'Pas de loi spéciale trouvée', organisateur: 'Contraventions', participant: 'Pas de sanction propre trouvée', materiel: 'Saisies signalées', texte: 'Une rave de 2 000 personnes en 2014 et des opérations isolées de la garde nationale. Pas de bilan annuel.', sources: ['correio', 'tvi']},
PL: {nom: 'Pologne', documentation: 1, statutLegal: 'Pas de loi spéciale trouvée', seuil: 'Autorisation des événements de masse', organisateur: 'Au cas par cas', participant: 'Au cas par cas', materiel: 'Pas d’information trouvée', texte: 'Le Poltek se tient en Basse-Silésie. Aucun chiffre national trouvé.', sources: ['fun4', 'wikitek']},
LU: {nom: 'Luxembourg', documentation: 1, statutLegal: 'Pas de loi spéciale trouvée', seuil: 'Pas de loi spéciale trouvée', organisateur: 'Loi sur la nature : 251 à 750 000 € en zone protégée', participant: '24 à 1 000 € pour la sono ou le stationnement en zone verte', materiel: 'Saisie possible', texte: 'Un seul cas documenté, mais l’un des procès les plus lourds d’Europe : 63 personnes jugées après la fête de Heinerscheid en 2025.', sources: ['chrolu', 'dutchr']},
AT: {nom: 'Autriche', documentation: 1, texte: 'Des fêtes de 60 à quelques centaines de personnes, dissoutes après une plainte. Aucun total national trouvé.', sources: ['orfz', 'orfs', 'faze', 'meinb']},
BG: {nom: 'Bulgarie', documentation: 1, texte: 'BulgariaTek, chaque été sur la mer Noire depuis 2003. Aucun chiffre trouvé.', sources: ['wikitek']},
RO: {nom: 'Roumanie', documentation: 0, texte: 'Rotek, RomaniaTek et StartekK sont connus par des annonces. Aucun bilan trouvé.', sources: ['wikitek', 'infotek']},
SK: {nom: 'Slovaquie', documentation: 1, texte: 'Slovtek est connu de nom. Une fête arrêtée en zone protégée en 2025. Aucun total national trouvé.', sources: ['wikitek', 'teraz']},
HU: {nom: 'Hongrie', documentation: 1, texte: 'Un seul cas trouvé, une fête gratuite arrêtée en 2005 malgré ses permis.', sources: ['origo']},
IE: {nom: 'Irlande', documentation: 1, texte: 'Des fêtes en forêt ou sur des plages, de 60 à 200 personnes. Aucun total national trouvé.', sources: ['irish17', 'irish22']},
DK: {nom: 'Danemark', documentation: 1, texte: 'Des « fêtes pirates » pendant la pandémie. Aucun total national trouvé.', sources: ['tv2dk']},
NO: {nom: 'Norvège', documentation: 1, texte: 'Un seul cas trouvé, l’intoxication du bunker d’Oslo en 2020.', sources: ['abcno']},
SE: {nom: 'Suède', documentation: 0, texte: 'Des raves en forêt chaque week-end à l’été 2020, selon un journaliste musical. Aucun chiffre national trouvé.', sources: ['teller']},
FI: {nom: 'Finlande', documentation: 1, texte: 'Un seul cas trouvé, une fête sous un pont d’Helsinki en 2020.', sources: ['mtvfi']},
BY: {nom: 'Biélorussie', documentation: 1, texte: 'Un seul cas trouvé, avec environ 200 arrestations en 2026.', sources: ['tochka']},
LT: {nom: 'Lituanie', documentation: 0, texte: 'Une grande rave de protestation à Vilnius contre les descentes de police.', sources: ['mixlt']},
HR: {nom: 'Croatie', documentation: 0, texte: 'Une fête payante non déclarée près de Zadar. Aucune free party trouvée.', sources: ['hrt']},
SI: {nom: 'Slovénie', documentation: 0, texte: 'Une fête dans un bunker, mal documentée.', sources: ['fox24']},
BA: {nom: 'Bosnie-Herzégovine', documentation: 1, texte: 'Le sound system Desert Storm y joue pendant la guerre, en 1996.', sources: ['wikitek']},
RU: {nom: 'Russie', documentation: 0, texte: 'RusTek est connu par une annonce de 2019. Aucun chiffre trouvé.', sources: ['infotek']},
GR: {nom: 'Grèce', documentation: 0, texte: 'Helltek est connu de nom. Un festival rave en camping en 2025, avec 25 arrestations.', sources: ['wikitek', 'grlaw']},
AL: {nom: 'Albanie', documentation: 0, texte: 'AlbaniaTek est connu de nom, avec une annonce en 2019. Aucun chiffre trouvé.', sources: ['wikitek', 'infotek']},
UA: {nom: 'Ukraine', documentation: 0, texte: 'UkrTek est connu de nom, avec une annonce en 2019. Aucun chiffre trouvé.', sources: ['wikitek', 'infotek']}
};

export const PAYS_SANS_DONNEES = {
RS: 'Serbie',
ME: 'Monténégro',
MK: 'Macédoine du Nord',
XK: 'Kosovo',
MD: 'Moldavie',
LV: 'Lettonie',
EE: 'Estonie',
TR: 'Turquie',
MA: 'Maroc',
DZ: 'Algérie',
TN: 'Tunisie',
AD: 'Andorre',
MT: 'Malte',
CY: 'Chypre'
};
