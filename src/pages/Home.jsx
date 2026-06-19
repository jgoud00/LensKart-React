import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Star, Gem, CheckCircle, Eye, ArrowRight, Check, Quote, Send } from 'lucide-react';
import ProductCard from '../components/ProductCard';

// Counter Hook for animated numbers
const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime = null;
    let animationFrame;
    
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * end));
      
      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      }
    };
    
    animationFrame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return count;
};

const AnimatedCounter = ({ end, suffix = "", prefix = "" }) => {
  const count = useCounter(end);
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

const bestSellers = [
  { id: 1, title: 'Titanium Aviator', price: 129.99, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=400&auto=format&fit=crop', description: 'Ultra-lightweight titanium frames with polarized lenses.' },
  { id: 2, title: 'Classic Wayfarer', price: 89.99, originalPrice: 110, rating: 4.6, reviews: 89, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=400&auto=format&fit=crop', description: 'Timeless design crafted from premium Italian acetate.', badge: 'Best Seller' },
  { id: 3, title: 'Blue Light Blocker', price: 59.99, rating: 4.9, reviews: 210, image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=400&auto=format&fit=crop', description: 'Protect your eyes from digital screen glare and fatigue.' },
  { id: 4, title: 'Retro Round Frame', price: 149.99, originalPrice: 199.99, rating: 4.7, reviews: 56, image: 'https://images.unsplash.com/photo-1625591342274-1234720e9858?q=80&w=400&auto=format&fit=crop', description: 'Vintage aesthetics combined with modern durability.', badge: 'New' },
];

const testimonials = [
  { name: 'Sarah Johnson', text: "Best glasses I've ever owned. The frame is so light I completely forget I'm wearing them. The prescription is flawless.", rating: 5, role: 'Verified Buyer' },
  { name: 'Michael Chen', text: "Incredible customer service. The 3D try-on feature was shockingly accurate, and shipping was incredibly fast.", rating: 5, role: 'Verified Buyer' },
  { name: 'Priya Sharma', text: "Premium quality at a fraction of the cost of designer brands. I'm never buying glasses anywhere else.", rating: 5, role: 'Verified Buyer' },
];

const Home = () => {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      
      {/* SECTION 1 - MAIN HERO (TRUE TWO-COLUMN) */}
      <section className="relative w-full min-h-screen flex items-center pt-24 pb-12 lg:py-0 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-[#0a0a0a] dark:via-[#111111] dark:to-slate-900/50">
        
        {/* Modern Minimal Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[120px]"
          />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 flex flex-col lg:grid lg:grid-cols-2 lg:gap-16 items-center min-h-[calc(100vh-80px)]">
          
          {/* LEFT COLUMN (>40%) */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="w-full flex flex-col items-start text-left pt-10 lg:pt-0"
          >
            {/* Premium Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/5 backdrop-blur-md border border-gray-200 dark:border-white/10 text-gray-900 dark:text-gray-300 font-bold text-xs tracking-wide uppercase mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              #1 Premium Eyewear Brand
            </motion.div>
            
            {/* Heading */}
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl lg:text-[4.5rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.05] mb-6">
              See The World <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-400">In Style</span>
            </motion.h1>
            
            {/* Subheading */}
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed font-medium mb-8">
              Discover premium eyewear crafted for comfort, precision, durability and confidence.
            </motion.p>

            {/* Trust Indicators (2x2 Grid) */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-x-6 gap-y-3 mb-10 text-sm font-bold text-gray-700 dark:text-gray-300">
              <div className="flex items-center gap-2"><Check size={18} className="text-blue-600 dark:text-blue-400" /> Free Shipping</div>
              <div className="flex items-center gap-2"><Check size={18} className="text-blue-600 dark:text-blue-400" /> 2 Year Warranty</div>
              <div className="flex items-center gap-2"><Check size={18} className="text-blue-600 dark:text-blue-400" /> Premium Lenses</div>
              <div className="flex items-center gap-2"><Check size={18} className="text-blue-600 dark:text-blue-400" /> Easy Returns</div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
              <Link to="/shop">
                <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gray-900 hover:bg-black dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-lg shadow-[0_10px_20px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_20px_rgba(37,99,235,0.2)] transition-all active:scale-95 flex items-center justify-center gap-2 group cursor-pointer">
                  Shop Now
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link to="/shop">
                <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white dark:bg-[#111111] text-gray-900 dark:text-white font-bold text-lg border-2 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5 transition-all active:scale-95 cursor-pointer">
                  Explore Collection
                </button>
              </Link>
            </motion.div>
            
            {/* Customer Stats & Mini Testimonial Container */}
            <motion.div variants={fadeUp} className="flex flex-col xl:flex-row gap-8 items-start xl:items-center pt-8 border-t border-gray-200 dark:border-white/10 w-full">
              {/* Stats */}
              <div className="flex items-center gap-6">
                <div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white">50K+</h4>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1">Customers</p>
                </div>
                <div className="w-px h-10 bg-gray-200 dark:bg-white/10"></div>
                <div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white">1000+</h4>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1">Frames</p>
                </div>
                <div className="w-px h-10 bg-gray-200 dark:bg-white/10"></div>
                <div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-1">
                    4.9 <Star size={16} className="fill-orange-400 text-orange-400" />
                  </h4>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1">Rating</p>
                </div>
              </div>

              {/* Small Testimonial Card */}
              <div className="bg-white dark:bg-[#1a1a1a] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-white/5 max-w-sm flex-1">
                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-orange-400 text-orange-400" />)}
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 italic mb-2">"Best glasses I've ever owned."</p>
                <p className="text-[11px] font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wide">— Sarah Johnson</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN (<60%) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full relative flex justify-center items-center h-[50vh] lg:h-auto mt-16 lg:mt-0"
          >
            {/* Animated Glow behind Image */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-[80%] h-[80%] bg-gradient-to-tr from-blue-400/50 to-indigo-400/50 dark:from-blue-600/40 dark:to-purple-600/40 blur-[100px] rounded-full"
              />
            </div>

            {/* Massive Product Image (Increased Size) */}
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full max-w-[800px] z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1400&auto=format&fit=crop" 
                alt="Premium Eyewear" 
                className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.4)] mix-blend-multiply dark:mix-blend-normal dark:opacity-95 rounded-[3rem]"
              />
            </motion.div>

            {/* Floating Card 1: Top Right */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="absolute top-[5%] right-0 lg:-right-[5%] bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-xl z-30 border border-gray-100 dark:border-white/10 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-white dark:border-[#1a1a1a] bg-gray-200`}>
                    <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="user" className="w-full h-full rounded-full object-cover"/>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-1">
                  4.9 <Star size={14} className="fill-orange-400 text-orange-400" />
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">Customer Rating</p>
              </div>
            </motion.div>

            {/* Floating Card 2: Center Left */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="absolute top-[45%] left-[-5%] bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-xl z-30 border border-gray-100 dark:border-white/10 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                <Truck size={20} />
              </div>
              <div>
                <p className="text-sm font-black text-gray-900 dark:text-white">Free Shipping</p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">On Orders ₹999+</p>
              </div>
            </motion.div>

            {/* Floating Card 3: Bottom Right */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="absolute bottom-[5%] right-[5%] bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-xl z-30 border border-gray-100 dark:border-white/10 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-500/20 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm font-black text-gray-900 dark:text-white">2 Year Warranty</p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">100% Protection</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - TRUSTED BY (Counters) */}
      <section className="py-20 bg-blue-600 dark:bg-blue-900 relative z-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40V0H40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black mb-16"
          >
            Trusted By 50,000+ Customers Across India
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-blue-400/30">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="text-5xl md:text-6xl font-black mb-2"><AnimatedCounter end={50} suffix="K+" /></div>
              <p className="text-blue-200 font-bold tracking-widest uppercase text-sm">Customers</p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="pt-8 md:pt-0">
              <div className="text-5xl md:text-6xl font-black mb-2"><AnimatedCounter end={1} suffix="M+" /></div>
              <p className="text-blue-200 font-bold tracking-widest uppercase text-sm">Orders Delivered</p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="pt-8 md:pt-0">
              <div className="text-5xl md:text-6xl font-black mb-2"><AnimatedCounter end={120} suffix="+" /></div>
              <p className="text-blue-200 font-bold tracking-widest uppercase text-sm">Cities Served</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - FEATURED COLLECTIONS */}
      <section className="py-24 bg-gray-50 dark:bg-slate-950 relative z-20 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-3">Featured Collections</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">Explore our most popular categories.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Link to="/shop" className="group flex items-center gap-2 text-gray-900 dark:text-white font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                View All Categories <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Eyeglasses", img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=600&auto=format&fit=crop" },
              { title: "Sunglasses", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop" },
              { title: "Computer Glasses", img: "https://images.unsplash.com/photo-1625591342274-1234720e9858?q=80&w=600&auto=format&fit=crop" },
              { title: "Premium Frames", img: "https://images.unsplash.com/photo-1595054224726-0e1fb9b1f855?q=80&w=600&auto=format&fit=crop" }
            ].map((cat, idx) => (
              <Link key={idx} to="/shop">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer shadow-xl border border-gray-200/50 dark:border-white/5"
                >
                  <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                    <h3 className="text-white text-2xl font-black mb-3">{cat.title}</h3>
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full text-white text-sm font-bold hover:bg-white/30 transition-colors">
                      Shop Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - WHY CHOOSE LENSKART */}
      <section className="py-24 bg-white dark:bg-[#0a0a0a] relative z-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm mb-3">LensKart Advantage</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">Why Choose Us</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Gem, title: "Premium Materials", desc: "Crafted from aerospace-grade titanium and Italian acetate." },
              { icon: Truck, title: "Fast Delivery", desc: "Get your custom prescribed glasses delivered in 48 hours." },
              { icon: CheckCircle, title: "Perfect Fit", desc: "3D try-on technology ensures the perfect fit for your face." },
              { icon: Eye, title: "Advanced Lenses", desc: "Anti-glare, scratch-resistant, and UV-protected lenses standard." }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="bg-gray-50 dark:bg-[#111111] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div className="w-14 h-14 bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-white/5 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                  <feature.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - BEST SELLERS */}
      <section className="py-24 bg-gray-50 dark:bg-slate-950 relative z-20 border-t border-gray-200 dark:border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-3">Best Sellers</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">Our most loved and highly rated frames.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Link to="/shop" className="group flex items-center gap-2 text-gray-900 dark:text-white font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                View All Products <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="h-[420px]"
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 - CUSTOMER TESTIMONIALS */}
      <section className="py-24 bg-white dark:bg-[#0a0a0a] relative z-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">Loved By Customers</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium max-w-2xl mx-auto">Don't just take our word for it. Here is what our community has to say about their LensKart experience.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-gray-50 dark:bg-[#111111] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 relative"
              >
                <Quote size={40} className="text-blue-100 dark:text-blue-900/40 absolute top-6 right-6" />
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={16} className="fill-orange-400 text-orange-400" />)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-lg font-medium leading-relaxed mb-8 relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-green-600 dark:text-green-400 font-bold flex items-center gap-1">
                      <CheckCircle size={14} /> {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 - NEWSLETTER CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 relative z-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Join The LensKart Community</h2>
            <p className="text-blue-100 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto">Subscribe to get exclusive offers, early access to new collections, and styling tips delivered straight to your inbox.</p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-blue-200 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all font-medium"
                required
              />
              <button 
                type="submit" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Subscribe <Send size={18} />
              </button>
            </form>
            <p className="text-blue-200 text-sm mt-4">We respect your privacy. No spam, ever.</p>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;
