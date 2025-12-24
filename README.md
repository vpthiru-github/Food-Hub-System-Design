# Food Delivery App - Complete End-to-End Application

A full-stack food delivery application built with React.js, Express.js, and MongoDB.

## Features

✅ User Authentication (Login/Signup)
✅ Browse Restaurants
✅ View Food Items by Restaurant
✅ Shopping Cart Management
✅ Order Placement and Tracking
✅ Delivery Address Management
✅ Multiple Payment Methods
✅ Order History
✅ User Profile Management
✅ Food Reviews and Ratings
✅ Restaurant Search by City
✅ Order Status Updates
✅ Special Instructions for Orders

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Mongoose** - ODM for MongoDB

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Icons** - Icons library
- **Context API** - State management

## Project Structure

```
SD-FoodDelivery/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Food.js
│   │   ├── Order.js
│   │   ├── Location.js
│   │   └── Cart.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── restaurantController.js
│   │   ├── foodController.js
│   │   ├── orderController.js
│   │   ├── cartController.js
│   │   └── locationController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurant.js
│   │   ├── food.js
│   │   ├── order.js
│   │   ├── cart.js
│   │   └── location.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── config/
│   │   └── database.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── RestaurantCard.js
│   │   │   └── FoodCard.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Restaurant.js
│   │   │   ├── Cart.js
│   │   │   ├── Orders.js
│   │   │   └── Profile.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── index.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── styles/
│   │   │   └── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your configuration**
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/food-delivery
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the React development server**
   ```bash
   npm start
   ```
   App will open on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `POST /api/restaurants` - Create restaurant
- `PUT /api/restaurants/:id` - Update restaurant
- `DELETE /api/restaurants/:id` - Delete restaurant
- `GET /api/restaurants/city/:city` - Get restaurants by city

### Foods
- `GET /api/foods` - Get all foods
- `GET /api/foods/:id` - Get food by ID
- `GET /api/foods/restaurant/:restaurantId` - Get foods by restaurant
- `GET /api/foods/category/:category` - Get foods by category
- `GET /api/foods/search?query=` - Search foods
- `POST /api/foods` - Create food
- `PUT /api/foods/:id` - Update food
- `DELETE /api/foods/:id` - Delete food
- `POST /api/foods/:id/review` - Add food review

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status
- `PUT /api/orders/:id/cancel` - Cancel order
- `GET /api/orders/restaurant/:restaurantId` - Get restaurant orders

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `DELETE /api/cart/:foodId` - Remove from cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart` - Clear cart

### Locations
- `GET /api/locations` - Get user locations
- `POST /api/locations` - Create location
- `GET /api/locations/:id` - Get location
- `PUT /api/locations/:id` - Update location
- `DELETE /api/locations/:id` - Delete location
- `PUT /api/locations/:id/default` - Set default location

## Database Models

### User Schema
- name, email, password, phone
- address, city, zipCode
- role (customer, restaurant, admin)
- profilePicture, isVerified

### Restaurant Schema
- name, owner, description
- cuisineType, address, city
- coordinates (latitude, longitude)
- phone, email, rating
- deliveryTime, deliveryRadius, deliveryCharge
- minOrderValue, logo, banner, isOpen
- openingHours

### Food Schema
- name, restaurant, description
- category, price, image
- rating, reviews, isAvailable
- preparationTime, ingredients
- calories, isVegetarian, isSpicy

### Order Schema
- orderId, customer, restaurant
- items (food, quantity, price)
- deliveryAddress, subtotal
- deliveryCharge, discount, tax, total
- paymentMethod, paymentStatus, status
- specialInstructions, estimatedDeliveryTime

### Cart Schema
- user, restaurant, items
- Each item: food, quantity, price

### Location Schema
- userId, label, street, city, state
- zipCode, coordinates, isDefault

## User Workflows

### Customer
1. Sign up / Login
2. Browse restaurants by city
3. View restaurant menu
4. Add items to cart
5. Checkout with delivery address
6. Select payment method
7. Place order
8. Track order status
9. View order history
10. Manage saved locations

### Restaurant
1. Sign up as restaurant
2. Create/manage menu items
3. View incoming orders
4. Update order status
5. View completed orders
6. Manage restaurant details

## Testing the Application

### Test Users
You can create test users through the signup form with these credentials:

**Customer**
- Email: customer@test.com
- Password: password123

**Restaurant**
- Email: restaurant@test.com
- Password: password123

### Test Restaurants
Add test restaurants through the database or API

### Test Data
The app includes sample restaurants and foods. Browse home page to view available restaurants.

## Future Enhancements

- Real-time order tracking with WebSocket
- Payment gateway integration (Stripe, Razorpay)
- Email notifications
- SMS notifications
- Delivery person assignment
- Rating and review system
- Loyalty points
- Promotional codes
- Admin dashboard
- Analytics and reports
- Push notifications
- Image uploads to cloud storage
- Map integration
- Advanced search and filters
- Booking system
- Restaurant analytics

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### Frontend Connection Error
- Check if backend is running on port 5000
- Verify proxy setting in package.json

### CORS Issues
- CORS is enabled in server.js
- Check backend server is running

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please contact the development team.

---

**Happy Ordering! 🍕🍔🍜**
