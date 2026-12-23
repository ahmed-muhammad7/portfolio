/* ==========================================================================
   sons.js — le bruit des clics et la musique de fond
   Les deux fichiers sont dans assets/son :
   - click.mp3 : le petit bruit quand on clique
   - fond.mp3  : la musique, qui tourne en boucle
   Au départ tout est coupé. Le son démarre seulement si on clique sur « Son ».
   ========================================================================== */

/* --- Réglages ----------------------------------------------------------- */

/* Le volume, entre 0 (muet) et 1 (volume maximum). La musique est volontairement
   très basse : elle doit rester en fond, sans déranger. */
const volumeClic = 0.5;
const volumeMusique = 0.04;

/* La musique monte doucement, pendant 4 secondes, pour ne surprendre personne. */
const dureeMontee = 4;

/* Le fichier du clic commence par un court silence : on le saute (en secondes). */
const debutClic = 0.09;

/* Si deux clics arrivent presque en même temps, on n'en joue qu'un
   (en millisecondes). */
const ecartMinimum = 60;

/* --- Ce que le code retient --------------------------------------------- */

/* Le contexte audio est l'outil du navigateur qui permet de jouer des sons et de
   régler leur volume. On le crée seulement après un clic du visiteur, car les
   navigateurs bloquent le son avant. */
let contexteAudio = null;
let sonActif = false;

let sonClic = null;        /* le bruit du clic, une fois chargé */
let dernierClic = 0;       /* quand le dernier clic a été joué */
let lecteurMusique = null; /* le lecteur de la musique */
let gainMusique = null;    /* le réglage du volume de la musique */

/**
 * Renvoie le contexte audio, et le crée s'il n'existe pas encore.
 * @returns {AudioContext} le contexte audio
 */
function obtenirContexte() {
  if (contexteAudio === null) {
    contexteAudio = new AudioContext();
  }
  return contexteAudio;
}

/* --- Le clic ------------------------------------------------------------ */

/** Charge le bruit du clic, une seule fois. */
async function chargerClic() {
  if (sonClic !== null) {
    return;
  }
  try {
    const reponse = await fetch('assets/son/click.mp3');
    const donnees = await reponse.arrayBuffer();
    sonClic = await obtenirContexte().decodeAudioData(donnees);
  } catch (erreur) {
    /* Si le fichier est absent, le site fonctionne quand même, sans ce son. */
    console.warn('Bruitage de clic indisponible', erreur);
  }
}

/** Joue le bruit du clic, si le son est allumé. */
export function jouerClic() {
  if (sonActif === false || sonClic === null) {
    return;
  }

  /* Le bouton CONFIRM déclenche un clic sur un autre bouton, ce qui fait deux
     clics presque en même temps. On évite ici de jouer le son deux fois. */
  const maintenant = performance.now();
  if (maintenant - dernierClic < ecartMinimum) {
    return;
  }
  dernierClic = maintenant;

  /* Le son passe du fichier au réglage du volume, puis aux haut-parleurs. */
  const contexte = obtenirContexte();
  const source = contexte.createBufferSource();
  const gain = contexte.createGain();
  source.buffer = sonClic;
  gain.gain.value = volumeClic;
  source.connect(gain);
  gain.connect(contexte.destination);
  source.start(0, debutClic);
}

/* --- La musique --------------------------------------------------------- */

/** Lance la musique en boucle, en partant de zéro. */
async function demarrerMusique() {
  const contexte = obtenirContexte();

  if (lecteurMusique === null) {
    lecteurMusique = new Audio('assets/son/fond.mp3');
    lecteurMusique.loop = true;

    /* On règle le volume avec le contexte audio, car les iPhone ignorent le
       réglage classique (audio.volume) : la musique serait trop forte. */
    gainMusique = contexte.createGain();
    contexte.createMediaElementSource(lecteurMusique).connect(gainMusique);
    gainMusique.connect(contexte.destination);
  }

  const maintenant = contexte.currentTime;
  gainMusique.gain.cancelScheduledValues(maintenant);
  gainMusique.gain.setValueAtTime(0, maintenant);
  gainMusique.gain.linearRampToValueAtTime(volumeMusique, maintenant + dureeMontee);

  try {
    await lecteurMusique.play();
  } catch (erreur) {
    /* Le fichier manque, ou on a coupé le son avant qu'il soit chargé. */
    console.warn('Musique de fond non jouee', erreur);
  }
}

/** Met la musique en pause. */
function arreterMusique() {
  if (lecteurMusique !== null) {
    lecteurMusique.pause();
  }
}

/* --- Utilisé par navigation.js ------------------------------------------ */

/**
 * Allume ou coupe tout le son.
 * @returns {boolean} true si le son est maintenant allumé
 */
export function basculerSon() {
  sonActif = !sonActif;

  if (sonActif === true) {
    /* Le contexte audio peut être en pause au départ : resume() le relance. */
    obtenirContexte().resume();
    chargerClic().then(jouerClic);
    demarrerMusique();
  } else {
    arreterMusique();
  }
  return sonActif;
}

/** Coupe la musique si on change d'onglet, et la relance quand on revient. */
export function suivreVisibilite() {
  if (document.hidden === true) {
    arreterMusique();
  } else if (sonActif === true) {
    demarrerMusique();
  }
}
