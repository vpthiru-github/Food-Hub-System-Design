import API from './api';

export const authService = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  getAllUsers: () => API.get('/auth/users')
};

export const restaurantService = {
  createRestaurant: (data) => API.post('/restaurants', data),
  getRestaurants: () => API.get('/restaurants'),
  getRestaurantById: (id) => API.get(`/restaurants/${id}`),
  updateRestaurant: (id, data) => API.put(`/restaurants/${id}`, data),
  deleteRestaurant: (id) => API.delete(`/restaurants/${id}`),
  getRestaurantsByCity: (city) => API.get(`/restaurants/city/${city}`)
};

export const foodService = {
  createFood: (data) => API.post('/foods', data),
  getFoods: () => API.get('/foods'),
  getFoodById: (id) => API.get(`/foods/${id}`),
  getFoodsByRestaurant: (restaurantId) => API.get(`/foods/restaurant/${restaurantId}`),
  getFoodsByCategory: (category) => API.get(`/foods/category/${category}`),
  updateFood: (id, data) => API.put(`/foods/${id}`, data),
  deleteFood: (id) => API.delete(`/foods/${id}`),
  addFoodReview: (id, data) => API.post(`/foods/${id}/review`, data),
  searchFoods: (query) => API.get(`/foods/search?query=${query}`)
};

export const orderService = {
  createOrder: (data) => API.post('/orders', data),
  getOrders: () => API.get('/orders'),
  getOrderById: (id) => API.get(`/orders/${id}`),
  updateOrderStatus: (id, data) => API.put(`/orders/${id}/status`, data),
  cancelOrder: (id) => API.put(`/orders/${id}/cancel`),
  getRestaurantOrders: (restaurantId) => API.get(`/orders/restaurant/${restaurantId}`)
};

export const cartService = {
  getCart: () => API.get('/cart'),
  addToCart: (data) => API.post('/cart/add', data),
  removeFromCart: (foodId) => API.delete(`/cart/${foodId}`),
  updateCartItem: (data) => API.put('/cart/update', data),
  clearCart: () => API.delete('/cart')
};

export const locationService = {
  createLocation: (data) => API.post('/locations', data),
  getLocations: () => API.get('/locations'),
  getLocationById: (id) => API.get(`/locations/${id}`),
  updateLocation: (id, data) => API.put(`/locations/${id}`, data),
  deleteLocation: (id) => API.delete(`/locations/${id}`),
  setDefaultLocation: (id) => API.put(`/locations/${id}/default`)
};
