/* ==========================================================================
   navigation.js — passer d'une section à l'autre
   Chaque section a son adresse (par exemple #projets) : on peut donc envoyer un
   lien direct, et le bouton retour du navigateur fonctionne.
   S'occupe aussi des filtres, de l'avatar et du bouton de son.
   ========================================================================== */

import { jouerClic, basculerSon, suivreVisibilite } from './sons.js';
import { jouerTransition } from './transition.js';

/* L'image de l'avatar pour chaque section (Compétences n'en a pas). Pour en changer une, il suffit de
   garder exactement ces noms de fichiers. */
const avatarsParSection = {
  accueil: 'assets/images/avatar-accueil.jpg',
  projets: 'assets/images/avatar-projets.jpg',
  parcours: 'assets/images/avatar-parcours.jpg',
  contact: 'assets/images/avatar-contact.jpg'
};

/* Les sections remplies de cartes, où l'avatar doit rester discret. */
const sectionsAvecCartes = ['projets', 'parcours'];

/* L'ordre des sections, le même que dans le menu. */
const ordreSections = ['accueil', 'projets', 'competences', 'parcours', 'contact'];

/* La section affichée en ce moment. */
let sectionActuelle = 'accueil';

/**
 * Lit la section demandée dans l'adresse de la page (la partie après le #).
 * @returns {string} le nom de la section, ou "accueil" si l'adresse n'en a pas
 */
function lireSectionAdresse() {
  const nom = window.location.hash.replace('#', '');
  return ordreSections.includes(nom) ? nom : 'accueil';
}

/**
 * Compte les sections ouvertes depuis l'arrivée sur le site. Ce nombre est rangé
 * dans l'historique du navigateur, avec chaque page visitée.
 * @returns {number} 0 si on vient d'arriver
 */
function lireProfondeur() {
  return history.state === null ? 0 : history.state.profondeur;
}

/**
 * Va dans une section et l'ajoute à l'historique du navigateur.
 * @param {string} nomSection accueil, projets, competences, parcours ou contact
 */
function changerSection(nomSection) {
  if (nomSection !== sectionActuelle) {
    history.pushState({ profondeur: lireProfondeur() + 1 }, '', '#' + nomSection);
  }
  afficherSection(nomSection);
}

/**
 * Dit si on peut revenir en arrière.
 * @returns {boolean} true si on a déjà visité une autre section
 */
export function peutRevenir() {
  return lireProfondeur() > 0;
}

/** Revient à la section d'avant. */
export function revenirEnArriere() {
  if (peutRevenir() === true) {
    /* Le navigateur revient en arrière, puis envoie le message « popstate »
       (écouté dans initialiserNavigation). */
    history.back();
  }
}

/**
 * Affiche une section et cache toutes les autres.
 * @param {string} nomSection accueil, projets, competences, parcours ou contact
 */
function afficherSection(nomSection) {
  /* On lance l'animation, dans le sens du menu. Si on est déjà dans cette section,
     pas d'animation. */
  if (nomSection !== sectionActuelle) {
    jouerTransition(ordreSections.indexOf(nomSection) > ordreSections.indexOf(sectionActuelle));
  }
  sectionActuelle = nomSection;

  /* On cache toutes les sections, puis on affiche la bonne. */
  document.querySelectorAll('.section').forEach(function (section) {
    section.classList.remove('est-visible');
  });
  const cible = document.getElementById('section-' + nomSection);
  if (cible !== null) {
    cible.classList.add('est-visible');
  }

  /* Dans le menu, le bouton de la section affichée passe en rouge. */
  document.querySelectorAll('.menu__lien').forEach(function (lien) {
    const estCible = lien.dataset.section === nomSection;
    lien.classList.toggle('est-actif', estCible);
    if (estCible === true) {
      /* aria-current indique aux lecteurs d'écran la section où on est. */
      lien.setAttribute('aria-current', 'page');
      /* Pour rejouer une animation, il faut enlever la classe puis la remettre.
         La ligne du milieu oblige le navigateur à voir le changement. */
      lien.classList.remove('est-secoue');
      void lien.offsetWidth;
      lien.classList.add('est-secoue');
    } else {
      lien.removeAttribute('aria-current');
    }
  });

  /* On change l'image de l'avatar. */
  changerAvatar(nomSection);

  /* On remonte directement en haut de la page. */
  window.scrollTo(0, 0);
  jouerClic();

  /* On prévient les autres fichiers que la section a changé (manette.js écoute
     ce message). */
  document.dispatchEvent(new CustomEvent('section-changee'));
}

