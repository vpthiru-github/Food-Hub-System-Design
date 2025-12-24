# Troubleshooting Guide

## Common Issues and Solutions

---

## Installation Issues

### Issue 1: npm install fails

**Error:** `npm ERR! code E...`

**Solutions:**
1. Clear npm cache
   ```bash
   npm cache clean --force
   ```

2. Delete node_modules and package-lock.json
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Check Node.js version
   ```bash
   node --version  # Should be v14 or higher
   npm --version   # Should be v6 or higher
   ```

4. Check internet connection
   - Ensure stable internet connection
   - Try using a different npm registry
   ```bash
   npm config set registry https://registry.npmjs.org/
   ```

---

### Issue 2: Port already in use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solutions:**

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual ID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9

# Or use
kill -9 $(lsof -ti:5000)
```

**Alternative:** Change port in .env
```env
PORT=5001
```

---

### Issue 3: MongoDB not found

**Error:** `MongoNetworkError: connect ECONNREFUSED`

**Solutions:**

1. **Start MongoDB**
   ```bash
   # Mac
   brew services start mongodb-community
   
   # Windows
   # Open MongoDB as a service via Services app
   
   # Linux
   sudo systemctl start mongod
   ```

2. **Check MongoDB status**
   ```bash
   # Mac
   brew services list
   
   # Linux
   sudo systemctl status mongod
   ```

3. **Verify connection string**
   ```env
   # Local
   MONGODB_URI=mongodb://localhost:27017/food-delivery
   
   # With authentication
   MONGODB_URI=mongodb://username:password@localhost:27017/food-delivery?authSource=admin
   ```

4. **Check if MongoDB is listening**
   ```bash
   mongosh  # MongoDB shell
   ```

---

## Backend Issues

### Issue 1: Server starts but won't accept requests

**Error:** `Cannot GET /`

**Solution:**
1. Check server is running
   ```bash
   curl http://localhost:5000/health
   ```

2. Verify Express middleware order
   - CORS should be first middleware
   - Routes should be before error handler

3. Check .env variables
   ```bash
   echo $PORT
   echo $MONGODB_URI
   ```

---

### Issue 2: JWT token errors

**Error:** `Token is not valid` or `No token, authorization denied`

**Solutions:**

1. **Verify JWT_SECRET is set**
   ```bash
   echo $JWT_SECRET
   ```

2. **Check token in request header**
   - Header should be: `x-auth-token: token_value`
   - Not `Authorization: Bearer token`

3. **Token might be expired**
   - Tokens expire after 7 days
   - User needs to login again

4. **Check authentication middleware**
   - Ensure auth middleware is applied to protected routes
   ```javascript
   router.get('/profile', auth, controller.getProfile);
   ```

---

### Issue 3: CORS errors

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solutions:**

1. **Verify CORS is enabled in server.js**
   ```javascript
   app.use(cors());
   ```

2. **Check CORS origin**
   ```javascript
   app.use(cors({
     origin: 'http://localhost:3000'
   }));
   ```

3. **Frontend proxy in package.json**
   ```json
   {
     "proxy": "http://localhost:5000"
   }
   ```

4. **API URL in frontend**
   - Check that API calls use correct URL
   - Should match backend URL

---

### Issue 4: 404 Not Found errors

**Error:** `404 - Cannot GET /api/restaurants`

**Solutions:**

1. **Verify routes are imported**
   ```javascript
   // server.js
   app.use('/api/restaurants', require('./routes/restaurant'));
   ```

2. **Check route path matches**
   ```javascript
   // routes/restaurant.js
   router.get('/', controller.getRestaurants);
   // This creates: GET /api/restaurants
   ```

3. **Verify method (GET, POST, etc)**
   ```javascript
   // Should be POST not GET
   router.post('/', auth, controller.createRestaurant);
   ```

---

### Issue 5: Database errors

**Error:** `E11000 duplicate key error`

**Solution:**
- Email or other unique field already exists
- Clear database or use different email
```javascript
// In MongoDB
db.users.deleteMany({});
```

**Error:** `Cast error: ObjectId`

**Solution:**
- Invalid MongoDB ID format
- Verify ID is valid 24-character hex string

---

## Frontend Issues

### Issue 1: Blank white page

**Error:** Page loads but shows nothing

**Solutions:**

1. **Check browser console**
   - Open DevTools (F12)
   - Check for JavaScript errors
   - Check Network tab for failed requests

2. **Verify React is mounted**
   - Check `public/index.html` has `<div id="root"></div>`

3. **Check CSS is imported**
   ```javascript
   import './styles/App.css';
   ```

4. **Verify API connection**
   - Check if backend is running
   - Check API URL in services/api.js

---

### Issue 2: Login/Signup not working

**Error:** Form submission fails

**Solutions:**

1. **Check backend is running**
   ```bash
   curl http://localhost:5000/api/auth/signup
   ```

2. **Verify API endpoint in frontend**
   ```javascript
   authService.signup(data)
   // Calls POST http://localhost:5000/api/auth/signup
   ```

3. **Check form validation**
   - Email format
   - Password length
   - All required fields

4. **Check browser console for errors**
   - Network tab to see request/response
   - Console tab for JavaScript errors

5. **Clear browser data**
   - Clear cookies and cache
   - Try in incognito mode

---

### Issue 3: Cart not persisting

**Error:** Cart clears on page refresh

**Solution:**
- Cart Context doesn't persist to localStorage by default
- Add localStorage in CartContext:
```javascript
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);
```

---

### Issue 4: Images not loading

**Error:** 404 errors for image URLs

**Solutions:**

1. **Check image paths**
   - Images from API should have full URL
   - Placeholder images use via.placeholder.com

2. **Add error handling**
   ```javascript
   <img 
     src={food.image || 'https://via.placeholder.com/300x200'} 
     alt={food.name}
   />
   ```

3. **Verify image URLs from API**
   - GET /api/foods and check image field

---

### Issue 5: Axios/API calls failing

**Error:** `Network Error` or `Unknown Error`

**Solutions:**

1. **Check API URL**
   - Verify in services/api.js
   - Should match backend URL

2. **Check headers**
   ```javascript
   // Token should be in x-auth-token header
   config.headers['x-auth-token'] = token;
   ```

3. **Check request body**
   - Ensure JSON is valid
   - Required fields are present

4. **Check backend logs**
   - See what error backend returns
   - Check request in Network tab

---

## Docker Issues

### Issue 1: Containers not starting

**Error:** `docker-compose up` fails

**Solutions:**

1. **Check Docker is running**
   ```bash
   docker --version
   docker-compose --version
   ```

2. **Check port conflicts**
   ```bash
   # See which ports are in use
   netstat -an | grep LISTEN  # Linux/Mac
   netstat -ano | findstr LISTENING  # Windows
   ```

3. **Check docker-compose syntax**
   ```bash
   docker-compose config
   ```

4. **View logs**
   ```bash
   docker-compose logs -f
   ```

---

### Issue 2: Container exits immediately

**Error:** `Exited (1)`

**Solutions:**

1. **Check logs**
   ```bash
   docker logs <container_name>
   ```

2. **Check environment variables**
   - Verify all required env vars are set
   - Check .env file or docker-compose.yml

3. **Check dependencies**
   - Ensure MongoDB container started first
   - Use `depends_on` in docker-compose.yml

---

### Issue 3: Can't connect between containers

**Error:** Cannot reach MongoDB from backend

**Solutions:**

1. **Use service name as host**
   ```env
   MONGODB_URI=mongodb://mongodb:27017/food-delivery
   ```
   Not `localhost` but the service name from docker-compose.yml

2. **Check network**
   ```bash
   docker network ls
   docker network inspect <network_name>
   ```

3. **Verify ports**
   - MongoDB should expose port 27017
   - Backend should expose port 5000

---

## Performance Issues

### Frontend is slow

**Solutions:**

1. **Check Network tab**
   - See which requests are slow
   - Optimize API responses

2. **Use React DevTools Profiler**
   - Identify slow components
   - Remove unnecessary re-renders

3. **Code splitting**
   ```javascript
   import { lazy } from 'react';
   const Home = lazy(() => import('./pages/Home'));
   ```

4. **Optimize images**
   - Use smaller file sizes
   - Use WebP format
   - Lazy load images

---

### Backend is slow

**Solutions:**

1. **Add database indexes**
   ```javascript
   userSchema.index({ email: 1 });
   restaurantSchema.index({ city: 1 });
   ```

2. **Check database queries**
   - Use MongoDB compass to see execution time
   - Add `.lean()` for read-only queries

3. **Enable caching**
   - Cache frequently accessed data
   - Use Redis for session store

4. **Check logs for errors**
   ```bash
   npm run dev  # Check console output
   ```

---

## Data Issues

### Lost data after restart

**Problem:** Data disappears when MongoDB restarts

**Solution:**
- Use persistent volumes in Docker
```yaml
volumes:
  mongodb_data:
    driver: local
