import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Product from "./pages/product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Cake from "./pages/Cake";
import Home from "./pages/Home";
import About from "./pages/About";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };
  const decreaseQty = (id) => {
  setCart(
    cart.map((item) =>
      item.id === id
        ? {
            ...item,
            qty: item.qty > 1 ? item.qty - 1 : 1,
          }
        : item
    )
  );
};

  const deleteItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
  <BrowserRouter>
    <div className="min-h-screen flex flex-col">
      <Navbar cart={cart} />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/cake" element={<Cake addToCart={addToCart} />} />
          <Route path="/product" element={<Product addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
                deleteItem={deleteItem}
              />
            }
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  </BrowserRouter>
);
}

export default App;