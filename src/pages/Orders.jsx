
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useStore,
  money
} from '../context/StoreContext.jsx';
import {
  stagger,
  item
} from '../components/Motion.jsx';
import { printInvoice } from '../utils/invoice.js';

export default function Orders() {
  const {
    orders,
    customer,
    setOrderStatus,
    toast
  } = useStore();

  const placed = useLocation().state?.placed;

  const [cancelId, setCancelId] = useState(null);
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState('');

  const mine = orders.filter(
    o => o.email === customer.email
  );

  // CANCEL ORDER
  const cancel = () => {
    if (!reason.trim()) {
      setReasonError(
        'Please tell us why you are cancelling this order.'
      );
      return;
    }

    setOrderStatus(
      cancelId,
      'Cancelled',
      reason
    );

    toast(
      'Order cancelled. Your reason has been saved.',
      'success'
    );

    setCancelId(null);
    setReason('');
    setReasonError('');
  };

  return (
    <main className="container py-4">

      {/* ORDER SUCCESS MESSAGE */}
      {placed && (
        <motion.div
          className="alert alert-success d-flex align-items-center gap-2"
          initial={{
            opacity: 0,
            y: -20,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
        >
          <motion.i
            className="bi bi-check-circle-fill fs-4"
            initial={{ scale: 0 }}
            animate={{
              scale: [0, 1.4, 1]
            }}
            transition={{
              delay: 0.2,
              duration: 0.5
            }}
          />

          <span>
            Order <strong>{placed}</strong> placed successfully.
            Thank you!
          </span>
        </motion.div>
      )}

      <h2 className="mb-4">My orders</h2>

      {/* EMPTY ORDERS */}
      {!mine.length ? (
        <div className="text-center py-5">
          <div className="display-3">📦</div>

          <h5>No orders yet</h5>

          <Link
            to="/shop"
            className="btn btn-dark mt-2"
          >
            Shop now
          </Link>
        </div>
      ) : (

        /* ORDER LIST */
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <AnimatePresence>
            {mine.map(o => (
              <motion.div
                key={o.id}
                variants={item}
                layout
                className="card border-0 shadow-sm mb-3 order-card"
              >
                <div className="card-body">

                  {/* ORDER HEADER */}
                  <div className="d-flex justify-content-between flex-wrap gap-2">

                    <div>
                      <strong>#{o.id}</strong>

                      <div className="small text-muted">
                        {new Date(o.date).toLocaleString('en-IN')}
                        {' · '}
                        {o.payment}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className={`badge st-${o.status}`}>
                        {o.status}
                      </span>

                      <div className="fw-bold">
                        {money(o.total)}
                      </div>
                    </div>

                  </div>

                  {/* ORDER ITEMS */}
                  <ul className="small mt-2 mb-2">
                    {o.items.map((i, n) => (
                      <li key={n}>
                        {i.name} (UK {i.size}) × {i.qty}
                        {' – '}
                        {money(i.price * i.qty)}
                      </li>
                    ))}
                  </ul>

                  {/* DELIVERY ADDRESS */}
                  <div className="small text-muted">
                    <i className="bi bi-geo-alt" />
                    {' '}
                    {o.address}
                  </div>

                  <button
                    className="btn btn-outline-primary btn-sm mt-2 me-2"
                    onClick={() => printInvoice(o)}
                  >
                    <i className="bi bi-receipt me-1" />Invoice / PDF
                  </button>

                  {/* CANCEL BUTTON */}
                  {o.status === 'Placed' && (
                    <button
                      className="btn btn-outline-danger btn-sm mt-2"
                      onClick={() => {
                        setCancelId(o.id);
                        setReason('');
                        setReasonError('');
                      }}
                    >
                      Cancel order
                    </button>
                  )}

                  {/* CANCELLATION REASON */}
                  {o.status === 'Cancelled' && o.cancelReason && (
                    <div className="cancel-reason mt-3">
                      <strong>
                        Cancellation reason:
                      </strong>
                      {' '}
                      {o.cancelReason}
                    </div>
                  )}

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* CANCELLATION MODAL */}
      {cancelId && (
        <div
          className="modal-backdrop-custom"
          role="presentation"
        >
          <section
            className="cancel-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
          >

            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5
                id="cancel-title"
                className="mb-0"
              >
                Why are you cancelling?
              </h5>

              <button
                className="btn-close"
                onClick={() => setCancelId(null)}
                aria-label="Close"
              />
            </div>

            <p className="text-muted small">
              Your feedback helps us improve StepStyle.
            </p>

            <textarea
              className={`form-control ${
                reasonError ? 'is-invalid' : ''
              }`}
              rows="4"
              maxLength="300"
              value={reason}
              onChange={e => {
                setReason(e.target.value);
                setReasonError('');
              }}
              placeholder="Please enter your cancellation reason…"
            />

            {reasonError && (
              <div className="invalid-feedback d-block">
                {reasonError}
              </div>
            )}

            {/* MODAL ACTIONS */}
            <div className="d-flex justify-content-end gap-2 mt-3">

              <button
                className="btn btn-light"
                onClick={() => setCancelId(null)}
              >
                Keep order
              </button>

              <button
                className="btn btn-danger"
                onClick={cancel}
              >
                Confirm cancellation
              </button>

            </div>

          </section>
        </div>
      )}

    </main>
  );
}
