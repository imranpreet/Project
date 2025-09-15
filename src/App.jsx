// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Shop from "./components/Pages/Shop";
import ShopCategory from "./components/Pages/ShopCategory";
import Product from "./components/Pages/Product";
import Cart from "./components/Pages/Cart";
import LoginSignup from "./components/Pages/LoginSignup";

import men_banner from "./assets/banner.jpg";
import women_banner from "./assets/women_banner.avif";
import kids_banner from "./assets/kids_banner.jpg";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Shop />} />

        {/* Categories */}
        <Route
          path="/mens"
          element={<ShopCategory bannerImage={men_banner} category="men" />}
        />
        <Route
          path="/womens"
          element={<ShopCategory bannerImage={women_banner} category="women" />}
        />
        <Route
          path="/kids"
          element={<ShopCategory bannerImage={kids_banner} category="kids" />}
        />

        {/* Product Details */}
        <Route path="/product/:productId" element={<Product />} />

        {/* Cart and Login */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignup />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
