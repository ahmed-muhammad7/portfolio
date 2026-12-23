/* ==========================================================================
   ath.js — l'heure affichée en bas à droite
   ATH = « affichage tête haute », les infos toujours visibles dans un jeu vidéo.
   ========================================================================== */

/* Le format de l'heure : deux chiffres pour les heures et pour les minutes.
   On force l'heure de Paris, même si le visiteur est dans un autre pays. */
const formatHeure = new Intl.DateTimeFormat('fr-FR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Paris'
});

/**
 * Écrit l'heure dans la page, par exemple « 19:07 PAR ».
 * @param {HTMLElement} element l'endroit où écrire l'heure
 */
function afficherHeure(element) {
  const texte = formatHeure.format(new Date()) + ' PAR';

  /* On met à jour le texte seulement quand la minute a changé. */
  if (element.textContent !== texte) {
    element.textContent = texte;
  }
}

/** Affiche l'heure tout de suite, puis vérifie chaque seconde (1000 millisecondes). */
export function demarrerHorloge() {
  const element = document.getElementById('heure-ath');
  if (element === null) {
    return;
  }

  afficherHeure(element);
  window.setInterval(function () {
    afficherHeure(element);
  }, 1000);
}
