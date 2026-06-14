# GitHub Setup & Deployment Quick Reference

## Quick Start

### 1. Create GitHub Repository
```bash
gh repo create realestate-manager --source=. --public --push
# OR manually:
# - Create repo at github.com/new
# - git remote add origin https://github.com/YOUR_USERNAME/realestate-manager.git
# - git branch -M main
# - git push -u origin main
```

### 2. Local Development
```bash
docker-compose up -d
docker-compose exec backend npm run prisma:migrate
# Access at http://localhost:5173
```

### 3. Deploy to Cloud

**Quick Deploy Options:**

| Platform | Difficulty | Cost | Setup Time |
|----------|-----------|------|-----------|
| [Railway](https://railway.app) | ⭐⭐ | $5/month | 5 min |
| [Vercel](https://vercel.com) (frontend only) | ⭐ | Free | 2 min |
| [Heroku](https://www.heroku.com) | ⭐⭐ | $7/month | 10 min |
| [DigitalOcean](https://www.digitalocean.com) | ⭐⭐⭐ | $5/month | 20 min |
| [AWS](https://aws.amazon.com) | ⭐⭐⭐⭐ | Varies | 1 hour |

## Next Steps

1. **Push to GitHub** (see DEPLOYMENT.md for details)
2. **Choose hosting platform** (Railway recommended)
3. **Set environment variables** in your cloud platform
4. **Deploy database** (PostgreSQL)
5. **Deploy backend** (from Dockerfile)
6. **Deploy frontend** (from Dockerfile)

## Important Notes

⚠️ **Before pushing to GitHub:**
- [ ] Copy `.env.example` → `.env` and configure locally first
- [ ] Never commit `.env` files
- [ ] Update `CORS_ORIGIN` in backend `.env`
- [ ] Update `VITE_API_BASE_URL` in frontend `.env`

## Key Files to Review

1. **DEPLOYMENT.md** - Complete deployment guide
2. **CONTRIBUTING.md** - Development guidelines
3. **.github/workflows/** - CI/CD automation
4. **docker-compose.yml** - Local development setup
5. **README.md** - Project overview

## GitHub Actions Workflows

- **CI Workflow** - Builds and tests on every push/PR
- **Docker Build** - Builds and publishes Docker images

## Recommended Next Steps

1. Set up branch protection on `main`
2. Configure GitHub secrets for deployment
3. Set up automatic deployments
4. Configure issue templates (already created)
5. Set up code review process

See **DEPLOYMENT.md** for detailed instructions on each platform!
