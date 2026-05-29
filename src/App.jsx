import { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router";
import HomePage from "./pages/HomePage";
import AdminPage from "./pages/AdminPage";
import CartPage from "./pages/CartPage";
import "./App.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-layout-wrapper">
      <NavBar totalCartItems={totalCartItems} />
      <main className="main-content-window">
        <Routes>
          <Route path="/" element={<HomePage addToCart={addToCart} />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                clearCart={clearCart}
                removeFromCart={removeFromCart}
              />
            }
          />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
