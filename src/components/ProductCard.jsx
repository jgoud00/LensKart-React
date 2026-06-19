import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ image, title, description, price, badge }) => {
  return (
    <div className="card">
      <div className="card-img-wrapper">
        <img src={image} alt={title} />
      </div>
      <div className="card-body">
        {badge && <span className="badge">{badge}</span>}
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="card-footer">
        <span className="price">${price}</span>
        <Link to="/order" className="buy-btn">Select Frame</Link>
      </div>
    </div>
  );
};

export default ProductCard;
