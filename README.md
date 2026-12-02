# LEXIGO — Enrichissement du vocabulaire littéraire

Application web d'entraînement au vocabulaire pour la rédaction de commentaires de texte en français. Destinée aux élèves du secondaire et des classes préparatoires (notamment MP2I), LEXIGO permet de travailler les synonymes précis et variés nécessaires à l'analyse littéraire, sans répétition et avec nuance.

## Présentation

LEXIGO propose **12 chapitres lexicaux** couvrant les principaux champs nécessaires à un excellent commentaire composé. Chaque chapitre contient une série d'exercices interactifs dans lesquels l'élève doit proposer des synonymes pertinents pour remplacer un mot cible dans une phrase extraite ou inspirée de textes littéraires.

### Les 12 chapitres

| Chapitre | Thème | Exemples de mots travaillés |
|----------|-------|----------------------------|
| 1 | Analyse littéraire | révéler, souligner, démontrer, illustrer |
| 2 | Argumentation et dénonciation | condamner, réfuter, fustiger, contester |
| 3 | Émotions et sentiments | adorer, exècre, redoute, espère |
| 4 | Description et atmosphère | sombre, lumineux, lugubre, resplendissant |
| 5 | Procédés littéraires et effets produits | emploie, crée, suscite, produit |
| 6 | Registres littéraires et tonalités | comique, tragique, ironique, épique, burlesque |
| 7 | Psychologie et comportement des personnages | hésiter, se résigner, tourmenté, résolu |
| 8 | Réflexion et pensée | suggérer, questionner, nuancer, conviction |
| 9 | Langage et expression | soutenu, familier, incisif, concis, emphatique |
| 10 | Mouvement et rythme du texte | s'accélérer, ralentir, rupture, crescendo |
| 11 | Jugement et valorisation | louer, condamner, mélioratif, péjoratif |
| 12 | Temps, mémoire et souvenir | évoquer, remémorer, fugace, intemporel |

Chaque mot est accompagné de synonymes classés par niveau (courant, précis, soutenu, expression littéraire) afin d'aider l'élève à choisir le terme le plus adapté au contexte de son commentaire.

## Fonctionnalités

- **Accès libre** : aucun ordre de progression imposé, tous les chapitres sont disponibles immédiatement.
- **Entraînement chronométré** : 60 secondes par exercice pour proposer un maximum de synonymes.
- **Correction immédiate** : affichage des réponses acceptées, des synonymes découverts et du score sur 20.
- **Statistiques et progression** : note générale, points cumulés, nombre de chapitres terminés, enregistrés dans le navigateur (localStorage).
- **Réutilisation pédagogique** : chaque chapitre peut être travaillé indépendamment, en classe ou en autonomie.

## Installation et lancement

### Prérequis

- Node.js (version 18 ou supérieure recommandée)
- npm

### Développement

```bash
# Cloner le dépôt
git clone https://github.com/AlexandreCoussediere/LexiGo.git
cd LexiGo/LexiGo

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application est alors accessible sur `http://localhost:5173`.

### Production

```bash
# Générer la version de production
npm run build

# Prévisualiser la build
npm run preview
```

Les fichiers statiques sont générés dans le dossier `dist/`.

## Stack technique

- **React 19** avec Vite
- CSS personnalisé (design system propre, responsive)
- Stockage local (localStorage) pour la progression des utilisateurs
- Aucun backend requis : l'application fonctionne entièrement côté client

## Intégration pédagogique

LEXIGO a été conçu pour s'intégrer simplement dans une séquence de français :

- En **séance d'autonomie** : chaque élève avance à son rythme sur les chapitres de son choix.
- En **travail de groupe** : projection en classe pour travailler collectivement les nuances de sens.
- En **remédiation** : ciblage spécifique des chapitres « Registres littéraires », « Jugement et valorisation » ou « Langage et expression » pour enrichir le style des commentaires.

L'accent est mis sur la **qualité lexicale** plutôt que sur la quantité : les synonymes proposés sont sélectionnés pour leur pertinence réelle dans un contexte d'analyse littéraire, et non pour gonfler artificiellement une liste.

## Licence

Projet ouvert — [Alexandre Coussediere](https://github.com/AlexandreCoussediere/LexiGo).
