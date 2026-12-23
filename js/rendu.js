/* ==========================================================================
   rendu.js — fabrique ce qu'on voit à partir des infos
   Les fichiers JSON donnent le texte, ici on le transforme en cartes, en listes
   et en boutons.
   ========================================================================== */

/**
 * Crée un élément de la page, avec ses classes CSS et son texte.
 * @param {string} balise le type d'élément, par exemple "div" ou "p"
 * @param {string} classes les classes CSS, pour le style
 * @param {string} texte le texte à écrire dedans
 * @returns {HTMLElement} l'élément, prêt à être ajouté à la page
 */
function creerElement(balise, classes, texte) {
  const element = document.createElement(balise);
  if (classes !== '') {
    element.className = classes;
  }
  if (texte !== undefined && texte !== '') {
    /* textContent écrit du texte simple. Même si quelqu'un mettait du code dans le
       JSON, il serait affiché et pas exécuté : c'est plus sûr. */
    element.textContent = texte;
  }
  return element;
}

/**
 * Crée un lien qui s'ouvre dans un nouvel onglet.
 * @param {string} classes les classes CSS, pour le style
 * @param {string} texte ce qui est écrit sur le lien
 * @param {string} adresse la page à ouvrir
 * @returns {HTMLAnchorElement} le lien
 */
function creerLien(classes, texte, adresse) {
  const lien = creerElement('a', classes, texte);
  lien.href = adresse;
  lien.target = '_blank';
  lien.rel = 'noopener noreferrer';
  return lien;
}

/**
 * Crée les boutons en bas d'une carte. Le visiteur choisit : tester le projet
 * s'il est en ligne, ou voir le code s'il est sur GitHub.
 * @param {Object} projet un projet de projets.json
 * @returns {HTMLElement} la rangée de boutons
 */
function creerActionsCarte(projet) {
  const actions = creerElement('div', 'carte__actions', '');

  if (projet.demo !== '') {
    const lienTest = creerLien('carte__lien', 'Tester', projet.demo);
    lienTest.setAttribute('aria-label', 'Tester ' + projet.titre);
    actions.appendChild(lienTest);
  }

  if (projet.lien !== '') {
    const lienCode = creerLien('carte__lien', 'Voir le code', projet.lien);
    lienCode.setAttribute('aria-label', 'Voir le code de ' + projet.titre);
    actions.appendChild(lienCode);
  } else {
    actions.appendChild(creerElement('p', 'carte__mention', 'Non publié sur GitHub'));
  }

  return actions;
}

/**
 * Fabrique la carte complète d'un projet.
 * @param {Object} projet un projet de projets.json
 * @returns {HTMLElement} la carte
 */
function creerCarteProjet(projet) {
  const carte = creerElement('div', 'carte', '');

  /* Rien à ouvrir pour ce projet : sa carte ne deviendra pas rouge au survol. */
  if (projet.demo === '' && projet.lien === '') {
    carte.classList.add('carte--sans-lien');
  }

  const interieur = creerElement('div', 'carte__interieur', '');

  interieur.appendChild(creerElement('p', 'carte__categorie', projet.categorie));
  interieur.appendChild(creerElement('h4', 'carte__titre', projet.titre));
  interieur.appendChild(creerElement('p', 'carte__description', projet.description));
  if (projet.pointFort !== '') {
    interieur.appendChild(creerElement('p', 'carte__point-fort', projet.pointFort));
  }
  interieur.appendChild(creerActionsCarte(projet));

  carte.appendChild(interieur);

  /* Une étiquette par techno, en haut à droite. La plus importante est en premier. */
  const badges = creerElement('div', 'carte__badges', '');
  projet.technos.forEach(function (techno) {
    badges.appendChild(creerElement('span', 'carte__badge', techno));
  });
  carte.appendChild(badges);

  return carte;
}

/**
 * Met une liste de projets dans la page.
 * @param {HTMLElement} conteneur l'endroit où mettre les cartes
 * @param {Array} projets les projets à afficher
 */
export function afficherProjets(conteneur, projets) {
  conteneur.textContent = '';

  if (projets.length === 0) {
    conteneur.appendChild(creerElement('p', 'note-scan', 'Aucun projet dans cette catégorie.'));
    return;
  }

  projets.forEach(function (projet) {
    conteneur.appendChild(creerCarteProjet(projet));
  });
}

