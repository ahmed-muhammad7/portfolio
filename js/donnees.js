/* ==========================================================================
   donnees.js — va chercher les infos du site et les trie
   Les infos (projets, compétences, parcours) sont dans le dossier data, dans des
   fichiers JSON. Le JSON est un format de texte fait pour ranger des données.
   ========================================================================== */

/**
 * Va chercher un fichier du dossier data et le rend utilisable dans le code.
 * @param {string} nomFichier le nom du fichier, par exemple "projets.json"
 * @returns {Promise<Object>} le contenu du fichier
 */
async function chargerFichier(nomFichier) {
  const reponse = await fetch('data/' + nomFichier);
  if (reponse.ok === false) {
    throw new Error('Impossible de charger data/' + nomFichier);
  }
  return reponse.json();
}

/** Récupère les projets. */
export async function chargerProjets() {
  return chargerFichier('projets.json');
}

/** Récupère les compétences. */
export async function chargerCompetences() {
  return chargerFichier('competences.json');
}

/** Récupère la formation, les expériences et les centres d'intérêt. */
export async function chargerParcours() {
  return chargerFichier('parcours.json');
}

/**
 * Trie les projets : d'abord par catégorie, puis du plus récent au plus ancien.
 * @param {Array} projets les projets à trier
 * @param {Array} ordreCategories l'ordre des catégories
 * @returns {Array} les projets triés (la liste de départ n'est pas modifiée)
 */
export function trierProjets(projets, ordreCategories) {
  const copie = projets.slice();

  copie.sort(function (premier, second) {
    const rangPremier = ordreCategories.indexOf(premier.categorie);
    const rangSecond = ordreCategories.indexOf(second.categorie);

    if (rangPremier !== rangSecond) {
      return rangPremier - rangSecond;
    }
    /* Même catégorie : le plus récent passe devant. */
    return second.dateMaj.localeCompare(premier.dateMaj);
  });

  return copie;
}

/**
 * Sépare les projets en deux : ceux mis en avant et les autres.
 * @param {Array} projets tous les projets
 * @returns {{vitrine: Array, archives: Array}} les deux listes
 */
export function separerVitrine(projets) {
  const vitrine = [];
  const archives = [];

  projets.forEach(function (projet) {
    if (projet.vitrine === true) {
      vitrine.push(projet);
    } else {
      archives.push(projet);
    }
  });

  return { vitrine: vitrine, archives: archives };
}
