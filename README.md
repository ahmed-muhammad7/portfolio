# Portfolio — Ahmed Muhammad

Portfolio personnel, en HTML, CSS et JavaScript, sans framework ni etape de build.
Direction artistique inspiree des menus de Persona 5 Royal, construite en CSS.
Les sons viennent du jeu (© ATLUS / SEGA) et les portraits sont generes par ChatGPT.
Site personnel, non officiel.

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
