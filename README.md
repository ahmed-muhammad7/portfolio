# Portfolio : Ahmed Muhammad

Mon portfolio, pour présenter mes projets et mon parcours. Je cherche un stage
data de 8 à 10 semaines à partir du 7 avril 2027.

## Pourquoi ce site

L'idée m'est venue en jouant à Persona 5 Royal. J'ai adoré l'univers et le style
graphique : les grands aplats rouges et noirs, les titres découpés, les bandes
qui glissent d'une page à l'autre. J'ai voulu retrouver cette ambiance pour
présenter mes projets. C'est mon premier projet de la licence, et j'ai voulu le
faire bien.

## Ce que contient le site

- **Accueil** : qui je suis et ce que je cherche
- **Projets** : mes travaux, avec des filtres par catégorie et un bouton pour
  tester le projet en ligne ou voir son code
- **Compétences** : les langages, outils et librairies que j'utilise
- **Parcours** : formation, engagements, expérience
- **Contact** : mes coordonnées

## Technologies

- **HTML, CSS et JavaScript** (modules ES), sans framework et sans étape de build
- Les données (projets, compétences, parcours) sont dans des fichiers JSON du
  dossier `data/`, pour ajouter un projet sans toucher au code
- Les sons sont lus avec la Web Audio API
- Hébergement : Vercel, site statique

## Crédits

- Sons : issus de Persona 5, © ATLUS / SEGA
- Portraits : générés avec ChatGPT
- Police : Anton et Big Shoulders Display (Google Fonts)
- Site personnel, non officiel.

## Lancer le site en local

Le site charge ses donnees avec `fetch`, ce qui ne fonctionne pas en ouvrant
directement le fichier `index.html`. Il faut un serveur local :

- **Avec VS Code** : extension *Live Server*, puis clic droit sur `index.html`
  et « Open with Live Server »
- **Avec Node** : `npx serve` dans ce dossier
- **Avec Python** : `python -m http.server` puis ouvrir `localhost:8000`

## Ajouter un projet

Tout se passe dans `data/projets.json`. Une entree ressemble a ceci :

```json
{
  "nom": "nom-du-depot-github",
  "titre": "Titre affiche",
  "categorie": "Web",
  "vitrine": false,
  "technos": ["JavaScript"],
  "description": "Une phrase sur ce que fait le projet.",
  "pointFort": "Ce que ce projet prouve que tu sais faire.",
  "lien": "https://github.com/ahmed-muhammad7/nom-du-depot",
  "demo": "",
  "dateMaj": "2026-12-12",
  "etoiles": 0
}
```

- `vitrine: true` place le projet dans la section « Selection », en haut
- chaque entree de `technos` devient un badge en haut a droite de la carte :
  mettre le langage principal en premier
- `categorie` doit figurer dans le tableau `categories` du meme fichier
- `demo` : adresse du projet en ligne, affiche le bouton « Tester »
- `lien` : adresse du depot, affiche le bouton « Voir le code ». S'il est vide, la
  carte indique « Non publie sur GitHub »

## Modifier le parcours et les competences

- `data/parcours.json` : formation, engagements, experience, certifications et
  centres d'interet
- `data/competences.json` : les blocs de competences, dans l'ordre d'affichage

## Les images d'avatar

Quatre images JPG dans `assets/images/`, une par section sauf Competences : `avatar-accueil.jpg`,
`avatar-projets.jpg`, `avatar-parcours.jpg` et
`avatar-contact.jpg`. Pour en changer une, garder le meme nom de fichier.

Format conseille : environ 800 x 950 px, visage dans la moitie haute.

Si une image manque, le panneau est simplement cache : le site ne casse pas.

## Deploiement sur Vercel

1. Pousser ce dossier sur GitHub
2. Sur vercel.com, « Add New Project » et choisir le depot
3. Framework Preset : *Other*. Aucune commande de build, aucun dossier de sortie
4. Deployer

Chaque `git push` redeploie le site automatiquement.

## Raccourcis clavier

| Touche | Action |
|---|---|
| Fleches gauche et droite | Changer de section |
| Fleches haut et bas | Passer d'un element a l'autre (SELECT) |
| Entree | Ouvrir l'element selectionne (CONFIRM) |
| Echap | Revenir a la section precedente (BACK) |
