<div align="center">

# 🎮 Modern Warfare 4 — Concept menu

**Concept d’interface de menu pour un jeu inspiré de Call of Duty: Modern Warfare 4, présenté sous la forme d’une application de bureau.**

![Plateforme](https://img.shields.io/badge/plateforme-Windows-blue)
![Technologie](https://img.shields.io/badge/technologie-Electron-47848F)
![Statut](https://img.shields.io/badge/statut-concept-orange)

[ALOUS FRANCE](https://alous.fr) · [Licence](license.md)

![capture](public/image.png)

</div>

---

## Sommaire

- [Pourquoi ce projet ?](#pourquoi-ce-projet-)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Démarrage rapide](#démarrage-rapide)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Compilation](#compilation)
- [État du projet](#état-du-projet)
- [Auteur et licence](#auteur-et-licence)
- [Captures](#captures)

## Pourquoi ce projet ?

Ce projet propose une interprétation visuelle d’un menu principal pour **Modern Warfare 4**. Il met en scène plusieurs modes de jeu et une interface immersive dans une application Electron plein écran. Développé avec passion par son développeur.

## Fonctionnalités

- Écran d’accueil avec animation de chargement et bouton de lancement.
- Menu principal avec accès aux sections Campagne, Warzone, Extraction DMZ, Opérations spéciales et Multijoueur.
- Écrans de navigation dédiés à chaque mode, avec options de menu illustratives.
- Arrière-plan vidéo en boucle, bande-annonce de campagne et éléments graphiques thématiques.
- Ambiances sonores et effets sonores au survol et au clic.
- Liens externes vers le site et les services d’ALOUS FRANCE.
- Fenêtre de bureau configurée en plein écran, sans menu Electron ni outils de développement.

Les options de jeu représentées dans l’interface constituent un concept visuel : le projet ne lance pas les modes de jeu et ne se connecte pas aux services de Call of Duty.

## Stack technique

| Partie | Technologies et rôle |
| --- | --- |
| Application de bureau | Electron et Node.js |
| Interface | HTML, CSS et JavaScript côté navigateur |
| Médias | Vidéos WebM et MP4, images WebP et PNG, sons Opus et WAV |
| Icônes | Font Awesome chargé depuis cdnjs |
| Packaging | electron-builder, installateur Windows NSIS |

## Démarrage rapide

### Prérequis

- Windows 10 ou 11 pour l’utilisation de l’application empaquetée.
- Node.js et npm pour lancer le projet depuis les sources.

### Lancer depuis les sources

À la racine du projet, installez les dépendances puis démarrez Electron :

```sh
npm install
npm start
```

La fenêtre s’ouvre en plein écran. Une connexion Internet est nécessaire pour charger la feuille de style Font Awesome depuis cdnjs.

## Utilisation

Cliquez sur **Lancer** sur l’écran d’accueil pour afficher le menu principal. Choisissez ensuite un mode pour ouvrir son écran de navigation. Le bouton **Quitter** revient au menu précédent. Les commandes d’options affichent le panneau d’informations et de liens d’ALOUS FRANCE.

L’application est conçue pour un affichage sur ordinateur et une résolution de référence de 1920 × 1080. Les commandes de jeu affichées sont des éléments de démonstration.

## Structure du projet

```text
.
├── assets/
│   ├── audios/             # Musiques et effets sonores
│   ├── css/                # Feuilles de style et animations
│   │   └── src/            # Règles responsive et keyframes
│   ├── fonts/              # Police Hitmarker Text
│   ├── images/             # Logos, modes, fonds et textures
│   ├── js/                 # Interactions et fonctions du menu
│   └── videos/             # Arrière-plan et bande-annonce
├── dist/                   # Installateur Windows généré par la compilation
├── exemples readme/        # Exemples de structure pour le README
├── views/
│   └── menu.html           # Interface principale de l’application
├── icon.ico                # Icône de packaging Windows
├── license.md              # Licence MIT
├── main.js                 # Création de la fenêtre Electron et IPC
├── package.json            # Métadonnées, scripts et configuration de build
├── package-lock.json       # Versions verrouillées des dépendances npm
├── preload.js              # API exposée à l’interface via Electron
└── start.bat               # Raccourci de lancement sous Windows
```

## Compilation

Pour générer l’application Windows, lancez à la racine du projet :

```sh
npm run build
```

La configuration actuelle d’`electron-builder` produit un installateur NSIS permettant de choisir le répertoire d’installation. Le fichier généré est placé dans `dist/`. Consultez la documentation d’[electron-builder](https://www.electron.build/) pour les options de packaging.

## État du projet

Le dépôt présente un concept d’interface et une configuration de packaging Windows. Les menus servent de démonstration visuelle et ne correspondent pas à un jeu fonctionnel.

## Auteur et licence

Développé par **RIBOTE--MORAL Noa** ([ALOUS FRANCE](https://alous.fr)) · [LinkedIn](https://www.linkedin.com/in/ribote-noa)

Le projet est distribué sous licence MIT. Consultez [license.md](license.md) pour les conditions complètes.

## Captures

![capture](public/image.png)
![capture](public/image2.png)
![capture](public/image3.png)
![capture](public/image4.png)
![capture](public/image5.png)
![capture](public/image6.png)
![capture](public/image7.png)