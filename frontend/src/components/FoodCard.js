import React from 'react';

const FoodCard = ({ food, onAddToCart }) => {
  return (
    <div className="food-card">
      <img 
        src={food.image || 'https://via.placeholder.com/300x200'} 
        alt={food.name}
        className="food-card-image"
      />
      <div className="food-card-content">
        <div className="food-card-title">{food.name}</div>
        <div className="food-card-price">₹{food.price}</div>
        <div className="food-card-rating">
          <span className="star">⭐</span>
          <span>{food.rating} ({food.reviews?.length || 0} reviews)</span>
        </div>
        {food.isVegetarian && <span>🌱 Vegetarian</span>}
        {food.isSpicy && <span>🌶️ Spicy</span>}
        <button 
          className="btn btn-primary"
          onClick={() => onAddToCart(food)}
          style={{ width: '100%', marginTop: '0.5rem' }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
