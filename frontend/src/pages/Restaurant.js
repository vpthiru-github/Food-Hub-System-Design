import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { restaurantService, foodService } from '../services';
import FoodCard from '../components/FoodCard';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

const Restaurant = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();
  const cartContext = useContext(CartContext);
  const authContext = useContext(AuthContext);

  useEffect(() => {
    fetchRestaurantData();
  }, [id]);

  const fetchRestaurantData = async () => {
    try {
      setLoading(true);
      const [restaurantRes, foodsRes] = await Promise.all([
        restaurantService.getRestaurantById(id),
        foodService.getFoodsByRestaurant(id)
      ]);
      setRestaurant(restaurantRes.data);
      setFoods(foodsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (food) => {
    if (!authContext.isAuthenticated) {
      navigate('/login');
      return;
    }
    cartContext.addItem({ ...food, restaurant: id });
    navigate('/cart');
  };

  if (loading) {
    return <div style={{ textAlign: 'center', paddingTop: '2rem' }}><div className="spinner"></div></div>;
  }

  if (!restaurant) {
    return <div className="container" style={{ paddingTop: '2rem' }}>Restaurant not found</div>;
  }

  const categories = ['all', ...new Set(foods.map(f => f.category))];
  const filteredFoods = selectedCategory === 'all' 
    ? foods 
    : foods.filter(f => f.category === selectedCategory);

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      {/* Restaurant Header */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <img 
          src={restaurant.banner || 'https://via.placeholder.com/800x300'} 
          alt={restaurant.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }}
        />
        <h1>{restaurant.name}</h1>
        <p>{restaurant.description}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1rem' }}>
          <div>⭐ {restaurant.rating} Rating</div>
          <div>📍 {restaurant.city}</div>
          <div>⏱️ {restaurant.deliveryTime} mins</div>
          <div>💵 ₹{restaurant.deliveryCharge} Delivery</div>
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', overflowX: 'auto' }}>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-secondary'}`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Foods Grid */}
      <h2 style={{ marginBottom: '2rem' }}>Menu</h2>
      {filteredFoods.length === 0 ? (
        <p>No items in this category</p>
      ) : (
        <div className="grid grid-3">
          {filteredFoods.map(food => (
            <FoodCard
              key={food._id}
              food={food}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Restaurant;
