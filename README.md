# CampusConnect

> Application web qui permet aux étudiants de découvrir les événements de leur campus et de s'y inscrire, et aux organisateurs de publier leurs événements.

## Présentation

CampusConnect est un projet réalisé en équipe Scrum dans le cadre du module *Conduire et documenter un projet en mode Agile* (EFREI).

**Product Goal :** permettre aux étudiants de gérer leur accès à CampusConnect et de découvrir les événements du campus afin de faciliter leur participation à la vie étudiante.

## État du projet

Sprint 1 en cours (4 au 18 décembre 2026). Le prototype fonctionne entièrement dans le navigateur, **sans serveur** : les comptes, les inscriptions et les événements créés sont enregistrés dans le `localStorage`.

| User Story | Jira | État |
|---|---|---|
| US1 — Créer un compte | PE-8 | Réalisée |
| US2 — Se connecter | PE-9 | Réalisée |
| US3 — Consulter les événements à venir de son campus | PE-16 | Réalisée |
| US4 — S'inscrire à un événement | PE-18 | Réalisée |
| US5 — Se désinscrire d'un événement | PE-19 | Réalisée |
| US8 — Créer un événement (organisateur) | PE-12 | Réalisée |
| US6, US7, US9 | PE-21, PE-11, PE-13 | Backlog |

## Lancer le projet

Aucune installation n'est nécessaire.

1. Clonez le dépôt : `git clone https://github.com/Woz-cpu/CampusConnect.git`
2. Ouvrez `templates/index.html` dans un navigateur (ou utilisez l'extension *Live Server* de VS Code).
3. Créez un compte, connectez-vous, puis ouvrez « Voir les événements à venir ».

> Démo uniquement : les mots de passe ne sont pas chiffrés et les données restent dans le navigateur utilisé. Le fichier `requirements.txt` (Flask) est prévu pour une future version avec serveur.

## Structure du dépôt

```
.
├── README.md
├── requirements.txt
└── templates/
    ├── index.html          redirige vers la connexion
    ├── register.html       US1 : créer un compte
    ├── login.html          US2 : se connecter
    ├── account.html        Mon espace + « Mes inscriptions »
    ├── events.html         US3/US4/US5 : événements à venir, inscription
    ├── create-event.html   US8 : créer un événement
    ├── style.css
    └── script/
        ├── app.js          comptes, connexion, Mon espace
        ├── events.js       catalogue, inscription / désinscription
        └── create-event.js formulaire de création d'événement
```

## Données enregistrées dans le navigateur

| Clé | Contenu |
|---|---|
| `users` | comptes (e-mail → mot de passe) |
| `user` (sessionStorage) | étudiant connecté |
| `campuses` | campus choisi par chaque étudiant |
| `eventRegistrations` | inscriptions aux événements |
| `createdEvents` | événements créés par les organisateurs |

## Documentation

- Confluence : [TD4 — Documentation CampusConnect](https://hugoat-de-l-efrei.atlassian.net/wiki/spaces/PRO/pages/5210115/TD4+Documentation+CampusConnect)
- Spécification « S'inscrire à un événement » : [US4](https://hugoat-de-l-efrei.atlassian.net/wiki/spaces/PRO/pages/5308417)
- Diagrammes UML : [Documentation technique](https://hugoat-de-l-efrei.atlassian.net/wiki/spaces/PRO/pages/4194308)
- Jira : [tableau du projet PE](https://hugoat-de-l-efrei.atlassian.net/jira/software/projects/PE/boards/2)

## Contribuer

1. Chaque modification correspond à un ticket Jira : citez sa clé dans le message de commit, par ex. `PE-18 : affiche un message si déjà inscrit`.
2. Faites un `git pull` avant de commencer, pour récupérer le travail des autres.
3. Testez les critères d'acceptation de l'US dans le navigateur avant de pousser.
4. Si une règle métier change, mettez à jour en même temps la User Story Jira, la page Confluence et ce README.
5. Une règle non validée par le Product Owner est marquée « À confirmer » et n'est jamais présentée comme acquise.

## Équipe

Jules DUFOUR, Hugo Pavoletti, Cuvelier, Farel Rochemont.
