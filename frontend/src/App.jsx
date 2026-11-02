import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import About from "./pages/About";

function readCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem("shopease-cart") || "[]");
    return Array.isArray(storedCart) ? storedCart : [];
  } catch {
    localStorage.removeItem("shopease-cart");
    return [];
  }
}

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(readCart);
  function addToCart(product) {
    setCart((currentCart) => {
      const updated = [...currentCart, product];
      localStorage.setItem("shopease-cart", JSON.stringify(updated));
      return updated;
    });
  }
  function removeFromCart(index) {
    setCart((currentCart) => {
      const updated = currentCart.filter((item, i) => i !== index);
      localStorage.setItem("shopease-cart", JSON.stringify(updated));
      return updated;
    });
  }
  return (
    <>
      <Header search={search} setSearch={setSearch} cartCount={cart.length} />
      <main>
        <Routes>
          <Route
            path="/"
            element={<Home search={search} addToCart={addToCart} />}
          />
          <Route
            path="/products"
            element={<Products search={search} addToCart={addToCart} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetails addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={<Cart cart={cart} removeFromCart={removeFromCart} />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={<h2 className="page-message">Page not found</h2>}
          />
        </Routes>
      </main>
    </>
  );
}
export default App;
