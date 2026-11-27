import { useState } from "react";
import { burgers } from "./data/burgers";
import Navbar from "./components/Navbar";
import BurgerCard from "./components/BurgerCard";
import CartDrawer from "./components/CartDrawer";

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => setToastMessage(""), 2400);
  };

  const handleAddToCart = (burger, openDrawerAfter = false) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === burger.id);
      if (existing) {
        return prev.map((item) =>
          item.id === burger.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...burger, qty: 1 }];
    });

    if (openDrawerAfter) {
      setIsCartOpen(true);
    } else {
      showToast(`${burger.name} added to cart`);
    }
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    showToast(`Order placed! Total: ₱${total.toFixed(2)}`);
    setCart([]);
    setIsCartOpen(false);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div id="top" className="page-shell">
      <Navbar totalItems={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main className="main-container" id="menu">
        <section className="hero-header">
          <h1 className="hero-title">OUR CRAZY BURGERS</h1>
          <p className="hero-subtitle">
            Get ready for a wild ride of flavors! Our crazy burgers are loaded
            with juicy patties, bold toppings, and irresistible sauces, all
            stacked on a perfectly toasted bun. Whether you like it cheesy, or
            extra meaty, we've got a burger that will blow your mind!
          </p>
        </section>

        <section className="burger-grid" aria-label="Crazy Burgers Menu">
          {burgers.map((burger) => (
            <BurgerCard
              key={burger.id}
              burger={burger}
              isFavorite={favorites.includes(burger.id)}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onOrderNow={(item) => handleAddToCart(item, true)}
            />
          ))}
        </section>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {toastMessage && (
        <div className="toast-banner" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
}