/**
 * Change l'image de l'avatar. Le panneau reste caché tant que l'image n'est pas
 * chargée : si elle n'existe pas, on ne voit donc pas d'image cassée.
 * @param {string} nomSection la section affichée
 */
function changerAvatar(nomSection) {
  const avatar = document.getElementById('avatar');
  const image = document.getElementById('image-avatar');
  if (avatar === null || image === null) {
    return;
  }

  /* Dans les sections remplies de cartes, le panneau est plus étroit et plus sombre
     pour ne pas gêner la lecture. */
  avatar.classList.toggle('est-discret', sectionsAvecCartes.includes(nomSection));

  /* Quand l'image est chargée, le panneau réapparaît et son animation d'arrivée
     recommence. */
  avatar.classList.add('est-absent');
  image.onload = function () {
    avatar.classList.remove('est-absent');
  };

  /* Section sans image : le panneau reste caché. */
  const chemin = avatarsParSection[nomSection];
  if (chemin === undefined) {
    image.onload = null;
    return;
  }
  image.src = chemin;
}

/**
 * Relie tous les boutons de la page à leur action.
 * @param {Function} surFiltre ce qu'on lance quand on clique sur un filtre
 */
export function initialiserNavigation(surFiltre) {
  /* Tous les boutons qui mènent à une section (menu, « Voir les projets »...). */
  document.querySelectorAll('[data-section]').forEach(function (bouton) {
    bouton.addEventListener('click', function () {
      changerSection(bouton.dataset.section);
    });
  });

  /* Les filtres : le bouton cliqué passe en rouge et la liste est mise à jour. */
  const conteneurFiltres = document.getElementById('filtres');
  if (conteneurFiltres !== null) {
    conteneurFiltres.addEventListener('click', function (evenement) {
      const bouton = evenement.target.closest('.filtre');
      if (bouton === null) {
        return;
      }
      conteneurFiltres.querySelectorAll('.filtre').forEach(function (autre) {
        autre.classList.remove('est-actif');
        autre.setAttribute('aria-pressed', 'false');
      });
      bouton.classList.add('est-actif');
      bouton.setAttribute('aria-pressed', 'true');
      surFiltre(bouton.dataset.categorie);
    });
  }

  /* Le bouton qui allume ou coupe le son. */
  const boutonSon = document.getElementById('bouton-son');
  const etatSon = document.getElementById('etat-son');
  if (boutonSon !== null && etatSon !== null) {
    boutonSon.addEventListener('click', function () {
      const actif = basculerSon();
      boutonSon.setAttribute('aria-pressed', String(actif));
      etatSon.textContent = actif === true ? 'actif' : 'coupé';
    });
  }

  /* Son joué à chaque clic sur un bouton ou un lien. On surveille les clics de
     toute la page, donc les cartes ajoutées plus tard sont aussi concernées. */
  document.addEventListener('click', function (evenement) {
    if (evenement.target.closest('button, a') !== null) {
      jouerClic();
    }
  });

  /* Si on change d'onglet, la musique se met en pause. */
  document.addEventListener('visibilitychange', suivreVisibilite);

  /* Flèches gauche et droite du clavier : section d'avant ou d'après. */
  document.addEventListener('keydown', function (evenement) {
    if (evenement.key !== 'ArrowLeft' && evenement.key !== 'ArrowRight') {
      return;
    }
    /* Alt + flèche sert déjà à changer de page dans le navigateur : on ne fait rien. */
    if (evenement.altKey || evenement.ctrlKey || evenement.metaKey || evenement.shiftKey) {
      return;
    }
    const actif = document.querySelector('.menu__lien.est-actif');
    if (actif === null) {
      return;
    }
    const indexActuel = ordreSections.indexOf(actif.dataset.section);
    const decalage = evenement.key === 'ArrowRight' ? 1 : -1;
    const nouvelIndex = (indexActuel + decalage + ordreSections.length) % ordreSections.length;
    changerSection(ordreSections[nouvelIndex]);
  });

  /* Le visiteur utilise le bouton retour ou suivant du navigateur : on affiche la
     section qui correspond à la nouvelle adresse. */
  window.addEventListener('popstate', function () {
    afficherSection(lireSectionAdresse());
  });

  /* Au départ, on ouvre la section écrite dans l'adresse (accueil par défaut). */
  const sectionDepart = lireSectionAdresse();
  if (sectionDepart === 'accueil') {
    changerAvatar('accueil');
  } else {
    afficherSection(sectionDepart);
  }
}