```

---

### Duplicate data in MongoDB

**Problem:** Multiple entries for same item

**Solution:**
1. Check for unique constraints
2. Remove duplicates manually
3. Add index for unique fields

```javascript
userSchema.index({ email: 1 }, { unique: true });
```

---

## Security Issues

### CORS issues in production

**Problem:** CORS errors after deploying

**Solution:**
- Update CORS_ORIGIN in .env to production domain
```env
CORS_ORIGIN=https://yourdomain.com
```

---

### Sensitive data exposed

**Problem:** Passwords or tokens in logs/response

**Solution:**
- Remove sensitive fields from responses
```javascript
user.select('-password')
```

---

## Getting Help

### Debug Mode

1. **Enable detailed logging**
   ```env
   NODE_ENV=development
   LOG_LEVEL=debug
   ```

2. **Use debugger in VSCode**
   - Add breakpoints in code
   - Run with `npm run dev`

3. **Use MongoDB Compass**
   - Visual database inspector
   - See actual data

### Resources

- **Errors**: Check error messages in console
- **Logs**: Check terminal/console output
- **Documentation**: See README.md and API_DOCUMENTATION.md
- **GitHub**: Search for similar issues
- **Stack Overflow**: Ask specific questions with code examples

---

## Checklist for Troubleshooting

- [ ] Check error message carefully
- [ ] Check browser console (F12)
- [ ] Check backend terminal/logs
- [ ] Verify .env file settings
- [ ] Ensure all services are running
- [ ] Check network requests in DevTools
- [ ] Try clearing cache and reloading
- [ ] Restart backend and frontend
- [ ] Check documentation
- [ ] Search for similar issues online

---

**Last Updated:** December 2024
