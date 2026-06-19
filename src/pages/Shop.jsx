import React from 'react';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1613205974488-7abfdfeb723c?w=600&auto=format&fit=crop&q=60',
    title: 'Classic Black Frame',
    description: 'Timeless black frame — perfect for every occasion.',
    price: 49,
    badge: 'Bestseller'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1764737711260-9661f223d782?w=600&auto=format&fit=crop&q=60',
    title: 'Modern Clear Frame',
    description: 'Transparent design — light, minimal and stylish.',
    price: 59,
    badge: 'New'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1756725519515-a1d8c7a4cdc1?w=600&auto=format&fit=crop&q=60',
    title: 'Premium Metal Frame',
    description: 'Lightweight metal build — durable and sophisticated.',
    price: 79,
    badge: 'Premium'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1674660989545-91b021cf9db1?q=80&w=1129&auto=format&fit=crop',
    title: 'Vintage Round Frame',
    description: 'Retro round style — classic look with modern comfort.',
    price: 69,
    badge: 'Popular'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1755869980879-1cc345f1980c?w=600&auto=format&fit=crop&q=60',
    title: 'Luxury Gold Frame',
    description: 'Gold-toned metal frame — elegant and eye-catching.',
    price: 99,
    badge: 'Luxury'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1576213740187-4ff9a067f27b?q=80&w=1074&auto=format&fit=crop',
    title: 'Sport Blue Frame',
    description: 'Bold blue frame — designed for active lifestyles.',
    price: 55,
    badge: 'Sport'
  },
  {
    id: 7,
    image: 'https://plus.unsplash.com/premium_photo-1734664184720-386b74d23c54?w=600&auto=format&fit=crop&q=60',
    title: 'Slim Rectangle Frame',
    description: 'Thin rectangular frame — clean professional look.',
    price: 65,
    badge: 'Trending'
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1653881143772-192556864811?q=80&w=880&auto=format&fit=crop',
    title: 'Cat Eye Frame',
    description: 'Bold cat eye design — stylish and expressive.',
    price: 72,
    badge: 'New'
  }
];

const Shop = () => {
  return (
    <div className="container">
      <h2>Our Collection</h2>
      <div className="cards-grid">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
