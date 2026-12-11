
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { productImg, money, useStore } from '../context/StoreContext.jsx';
import { item } from './Motion.jsx';

export default function ProductCard({ p }) {
  const { toggleWishlist, isWishlisted } = useStore();
  const out = p.stock <= 0;
  const liked = isWishlisted(p.id);

  return (
    <motion.div
      variants={item}
      layout
      className="col-6 col-md-4 col-lg-3"
    >
      <motion.div
        className="card product-card h-100"
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.98 }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20
        }}
      >
        <Link to={`/product/${p.id}`} className="img-wrap">
          <img
            src={productImg(p)}
            alt={p.name}
            loading="lazy"
            onError={e => {
              if (!e.currentTarget.dataset.fallback) {
                e.currentTarget.dataset.fallback = '1';
                e.currentTarget.src = productImg({
                  ...p,
                  image: ''
                });
              }
            }}
          />

          {out ? (
            <span className="badge bg-secondary tag">
              Sold out
            </span>
          ) : (
            p.stock <= 5 && (
              <span className="badge bg-danger tag pulse">
                Few left
              </span>
            )
          )}
        </Link>

        <button type="button" className={`product-heart ${liked ? 'active' : ''}`}
          onClick={() => toggleWishlist(p.id)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}>
          <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} />
        </button>

        <div className="card-body d-flex flex-column">
          <small className="text-muted">
            {p.brand} · {p.category}
          </small>

          <h6 className="card-title mb-1">
            <Link
              to={`/product/${p.id}`}
              className="text-dark text-decoration-none"
            >
              {p.name}
            </Link>
          </h6>

          <div className="fw-bold mt-auto">
            {money(p.price * (1 - (p.discount || 0) / 100))}
            {p.discount > 0 && <>
              <span className="text-muted text-decoration-line-through small ms-2">{money(p.price)}</span>
              <span className="badge bg-danger ms-2">{p.discount}% OFF</span>
            </>}
          </div>

          <Link
            to={`/product/${p.id}`}
            className={`btn btn-dark btn-sm mt-2 ${
              out ? 'disabled' : ''
            }`}
          >
            {out ? 'Unavailable' : 'View & add'}
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
