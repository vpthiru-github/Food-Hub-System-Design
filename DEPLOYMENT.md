# Deployment Guide

## Deployment Options

This guide covers deploying the Food Delivery App to various platforms.

---

## Option 1: Heroku Deployment

### Prerequisites
- Heroku Account (https://heroku.com)
- Heroku CLI installed

### Step 1: Prepare Backend for Heroku

1. **Create Procfile in backend directory**
```
web: node server.js
```

2. **Update package.json**
```json
{
  "engines": {
    "node": "18.x"
  },
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Step 2: Deploy Backend

```bash
# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name-backend

# Add MongoDB Atlas URL as env variable
heroku config:set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-delivery

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Step 3: Deploy Frontend

```bash
# Create Heroku app for frontend
heroku create your-app-name-frontend

# Add backend URL as env variable
heroku config:set REACT_APP_API_URL=https://your-app-name-backend.herokuapp.com/api

# Deploy
git push heroku main

# Open app
heroku open
```

---

## Option 2: AWS Deployment

### Using Elastic Beanstalk

#### Backend Deployment

```bash
# Install AWS EB CLI
pip install awsebcli

# Initialize EB app
eb init -p node.js-18 food-delivery-backend

# Create environment
eb create production

# Deploy
eb deploy

# View logs
eb logs
```

#### Frontend Deployment using S3 + CloudFront

```bash
# Build React app
cd frontend
npm run build

# Create S3 bucket
aws s3 mb s3://food-delivery-frontend

# Upload build files
aws s3 sync build/ s3://food-delivery-frontend/ --delete

# Create CloudFront distribution (via AWS Console)
```

---

## Option 3: DigitalOcean App Platform

### Prerequisites
- DigitalOcean Account
- DigitalOcean App Platform enabled

### Step 1: Prepare Repository

1. Push code to GitHub
2. Create `app.yaml` in root directory

```yaml
name: food-delivery

services:
- name: backend
  source:
    type: github
    repo: your-username/food-delivery
    branch: main
    build_command: npm install
  run_command: npm start
  envs:
  - key: MONGODB_URI
    value: ${db.connection_details}
  - key: JWT_SECRET
    value: ${JWT_SECRET}
  http_port: 5000

- name: frontend
  source:
    type: github
    repo: your-username/food-delivery
    branch: main
    build_command: cd frontend && npm install && npm run build
  run_command: npm start
  http_port: 3000
  build_dir: frontend/build

databases:
- name: db
  engine: MONGODB
  version: "5"
```

### Step 2: Deploy

1. Go to DigitalOcean Dashboard
2. Click "Create" → "Apps"
3. Select your GitHub repository
4. Review and click "Create App"

---

## Option 4: Vercel (Frontend) + Railway (Backend)

### Frontend on Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Set environment variable
vercel env add REACT_APP_API_URL https://your-backend.railway.app/api
```

### Backend on Railway

1. Go to railway.app
2. Click "New Project"
3. Select "GitHub Repo"
4. Configure environment variables
5. Deploy

---

## Option 5: Docker Compose on VPS

### Prerequisites
- VPS with Docker installed (Ubuntu/CentOS)
- SSH access

### Step 1: Upload Files

```bash
# Upload docker-compose.yml and source code
scp -r . user@your-vps-ip:/app
```

### Step 2: Deploy on VPS

```bash
# SSH into VPS
ssh user@your-vps-ip

# Navigate to app directory
cd /app

# Start containers
docker-compose up -d

# Check status
docker-compose ps
```

---

## Option 6: GitHub Pages (Frontend Only)

### Step 1: Update package.json

```json
{
  "homepage": "https://your-username.github.io/food-delivery",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^4.0.0"
  }
}
```

### Step 2: Deploy

```bash
npm run deploy
```

---

## MongoDB Atlas Setup

### Create MongoDB Atlas Database

1. Go to mongodb.com/cloud/atlas
2. Create account and login
3. Create a cluster
4. Create database user with credentials
5. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/food-delivery`
6. Update MONGODB_URI in production .env

### Security Rules

1. **IP Whitelist**
   - Add your server IP address
   - Or allow all IPs: 0.0.0.0/0

