# Quick Start Guide

## Option 1: Local Setup (Recommended for Development)

### Prerequisites
- Node.js v14+ ([Download](https://nodejs.org/))
- MongoDB ([Download](https://www.mongodb.com/try/download/community))
- npm or yarn

### Step 1: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env with your MongoDB connection
# MONGODB_URI=mongodb://localhost:27017/food-delivery

# Start the backend server
npm run dev
```

Backend will run on **http://localhost:5000**

### Step 2: Setup Frontend

```bash
# Open new terminal and navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

Frontend will open on **http://localhost:3000**

---

## Option 2: Docker Setup (Recommended for Production)

### Prerequisites
- Docker ([Download](https://www.docker.com/))
- Docker Compose

### Quick Start with Docker

```bash
# From root directory (SD-FoodDelivery)
docker-compose up --build
```

This will:
- Start MongoDB on port 27017
- Start Backend on port 5000
- Start Frontend on port 3000

Access the app at **http://localhost:3000**

### Stop Docker Containers

```bash
docker-compose down
```

---

## Option 3: Run Both Servers Separately (Terminal)

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm start
```

---

## Initial Setup Checklist

- [ ] MongoDB is running locally or MongoDB Atlas connection is configured
- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] `.env` file created in backend folder with correct settings
- [ ] Frontend dependencies installed (`npm install` in frontend folder)
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] Able to access http://localhost:3000 in browser

---

## Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Ensure MongoDB is running: `mongod` (Windows) or `brew services start mongodb-community` (Mac)
- Check MONGODB_URI in .env matches your setup
- For MongoDB Atlas, use connection string from your cluster

### Issue: "Port 5000 already in use"
**Solution:**
- Change PORT in backend .env
- Or kill the process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux)

### Issue: "Port 3000 already in use"
**Solution:**
- `npx kill-port 3000`
- Or set PORT environment variable: `PORT=3001 npm start`

### Issue: "CORS errors"
**Solution:**
- Ensure backend is running
- Check proxy in frontend `package.json`

### Issue: "npm ERR!"
**Solution:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear npm cache: `npm cache clean --force`

---

## Database Initial Data

To populate initial data, you can:

1. **Via API**: Use Postman or similar tool to make API calls
2. **Via MongoDB**: Use MongoDB Compass to insert documents
3. **Via Script**: Create a seed script (optional)

### Sample Curl Commands

**Create User (Signup)**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "9876543210",
    "role": "customer"
  }'
```

**Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

## Project Scripts

### Backend Scripts
```bash
npm run dev      # Run with nodemon (development)
npm start        # Run production server
```

### Frontend Scripts
```bash
npm start        # Start development server
npm build        # Build for production
npm test         # Run tests
npm eject        # Eject from create-react-app (NOT recommended)
```

---

## File Structure Overview

```
SD-FoodDelivery/
├── backend/
│   ├── models/          # Database schemas
│   ├── controllers/      # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/       # Auth, error handling
│   ├── config/          # Database config
│   ├── server.js        # Entry point
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── services/    # API calls
│   │   ├── context/     # State management
│   │   ├── styles/      # CSS styles
│   │   └── App.js       # Main component
│   └── package.json
└── docker-compose.yml   # Docker configuration
```

---

## Next Steps

1. **Signup** on the app to create an account
2. **Browse** available restaurants
3. **Select** restaurant to view menu
4. **Add items** to cart
5. **Checkout** with delivery details
6. **Place order** and track status

---

## Development Tips

- Use React DevTools browser extension
- Install Postman for API testing
- Use MongoDB Compass for database visualization
- Check browser console for frontend errors
- Check terminal for backend errors

---

## Support

For issues:
1. Check the README.md for detailed documentation
2. Review error messages in console/terminal
3. Check API endpoints and request format
4. Verify MongoDB connection

---

**Happy Coding! 🚀**
