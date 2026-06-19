import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <div className="hero">
        <h2>Stylish &amp; Comfortable Glasses</h2>
        <p>Find the perfect frame that fits your personality.</p>
        <Link to="/shop" className="cta-button">Browse Collection</Link>
      </div>

      <div className="section">
        <h2>About Us</h2>
        <p>
          Lenskart offers modern eyewear designed for comfort, durability, and style.
          Our goal is to bring high-quality frames and lenses to everyone at affordable prices.
        </p>
      </div>
    </>
  );
};

export default Home;
