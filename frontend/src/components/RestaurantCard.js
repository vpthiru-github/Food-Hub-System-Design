import React from 'react';

const RestaurantCard = ({ restaurant, onClick }) => {
  return (
    <div className="restaurant-card" onClick={onClick}>
      <img 
        src={restaurant.banner || 'https://via.placeholder.com/400x150'} 
        alt={restaurant.name}
        className="restaurant-card-banner"
      />
      <div className="restaurant-card-content">
        <div className="restaurant-name">{restaurant.name}</div>
        <div className="restaurant-cuisine">
          {restaurant.cuisineType?.join(', ')}
        </div>
        <div className="restaurant-info">
          <span>⭐ {restaurant.rating}</span>
          <span>📍 {restaurant.city}</span>
          <span>⏱️ {restaurant.deliveryTime} mins</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
