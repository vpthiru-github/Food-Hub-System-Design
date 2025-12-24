import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantService } from '../services';
import RestaurantCard from '../components/RestaurantCard';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [filterRating, setFilterRating] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [restaurants, searchQuery, filterCity, filterRating]);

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

  const applyFilters = () => {
    let filtered = restaurants;

    // Search by name
    if (searchQuery) {
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by city
    if (filterCity) {
      filtered = filtered.filter(r =>
        r.city.toLowerCase() === filterCity.toLowerCase()
      );
    }

    // Filter by rating
    if (filterRating > 0) {
      filtered = filtered.filter(r => r.rating >= filterRating);
    }

    setFilteredRestaurants(filtered);
  };

  const cities = [...new Set(restaurants.map(r => r.city))];

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>All Restaurants</h1>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        <div className="form-group">
          <label>Search Restaurant</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Filter by City</label>
          <select value={filterCity} onChange={(e) => setFilterCity(e.target.value)}>
            <option value="">All Cities</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Filter by Rating</label>
          <select value={filterRating} onChange={(e) => setFilterRating(parseFloat(e.target.value))}>
            <option value={0}>All Ratings</option>
            <option value={4}>⭐ 4 & Above</option>
            <option value={3.5}>⭐ 3.5 & Above</option>
            <option value={3}>⭐ 3 & Above</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div style={{ textAlign: 'center' }}><div className="spinner"></div></div>
      ) : filteredRestaurants.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p>No restaurants found</p>
        </div>
      ) : (
        <div>
          <p style={{ marginBottom: '1rem', color: '#666' }}>
            Showing {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-3">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard
                key={restaurant._id}
                restaurant={restaurant}
                onClick={() => navigate(`/restaurant/${restaurant._id}`)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Restaurants;
