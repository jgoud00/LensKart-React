import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarItem = ({ icon: Icon, label, to, collapsed, badge }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative flex items-center h-10 px-3 rounded-xl cursor-pointer transition-colors duration-200 group ${
          isActive 
            ? 'text-gray-900 dark:text-white font-medium' 
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {/* Active background pill indicator */}
          {isActive && (
            <motion.div
              layoutId="sidebar-active-pill"
              className="absolute inset-0 bg-white dark:bg-white/10 shadow-sm border border-gray-200/50 dark:border-white/5 rounded-xl z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          )}

          {/* Hover indicator for non-active items */}
          {!isActive && (
            <div className="absolute inset-0 bg-gray-100/50 dark:bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
          )}

          <div className="relative flex items-center justify-center min-w-[24px] z-10">
            <Icon size={18} className={`transition-transform duration-300 ${isActive ? 'scale-110 text-blue-600 dark:text-blue-400' : 'group-hover:scale-110'}`} />
            {badge > 0 && collapsed && (
              <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-[#0a0a0a]">
                {badge}
              </span>
            )}
          </div>

          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                animate={{ opacity: 1, width: "auto", marginLeft: 12 }}
                exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="flex-1 whitespace-nowrap overflow-hidden z-10 flex items-center justify-between"
              >
                <span className="text-sm">{label}</span>
                {badge > 0 && (
                  <span className="flex h-5 items-center justify-center rounded-full bg-blue-600 px-2 text-[10px] font-bold text-white shadow-sm">
                    {badge}
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tooltip for collapsed state */}
          {collapsed && (
            <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none shadow-xl border border-gray-800 dark:border-gray-200">
              {label}
            </div>
          )}
        </>
      )}
    </NavLink>
  );
};

export default SidebarItem;
