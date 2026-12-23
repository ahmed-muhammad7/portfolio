/* ==========================================================================
   transition.js — lance l'animation quand on change de section
   Le mouvement est décrit dans css/transition.css. Ici, on choisit le sens
   et on démarre l'animation.
   ========================================================================== */

/**
 * Lance les trois bandes. La section change en même temps, cachée derrière :
 * le visiteur n'a pas à attendre.
 * @param {boolean} versAvant true si on avance dans le menu, false si on recule
 */
export function jouerTransition(versAvant) {
  const transition = document.getElementById('transition');
  if (transition === null) {
    return;
  }

  transition.classList.toggle('transition--retour', versAvant === false);

  /* Pour rejouer une animation, il faut enlever la classe puis la remettre.
     La ligne du milieu oblige le navigateur à voir le changement. */
  transition.classList.remove('est-lancee');
  void transition.offsetWidth;
  transition.classList.add('est-lancee');
}

/** Cache les bandes quand la dernière (la noire) est sortie de l'écran. */
export function initialiserTransition() {
  const transition = document.getElementById('transition');
  if (transition === null) {
    return;
  }

  transition.addEventListener('animationend', function (evenement) {
    if (evenement.target.classList.contains('transition__bande--noire')) {
      transition.classList.remove('est-lancee');
    }
  });
}
