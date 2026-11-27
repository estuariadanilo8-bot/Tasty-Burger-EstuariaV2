export default function Navbar({ totalItems, onOpenCart }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-burger">🍔</span>
          <span className="brand-text">
            TASTY
            <br />
            BURGER
          </span>
        </a>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#about">ABOUT</a>
            <a href="#menu">OUR MENU</a>
            <a href="#shop">SHOP</a>
            <a href="#contact">CONTACT</a>
          </nav>

          <button
            type="button"
            className="cart-trigger"
            onClick={onOpenCart}
            aria-label="Open Shopping Cart"
          >
            <span className="cart-icon">🛍️</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}