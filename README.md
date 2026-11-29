# MaliHub Portail (`www.malihub.digital`)

Portail officiel de **MaliHub**, collectif de travail de Maliens organisés pour aider les services d'intérêt public.

## Stack technique

- **Astro** (`output: 'hybrid'` + `@astrojs/node` standalone)
- **DSML** (`@malihub/dsml-core`)
- **Sites Faciles** (`@malihub/sites-core`)
- **Git Headless CMS** (`@malihub/git-headless-cms-astro`)
- **Tailwind CSS**

## Développement local

```bash
npm install --legacy-peer-deps
npm run dev
```

## Build de production

```bash
npm run build
node dist/server/entry.mjs
```

## Déploiement (Dokploy / Docker)

Le dépôt inclut `Dockerfile`, `docker-compose.yml` et `dokploy.json` pour un déploiement direct sur Dokploy Malihub (`https://deploy.malihub.digital`) sur les domaines `www.malihub.digital` et `portail.malihub.digital`.
