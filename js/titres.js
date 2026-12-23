/* ==========================================================================
   titres.js — l'effet « lettres découpées dans un journal » sur les titres
   Chaque lettre reçoit un style au hasard : couleur, taille, inclinaison...
   Ce hasard est contrôlé : il est calculé à partir du texte du titre. Le titre
   « PROJETS » garde donc toujours le même aspect, même si on recharge la page.
   ========================================================================== */

/* Les styles possibles pour une lettre. Chacun est dessiné dans css/titres.css. */
const styles = ['blanche', 'noire', 'rouge', 'nue', 'contour'];

/* Le nombre d'inclinaisons et de tailles prévues dans css/titres.css. */
const nombreRotations = 5;
const nombreTailles = 3;

/* Une lettre sur cinq passe en minuscule (0.2 = 20 %). */
const chanceMinuscule = 0.2;

/**
 * Transforme un texte en un grand nombre, qui sert de point de départ au hasard.
 * Le même texte donne toujours le même nombre.
 * C'est un algorithme connu, appelé FNV-1a.
 * @param {string} texte le texte du titre
 * @returns {number} le nombre de départ
 */
function calculerGraine(texte) {
  let graine = 2166136261;
  for (let i = 0; i < texte.length; i++) {
    graine = graine ^ texte.charCodeAt(i);
    graine = Math.imul(graine, 16777619);
  }
  return graine >>> 0;
}

/**
 * Crée un générateur de nombres : à chaque appel, il donne un nombre entre 0 et
 * 1 qui semble pris au hasard. Avec le même nombre de départ, il donne toujours
 * la même suite. C'est un algorithme connu, appelé mulberry32.
 * @param {number} graine le nombre de départ
 * @returns {Function} le générateur, à appeler pour obtenir le nombre suivant
 */
function creerGenerateur(graine) {
  let etat = graine;
  return function () {
    etat = (etat + 0x6d2b79f5) >>> 0;
    let t = etat;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Tire un nombre entier, de 0 jusqu'à juste avant max.
 * @param {Function} hasard le générateur de nombres
 * @param {number} max la limite, jamais atteinte
 * @returns {number} le nombre tiré
 */
function tirerEntier(hasard, max) {
  return Math.floor(hasard() * max);
}

/**
 * Fabrique une lettre avec son style.
 * @param {string} caractere la lettre
 * @param {Function} hasard le générateur de nombres
 * @param {boolean} estPremiere true si c'est la première lettre du titre
 * @param {string} styleInterdit le style de la lettre d'avant
 * @returns {HTMLSpanElement} la lettre, prête à être affichée
 */
function creerLettre(caractere, hasard, estPremiere, styleInterdit) {
  const lettre = document.createElement('span');
  lettre.className = 'lettre';
  lettre.textContent = caractere;

  /* La première lettre est toujours grosse et noire sur fond blanc, pour attirer
     l'œil. */
  let style = 'noire';
  let taille = 3;

  if (estPremiere === false) {
    /* On recommence le tirage tant que c'est le même style que la lettre d'avant : deux
       lettres côte à côte sont toujours différentes. */
    do {
      style = styles[tirerEntier(hasard, styles.length)];
    } while (style === styleInterdit);
    taille = tirerEntier(hasard, nombreTailles) + 1;

    if (hasard() < chanceMinuscule) {
      lettre.classList.add('lettre--minuscule');
    }
  }

  const rotation = tirerEntier(hasard, nombreRotations) + 1;

  lettre.classList.add('lettre--' + style);
  lettre.classList.add('lettre--r' + rotation);
  lettre.classList.add('lettre--t' + taille);
  lettre.dataset.style = style;

  return lettre;
}

/**
 * Découpe un titre en lettres.
 * On garde aussi le titre normal, caché à l'écran, pour les lecteurs d'écran
 * (logiciels qui lisent la page aux personnes aveugles). Sinon, ils liraient le
 * titre lettre par lettre.
 * @param {HTMLElement} titre le titre à découper
 */
function decouperTitre(titre) {
  /* Si le titre est déjà découpé, on s'arrête là. */
  if (titre.dataset.decoupe === 'fait') {
    return;
  }

  const texteComplet = titre.textContent.trim();
  const hasard = creerGenerateur(calculerGraine(texteComplet));

  const texteAccessible = document.createElement('span');
  texteAccessible.className = 'visuellement-cache';
  /* Le retour à la ligne devient un espace, pour lire « Ahmed Muhammad » en deux
     mots. */
  texteAccessible.textContent = Array.from(titre.childNodes).map(function (noeud) {
    return noeud.nodeName === 'BR' ? ' ' : noeud.textContent.trim();
  }).join('');

  const decoupe = document.createElement('span');
  decoupe.className = 'titre-decoupe__lettres';
  decoupe.setAttribute('aria-hidden', 'true');

  let estPremiere = true;
  let stylePrecedent = '';

  /* On parcourt chaque morceau du titre, pour garder les retours à la ligne
     (par exemple entre « Ahmed » et « Muhammad »). */
  Array.from(titre.childNodes).forEach(function (noeud) {
    if (noeud.nodeName === 'BR') {
      decoupe.appendChild(document.createElement('br'));
      return;
    }
    if (noeud.nodeType !== Node.TEXT_NODE) {
      return;
    }

    const mots = noeud.textContent.trim().split(/\s+/);
    mots.forEach(function (mot, indexMot) {
      if (mot === '') {
        return;
      }
      /* On regroupe les lettres d'un même mot, pour qu'il ne soit jamais coupé en deux
         à la fin d'une ligne. */
      const blocMot = document.createElement('span');
      blocMot.className = 'titre-decoupe__mot';

      for (const caractere of mot) {
        const lettre = creerLettre(caractere, hasard, estPremiere, stylePrecedent);
        stylePrecedent = lettre.dataset.style;
        estPremiere = false;
        blocMot.appendChild(lettre);
      }

      decoupe.appendChild(blocMot);
      if (indexMot < mots.length - 1) {
        decoupe.appendChild(document.createTextNode(' '));
      }
    });
  });

  titre.textContent = '';
  titre.appendChild(texteAccessible);
  titre.appendChild(decoupe);
  titre.dataset.decoupe = 'fait';
}

/** Découpe tous les titres qui ont la classe titre-decoupe. */
export function decouperTitres() {
  document.querySelectorAll('.titre-decoupe').forEach(decouperTitre);
}
