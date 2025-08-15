import React from 'react';
import { useState, useMemo, useCallback, useEffect, createContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Header from "./Header.jsx";
import Footer from './Footer.jsx'; 
import ProductList from "./ProductList.jsx";
import ProductDetail from './ProductDetail.jsx';
import CartPage from './CartPage.jsx';
import Login from './Login.jsx';
import SignUp from './SignUp.jsx';
import ForgotPassword from './ForgotPassword.jsx';
import Loading from "./Loading.jsx";
import NotFound from './NotFound.jsx';
import AuthRoute from "./AuthRoute.jsx";
import UserRoute from "./UserRoute.jsx";
export const UserContext = createContext();

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedData = localStorage.getItem("my-cart");
      return savedData ? JSON.parse(savedData) : {};
    } catch (error) {
      console.error("Failed to parse cart from localStorage on init:", error);
      return {};
    }
  });

  const [user, setUser] = useState();
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios.get('https://myeasykart.codeyogi.io/me', {
        headers: { Authorization: token }
      }).then((response) => {
        setUser(response.data);
        setLoadingUser(false);
      }).catch((error) => {
        localStorage.removeItem("token");
        setLoadingUser(false);
      });
    } else {
      setLoadingUser(false);
    }
  }, []);

  function updateCart(newCart) {
    setCart(newCart);
    localStorage.setItem("my-cart", JSON.stringify(newCart));
  }

  const handleCartCount = useCallback((productId, currQuantity) => {
    const oldQuantity = cart[productId] || 0;
    const newCart = { ...cart, [productId]: oldQuantity + currQuantity };
    updateCart(newCart);
  }, [cart]);

  const totalQuantity = useMemo(() => {
    return Object.values(cart).reduce((prev, curr) => prev + curr, 0);
  }, [cart]);

  if (loadingUser) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full justify-between min-h-screen bg-gray-100">
      <UserContext.Provider value={{ user, setUser }}>
        <Header totalQuantity={totalQuantity} />
        <div className="w-full flex-grow">
          <Routes>
            <Route path="/login" element={<AuthRoute><Login setUser={setUser} /></AuthRoute>} />
            <Route path="/sign-Up" element={<AuthRoute><SignUp setUser={setUser} /></AuthRoute>} />
            
            <Route path="/forgot_password" element={<ForgotPassword />} />
            <Route index element={<UserRoute><ProductList /></UserRoute>} />
            <Route path="/product/:id" element={<UserRoute><ProductDetail onCartChange={handleCartCount} /></UserRoute>} />
            <Route path="/cart" element={<UserRoute><CartPage Cart={cart} updateCart={updateCart} /></UserRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </UserContext.Provider>
    </div>
  );
}