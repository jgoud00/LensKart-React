import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Order from '../pages/Order';
import Checkout from '../pages/Checkout';
import Success from '../pages/Success';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import ErrorBoundary from '../components/ErrorBoundary';

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={
              <ErrorBoundary><Home /></ErrorBoundary>
            } />
            <Route path="shop" element={
              <ErrorBoundary><Shop /></ErrorBoundary>
            } />
            <Route path="shop/:id" element={
              <ErrorBoundary><ProductDetails /></ErrorBoundary>
            } />
            <Route path="cart" element={
              <ErrorBoundary><Cart /></ErrorBoundary>
            } />
            <Route path="login" element={
              <ErrorBoundary><Login /></ErrorBoundary>
            } />
            <Route path="register" element={
              <ErrorBoundary><Register /></ErrorBoundary>
            } />
            
            {/* Protected Routes */}
            <Route path="order" element={
              <ErrorBoundary>
                <ProtectedRoute>
                  <Order />
                </ProtectedRoute>
              </ErrorBoundary>
            } />
            <Route path="checkout" element={
              <ErrorBoundary>
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              </ErrorBoundary>
            } />
            <Route path="success" element={
              <ErrorBoundary>
                <ProtectedRoute>
                  <Success />
                </ProtectedRoute>
              </ErrorBoundary>
            } />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
