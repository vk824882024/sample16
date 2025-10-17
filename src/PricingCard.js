import React from 'react';
import './PricingCard.css';

function PricingCard({ plan, price, features }) {
  return (
    <div className="pricing-card">
      <div className="plan-details">
        <h2 className="plan-name card-text">{plan}</h2>
        <p className="plan-price card-title">{price}</p>
      </div>
      <ul className="features-list">
        {features.map((feature, index) => (
          <li key={index} className="feature-item">
            <span className="check-mark">✓</span> {feature}
          </li>
        ))}
      </ul>
      <button className="buy-button">Buy Now</button>
    </div>
  );
}

export default PricingCard;