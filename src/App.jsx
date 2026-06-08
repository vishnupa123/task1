import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Navbar from './componets/Navbar';
import Footer from './componets/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar sits outside Routes so it stays visible on every single page */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;