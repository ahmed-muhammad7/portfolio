# Portfolio : Ahmed Muhammad

Mon portfolio, avec mes projets et mon parcours.
Je cherche un **stage data de 8 à 10 semaines à partir du 7 avril 2027**.

**(https://ahmed-muhammad-portfolio.vercel.app)**

## Pourquoi ce style ?

J'ai joué à Persona 5 Royal et j'ai grave accroché à son style, sa été mon jeu de l'année, le rouge et le
noir, les titres découpés, les transitions entre les menus. J'ai voulu la même
ambiance pour présenter mes projets. C'est mon premier projet de la licence,
donc j'ai voulu le faire bien.

## Avec quoi c'est fait

- HTML, CSS et JavaScript, sans framework ni build
- Les données sont dans des fichiers JSON (dossier `data/`), comme ça j'ajoute
  un projet sans toucher au code
- Web Audio API pour les sons
- Hébergé sur Vercel : chaque push sur `main` met le site à jour

## Le lancer en local

Ouvrir `index.html` directement ne marche pas (à cause de `fetch`), il faut un
petit serveur :

```bash
python -m http.server
```

Puis aller sur `localhost:8000`.

## Ajouter un projet

On ajoute une entrée dans `data/projets.json`, en copiant le format d'une autre :

- `categorie` : doit exister dans la liste `categories`
- `vitrine: true` : met le projet dans « Sélection »
- `demo` : affiche le bouton « Tester »
- `lien` : affiche le bouton « Voir le code »

## Le scan automatique

Chaque dimanche à 17h45, un agent IA regarde mon GitHub. S'il trouve un vrai
nouveau projet (pas les TP ni les tests), il prépare sa fiche sur une branche
`scan/date`. Je relis, et si c'est bon je merge. **Rien n'est publié sans moi.**

## Au clavier

| Touche | Action |
|---|---|
| ← → | Changer de section |
| ↑ ↓ | Passer d'un élément à l'autre |
| Entrée | Ouvrir |
| Échap | Retour |

## Crédits

- Sons : Persona 5, © ATLUS / SEGA
- Portraits : générés avec ChatGPT
- Polices : Anton et Big Shoulders Display (Google Fonts)
- Site personnel, non officiel
