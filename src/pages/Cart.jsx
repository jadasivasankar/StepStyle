
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useStore,
  productImg,
  money
} from '../context/StoreContext.jsx';

export const FREE_SHIP = 1999;
export const SHIP = 99;

export default function Cart() {
  const {
    cart,
    products,
    setQty,
    removeLine
  } = useStore();

  const rows = cart
    .map((l, i) => ({
      ...l,
      i,
      p: products.find(p => p.id === l.id)
    }))
    .filter(r => r.p);

  const sub = rows.reduce(
    (s, r) => s + (r.p.price * (1 - (r.p.discount || 0) / 100)) * r.qty,
    0
  );

  const ship = sub >= FREE_SHIP ? 0 : SHIP;

  return (
    <main className="container py-4">
      <h2 className="mb-4">Your cart</h2>

      {!rows.length ? (
        <div className="text-center py-5">
          <div className="display-3">🛒</div>
          <h5>Your cart is empty</h5>

          <Link
            to="/shop"
            className="btn btn-dark mt-2"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="row g-4">

          {/* CART PRODUCTS */}
          <div className="col-lg-8">
            <AnimatePresence initial={false}>
              {rows.map(r => (
                <motion.div
                  key={r.id + '-' + r.size + '-' + (r.color || '')}
                  layout
                  initial={{
                    opacity: 0,
                    x: -30
                  }}
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    x: 80,
                    height: 0,
                    marginBottom: 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="card mb-3 border-0 shadow-sm"
                >
                  <div className="card-body d-flex gap-3 align-items-center flex-wrap">

                    <img
                      className="cart-img"
                      src={productImg(r.p)}
                      alt={r.p.name}
                      onError={e => {
                        if (!e.currentTarget.dataset.fallback) {
                          e.currentTarget.dataset.fallback = "1";
                          e.currentTarget.src = productImg({
                            ...r.p,
                            image: ""
                          });
                        }
                      }}
                    />

                    <div className="flex-grow-1">
                      <Link
                        className="fw-semibold text-dark text-decoration-none"
                        to={`/product/${r.p.id}`}
                      >
                        {r.p.name}
                      </Link>

                      <div className="small text-muted">
                        UK {r.size} · {r.color || 'Default'} · {money(r.p.price * (1 - (r.p.discount || 0) / 100))}
                      </div>
                    </div>

                    {/* QUANTITY */}
                    <div
                      className="input-group"
                      style={{ width: 120 }}
                    >
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          setQty(r.i, r.qty - 1)
                        }
                      >
                        −
                      </button>

                      <span className="form-control form-control-sm text-center">
                        {r.qty}
                      </span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          setQty(r.i, r.qty + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    {/* PRICE */}
                    <div
                      className="fw-bold"
                      style={{
                        minWidth: 80,
                        textAlign: 'right'
                      }}
                    >
                      {money((r.p.price * (1 - (r.p.discount || 0) / 100)) * r.qty)}
                    </div>

                    {/* REMOVE */}
                    <button
                      className="btn btn-link text-danger"
                      onClick={() => removeLine(r.i)}
                      aria-label="Remove"
                    >
                      <i className="bi bi-trash" />
                    </button>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* ORDER SUMMARY */}
          <div className="col-lg-4">
            <motion.div
              className="summary-box"
              initial={{
                opacity: 0,
                y: 30
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{ delay: 0.15 }}
            >
              <h5>Order summary</h5>

              <div className="d-flex justify-content-between">
                <span>Subtotal</span>
                <span>{money(sub)}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Delivery</span>
                <span>
                  {ship ? money(ship) : 'FREE'}
                </span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>

                <motion.span
                  key={sub + ship}
                  initial={{
                    scale: 1.25,
                    color: '#ff5a1f'
                  }}
                  animate={{
                    scale: 1,
                    color: '#14161a'
                  }}
                >
                  {money(sub + ship)}
                </motion.span>
              </div>

              {/* FREE DELIVERY PROGRESS */}
              {ship > 0 && (
                <>
                  <div
                    className="progress mt-3"
                    style={{ height: 6 }}
                  >
                    <motion.div
                      className="progress-bar bg-warning"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(
                          100,
                          (sub / FREE_SHIP) * 100
                        )}%`
                      }}
                    />
                  </div>

                  <p className="small text-muted mt-2 mb-0">
                    Add {money(FREE_SHIP - sub)} more for free delivery.
                  </p>
                </>
              )}

              <Link
                to="/checkout"
                className="btn btn-accent w-100 mt-3"
              >
                Proceed to checkout
              </Link>

            </motion.div>
          </div>

        </div>
      )}
    </main>
  );
}
