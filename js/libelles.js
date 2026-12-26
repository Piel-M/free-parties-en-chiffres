const DEBUT_DE_LA_REGLE_FRANCAISE = '2002-05-03';

export const FIABILITES = {
  officiel: {nom: 'Bilan officiel', niveau: 3, texte: 'Rapport public, préfecture ou police, parfois cité par la presse.'},
  presse: {nom: 'Presse', niveau: 2, texte: 'Un ou plusieurs médias, sans document officiel retrouvé.'},
  chronologie: {nom: 'Chronologie', niveau: 1, texte: 'Tenue par des passionnés, des associations ou une encyclopédie. L’affluence vient souvent des participants.'},
  annonce: {nom: 'Annonce ou témoignage', niveau: 0, texte: 'Annonce de fête ou message isolé. Rien ne prouve que la fête a eu lieu. Visible seulement avec « Toutes les données ».'}
};

export const STATUTS = {
  'autorisee': {nom: 'Autorisée', texte: 'Accord d’une administration ou fête déclarée sans interdiction.'},
  'toleree': {nom: 'Tolérée', texte: 'Accord du propriétaire ou compromis avec les autorités, sans autorisation officielle connue.'},
  'non-autorisee': {nom: 'Non autorisée', texte: 'Interdite, non déclarée ou arrêtée faute d’autorisation, d’après les sources.'},
  'avant-regle': {nom: 'Avant toute règle', texte: 'En France, aucune déclaration n’était prévue avant mai 2002, date d’application de la loi de 2001. Ces fêtes n’étaient donc ni autorisées ni soumises à autorisation.'},
  'inconnu': {nom: 'Statut non précisé', texte: 'Les sources ne disent pas si la fête était autorisée. Ce n’est donc pas compté comme autorisé.'}
};

export function lireStatut(fete) {
  if (fete.statut) return fete.statut;
  return fete.pays === 'FR' && fete.date < DEBUT_DE_LA_REGLE_FRANCAISE ? 'avant-regle' : 'inconnu';
}

export function dessinerFiabilite(cle) {
  const {nom, niveau} = FIABILITES[cle];
  const carres = [1, 2, 3].map(rang => `<i class="${rang <= niveau ? 'plein' : ''}"></i>`).join('');
  return `<span class="fiabilite">${carres}&nbsp;${nom}</span>`;
}

export const ETIQUETTE_FRAGILE = '<span class="fragile">Donnée fragile</span>';