2. **Database User**
   - Create dedicated user for production
   - Use strong password
   - Limit permissions to specific database

---

## Environment Variables for Production

```env
# Backend
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/food-delivery
JWT_SECRET=very_long_random_secret_key_here_change_this
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com

# Email Service (Optional)
SMTP_HOST=smtp.sendgrid.net
SMTP_USER=apikey
SMTP_PASS=your_sendgrid_api_key

# Payment Gateway (Optional)
STRIPE_API_KEY=sk_live_your_key
```

---

## SSL Certificate Setup

### Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Certificate location
/etc/letsencrypt/live/yourdomain.com/
```

### Configure Nginx

```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
    }

    location /api {
        proxy_pass http://localhost:5000;
    }
}
```

---

## Performance Optimization

### Frontend

1. **Code Splitting**
   ```javascript
   const Home = lazy(() => import('./pages/Home'));
   ```

2. **Image Optimization**
   - Use WebP format
   - Compress images
   - Use CDN

3. **Caching**
   - Set cache headers
   - Use service workers
   - Enable gzip compression

### Backend

1. **Database Indexing**
   ```javascript
   userSchema.index({ email: 1 });
   restaurantSchema.index({ city: 1 });
   ```

2. **Caching**
   - Redis for session store
   - Cache popular queries

3. **Rate Limiting**
   ```javascript
   const rateLimit = require('express-rate-limit');
   app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));
   ```

---

## Monitoring & Logging

### Application Monitoring

- **New Relic**: npm install newrelic
- **DataDog**: Install DataDog agent
- **Sentry**: npm install @sentry/node

### Log Management

- **ELK Stack**: Elasticsearch, Logstash, Kibana
- **CloudWatch**: AWS monitoring
- **Loggly**: Cloud logging service

```javascript
// Example Sentry setup
import * as Sentry from "@sentry/node";

Sentry.init({ 
  dsn: "your_sentry_dsn",
  environment: "production"
});
```

---

## Database Backup

### MongoDB Atlas Automated Backups

1. Go to MongoDB Atlas Dashboard
2. Click Clusters → Backups
3. Enable automated backups
4. Set retention policy

### Manual Backup

```bash
# Export database
mongoexport --uri "mongodb+srv://..." --db food-delivery --out backup.json

# Import database
mongoimport --uri "mongodb+srv://..." --db food-delivery backup.json
```

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Backend
        run: |
          cd backend
          npm install
          npm run build
          # Deploy command here
      
      - name: Deploy Frontend
        run: |
          cd frontend
          npm install
          npm run build
          # Deploy command here
```

---

## Security Checklist

- [ ] JWT_SECRET is strong and unique
- [ ] MongoDB has authentication enabled
- [ ] CORS is restricted to your domain
- [ ] HTTPS/SSL is enabled
- [ ] Environment variables are not in Git
- [ ] Rate limiting is enabled
- [ ] Input validation is implemented
- [ ] SQL injection protection (if applicable)
- [ ] Regular security updates applied
- [ ] Backup strategy in place
- [ ] Monitoring and logging enabled
- [ ] Error messages don't expose sensitive info

---

## Troubleshooting Deployment

### Common Issues

1. **Port already in use**
   ```bash
   lsof -i :5000
   kill -9 <PID>
   ```

2. **MongoDB connection timeout**
   - Check IP whitelist in MongoDB Atlas
   - Verify connection string
   - Check network connectivity

3. **CORS errors in production**
   - Update CORS_ORIGIN in .env
   - Clear browser cache
   - Check proxy configuration

4. **Static files not loading**
   - Verify build directory
   - Check static file configuration
   - Verify file permissions

---

## Post-Deployment

1. **Test all functionality**
   - Create test account
   - Place test order
   - Verify email notifications

2. **Set up monitoring**
   - Application performance
   - Error tracking
   - Log aggregation

3. **Create backup strategy**
   - Database backups
   - Code backups
   - Configuration backups

4. **Document deployment**
   - Server configuration
   - Database setup
   - Environment variables
   - Access credentials

---

**Last Updated:** December 2024
