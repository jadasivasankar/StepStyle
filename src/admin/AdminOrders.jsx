
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, money } from '../context/StoreContext.jsx';

export default function AdminOrders() {
  const { orders, setOrderStatus, toast } = useStore();

  const [flt, setFlt] = useState('');

  const list = orders.filter(
    o => !flt || o.status === flt
  );

  const change = (o, status) => {
    if (
      status === 'Cancelled' &&
      !window.confirm(
        'Cancel this order and restock items?'
      )
    ) {
      return;
    }

    setOrderStatus(o.id, status);

    toast(`Order ${o.id} → ${status}`, 'success');
  };

  return (
    <>
      {/* STATUS FILTER */}
      <div className="mb-3">

        <select
          className="form-select"
          style={{ maxWidth: 200 }}
          value={flt}
          onChange={e => setFlt(e.target.value)}
        >
          <option value="">All statuses</option>

          {['Placed', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}

        </select>

      </div>

      {/* ORDERS TABLE */}
      <div className="stat-card p-0">

        <div className="table-responsive">

          <table className="table align-middle mb-0">

            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <AnimatePresence initial={false}>

                {list.map(o => (

                  <motion.tr
                    key={o.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >

                    {/* ORDER DETAILS */}
                    <td>
                      <strong>#{o.id}</strong>

                      <div className="small text-muted">
                        {o.payment}
                      </div>
                    </td>

                    {/* CUSTOMER */}
                    <td>
                      {o.customer}

                      <div className="small text-muted">
                        {o.email}
                      </div>
                    </td>

                    {/* ITEMS */}
                    <td className="small">

                      {o.items.map((i, n) => (
                        <div key={n}>
                          {i.name} ({i.size}) ×{i.qty}
                        </div>
                      ))}

                      <div className="text-muted mt-1">
                        <i className="bi bi-geo-alt" /> {o.address}
                      </div>

                    </td>

                    {/* TOTAL */}
                    <td>
                      {money(o.total)}
                    </td>

                    {/* DATE */}
                    <td className="small">
                      {new Date(o.date).toLocaleDateString('en-IN')}
                    </td>

                    {/* STATUS */}
                    <td>

                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 120 }}
                        value={o.status}
                        disabled={o.status === 'Cancelled'}
                        onChange={e => change(o, e.target.value)}
                      >

                        {['Placed', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}

                      </select>

                    </td>

                  </motion.tr>

                ))}

              </AnimatePresence>

              {/* EMPTY ORDERS */}
              {!list.length && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center text-muted py-4"
                  >
                    No orders
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}