/**
 * Crée les boutons de filtre : « Tout », puis un bouton par catégorie.
 * @param {HTMLElement} conteneur l'endroit où mettre les boutons
 * @param {Array} categories les catégories
 */
export function afficherFiltres(conteneur, categories) {
  conteneur.textContent = '';

  const toutes = ['Tout'].concat(categories);

  toutes.forEach(function (categorie, index) {
    const bouton = creerElement('button', 'filtre', categorie);
    bouton.type = 'button';
    bouton.dataset.categorie = categorie;
    if (index === 0) {
      bouton.classList.add('est-actif');
    }
    /* aria-pressed indique aux lecteurs d'écran quel filtre est choisi. */
    bouton.setAttribute('aria-pressed', String(index === 0));
    conteneur.appendChild(bouton);
  });
}

/**
 * Affiche les blocs de compétences.
 * @param {HTMLElement} conteneur l'endroit où mettre les blocs
 * @param {Array} groupes les blocs de competences.json
 */
export function afficherCompetences(conteneur, groupes) {
  conteneur.textContent = '';

  groupes.forEach(function (groupe) {
    const bloc = creerElement('div', 'bloc-competence', '');
    bloc.appendChild(creerElement('h3', 'bloc-competence__titre', groupe.titre));
    bloc.appendChild(
      creerElement('p', 'bloc-competence__liste', groupe.elements.join(' · '))
    );
    conteneur.appendChild(bloc);
  });
}

/**
 * Fabrique une étape du parcours : un diplôme, un stage, un événement...
 * @param {Object} etape une étape de parcours.json
 * @returns {HTMLLIElement} l'étape
 */
function creerEtape(etape) {
  const element = creerElement('li', 'etape', '');
  element.appendChild(creerElement('p', 'etape__periode', etape.periode));

  const contenu = creerElement('div', 'etape__contenu', '');
  contenu.appendChild(creerElement('h4', 'etape__titre', etape.titre));
  contenu.appendChild(creerElement('p', 'etape__lieu', etape.lieu));
  /* Toutes les étapes n'ont pas de description. */
  if (etape.description !== '') {
    contenu.appendChild(creerElement('p', 'etape__description', etape.description));
  }
  /* Pareil pour le lien (par exemple mon attestation VivaTech). */
  if (etape.lien !== undefined) {
    contenu.appendChild(creerLien('etape__lien', etape.lien.texte, etape.lien.adresse));
  }

  element.appendChild(contenu);
  return element;
}

/**
 * Affiche tout le parcours, groupe par groupe (Formation, Engagements...).
 * @param {HTMLElement} conteneur l'endroit où mettre le parcours
 * @param {Array} groupes les groupes de parcours.json
 */
export function afficherParcours(conteneur, groupes) {
  conteneur.textContent = '';

  groupes.forEach(function (groupe) {
    /* Grâce à la classe titre-decoupe, titres.js mettra l'effet sur ce titre. */
    conteneur.appendChild(
      creerElement('h3', 'groupe-projets__titre titre-decoupe', groupe.titre)
    );
    const liste = creerElement('ul', 'liste-etapes', '');
    groupe.etapes.forEach(function (etape) {
      liste.appendChild(creerEtape(etape));
    });
    conteneur.appendChild(liste);
  });
}

/**
 * Affiche mes centres d'intérêt, une étiquette par élément.
 * @param {HTMLElement} conteneur l'endroit où les mettre
 * @param {Array} interets mes centres d'intérêt
 */
export function afficherInterets(conteneur, interets) {
  conteneur.textContent = '';
  interets.forEach(function (interet) {
    conteneur.appendChild(creerElement('li', 'interets__element', interet));
  });
}

/**
 * Écrit le nombre de projets et la date du dernier passage sur mon GitHub.
 * @param {HTMLElement} element l'endroit où écrire
 * @param {string} date la date, au format année-mois-jour
 * @param {number} nombre le nombre de projets
 */
export function afficherNoteScan(element, date, nombre) {
  element.textContent = nombre + ' projets · dernier scan GitHub : ' + date;
}
