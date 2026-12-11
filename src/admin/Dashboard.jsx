
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, animate } from 'framer-motion';

import {
  useStore,
  money
} from '../context/StoreContext.jsx';

import {
  stagger,
  item
} from '../components/Motion.jsx';

// Animated number counter
function Count({ to, fmt = v => v }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, to, {
      duration: 1,
      onUpdate: current => {
        setValue(Math.round(current));
      }
    });

    return () => controls.stop();
  }, [to]);

  return <>{fmt(value)}</>;
}

export default function Dashboard() {
  const {
    products,
    orders,
    users
  } = useStore();

  // Exclude cancelled orders from revenue
  const live = orders.filter(
    order => order.status !== 'Cancelled'
  );

  const revenue = live.reduce(
    (sum, order) => sum + order.total,
    0
  );

  // Products with low stock
  const low = products
    .filter(product => product.stock <= 5)
    .sort((a, b) => a.stock - b.stock);

  // Calculate sales by category
  const byCat = {};

  live.forEach(order => {
    order.items.forEach(item => {
      const product = products.find(
        p => p.id === item.id
      );

      const category = product?.category || 'Other';

      byCat[category] =
        (byCat[category] || 0) +
        item.price * item.qty;
    });
  });

  const maxC = Math.max(
    1,
    ...Object.values(byCat)
  );

  // Dashboard statistics
  const stats = [
    [
      'bi-currency-rupee',
      'bg-success-subtle text-success',
      'Revenue',
      revenue,
      money
    ],
    [
      'bi-receipt',
      'bg-primary-subtle text-primary',
      'Orders',
      orders.length
    ],
    [
      'bi-box-seam',
      'bg-warning-subtle text-warning',
      'Products',
      products.length
    ],
    [
      'bi-people',
      'bg-info-subtle text-info',
      'Customers',
      users.length
    ]
  ];

  return (
    <>
      {/* Dashboard statistics */}
      <motion.div
        className="row g-3 mb-4"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {stats.map(([icon, bg, label, value, format]) => (
          <motion.div
            key={label}
            variants={item}
            className="col-6 col-xl-3"
          >
            <motion.div
              className="stat-card d-flex gap-3 align-items-center"
              whileHover={{ y: -4 }}
            >
              <div className={`icon ${bg}`}>
                <i className={`bi ${icon}`} />
              </div>

              <div>
                <div className="text-muted small">
                  {label}
                </div>

                <div className="fs-4 fw-bold">
                  <Count
                    to={value}
                    fmt={format}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Recent orders and sales information */}
      <div className="row g-3">

        {/* Recent orders */}
        <div className="col-lg-7">
          <div className="stat-card">
            <h6 className="mb-3">
              Recent orders
            </h6>

            {orders.length ? (
              <div className="table-responsive">
                <table className="table table-sm align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.slice(0, 6).map(order => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>

                        <td>{order.customer}</td>

                        <td>{money(order.total)}</td>

                        <td>
                          <span className={`badge st-${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted mb-0">
                No orders yet.
              </p>
            )}

            <Link
              to="/admin/orders"
              className="small d-inline-block mt-2"
            >
              View all orders →
            </Link>
          </div>
        </div>

        {/* Sales and stock information */}
        <div className="col-lg-5">

          {/* Sales by category */}
          <div className="stat-card mb-3">
            <h6 className="mb-3">
              Sales by category
            </h6>

            {Object.keys(byCat).length ? (
              Object.entries(byCat).map(([category, value], index) => (
                <div
                  className="bar-row"
                  key={category}
                >
                  <span style={{ width: 70 }}>
                    {category}
                  </span>

                  <div className="flex-grow-1">
                    <motion.div
                      className="bar"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(value / maxC) * 100}%`
                      }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.1
                      }}
                    />
                  </div>

                  <span>{money(value)}</span>
                </div>
              ))
            ) : (
              <p className="text-muted mb-0">
                No sales yet.
              </p>
            )}
          </div>

          {/* Low stock products */}
          <div className="stat-card">
            <h6 className="mb-3">
              Low stock (≤ 5)
            </h6>

            {low.length ? (
              low.map(product => (
                <div
                  key={product.id}
                  className="d-flex justify-content-between small mb-1"
                >
                  <span>{product.name}</span>

                  <span
                    className={`badge ${
                      product.stock
                        ? 'bg-warning text-dark'
                        : 'bg-danger'
                    }`}
                  >
                    {product.stock
                      ? `${product.stock} left`
                      : 'Out'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-muted mb-0">
                All good.
              </p>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
