# RealEstate Manager

This repository contains a full-stack real estate management app:
- `backend/` — Express + Prisma API
- `frontend/` — Vite + React customer portal
- `backend/docker-compose.yml` — local PostgreSQL + MinIO services

## Local setup

### 1. Initialize Git and push to GitHub

```bash
cd d:\immo\realestate-manager
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

> If you do not have a GitHub repository yet, create one at https://github.com/new and then run the commands above.

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and set values for:
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `MINIO_*`

Start the database and MinIO:

```bash
docker compose up -d
```

Run Prisma and start the backend:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

If the backend runs at `http://localhost:4000`, the frontend can use:

```bash
set VITE_API_URL=http://localhost:4000/api
npm run dev
```

Open the app at `http://localhost:5173`.

## Recommended hosting

### Database
Use a managed PostgreSQL provider such as:
- Render Postgres
- Railway
- Supabase
- Neon

Then set `DATABASE_URL` in your backend service.

### Backend
Deploy the backend to a service like:
- Render
- Railway
- Fly.io
- Azure App Service

Set these environment variables from `backend/.env.example`.

### Frontend
Host the frontend as a static app with:
- Vercel
- Netlify
- GitHub Pages

Set `VITE_API_URL` to your backend URL.

## Notes

- Do not commit any real `.env` secrets.
- The backend uses `backend/.env.example` as a template.
- A CI workflow is included in `.github/workflows/ci.yml`.
