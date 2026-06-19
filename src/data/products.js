export const products = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1613205974488-7abfdfeb723c?w=600&auto=format&fit=crop&q=60',
    title: 'Classic Black Frame',
    description: 'Timeless black frame — perfect for every occasion.',
    price: 49,
    originalPrice: 65,
    rating: 4.8,
    reviews: 342,
    badge: 'Bestseller',
    category: 'Eyeglasses',
    gender: 'Unisex',
    shape: 'Rectangle',
    dateAdded: '2023-10-15T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1613205974488-7abfdfeb723c?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Black', 'Tortoise', 'Clear'],
    sizes: ['Small', 'Medium', 'Large'],
    specifications: { material: 'Acetate', lensWidth: '52mm', bridgeWidth: '18mm', templeLength: '140mm', weight: '22g', prescriptionSupport: true },
    detailedReviews: [
      { id: 101, name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?u=101', rating: 5, date: '2023-11-02', comment: 'Absolutely love these frames! They fit perfectly and look so stylish.' },
      { id: 102, name: 'Sarah Miller', avatar: 'https://i.pravatar.cc/150?u=102', rating: 4, date: '2023-10-28', comment: 'Great quality, but slightly heavier than expected.' }
    ]
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1764737711260-9661f223d782?w=600&auto=format&fit=crop&q=60',
    title: 'Modern Clear Frame',
    description: 'Transparent design — light, minimal and stylish.',
    price: 59,
    originalPrice: 75,
    rating: 4.9,
    reviews: 128,
    badge: 'New',
    category: 'Computer Glasses',
    gender: 'Women',
    shape: 'Round',
    dateAdded: '2023-11-20T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1764737711260-9661f223d782?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1556228578-8d89f6aca149?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Clear', 'Pink', 'Blue'],
    sizes: ['Medium', 'Large'],
    specifications: { material: 'TR90', lensWidth: '50mm', bridgeWidth: '19mm', templeLength: '138mm', weight: '18g', prescriptionSupport: true },
    detailedReviews: [
      { id: 103, name: 'Emily Chen', avatar: 'https://i.pravatar.cc/150?u=103', rating: 5, date: '2023-11-22', comment: 'So lightweight! I use these all day at my computer and no headaches.' }
    ]
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1756725519515-a1d8c7a4cdc1?w=600&auto=format&fit=crop&q=60',
    title: 'Premium Metal Frame',
    description: 'Lightweight metal build — durable and sophisticated.',
    price: 79,
    originalPrice: 110,
    rating: 4.7,
    reviews: 89,
    badge: 'Premium',
    category: 'Eyeglasses',
    gender: 'Men',
    shape: 'Rectangle',
    dateAdded: '2023-09-05T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1756725519515-a1d8c7a4cdc1?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1589642380614-4a8c2147b857?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Silver', 'Gunmetal'],
    sizes: ['Medium', 'Large'],
    specifications: { material: 'Titanium', lensWidth: '54mm', bridgeWidth: '17mm', templeLength: '145mm', weight: '15g', prescriptionSupport: true },
    detailedReviews: [
      { id: 104, name: 'Michael T.', avatar: 'https://i.pravatar.cc/150?u=104', rating: 5, date: '2023-09-15', comment: 'Excellent build quality. Worth every penny.' }
    ]
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1674660989545-91b021cf9db1?q=80&w=1129&auto=format&fit=crop',
    title: 'Vintage Round Frame',
    description: 'Retro round style — classic look with modern comfort.',
    price: 69,
    originalPrice: 85,
    rating: 4.6,
    reviews: 215,
    badge: 'Popular',
    category: 'Sunglasses',
    gender: 'Unisex',
    shape: 'Round',
    dateAdded: '2023-08-12T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1674660989545-91b021cf9db1?q=80&w=1129&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Gold', 'Bronze'],
    sizes: ['Small', 'Medium'],
    specifications: { material: 'Metal Alloy', lensWidth: '48mm', bridgeWidth: '21mm', templeLength: '140mm', weight: '24g', prescriptionSupport: false },
    detailedReviews: [
      { id: 105, name: 'Jessica K.', avatar: 'https://i.pravatar.cc/150?u=105', rating: 4, date: '2023-08-20', comment: 'Very stylish, blocks the sun well. A bit tight on my nose though.' }
    ]
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1755869980879-1cc345f1980c?w=600&auto=format&fit=crop&q=60',
    title: 'Luxury Gold Frame',
    description: 'Gold-toned metal frame — elegant and eye-catching.',
    price: 99,
    originalPrice: 140,
    rating: 5.0,
    reviews: 56,
    badge: 'Luxury',
    category: 'Eyeglasses',
    gender: 'Women',
    shape: 'Cat Eye',
    dateAdded: '2023-11-01T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1755869980879-1cc345f1980c?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Gold', 'Rose Gold'],
    sizes: ['Medium'],
    specifications: { material: 'Titanium/Acetate', lensWidth: '53mm', bridgeWidth: '16mm', templeLength: '135mm', weight: '19g', prescriptionSupport: true },
    detailedReviews: [
      { id: 106, name: 'Samantha Brooks', avatar: 'https://i.pravatar.cc/150?u=106', rating: 5, date: '2023-11-10', comment: 'Gorgeous! I get compliments everywhere I go.' }
    ]
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1576213740187-4ff9a067f27b?q=80&w=1074&auto=format&fit=crop',
    title: 'Sport Blue Frame',
    description: 'Bold blue frame — designed for active lifestyles.',
    price: 55,
    originalPrice: 70,
    rating: 4.5,
    reviews: 412,
    badge: 'Sport',
    category: 'Sunglasses',
    gender: 'Men',
    shape: 'Rectangle',
    dateAdded: '2023-07-22T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1576213740187-4ff9a067f27b?q=80&w=1074&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Blue', 'Black/Red'],
    sizes: ['Medium', 'Large'],
    specifications: { material: 'Polycarbonate', lensWidth: '56mm', bridgeWidth: '18mm', templeLength: '130mm', weight: '26g', prescriptionSupport: false },
    detailedReviews: [
      { id: 107, name: 'David R.', avatar: 'https://i.pravatar.cc/150?u=107', rating: 4, date: '2023-08-01', comment: 'Great for cycling. They stay on my face really well.' }
    ]
  },
  {
    id: 7,
    image: 'https://plus.unsplash.com/premium_photo-1734664184720-386b74d23c54?w=600&auto=format&fit=crop&q=60',
    title: 'Slim Rectangle Frame',
    description: 'Thin rectangular frame — clean professional look.',
    price: 65,
    originalPrice: 80,
    rating: 4.4,
    reviews: 187,
    badge: 'Trending',
    category: 'Eyeglasses',
    gender: 'Unisex',
    shape: 'Rectangle',
    dateAdded: '2023-10-05T00:00:00Z',
    images: [
      'https://plus.unsplash.com/premium_photo-1734664184720-386b74d23c54?w=600&auto=format&fit=crop&q=60'
    ],
    colors: ['Matte Black', 'Navy'],
    sizes: ['Small', 'Medium'],
    specifications: { material: 'Stainless Steel', lensWidth: '51mm', bridgeWidth: '18mm', templeLength: '142mm', weight: '16g', prescriptionSupport: true },
    detailedReviews: [
      { id: 108, name: 'Mark L.', avatar: 'https://i.pravatar.cc/150?u=108', rating: 4, date: '2023-10-15', comment: 'Professional looking but the arms feel a little delicate.' }
    ]
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1653881143772-192556864811?q=80&w=880&auto=format&fit=crop',
    title: 'Cat Eye Frame',
    description: 'Bold cat eye design — stylish and expressive.',
    price: 72,
    originalPrice: 95,
    rating: 4.9,
    reviews: 320,
    badge: 'New',
    category: 'Sunglasses',
    gender: 'Women',
    shape: 'Cat Eye',
    dateAdded: '2023-11-25T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1653881143772-192556864811?q=80&w=880&auto=format&fit=crop'
    ],
    colors: ['Tortoise', 'Red'],
    sizes: ['Medium', 'Large'],
    specifications: { material: 'Acetate', lensWidth: '54mm', bridgeWidth: '16mm', templeLength: '138mm', weight: '25g', prescriptionSupport: false },
    detailedReviews: [
      { id: 109, name: 'Chloe V.', avatar: 'https://i.pravatar.cc/150?u=109', rating: 5, date: '2023-11-30', comment: 'Fierce! Absolutely love the polarized lenses.' }
    ]
  },
  {
    id: 9,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
    title: 'Classic Aviator',
    description: 'Timeless aviator sunglasses with polarized lenses.',
    price: 85,
    originalPrice: 120,
    rating: 4.8,
    reviews: 512,
    badge: 'Bestseller',
    category: 'Sunglasses',
    gender: 'Men',
    shape: 'Aviator',
    dateAdded: '2023-05-10T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: ['Gold/Green', 'Silver/Black'],
    sizes: ['Medium', 'Large'],
    specifications: { material: 'Metal', lensWidth: '58mm', bridgeWidth: '14mm', templeLength: '135mm', weight: '28g', prescriptionSupport: false },
    detailedReviews: [
      { id: 110, name: 'Peter P.', avatar: 'https://i.pravatar.cc/150?u=110', rating: 5, date: '2023-06-05', comment: 'You can never go wrong with a classic aviator. The tint is perfect.' }
    ]
  },
  {
    id: 10,
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1000&auto=format&fit=crop',
    title: 'Blue Light Blockers',
    description: 'Protect your eyes from digital screen glare effectively.',
    price: 45,
    originalPrice: 60,
    rating: 4.6,
    reviews: 289,
    badge: 'Health',
    category: 'Computer Glasses',
    gender: 'Unisex',
    shape: 'Round',
    dateAdded: '2023-09-18T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: ['Clear', 'Black'],
    sizes: ['Small', 'Medium', 'Large'],
    specifications: { material: 'TR90', lensWidth: '50mm', bridgeWidth: '19mm', templeLength: '140mm', weight: '17g', prescriptionSupport: true },
    detailedReviews: [
      { id: 111, name: 'Nina L.', avatar: 'https://i.pravatar.cc/150?u=111', rating: 5, date: '2023-09-25', comment: 'Saved me from daily migraines at work.' }
    ]
  },
  {
    id: 11,
    image: 'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?q=80&w=1000&auto=format&fit=crop',
    title: 'Tortoise Shell Frame',
    description: 'Classic tortoise shell pattern with a modern twist.',
    price: 68,
    originalPrice: 90,
    rating: 4.7,
    reviews: 154,
    badge: 'Classic',
    category: 'Eyeglasses',
    gender: 'Women',
    shape: 'Round',
    dateAdded: '2023-10-28T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: ['Dark Tortoise', 'Light Tortoise'],
    sizes: ['Medium'],
    specifications: { material: 'Acetate', lensWidth: '49mm', bridgeWidth: '20mm', templeLength: '140mm', weight: '23g', prescriptionSupport: true },
    detailedReviews: [
      { id: 112, name: 'Alicia M.', avatar: 'https://i.pravatar.cc/150?u=112', rating: 4, date: '2023-11-05', comment: 'Very pretty, but slip down my nose sometimes.' }
    ]
  },
  {
    id: 12,
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=1000&auto=format&fit=crop',
    title: 'Oversized Aviators',
    description: 'Make a bold statement with these oversized frames.',
    price: 92,
    originalPrice: 135,
    rating: 4.5,
    reviews: 98,
    badge: 'Fashion',
    category: 'Sunglasses',
    gender: 'Unisex',
    shape: 'Aviator',
    dateAdded: '2023-11-15T00:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=1000&auto=format&fit=crop'
    ],
    colors: ['Gold/Brown', 'Silver/Grey'],
    sizes: ['Large'],
    specifications: { material: 'Metal Alloy', lensWidth: '62mm', bridgeWidth: '14mm', templeLength: '135mm', weight: '30g', prescriptionSupport: false },
    detailedReviews: [
      { id: 113, name: 'Jordan W.', avatar: 'https://i.pravatar.cc/150?u=113', rating: 5, date: '2023-11-20', comment: 'Huge and awesome. Exactly what I wanted.' }
    ]
  }
];
