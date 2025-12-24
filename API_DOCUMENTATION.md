# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require the `x-auth-token` header with a valid JWT token received from login/signup.

```
Headers: {
  "x-auth-token": "your_jwt_token_here"
}
```

---

## Authentication Endpoints

### 1. Sign Up
Create a new user account.

**Endpoint:** `POST /auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "role": "customer"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

---

### 2. Login
Authenticate user and get JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

---

### 3. Get Profile
Get authenticated user's profile.

**Endpoint:** `GET /auth/profile` *(Protected)*

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "address": "123 Main St",
  "city": "New York",
  "zipCode": "10001",
  "role": "customer"
}
```

---

### 4. Update Profile
Update authenticated user's profile.

**Endpoint:** `PUT /auth/profile` *(Protected)*

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "9876543211",
  "address": "456 Oak Ave",
  "city": "Los Angeles",
  "zipCode": "90001"
}
```

**Response:** Updated user object

---

### 5. Get All Users
Get list of all users.

**Endpoint:** `GET /auth/users`

**Response:**
```json
[
  {
    "_id": "user_id_1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  },
  {
    "_id": "user_id_2",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "restaurant"
  }
]
```

---

## Restaurant Endpoints

### 1. Create Restaurant
Create a new restaurant (Protected).

**Endpoint:** `POST /restaurants` *(Protected)*

**Request Body:**
```json
{
  "name": "Pizza Palace",
  "description": "Best pizzas in town",
  "cuisineType": ["Italian", "Pizza"],
  "address": "123 Food Street",
  "city": "New York",
  "phone": "555-1234",
  "email": "pizza@example.com",
  "coordinates": {
    "latitude": 40.7128,
    "longitude": -74.0060
  }
}
```

**Response:** Created restaurant object

---

### 2. Get All Restaurants
Get list of all restaurants.

**Endpoint:** `GET /restaurants`

**Response:**
```json
[
  {
    "_id": "rest_id",
    "name": "Pizza Palace",
    "city": "New York",
    "rating": 4.5,
    "deliveryTime": 30,
    "deliveryCharge": 50
  }
]
```

---

### 3. Get Restaurant by ID
Get details of a specific restaurant.

**Endpoint:** `GET /restaurants/:id`

**Response:** Restaurant object

---

### 4. Get Restaurants by City
Get restaurants in a specific city.

**Endpoint:** `GET /restaurants/city/:city`

**Example:** `GET /restaurants/city/NewYork`

**Response:** Array of restaurants in that city

---

### 5. Update Restaurant
Update restaurant details (Protected).

**Endpoint:** `PUT /restaurants/:id` *(Protected)*

**Request Body:** (Update any fields)
```json
{
  "deliveryTime": 45,
  "deliveryCharge": 75
}
```

---

### 6. Delete Restaurant
Delete a restaurant (Protected).

**Endpoint:** `DELETE /restaurants/:id` *(Protected)*

**Response:** `{ "message": "Restaurant deleted" }`

---

## Food Endpoints

### 1. Create Food
Create a new food item (Protected).

**Endpoint:** `POST /foods` *(Protected)*

**Request Body:**
```json
{
  "name": "Margherita Pizza",
  "restaurant": "restaurant_id",
  "description": "Classic pizza with fresh basil",
  "category": "Pizza",
  "price": 350,
  "isVegetarian": true,
  "isSpicy": false
}
```

---

### 2. Get All Foods
Get all food items with restaurant details.

**Endpoint:** `GET /foods`

**Response:** Array of food objects

---

### 3. Get Food by ID
Get details of a specific food item.

**Endpoint:** `GET /foods/:id`

---

### 4. Get Foods by Restaurant
Get all foods from a specific restaurant.

**Endpoint:** `GET /foods/restaurant/:restaurantId`

---

### 5. Get Foods by Category
Get all foods in a specific category.

**Endpoint:** `GET /foods/category/:category`

**Example:** `GET /foods/category/Pizza`

---

### 6. Search Foods
Search foods by name, description, or category.

**Endpoint:** `GET /foods/search?query=pizza`

---

### 7. Add Food Review
Add review for a food item (Protected).

**Endpoint:** `POST /foods/:id/review` *(Protected)*

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Absolutely delicious!"
}
```

---

### 8. Update Food
Update food details (Protected).

**Endpoint:** `PUT /foods/:id` *(Protected)*

---

### 9. Delete Food
Delete a food item (Protected).

**Endpoint:** `DELETE /foods/:id` *(Protected)*

---

## Cart Endpoints

### 1. Get Cart
Get user's shopping cart (Protected).

**Endpoint:** `GET /cart` *(Protected)*

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "restaurant": "restaurant_id",
  "items": [
    {
      "food": "food_id",
      "quantity": 2,
      "price": 350
    }
  ]
}
```

---

### 2. Add to Cart
Add food item to cart (Protected).

**Endpoint:** `POST /cart/add` *(Protected)*

**Request Body:**
```json
{
  "foodId": "food_id",
  "quantity": 2,
  "restaurantId": "restaurant_id"
}
```

---

### 3. Remove from Cart
Remove food item from cart (Protected).

**Endpoint:** `DELETE /cart/:foodId` *(Protected)*

---

### 4. Update Cart Item
Update quantity of cart item (Protected).

**Endpoint:** `PUT /cart/update` *(Protected)*

**Request Body:**
```json
{
  "foodId": "food_id",
  "quantity": 3
}
```

---

### 5. Clear Cart
Clear all items from cart (Protected).

**Endpoint:** `DELETE /cart` *(Protected)*

---

## Order Endpoints

### 1. Create Order
Place a new order (Protected).

**Endpoint:** `POST /orders` *(Protected)*

**Request Body:**
```json
{
  "restaurant": "restaurant_id",
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "New York",
    "zipCode": "10001",
    "coordinates": {
      "latitude": 40.7128,
      "longitude": -74.0060
    }
  },
  "paymentMethod": "card",
  "specialInstructions": "No onions please"
}
```

**Response:** Created order object

---

### 2. Get User Orders
Get all orders of authenticated user (Protected).

**Endpoint:** `GET /orders` *(Protected)*

**Response:** Array of order objects

---

### 3. Get Order by ID
Get details of a specific order (Protected).

**Endpoint:** `GET /orders/:id` *(Protected)*

**Response:** Order object with full details

---

### 4. Update Order Status
Update order status (Protected).

**Endpoint:** `PUT /orders/:id/status` *(Protected)*

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Valid Status Values:**
- `pending`
- `confirmed`
- `preparing`
- `ready`
- `out_for_delivery`
- `delivered`
- `cancelled`

---

### 5. Cancel Order
Cancel an order (Protected).

**Endpoint:** `PUT /orders/:id/cancel` *(Protected)*

---

### 6. Get Restaurant Orders
Get all orders for a restaurant (Protected).

**Endpoint:** `GET /orders/restaurant/:restaurantId` *(Protected)*

---

## Location Endpoints

### 1. Create Location
Save a new delivery location (Protected).

**Endpoint:** `POST /locations` *(Protected)*

**Request Body:**
```json
{
  "label": "Home",
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "coordinates": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "isDefault": true
}
```

---

### 2. Get User Locations
Get all saved locations of user (Protected).

**Endpoint:** `GET /locations` *(Protected)*

---

### 3. Get Location by ID
Get details of a specific location (Protected).

**Endpoint:** `GET /locations/:id` *(Protected)*

---

### 4. Update Location
Update location details (Protected).

**Endpoint:** `PUT /locations/:id` *(Protected)*

---

### 5. Delete Location
Delete a saved location (Protected).

**Endpoint:** `DELETE /locations/:id` *(Protected)*

---

### 6. Set Default Location
Set a location as default (Protected).

**Endpoint:** `PUT /locations/:id/default` *(Protected)*

---

## Error Responses

All endpoints return error responses in this format:

```json
{
  "message": "Error description",
  "error": {}
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

## Example: Complete Order Flow

### 1. Sign Up
```bash
POST /auth/signup
{
  "name": "John",
  "email": "john@test.com",
  "password": "pass123",
  "phone": "9999999999",
  "role": "customer"
}
```

### 2. Browse Restaurants
```bash
GET /restaurants
```

### 3. View Restaurant Menu
```bash
GET /foods/restaurant/{restaurantId}
```

### 4. Add to Cart
```bash
POST /cart/add
Headers: { "x-auth-token": "token" }
{
  "foodId": "food_id",
  "quantity": 2,
  "restaurantId": "rest_id"
}
```

### 5. Create Order
```bash
POST /orders
Headers: { "x-auth-token": "token" }
{
  "restaurant": "rest_id",
  "deliveryAddress": {...},
  "paymentMethod": "card"
}
```

### 6. Track Order
```bash
GET /orders/{orderId}
Headers: { "x-auth-token": "token" }
```

---

## Rate Limiting
Currently no rate limiting is implemented. Consider adding in production.

## Pagination
Pagination is not implemented. Consider adding for large datasets.

## Filtering
Some endpoints support filtering. Refer to query parameters in specific endpoint documentation.

---

**Last Updated:** December 2024
**API Version:** 1.0
