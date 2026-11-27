export default function BurgerCard({
  burger,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOrderNow,
}) {
  const stars = Array.from({ length: 5 }, (_, idx) => idx < burger.rating);

  return (
    <article className="burger-card">
      <div className="burger-image-wrap">
        <span className="burger-badge">{burger.badge}</span>
        <img
          src={burger.image}
          alt={burger.name}
          className="burger-image"
          loading="lazy"
        />
      </div>

      <div className="burger-body">
        <div className="burger-meta-row">
          <div className="burger-stars" aria-label={`${burger.rating} out of 5 stars`}>
            {stars.map((filled, i) => (
              <span key={i} className={filled ? "star filled" : "star"}>
                ★
              </span>
            ))}
          </div>

          <button
            type="button"
            className={`fav-btn ${isFavorite ? "active" : ""}`}
            onClick={() => onToggleFavorite(burger.id)}
            aria-label={`Favorite ${burger.name}`}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>

        <h2 className="burger-title">{burger.name}</h2>
        <p className="burger-desc">{burger.description}</p>

        <div className="burger-actions">
          <button
            type="button"
            className="btn-add-cart"
            onClick={() => onAddToCart(burger, false)}
          >
            ₱{burger.price.toFixed(2)} · Add to Cart
          </button>

          <button
            type="button"
            className="btn-order"
            onClick={() => onOrderNow(burger)}
          >
            Order
          </button>
        </div>
      </div>
    </article>
  );
}