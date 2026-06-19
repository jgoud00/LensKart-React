import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Home, Grid, FileText, Sun, Moon, Glasses, User, LogOut, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import SidebarItem from './SidebarItem';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { useSearchStore } from '../../store/searchStore';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem('lenskart-sidebar-collapsed');
    return saved === 'true';
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { toggleCart, getTotalItems } = useCartStore();
  const { isLoggedIn, user, logout } = useAuthStore();
  const { searchQuery, setSearchQuery, clearSearch } = useSearchStore();
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef(null);
  const totalItems = getTotalItems();

  useEffect(() => {
    localStorage.setItem('lenskart-sidebar-collapsed', collapsed);
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        setCollapsed(c => !c);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/shop') navigate('/shop');
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      if (location.pathname !== '/shop') navigate('/shop');
      searchInputRef.current?.blur();
      setSearchFocused(false);
    }
  };

  const handleSearchIconClick = () => {
    if (collapsed) {
      setCollapsed(false);
      setTimeout(() => searchInputRef.current?.focus(), 300);
    } else {
      searchInputRef.current?.focus();
    }
  };

  const navItems = [
    { label: 'Home', icon: Home, to: '/' },
    { label: 'Shop', icon: Grid, to: '/shop' },
    { label: 'Order', icon: FileText, to: '/order' },
  ];

  return (
    <>
      {/* Mobile Menu Button - Fixed top left */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-3 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md shadow-sm rounded-xl text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-white/10 cursor-pointer"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <motion.aside
        initial={false}
        animate={{ 
          width: mobileOpen ? 260 : (collapsed ? 72 : 240),
          x: mobileOpen ? 0 : 0
        }}
        className={`fixed lg:sticky top-0 left-0 h-screen bg-[#fcfcfc]/80 dark:bg-[#0a0a0a]/80 backdrop-blur-2xl border-r border-gray-200/50 dark:border-white/5 shadow-2xl lg:shadow-none z-50 flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile Close Button */}
        <button 
          onClick={() => setMobileOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Logo Area */}
        <div className="flex items-center h-16 px-5 shrink-0 relative mt-2">
          <Link to="/" className="flex items-center gap-3 overflow-hidden cursor-pointer w-full group">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shrink-0 transition-transform duration-500 group-hover:rotate-12 shadow-sm shadow-blue-500/30">
              <Glasses size={18} />
            </div>
            <AnimatePresence>
              {(!collapsed || mobileOpen) && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-lg font-bold tracking-tight text-gray-900 dark:text-white whitespace-nowrap"
                >
                  LensKart
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Desktop Toggle Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center bg-white dark:bg-[#111111] border border-gray-200 dark:border-white/10 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all shadow-sm cursor-pointer z-50"
          >
            {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
          </button>
        </div>

        {/* Search Area */}
        <div className="px-3 py-2 shrink-0">
          <div 
            className={`relative flex items-center bg-gray-100/60 dark:bg-white/5 rounded-xl transition-all duration-300 border border-transparent ${
              searchFocused ? 'ring-2 ring-blue-500/50 bg-white dark:bg-[#1a1a1a] border-gray-200 dark:border-white/10 shadow-sm' : ''
            }`}
          >
            <button 
              onClick={handleSearchIconClick}
              className="absolute left-0 pl-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer h-full z-10"
            >
              <Search size={16} />
            </button>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleSearchSubmit}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search..."
              className={`w-full py-2.5 bg-transparent border-none focus:outline-none text-sm text-gray-900 dark:text-white placeholder-gray-500 transition-all duration-300 ${
                collapsed && !mobileOpen ? 'opacity-0 pl-9 pr-0 cursor-pointer' : 'opacity-100 pl-9 pr-4'
              }`}
              onClick={collapsed && !mobileOpen ? handleSearchIconClick : undefined}
              readOnly={collapsed && !mobileOpen}
            />
            {searchQuery && (!collapsed || mobileOpen) && (
              <button 
                onClick={() => clearSearch()}
                className="absolute right-2.5 text-gray-400 hover:text-red-500 cursor-pointer z-20"
              >
                <X size={14} />
              </button>
            )}
            
            {/* Tooltip for collapsed state */}
            {(collapsed && !mobileOpen) && (
              <div className="absolute left-full ml-5 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium rounded-md opacity-0 invisible hover:opacity-100 hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl border border-gray-800 dark:border-gray-200">
                Search
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => (
            <SidebarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              to={item.to}
              collapsed={collapsed && !mobileOpen}
            />
          ))}
          
          <div className="my-4 border-t border-gray-200/50 dark:border-white/5" />
          
          {/* Cart Button */}
          <button 
            onClick={toggleCart}
            className="w-full relative flex items-center h-10 px-3 rounded-xl cursor-pointer transition-colors duration-200 group text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-white/5"
          >
            <div className="absolute inset-0 bg-gray-100/50 dark:bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
            
            <div className="relative flex items-center justify-center min-w-[24px] z-10">
              <ShoppingCart size={18} className="transition-transform duration-300 group-hover:scale-110" />
              {totalItems > 0 && (!mobileOpen && collapsed) && (
                <motion.span 
                  key={totalItems}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-[#0a0a0a]"
                >
                  {totalItems}
                </motion.span>
              )}
            </div>
            
            <AnimatePresence>
              {(!collapsed || mobileOpen) && (
                <motion.div
                  initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                  animate={{ opacity: 1, width: "auto", marginLeft: 12 }}
                  exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                  className="flex-1 whitespace-nowrap overflow-hidden flex items-center justify-between z-10"
                >
                  <span className="text-sm">Cart</span>
                  {totalItems > 0 && (
                    <motion.span 
                      key={totalItems}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="flex h-5 items-center justify-center rounded-full bg-blue-600 px-2 text-[10px] font-bold text-white shadow-sm"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tooltip */}
            {(collapsed && !mobileOpen) && (
              <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl border border-gray-800 dark:border-gray-200">
                Cart
              </div>
            )}
          </button>
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-gray-200/50 dark:border-white/5 space-y-1 shrink-0">
          {/* Theme Toggle */}
          <button 
            onClick={toggleDarkMode}
            className="w-full relative flex items-center h-10 px-3 rounded-xl cursor-pointer transition-colors duration-200 group text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-white/5"
          >
            <div className="absolute inset-0 bg-gray-100/50 dark:bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
            <div className="relative flex items-center justify-center min-w-[24px] z-10">
              {isDarkMode ? (
                <Sun size={18} className="transition-transform duration-300 group-hover:scale-110" />
              ) : (
                <Moon size={18} className="transition-transform duration-300 group-hover:scale-110" />
              )}
            </div>
            
            <AnimatePresence>
              {(!collapsed || mobileOpen) && (
                <motion.div
                  initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                  animate={{ opacity: 1, width: "auto", marginLeft: 12 }}
                  exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                  className="flex-1 whitespace-nowrap overflow-hidden text-left z-10"
                >
                  <span className="text-sm">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {(collapsed && !mobileOpen) && (
              <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl border border-gray-800 dark:border-gray-200">
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </div>
            )}
          </button>

          {/* Auth Profile / Login */}
          {isLoggedIn ? (
            <div className="relative group">
              <button 
                onClick={handleLogout}
                className="w-full relative flex items-center h-10 px-3 rounded-xl cursor-pointer transition-colors duration-200 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
              >
                <div className="absolute inset-0 bg-red-50 dark:bg-red-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
                <div className="relative flex items-center justify-center min-w-[24px] z-10">
                  <div className="bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 p-1 rounded-full group-hover:hidden">
                    <User size={14} />
                  </div>
                  <LogOut size={18} className="hidden group-hover:block transition-transform duration-300" />
                </div>
                
                <AnimatePresence>
                  {(!collapsed || mobileOpen) && (
                    <motion.div
                      initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                      animate={{ opacity: 1, width: "auto", marginLeft: 12 }}
                      exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                      className="flex-1 whitespace-nowrap overflow-hidden text-left z-10"
                    >
                      <span className="text-sm block group-hover:hidden truncate max-w-[120px] text-gray-900 dark:text-white font-medium">{user?.name || 'Profile'}</span>
                      <span className="text-sm hidden group-hover:block font-medium">Log Out</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {(collapsed && !mobileOpen) && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl border border-gray-800 dark:border-gray-200">
                  Log Out
                </div>
              )}
            </div>
          ) : (
            <Link 
              to="/login"
              className="w-full relative flex items-center h-10 px-3 rounded-xl cursor-pointer transition-colors duration-200 group text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-white/5"
            >
              <div className="absolute inset-0 bg-gray-100/50 dark:bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
              <div className="relative flex items-center justify-center min-w-[24px] z-10">
                <User size={18} className="transition-transform duration-300 group-hover:scale-110" />
              </div>
              
              <AnimatePresence>
                {(!collapsed || mobileOpen) && (
                  <motion.div
                    initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                    animate={{ opacity: 1, width: "auto", marginLeft: 12 }}
                    exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                    className="flex-1 whitespace-nowrap overflow-hidden text-left z-10"
                  >
                    <span className="text-sm">Log in</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {(collapsed && !mobileOpen) && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl border border-gray-800 dark:border-gray-200">
                  Log in
                </div>
              )}
            </Link>
          )}
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
