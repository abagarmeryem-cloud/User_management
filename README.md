## Description
Ce projet est un système de gestion d’utilisateurs développé en JavaScript moderne avec une architecture modulaire.  
Il permet de Créer, Lire, Mettre à jour et Supprimer (CRUD) des utilisateurs via une interface web propre et réactive.

Les données sont persistées dans localStorage et une version initiale peut être chargée depuis `data.json`.

## Fonctionnalités
- Ajout, modification et suppression d’utilisateurs
- Validation stricte des champs (nom, email, âge)
- Notifications toast pour succès, erreur et informations
- Gestion des données via des instances de classes(`User`, `UserManager`)
- Architecture modulaire avec ES Modules
- Toutes les opérations asynchrones protégées par `try/catch`
- Aucun JavaScript inline dans le HTML
-Interface réactive et design moderne, adaptée aux mobiles et ordinateurs.
## Structure du projet
user-management-pro/
├── index.html
├── styles.css
├── data.json
└── src/
├── main.js
├── models/
│ ├── User.js
│ └── UserManager.js
├── services/
│ ├── api.js
│ └── storage.js
├── ui/
│ ├── UIManager.js
│ └── Toast.js
└── utils/
└── errors.js

## Technologies utilisées:

HTML5, CSS3

JavaScript moderne

Modules JS (ES Modules)

localStorage pour la persistance

Fetch API pour charger les données initiales