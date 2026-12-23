/* ==========================================================================
   manette.js — les boutons SELECT / CONFIRM / BACK en bas de l'écran
   On peut cliquer dessus ou utiliser le clavier, le résultat est le même :
   - SELECT  (flèches haut et bas) : passe d'un bouton de la page à l'autre
   - CONFIRM (Entrée)              : clique sur ce qui est sélectionné
   - BACK    (Échap)               : revient à la section d'avant
   ========================================================================== */

import { jouerClic } from './sons.js';
import { revenirEnArriere, peutRevenir } from './navigation.js';

/* Ce qui est sélectionné en ce moment (null = rien). */
let selection = null;

/**
 * Fait la liste de tout ce qui est cliquable dans la section affichée.
 * On la refait à chaque fois, parce que les filtres changent les cartes.
 * @returns {Array<HTMLElement>} les boutons et les liens trouvés
 */
function listerElements() {
  return Array.from(
    document.querySelectorAll('.section.est-visible a[href], .section.est-visible button')
  );
}

/**
 * Change ce qui est sélectionné et déplace le cadre dessus.
 * @param {HTMLElement|null} element ce qu'on sélectionne, ou null pour rien
 */
function changerSelection(element) {
  if (selection !== null) {
    selection.classList.remove('est-selectionne');
  }
  selection = element;
  if (selection !== null) {
    selection.classList.add('est-selectionne');
  }
}

/**
 * Passe à l'élément suivant ou précédent.
 * @param {number} decalage 1 pour avancer, -1 pour reculer
 * @returns {boolean} false si on est déjà au bout
 */
function deplacerSelection(decalage) {
  const elements = listerElements();

  /* indexOf donne la position dans la liste, ou -1 si on n'a rien sélectionné.
     Dans ce cas -1 + 1 = 0 : on obtient le premier élément. */
  const cible = elements[elements.indexOf(selection) + decalage];
  if (cible === undefined) {
    return false;
  }

  changerSelection(cible);
  /* focus() active l'élément pour le clavier et fait défiler la page jusqu'à lui. */
  cible.focus();
  jouerClic();
  return true;
}

/** Bouton SELECT : va au suivant, et revient au début quand on est à la fin. */
function selectionnerSuivant() {
  if (deplacerSelection(1) === false) {
    changerSelection(null);
    deplacerSelection(1);
  }
}

/**
 * Bouton CONFIRM : clique sur l'élément sélectionné. S'il n'y en a pas, on
 * sélectionne le premier.
 */
function confirmer() {
  if (listerElements().includes(selection) === true) {
    selection.click();
  } else {
    selectionnerSuivant();
  }
}

/** Grise les boutons qui ne servent à rien dans la section affichée. */
function actualiserBoutons() {
  const sectionVide = listerElements().length === 0;
  document.getElementById('bouton-select').disabled = sectionVide;
  document.getElementById('bouton-confirm').disabled = sectionVide;
  document.getElementById('bouton-back').disabled = peutRevenir() === false;
}

/**
 * Regarde quelle touche du clavier est appuyée et fait l'action qui va avec.
 * @param {KeyboardEvent} evenement les infos sur la touche
 */
function gererTouche(evenement) {
  /* Avec Alt, Ctrl, Maj ou Windows, c'est un raccourci du navigateur : on ne
     fait rien. */
  if (evenement.altKey || evenement.ctrlKey || evenement.metaKey || evenement.shiftKey) {
    return;
  }

  if (evenement.key === 'ArrowDown' || evenement.key === 'ArrowUp') {
    const aBouge = deplacerSelection(evenement.key === 'ArrowDown' ? 1 : -1);
    /* Si on a bougé, on empêche la page de défiler en même temps. Si on est au bout,
       la flèche fait défiler la page normalement. */
    if (aBouge === true) {
      evenement.preventDefault();
    }
  } else if (evenement.key === 'Enter') {
    /* Quand un élément est sélectionné, la touche Entrée clique déjà dessus
       automatiquement. On agit seulement si rien n'est sélectionné, sinon le
       lien s'ouvrirait deux fois. */
    if (document.activeElement === document.body) {
      evenement.preventDefault();
      confirmer();
    }
  } else if (evenement.key === 'Escape') {
    revenirEnArriere();
  }
}

/** Relie chaque bouton et chaque touche à son action. */
export function initialiserManette() {
  document.getElementById('bouton-select').addEventListener('click', selectionnerSuivant);
  document.getElementById('bouton-confirm').addEventListener('click', confirmer);
  document.getElementById('bouton-back').addEventListener('click', revenirEnArriere);
  document.addEventListener('keydown', gererTouche);

  /* Si on se déplace avec Tab ou à la souris, la sélection suit aussi. */
  document.querySelector('.contenu').addEventListener('focusin', function (evenement) {
    changerSelection(evenement.target);
  });

  /* Quand on change de section, on efface la sélection. */
  document.addEventListener('section-changee', function () {
    changerSelection(null);
    actualiserBoutons();
  });

  actualiserBoutons();
}
