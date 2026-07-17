# Nginx Configuration

This directory contains the production Nginx configuration for MicrOps.

## Quick Commands

```bash
# Test configuration
sudo nginx -t

# Reload configuration (without downtime)
sudo systemctl reload nginx

# Restart nginx (brief downtime)
sudo systemctl restart nginx

# View status
sudo systemctl status nginx

# View real-time access logs
sudo tail -f /var/log/nginx/microps-access.log

# View real-time error logs
sudo tail -f /var/log/nginx/microps-error.log
```

## Files

- `microps.conf` — Production nginx server configuration (deployed to `/etc/nginx/sites-available/microps`)
- `DEPLOYMENT_GUIDE.md` — Comprehensive setup and troubleshooting guide

## Architecture

```
User Request
    ↓
Nginx (Port 80/443)
    ├── / → React SPA (/var/www/microps-frontend)
    └── /api → Express Backend (127.0.0.1:8000)
```

## Deployment

Config is automatically deployed via GitHub Actions when:
- Changes pushed to `infra/nginx/**`
- Frontend changes pushed (triggers full frontend deployment)

**Manual deployment:**
```bash
git add infra/nginx/microps.conf
git commit -m "feat(nginx): your change description"
git push origin main
```

## Current Configuration

**Domain:** microps.in  
**Root:** /var/www/microps-frontend  
**Backend:** http://127.0.0.1:8000  
**HTTPS:** Not yet enabled (add SSL cert and uncomment HTTPS block)

## Making Changes

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

Quick steps:
1. Edit `microps.conf`
2. Test locally: `nginx -t -c infra/nginx/microps.conf` (optional)
3. Commit and push
4. GitHub Actions deploys automatically
5. Monitor: https://github.com/codesbysaravana/microps/actions

## Safety

- All changes go through `nginx -t` validation before being applied
- Failed validation = deployment aborts, old config stays active
- Changes are version-controlled and reviewable in Git
