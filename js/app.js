/* ==========================================================================
   app.js — le point de départ du site
   C'est le seul script que la page appelle. Il va chercher les infos, remplit la
   page avec, puis active le menu et les boutons.
   ========================================================================== */

import {
  chargerProjets, chargerCompetences, chargerParcours, trierProjets, separerVitrine
} from './donnees.js';
import {
  afficherProjets, afficherFiltres, afficherCompetences, afficherNoteScan,
  afficherParcours, afficherInterets
} from './rendu.js';
import { initialiserNavigation } from './navigation.js';
import { decouperTitres } from './titres.js';
import { demarrerHorloge } from './ath.js';
import { initialiserManette } from './manette.js';
import { initialiserTransition } from './transition.js';

/* On garde la liste des projets en mémoire : quand on clique sur un filtre, pas
   besoin de recharger le fichier, c'est instantané. */
let projetsTries = [];
let grilleVitrine = null;
let grilleArchives = null;

/**
 * Affiche seulement les projets d'une catégorie.
 * @param {string} categorie la catégorie choisie, ou "Tout"
 */
function filtrer(categorie) {
  const retenus = categorie === 'Tout'
    ? projetsTries
    : projetsTries.filter(function (projet) {
        return projet.categorie === categorie;
      });

  const separes = separerVitrine(retenus);
  afficherProjets(grilleVitrine, separes.vitrine);
  afficherProjets(grilleArchives, separes.archives);
}

/**
 * Lance tout le site, étape par étape.
 * "async" veut dire que la fonction peut attendre (avec "await") que les
 * fichiers soient chargés avant de continuer.
 */
async function demarrer() {
  /* Ces trois fonctions n'ont pas besoin des données : elles démarrent tout de suite. */
  decouperTitres();
  demarrerHorloge();
  initialiserTransition();

  grilleVitrine = document.getElementById('grille-vitrine');
  grilleArchives = document.getElementById('grille-archives');

  try {
    const donneesProjets = await chargerProjets();
    const donneesCompetences = await chargerCompetences();
    const donneesParcours = await chargerParcours();

    projetsTries = trierProjets(donneesProjets.projets, donneesProjets.categories);

    afficherFiltres(document.getElementById('filtres'), donneesProjets.categories);
    filtrer('Tout');
    afficherNoteScan(
      document.getElementById('note-scan'),
      donneesProjets.dernierScan,
      donneesProjets.projets.length
    );
    afficherCompetences(
      document.getElementById('grille-competences'),
      donneesCompetences.groupes
    );

    afficherParcours(document.getElementById('liste-parcours'), donneesParcours.groupes);
    afficherInterets(document.getElementById('liste-interets'), donneesParcours.centresInteret);
    /* Les titres de la section Parcours viennent d'être ajoutés : on leur donne aussi
       l'effet découpé. Ceux qui l'ont déjà ne sont pas refaits. */
    decouperTitres();
  } catch (erreur) {
    /* Si un fichier n'a pas pu être chargé, on arrive ici. On affiche un message
       plutôt que de laisser une page vide sans explication. */
    console.error(erreur);
    if (grilleVitrine !== null) {
      grilleVitrine.textContent = 'Les projets n\'ont pas pu être chargés. Ouvre la console pour le détail.';
    }
  }

  initialiserNavigation(filtrer);
  initialiserManette();
}

demarrer();
