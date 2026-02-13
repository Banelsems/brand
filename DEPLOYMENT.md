# Guide de Déploiement — BrandSourcing

## Architecture

| Service | Stack | Port |
|---------|-------|------|
| **Backend API** | AdonisJS v6 + SQLite | 3333 |
| **Frontend** | Nuxt 3 + TailwindCSS | 3000 |

---

## Déploiement avec Docker (Recommandé)

### Prérequis
- Docker 20+
- Docker Compose v2+

### 1. Configurer l'environnement

```bash
cp .env.example .env
```

Éditez `.env` avec vos valeurs :

```env
APP_KEY=votre-cle-secrete          # Générer avec: node ace generate:key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=votre-email@gmail.com
SMTP_PASSWORD=votre-mot-de-passe-app
FROM_EMAIL=noreply@brandsourcing.com
FROM_NAME=BrandSourcing
NOTIFICATION_EMAILS=admin@example.com
```

### 2. Lancer

```bash
docker compose up -d --build
```

L'application sera accessible sur :
- **Frontend** : http://localhost:3000
- **API** : http://localhost:3333/api

### 3. Commandes utiles

```bash
docker compose logs -f              # Voir les logs
docker compose down                 # Arrêter
docker compose up -d --build        # Reconstruire et relancer
docker compose exec backend node ace migration:run --force  # Migrations
```

---

## Déploiement manuel (sans Docker)

### Backend

```bash
cd backend
npm ci --omit=dev
cp .env.example .env                # Configurer les variables
node ace build
cd build
node ace migration:run --force
node bin/server.js                  # Ou avec PM2: pm2 start bin/server.js
```

### Frontend

```bash
cd frontend
npm ci
NUXT_PUBLIC_API_BASE=http://votre-api:3333/api npm run build
node .output/server/index.mjs
```

---

## Production — Considérations

- **HTTPS** : Placez un reverse proxy (Nginx/Caddy) devant les deux services
- **Base de données** : Remplacez SQLite par PostgreSQL pour la production
- **Sauvegardes** : Sauvegardez régulièrement `backend/tmp/db.sqlite3`
- **Monitoring** : Utilisez PM2 ou Docker healthchecks pour la surveillance
- **Emails** : Pour Gmail, utilisez un "App Password" (pas le mot de passe principal)
