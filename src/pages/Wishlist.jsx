import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore, productImg, money } from '../context/StoreContext.jsx';

export default function Wishlist() {
  const { products, wishlist, toggleWishlist } = useStore();
  const savedProducts = products.filter(product => wishlist.includes(product.id));

  return (
    <main className="container py-4 py-md-5 wishlist-page">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4">
        <div>
          <span className="wishlist-eyebrow">YOUR FAVOURITES</span>
          <h1 className="h2 fw-bold mb-1">My Wishlist <i className="bi bi-heart-fill text-danger" /></h1>
          <p className="text-muted mb-0">The footwear you love, all in one place.</p>
        </div>
        <span className="wishlist-count">{savedProducts.length} saved</span>
      </div>
      {savedProducts.length ? (
        <div className="row g-3 g-md-4">
          {savedProducts.map(product => (
            <motion.div layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              key={product.id} className="col-6 col-md-4 col-lg-3">
              <div className="card product-card h-100 wishlist-product-card">
                <Link to={`/product/${product.id}`} className="img-wrap">
                  <img src={productImg(product)} alt={product.name} loading="lazy" />
                </Link>
                <button className="product-heart active" type="button"
                  aria-label={`Remove ${product.name} from wishlist`}
                  onClick={() => toggleWishlist(product.id)}>
                  <i className="bi bi-heart-fill" />
                </button>
                <div className="card-body d-flex flex-column">
                  <small className="text-muted">{product.brand} · {product.category}</small>
                  <h6 className="mt-1">{product.name}</h6>
                  <strong className="mt-auto">{money(product.price)}</strong>
                  <Link to={`/product/${product.id}`} className="btn btn-dark btn-sm mt-3">View product</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="wishlist-empty text-center py-5">
          <div className="wishlist-empty-icon"><i className="bi bi-heart" /></div>
          <h3 className="h4 mt-3">Your wishlist is waiting</h3>
          <p className="text-muted">Tap the heart on any footwear item to save it here.</p>
          <Link to="/shop" className="btn btn-dark rounded-pill px-4">Explore footwear</Link>
        </div>
      )}
    </main>
  );
}
