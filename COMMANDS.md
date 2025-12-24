# 🚀 Quick Commands Reference

## One-Time Setup

```bash
# Backend Setup
cd backend
npm install

# Frontend Setup  
cd frontend
npm install
```

---

## Running the App

### Option 1: Two Terminals (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Output: `Server is running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Output: Opens http://localhost:3000 in browser

---

### Option 2: Docker Compose (Recommended for Testing)

```bash
# From root directory
docker-compose up --build

# Runs on http://localhost:3000
```

---

## Development Workflow

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon (auto-restart on changes)
```

### Frontend Development
```bash
cd frontend
npm start    # Runs with hot reload
```

---

## Building for Production

### Build Frontend
```bash
cd frontend
npm run build

# Output: frontend/build/ directory
```

---

## Database Setup

### Using Local MongoDB
```bash
# Mac
brew services start mongodb-community

# Windows
# Open MongoDB as service (Services app)

# Linux
sudo systemctl start mongod

# Verify
mongosh
```

### Using MongoDB Atlas (Cloud)
1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Create database user
4. Get connection string
5. Update MONGODB_URI in .env

---

## Testing

### Test Backend API
```bash
# Health check
curl http://localhost:5000/health

# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123","phone":"9999999999","role":"customer"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'
```

### Test Frontend
1. Open http://localhost:3000
2. Sign up / Login
3. Browse restaurants
4. Add to cart
5. Place order

---

## Configuration

### Create Backend .env
```bash
cd backend
cp .env.example .env

# Edit .env with your settings
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

---

## Debugging

### Backend Debugging
```bash
# View logs
npm run dev

# Check MongoDB
mongosh
db.food_delivery.users.find()
```

### Frontend Debugging
```bash
# Open browser DevTools: F12
# Check Console tab for errors
# Check Network tab for API calls
```

---

## Installing New Packages

### Backend
```bash
cd backend
npm install package-name
npm install --save-dev package-name  # For dev dependencies
```

### Frontend
```bash
cd frontend
npm install package-name
npm install --save-dev package-name  # For dev dependencies
```

---

## Port Management

### Stop running on a port

**Windows:**
```bash
# Find process
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill
lsof -ti:5000 | xargs kill -9
```

### Change port
```env
# .env file
PORT=5001  # Use different port
```

---

## Docker Commands

### Start containers
```bash
docker-compose up --build
```

### View logs
```bash
docker-compose logs -f
```

### Stop containers
```bash
docker-compose down
```

### Restart containers
```bash
docker-compose restart
```

### Clean up
```bash
docker-compose down -v  # Remove volumes too
```

---

## Database Commands

### MongoDB Shell
```bash
# Connect
mongosh

# Show databases
show dbs

# Use database
use food-delivery

# Show collections
show collections

# Find data
db.users.find()
db.restaurants.find()
db.foods.find()
db.orders.find()
db.carts.find()
db.locations.find()

# Insert test data
db.restaurants.insertOne({
  name: "Test Restaurant",
  city: "New York",
  rating: 4.5,
  deliveryTime: 30
})

# Delete all
db.users.deleteMany({})

# Exit
exit
```

---

## Git Commands (if using version control)

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Food Delivery App"

# Create branch
git branch feature/new-feature

# Switch branch
git checkout feature/new-feature

# Merge
git merge feature/new-feature

# Push
git push origin main
```

---

## NPM Scripts Available

### Backend
```bash
npm start   # Run production server
npm run dev # Run with nodemon (development)
```

### Frontend
```bash
npm start       # Start development server
npm run build   # Build for production
npm test        # Run tests (if configured)
npm run eject   # Eject from create-react-app (NOT RECOMMENDED)
```

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Common Issues & Quick Fixes

### Port already in use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run dev
```

### MongoDB connection error
```bash
# Start MongoDB
brew services start mongodb-community

# Or check Atlas connection string
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/food-delivery
```

### CORS error
```bash
# Ensure backend is running
# Check CORS_ORIGIN in server.js
# Frontend should be on http://localhost:3000
```

### npm install fails
```bash
# Clear cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## Useful VS Code Extensions

```
- ES7+ React/Redux/React-Native snippets
- MongoDB for VS Code
- REST Client (for testing API)
- GitLens
- Prettier
- ESLint
```

---

## File Locations

```
Backend server:        backend/server.js
API routes:            backend/routes/
Controllers:           backend/controllers/
Models:                backend/models/
Frontend main:         frontend/src/App.js
Frontend pages:        frontend/src/pages/
Frontend components:   frontend/src/components/
API services:          frontend/src/services/
Styles:                frontend/src/styles/App.css
```

---

## Key Endpoints to Test

```
POST   /api/auth/signup
POST   /api/auth/login
GET    /api/restaurants
GET    /api/restaurants/:id
GET    /api/foods
POST   /api/cart/add
POST   /api/orders
GET    /api/orders
GET    /api/orders/:id
```

---

## Documentation Quick Links

- Setup: [QUICKSTART.md](QUICKSTART.md)
- API: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- Deploy: [DEPLOYMENT.md](DEPLOYMENT.md)
- Issues: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- Config: [ENV_GUIDE.md](ENV_GUIDE.md)

---

## Performance Tips

### Backend
```bash
# Enable debug logging
DEBUG=* npm run dev

# Monitor memory
node --max-old-space-size=4096 server.js
```

### Frontend
```bash
# Analyze bundle size
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

---

## Creating Database Backups

### MongoDB Local
```bash
# Backup
mongodump --db food-delivery --out ./backups

# Restore
mongorestore ./backups
```

### MongoDB Atlas
```bash
# Via MongoDB Atlas web interface
# Clusters → Backups → Create backup
```

---

## Network Requests in Frontend

```javascript
// Check in Browser DevTools
// Network tab to see:
// - Request/response
// - Status code
// - Headers
// - Timing
```

---

## Production Checklist

- [ ] npm run build (frontend)
- [ ] Test build locally
- [ ] Update .env for production
- [ ] Set JWT_SECRET to strong value
- [ ] Configure MONGODB_URI
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS/SSL
- [ ] Set CORS_ORIGIN to domain
- [ ] Backup database
- [ ] Test all features
- [ ] Monitor logs
- [ ] Set up alerts

---

**Remember: Check documentation files for detailed guides!**
