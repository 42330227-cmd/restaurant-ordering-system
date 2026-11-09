import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(food) {
    let found = false;
    const updatedCart = cart.map((item) => {
      if (item.id === food.id) {
        found = true;
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    if (found === false) {
      updatedCart.push({ ...food, quantity: 1 });
    }
    setCart(updatedCart);
  }

  function removeFromCart(id) {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  }

  function changeQuantity(id, amount) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + amount };
      }
      return item;
    });
    setCart(updatedCart.filter((item) => item.quantity > 0));
  }

  function clearCart() {
    setCart([]);
  }

  let cartCount = 0;
  for (let i = 0; i < cart.length; i++) {
    cartCount = cartCount + cart[i].quantity;
  }

  return (
    <Router>
      <NavBar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              changeQuantity={changeQuantity}
              clearCart={clearCart}
            />
          }
        />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
}
export default App;
