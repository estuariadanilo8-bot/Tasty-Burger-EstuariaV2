export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}) {
  if (!isOpen) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Cart"
      >
        <div className="drawer-header">
          <div>
            <p className="drawer-kicker">YOUR SELECTION</p>
            <h2 className="drawer-title">Shopping Cart</h2>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close Shopping Cart"
          >
            ×
          </button>
        </div>

        <div className="drawer-items">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <p>Your cart is empty.</p>
              <span>Click "Add to Cart" or "Order" on any burger to start.</span>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                />

                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">
                    ₱{(item.price * item.qty).toFixed(2)}
                  </p>

                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => onRemoveItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="summary-row">
            <span>Items</span>
            <strong>{totalItems}</strong>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <strong className="total-price">₱{totalAmount.toFixed(2)}</strong>
          </div>

          <button
            type="button"
            className="checkout-btn"
            disabled={cart.length === 0}
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}