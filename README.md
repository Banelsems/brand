# BrandSourcing — Plateforme de Questionnaire Fournisseur

BrandSourcing est une plateforme web professionnelle permettant de collecter, analyser et gérer des questionnaires fournisseurs pour le sourcing de produits. Elle est conçue pour les équipes d'approvisionnement et les responsables achats qui souhaitent évaluer et comparer les fournisseurs de manière structurée.

## Contexte métier

Dans le cadre du sourcing de produits (e-commerce, retail, import), il est essentiel de :
- **Collecter** des informations structurées sur les besoins en approvisionnement
- **Évaluer** le potentiel des produits selon des critères objectifs (marge, frais de port, tendance, concurrence)
- **Analyser** les données agrégées pour prendre des décisions stratégiques
- **Notifier** les parties prenantes par email lors de nouvelles soumissions

BrandSourcing répond à ces besoins avec un formulaire intelligent en 3 sections, un dashboard analytique complet, et un système de gestion des questions dynamique.

## Fonctionnalités

### Formulaire de questionnaire
- 3 sections : Informations Générales, Sélection des Produits, Sourcing et Fournisseurs
- Questions dynamiques stockées en base de données (modifiables via l'interface admin)
- Validation côté client (Zod) et côté serveur (VineJS)
- Champ email optionnel pour recevoir un résumé des réponses
- Page de remerciement après soumission

### Dashboard analytique (`/analytics`)
- KPIs en temps réel (total réponses, score moyen, taux de potentiel)
- Graphiques interactifs (tendances, corrélations, distributions, plateformes)
- Filtres avancés (date, catégorie, niche, méthode recherche, critère fournisseur, potentiel)
- Templates d'analyse prédéfinis
- Export Excel et PDF
- Partage d'analyses via lien unique

### Réponses détaillées (`/analytics/responses`)
- Liste paginée de toutes les réponses individuelles
- Vue détaillée expansible pour chaque réponse
- 10 filtres avancés avec recherche textuelle
- Export CSV avec filtres appliqués
- Tri par date, catégorie, niche

### Gestion des questions (`/analytics/questions`)
- CRUD complet sur les questions du formulaire
- Types supportés : select, radio, checkbox, text, textarea
- Regroupement par section avec ordre personnalisable
- Gestion des options de réponse pour chaque question
- Activation/désactivation des questions sans suppression

### Notifications email
- Email de remerciement au répondant (si email fourni)
- Email de notification aux administrateurs avec résumé des réponses
- Configuration SMTP via variables d'environnement

## Architecture technique

```
brand/
├── backend/          # API AdonisJS v6 (TypeScript)
│   ├── app/
│   │   ├── controllers/    # QuestionnairesController, AnalyticsController, QuestionsController
│   │   ├── models/         # SupplierQuestionnaire, SavedAnalysis, Question, QuestionOption
│   │   ├── services/       # MailService
│   │   └── validators/     # Validation VineJS
│   ├── config/             # mail, shield, database, app
│   ├── database/
│   │   ├── migrations/     # Schéma de base de données
│   │   └── seeders/        # Données initiales (questions)
│   └── start/              # Routes, kernel, env
│
├── frontend/         # Nuxt 3 (Vue 3 + TailwindCSS)
│   ├── components/
│   │   ├── QuestionnaireForm.vue   # Formulaire dynamique
│   │   ├── charts/                 # Composants graphiques (Chart.js)
│   │   └── ui/                     # Toast, composants UI
│   ├── pages/
│   │   ├── index.vue               # Page formulaire
│   │   ├── merci.vue               # Page de remerciement
│   │   └── analytics/
│   │       ├── index.vue           # Dashboard analytique
│   │       ├── responses.vue       # Réponses détaillées
│   │       └── questions.vue       # Gestion des questions (CRUD)
│   └── plugins/
│       └── api.js                  # Client API ($api)
│
├── docker-compose.yml    # Orchestration Docker
├── DEPLOYMENT.md         # Guide de déploiement
└── .env.example          # Variables d'environnement
```

## Stack technique

| Composant | Technologie |
|-----------|-------------|
| Backend | AdonisJS v6 LTS, TypeScript |
| Frontend | Nuxt 3, Vue 3, TailwindCSS |
| Base de données | SQLite (dev), PostgreSQL (prod recommandé) |
| Validation | VineJS (backend), Zod (frontend) |
| Graphiques | Chart.js via vue-chartjs |
| Emails | Nodemailer via @adonisjs/mail |
| Export | xlsx, jsPDF, CSV natif |
| Conteneurisation | Docker, Docker Compose |

## Installation

### Prérequis
- Node.js 20+
- npm 9+

### Développement local

```bash
git clone <url-du-depot>
cd brand

# Backend
cd backend
cp .env.example .env        # Configurer les variables
npm install
node ace migration:run       # Créer les tables
node ace db:seed             # Insérer les questions initiales
node ace serve --watch       # Démarrer sur :3333

# Frontend (dans un autre terminal)
cd frontend
npm install
npm run dev                  # Démarrer sur :3000
```

### Avec Docker

```bash
cp .env.example .env         # Configurer les variables
docker compose up -d --build # Lancer backend (:3333) + frontend (:3000)
```

## Variables d'environnement

| Variable | Description | Exemple |
|----------|-------------|---------|
| `APP_KEY` | Clé secrète AdonisJS | `node ace generate:key` |
| `PORT` | Port du backend | `3333` |
| `HOST` | Host du backend | `0.0.0.0` |
| `SMTP_HOST` | Serveur SMTP | `smtp.gmail.com` |
| `SMTP_PORT` | Port SMTP | `587` |
| `SMTP_USERNAME` | Email SMTP | `user@gmail.com` |
| `SMTP_PASSWORD` | Mot de passe SMTP (App Password) | `xxxx xxxx xxxx xxxx` |
| `FROM_EMAIL` | Email expéditeur | `noreply@brandsourcing.com` |
| `FROM_NAME` | Nom expéditeur | `BrandSourcing` |
| `NOTIFICATION_EMAILS` | Emails admin (séparés par virgule) | `admin@example.com` |

## API Endpoints

### Questionnaires
| Méthode | Route | Description |
|---------|-------|-------------|
| `POST` | `/api/questionnaires` | Soumettre un questionnaire |
| `GET` | `/api/questionnaires` | Lister (paginé, filtrable) |
| `GET` | `/api/questionnaires/:id` | Détail d'une réponse |
| `GET` | `/api/questionnaires/export/csv` | Export CSV |

### Questions (CRUD)
| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/questions` | Lister toutes les questions |
| `POST` | `/api/questions` | Créer une question |
| `PUT` | `/api/questions/:id` | Modifier une question |
| `DELETE` | `/api/questions/:id` | Supprimer une question |

### Analytics
| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/analytics/stats` | Statistiques agrégées |
| `GET` | `/api/analytics/filter-options` | Options de filtres |
| `POST` | `/api/analytics/save` | Sauvegarder une analyse |
| `GET` | `/api/analytics/saved` | Lister les analyses sauvegardées |

## Auteur

Réalisé par [Banelsem's](https://banelsems.com)

## Licence

Projet sous licence privée. Tous droits réservés.
