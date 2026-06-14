# Deployment Guide

This guide covers deploying the Real Estate Manager application to GitHub and various hosting platforms.

## Table of Contents

1. [GitHub Setup](#github-setup)
2. [Local Development](#local-development)
3. [Docker Deployment](#docker-deployment)
4. [Cloud Hosting Options](#cloud-hosting-options)
5. [Environment Configuration](#environment-configuration)
6. [Database Setup](#database-setup)
7. [CI/CD Pipeline](#cicd-pipeline)

---

## GitHub Setup

### Prerequisites
- Git installed
- GitHub account
- GitHub CLI (optional, but recommended)

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named `realestate-manager`
3. Choose "Private" or "Public" based on your preference
4. **Do NOT initialize with README** (you already have one)
5. Click "Create repository"

### Step 2: Push Your Code to GitHub

```bash
# Navigate to your project directory
cd d:\immo\realestate-manager

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/realestate-manager.git

# Rename the branch from master to main
git branch -M main

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Real Estate Manager project"

# Push to GitHub
git push -u origin main
```

**Alternative using GitHub CLI:**
```bash
# If you have GitHub CLI installed
gh repo create realestate-manager --source=. --public --push
```

### Step 3: Protect Main Branch (Recommended)

1. Go to your GitHub repository
2. Navigate to Settings → Branches
3. Add a branch protection rule for `main`:
   - Require pull request reviews before merging
   - Require status checks to pass before merging
   - Require branches to be up to date before merging

---

## Local Development

### Prerequisites
- Node.js 20+
- Docker & Docker Compose (for database)
- npm or pnpm

### Quick Start with Docker Compose

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/realestate-manager.git
cd realestate-manager

# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# Edit .env files with your configuration
# nano backend/.env
# nano frontend/.env.local

# Start all services
docker-compose up -d

# Run database migrations (in new terminal)
docker-compose exec backend npm run prisma:migrate

# Seed the database (optional)
docker-compose exec backend npm run seed
```

Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:4000
- Database: localhost:5432 (PostgreSQL)

### Manual Development Setup

```bash
# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials

# Start PostgreSQL (using Docker)
docker run -d \
  -e POSTGRES_USER=realestate_user \
  -e POSTGRES_PASSWORD=realestate_password \
  -e POSTGRES_DB=realestate_db \
  -p 5432:5432 \
  postgres:16-alpine

# Run migrations
npm run prisma:migrate

# Start backend
npm run dev

# Frontend setup (in another terminal)
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

---

## Docker Deployment

### Build Docker Images Locally

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend

# Build with no cache
docker-compose build --no-cache
```

### Run with Docker Compose

```bash
# Start services in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (careful - deletes data!)
docker-compose down -v
```

### Publish to Docker Registry

#### Docker Hub
```bash
# Login
docker login

# Tag images
docker tag realestate-manager-backend:latest YOUR_DOCKERHUB_USERNAME/realestate-backend:latest
docker tag realestate-manager-frontend:latest YOUR_DOCKERHUB_USERNAME/realestate-frontend:latest

# Push
docker push YOUR_DOCKERHUB_USERNAME/realestate-backend:latest
docker push YOUR_DOCKERHUB_USERNAME/realestate-frontend:latest
```

#### GitHub Container Registry (GHCR)
```bash
# Login with GitHub token
echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin

# Tag images
docker tag realestate-manager-backend:latest ghcr.io/YOUR_USERNAME/realestate-manager/realestate-backend:latest
docker tag realestate-manager-frontend:latest ghcr.io/YOUR_USERNAME/realestate-manager/realestate-frontend:latest

# Push
docker push ghcr.io/YOUR_USERNAME/realestate-manager/realestate-backend:latest
docker push ghcr.io/YOUR_USERNAME/realestate-manager/realestate-frontend:latest
```

---

## Cloud Hosting Options

### Option 1: Heroku (Easiest for Beginners)

#### Prerequisites
- Heroku account
- Heroku CLI installed

#### Backend Deployment

1. Create `backend/Procfile`:
```
web: node dist/server.js
```

2. Push to Heroku:
```bash
# Create Heroku app
heroku create your-realestate-backend

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
heroku config:set DATABASE_URL=your_postgres_url

# Deploy
git push heroku main
```

#### Frontend Deployment (on Vercel - easier for React/Vite)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd frontend
vercel --prod
```

---

### Option 2: Railway (Recommended)

#### Prerequisites
- Railway account at [railway.app](https://railway.app)
- Railway CLI (optional)

#### Deployment Steps

1. Go to [railway.app/dashboard](https://railway.app/dashboard)
2. Create new project → Deploy from GitHub
3. Select your `realestate-manager` repository
4. Choose services:
   - PostgreSQL (Railway will provision this)
   - Backend (from Dockerfile)
   - Frontend (from Dockerfile)

5. Set environment variables in Railway dashboard:
   - Backend: `JWT_SECRET`, `CORS_ORIGIN`
   - Frontend: `VITE_API_BASE_URL` (Railway backend URL)

6. Railway will automatically deploy on git push

---

### Option 3: DigitalOcean App Platform

1. Create an account at [DigitalOcean](https://www.digitalocean.com)
2. Create App Platform → Connect GitHub repository
3. Configure services:
   - Backend: Dockerfile (port 4000)
   - Frontend: Dockerfile (port 5173)
4. Add PostgreSQL database
5. Set environment variables
6. Deploy

---

### Option 4: AWS (More Complex but Scalable)

#### Using ECS + RDS + CloudFront

1. **Create RDS PostgreSQL Instance**
   - AWS RDS → Create database
   - Engine: PostgreSQL 16
   - Save connection string for `DATABASE_URL`

2. **Create ECR Repositories**
   ```bash
   aws ecr create-repository --repository-name realestate-backend
   aws ecr create-repository --repository-name realestate-frontend
   ```

3. **Push Images**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_AWS_ID.dkr.ecr.us-east-1.amazonaws.com
   
   docker tag realestate-manager-backend:latest YOUR_AWS_ID.dkr.ecr.us-east-1.amazonaws.com/realestate-backend:latest
   docker push YOUR_AWS_ID.dkr.ecr.us-east-1.amazonaws.com/realestate-backend:latest
   ```

4. **Deploy via ECS**
   - Create ECS cluster
   - Create task definitions for backend and frontend
   - Create ECS services
   - Configure load balancer

---

## Environment Configuration

### Backend Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NODE_ENV` | Yes | `development`, `staging`, or `production` |
| `PORT` | No | Server port (default: 4000) |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Secret key for JWT signing (min 32 chars for production) |
| `JWT_EXPIRY` | No | Token expiry (default: 7d) |
| `CORS_ORIGIN` | Yes | Frontend URL for CORS |

### Frontend Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE_URL` | Yes | Backend API URL |
| `VITE_API_TIMEOUT` | No | API request timeout in ms (default: 30000) |

---

## Database Setup

### Initial Migration

```bash
# For Docker
docker-compose exec backend npm run prisma:migrate

# For local development
cd backend
npm run prisma:migrate
```

### Seed Database (Optional)

```bash
# For Docker
docker-compose exec backend npm run seed

# For local development
cd backend
npm run seed
```

### Reset Database (Development Only)

```bash
# WARNING: This deletes all data!
docker-compose exec backend npx prisma migrate reset
```

---

## CI/CD Pipeline

### GitHub Actions

The repository includes two workflows:

1. **CI Workflow** (`.github/workflows/ci.yml`)
   - Runs on push to `main` and all pull requests
   - Builds and tests both backend and frontend
   - Checks TypeScript types

2. **Docker Build Workflow** (`.github/workflows/docker-build.yml`)
   - Builds Docker images for backend and frontend
   - Pushes to GitHub Container Registry (GHCR)
   - Runs on push to `main` and tags

### Enable Docker Build Workflow

1. Go to your GitHub repository
2. Go to Settings → Secrets and variables → Actions
3. Create new secret `GITHUB_TOKEN` (GitHub provides this automatically)
4. The workflow will automatically push to `ghcr.io/YOUR_USERNAME/realestate-manager/*`

### View Workflow Runs

- GitHub repository → Actions tab
- See build logs, test results, and deployment status

---

## Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# View database logs
docker-compose logs db

# Connect to database directly
docker-compose exec db psql -U realestate_user -d realestate_db
```

### Backend Not Starting

```bash
# Check backend logs
docker-compose logs backend

# Rebuild backend image
docker-compose build --no-cache backend
docker-compose up backend

# Run migrations if needed
docker-compose exec backend npm run prisma:migrate
```

### Frontend Not Loading

```bash
# Check frontend logs
docker-compose logs frontend

# Verify API URL
docker-compose exec frontend cat /usr/src/app/.env.local

# Rebuild frontend
docker-compose build --no-cache frontend
```

### Port Already in Use

```bash
# Find process using port
lsof -i :5173  # Frontend
lsof -i :4000  # Backend
lsof -i :5432  # Database

# Kill the process
kill -9 <PID>

# Or change port in docker-compose.yml
```

---

## Security Recommendations

1. **Never commit `.env` files** - they contain secrets
2. **Use strong JWT secrets** - minimum 32 characters in production
3. **Enable HTTPS** - use SSL certificates in production
4. **Set proper CORS origins** - restrict to your frontend domain
5. **Use environment secrets** in GitHub Actions
6. **Rotate credentials regularly**
7. **Enable database backups** - especially for production
8. **Keep dependencies updated** - run `npm audit` regularly

---

## Additional Resources

- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Docker Documentation](https://docs.docker.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [Express.js Guide](https://expressjs.com/)

---

## Support

For issues, questions, or suggestions:
1. Create an issue on GitHub
2. Check existing issues first
3. Provide clear reproduction steps
4. Include relevant logs and error messages

Happy deploying! 🚀
