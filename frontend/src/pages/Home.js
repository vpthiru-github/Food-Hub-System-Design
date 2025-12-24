import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantService } from '../services';
import RestaurantCard from '../components/RestaurantCard';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const response = await restaurantService.getRestaurants();
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchCity) {
      try {
        const response = await restaurantService.getRestaurantsByCity(searchCity);
        setRestaurants(response.data);
      } catch (error) {
        console.error('Error searching restaurants:', error);
      }
    } else {
      fetchRestaurants();
    }
  };

  const handleRestaurantClick = (restaurantId) => {
    navigate(`/restaurant/${restaurantId}`);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '3rem',
        borderRadius: '8px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to FoodHub</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>Order delicious food from your favorite restaurants</p>
        
        <form onSubmit={handleSearch} style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            placeholder="Search by city..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: 'none' }}
          />
          <button type="submit" className="btn btn-secondary">Search</button>
        </form>
      </div>

      {/* Restaurants Section */}
      <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>Popular Restaurants</h2>
      
      {loading ? (
        <div style={{ textAlign: 'center' }}><div className="spinner"></div></div>
      ) : restaurants.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No restaurants found. Try searching in a different city.</p>
      ) : (
        <div className="grid grid-3">
          {restaurants.map(restaurant => (
            <RestaurantCard
              key={restaurant._id}
              restaurant={restaurant}
              onClick={() => handleRestaurantClick(restaurant._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
