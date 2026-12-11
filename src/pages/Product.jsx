
import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import {
  useStore,
  productImg,
  money
} from '../context/StoreContext.jsx';

import ProductCard from '../components/ProductCard.jsx';
import { stagger } from '../components/Motion.jsx';

export default function Product() {
  const { id } = useParams();

  const { products, addToCart } = useStore();

  const nav = useNavigate();
  const p = products.find(x => x.id === +id);

  const [size, setSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const color = selectedColor?.name || '';
  const displayedImage = productImg(p || {});

  // Re-colour the existing shoe photo immediately when a swatch is clicked.
  // This avoids requiring separate image files for every colour.
  const colorFilters = {
    black: 'grayscale(1) brightness(0.48) contrast(1.25)',
    white: 'grayscale(1) brightness(1.85) contrast(0.82)',
    brown: 'sepia(0.9) saturate(1.55) brightness(0.78)',
    tan: 'sepia(0.65) saturate(1.35) brightness(1.08)',
    navy: 'grayscale(0.35) sepia(0.25) hue-rotate(175deg) saturate(1.9) brightness(0.7)',
    blue: 'grayscale(0.25) sepia(0.2) hue-rotate(165deg) saturate(2.1)',
    red: 'grayscale(0.3) sepia(0.35) hue-rotate(315deg) saturate(2.3)',
    pink: 'grayscale(0.2) sepia(0.25) hue-rotate(285deg) saturate(1.7) brightness(1.12)',
    green: 'grayscale(0.25) sepia(0.3) hue-rotate(75deg) saturate(1.8)',
    grey: 'grayscale(1) brightness(0.9)',
    gray: 'grayscale(1) brightness(0.9)',
    beige: 'sepia(0.35) saturate(0.75) brightness(1.2)'
  };
  const selectedFilter = color
    ? (colorFilters[color.toLowerCase()] || `sepia(0.25) hue-rotate(${Math.round((parseInt(selectedColor?.hex?.replace('#', '') || '8054c7', 16) % 360))}deg) saturate(1.5)`)
    : 'none';
  const [qty, setQty] = useState(1);

  if (!p) {
    return (
      <div className="container text-center py-5">
        <h4>Product not found</h4>

        <Link
          to="/shop"
          className="btn btn-dark mt-2"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const out = p.stock <= 0;

  const related = products
    .filter(
      x => x.category === p.category && x.id !== p.id
    )
    .slice(0, 4);

  return (
    <main className="container py-4">

      {/* BREADCRUMB */}
      <nav className="small mb-3">
        <Link
          to="/shop"
          className="text-decoration-none"
        >
          Shop
        </Link>
        {' / '}
        {p.category}
        {' / '}
        {p.name}
      </nav>

      <div className="row g-4">

        {/* PRODUCT IMAGE */}
        <div className="col-md-6">

          <motion.div
            className="detail-wrap"
            initial={{
              opacity: 0,
              scale: 0.92
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.5
            }}
          >

            <img
              className="detail-img"
              src={displayedImage}
              alt={`${p.name}${color ? ` in ${color}` : ''}`}
              key={`${displayedImage}-${color}`}
              style={{ filter: selectedFilter, transition: 'filter 350ms ease' }}
              onError={e => {
                if (!e.currentTarget.dataset.fallback) {
                  e.currentTarget.dataset.fallback = "1";

                  e.currentTarget.src = productImg({ ...p, image: '' });
                }
              }}
            />

          </motion.div>

        </div>

        {/* PRODUCT DETAILS */}
        <motion.div
          className="col-md-6"
          initial={{
            opacity: 0,
            x: 40
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.1
          }}
        >

          <small className="text-muted">
            {p.brand}
          </small>

          <h2>{p.name}</h2>

          <div className="fs-3 fw-bold mb-2">
            {money(p.price * (1 - (p.discount || 0) / 100))}
            {p.discount > 0 && <>
              <span className="fs-6 text-muted text-decoration-line-through ms-2">{money(p.price)}</span>
              <span className="badge bg-danger ms-2">{p.discount}% OFF</span>
            </>}
          </div>
          <div className="mb-3">
            <h6>Choose one colour</h6>
            <div className="d-flex flex-wrap gap-2">
              {(p.colors || [{ name: 'Default', hex: p.color || '#8054c7', image: p.image || '' }]).map(c => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={`btn color-choice ${color === c.name ? 'selected' : ''}`}
                  aria-pressed={color === c.name}
                  title={`View ${c.name} version`}
                >
                  <span className="color-dot" style={{ backgroundColor: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
            <small className="text-muted">{color ? `Selected: ${color}` : 'Select a colour to preview the shoe in that colour.'}</small>
          </div>

          <p className="text-muted">
            {p.desc}
          </p>

          {/* STOCK STATUS */}
          <p
            className={`fw-semibold ${
              out
                ? 'text-danger'
                : p.stock <= 5
                  ? 'text-warning'
                  : 'text-success'
            }`}
          >
            {out
              ? 'Out of stock'
              : p.stock <= 5
                ? `Only ${p.stock} left!`
                : 'In stock'}
          </p>

          {/* SIZE SELECTION */}
          <div className="d-flex justify-content-between align-items-center mb-2">

            <h6 className="mb-0">
              Choose your UK size
            </h6>

            <span className="small text-muted">
              Size guide: UK
            </span>

          </div>

          <div className="d-flex flex-wrap gap-2 mb-3">

            {p.sizes.map(s => (
              <motion.button
                key={s}
                whileTap={{ scale: 0.9 }}
                animate={
                  size === s
                    ? { scale: 1.08 }
                    : { scale: 1 }
                }
                className={`btn size-btn ${
                  size === s ? 'selected' : ''
                }`}
                aria-pressed={size === s}
                onClick={() => setSize(s)}
              >
                {s}
              </motion.button>
            ))}

          </div>

          <div className="small mb-3 size-hint">
            {size
              ? `Selected size: UK ${size}`
              : 'Please select a size before adding this shoe to your cart.'}
          </div>

          {/* QUANTITY */}
          <div className="d-flex gap-2 align-items-center mb-3">

            <label className="small">
              Qty
            </label>

            <input
              type="number"
              min="1"
              max={p.stock}
              value={qty}
              onChange={e =>
                setQty(
                  Math.max(
                    1,
                    parseInt(e.target.value) || 1
                  )
                )
              }
              className="form-control"
              style={{ width: 90 }}
            />

          </div>

          {/* ACTION BUTTONS */}
          <div className="d-flex gap-2 flex-wrap">

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-dark btn-lg"
              disabled={out || !color}
              onClick={() => color && addToCart(p.id, size, qty, color)}
            >
              <i className="bi bi-bag-plus" />
              {' '}
              Add to cart
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-accent btn-lg"
              disabled={out || !color}
              onClick={() =>
                color && addToCart(p.id, size, qty, color) && nav('/cart')
              }
            >
              Buy now
            </motion.button>

          </div>

        </motion.div>

      </div>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <>
          <h4 className="mt-5 mb-3">
            You may also like
          </h4>

          <motion.div
            className="row g-3"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {related.map(x => (
              <ProductCard
                key={x.id}
                p={x}
              />
            ))}
          </motion.div>
        </>
      )}

    </main>
  );
}
