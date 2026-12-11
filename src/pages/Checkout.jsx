
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  useStore,
  money
} from '../context/StoreContext.jsx';
import { FREE_SHIP, SHIP } from './Cart.jsx';
import { printInvoice } from '../utils/invoice.js';

export default function Checkout() {
  const {
    cart,
    products,
    customer,
    placeOrder,
    toast
  } = useStore();

  const nav = useNavigate();

  const [f, setF] = useState({
    name: customer.name,
    phone: '',
    addr: '',
    city: '',
    pin: '',
    pay: 'Cash on Delivery'
  });

  const [upiApp, setUpiApp] = useState('Google Pay');
  const [errs, setErrs] = useState({});
  const [success, setSuccess] = useState(null);

  const set = k => e =>
    setF({ ...f, [k]: e.target.value });

  const rows = cart
    .map(l => ({
      ...l,
      p: products.find(p => p.id === l.id)
    }))
    .filter(r => r.p);

  // UPI logos stored inside public/images
  const upiOptions = [
    {
      name: 'PhonePe',
      icon: '/images/phonepay.png'
    },
    {
      name: 'Google Pay',
      icon: '/images/googlepay.jpg'
    },
    {
      name: 'Paytm',
      icon: '/images/paytym.png'
    }
  ];

  if (success) {
    return (
      <main className="container py-5">
        <motion.section
          className="order-success mx-auto text-center p-4 p-md-5"
          initial={{
            opacity: 0,
            y: 24,
            scale: 0.96
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
        >
          <motion.div
            className="success-mark mx-auto mb-3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 220,
              delay: 0.15
            }}
          >
            ✓
          </motion.div>

          <p className="text-uppercase small fw-bold success-kicker mb-2">
            Payment selection confirmed
          </p>

          <h1 className="h2 mb-2">
            Order successfully placed!
          </h1>

          <p className="text-muted mb-3">
            Your demo order has been created. No real payment was collected.
          </p>

          <div className="success-order-id mb-4">
            Order ID: <strong>{success.id}</strong>
          </div>

          <button
            className="btn btn-outline-secondary btn-lg me-2"
            onClick={() => printInvoice(success)}
          >
            <i className="bi bi-receipt me-2" />Download invoice
          </button>

          <button
            className="btn btn-accent btn-lg"
            onClick={() =>
              nav('/orders', {
                state: { placed: success.id }
              })
            }
          >
            View my orders
          </button>
        </motion.section>
      </main>
    );
  }

  const sub = rows.reduce(
    (s, r) => s + (r.p.price * (1 - (r.p.discount || 0) / 100)) * r.qty,
    0
  );

  const ship = sub >= FREE_SHIP ? 0 : SHIP;

  const submit = e => {
    e.preventDefault();

    const er = {};

    if (!f.name.trim()) {
      er.name = 'Required';
    }

    if (!/^\d{10}$/.test(f.phone)) {
      er.phone = 'Enter a 10-digit number';
    }

    if (!f.addr.trim()) {
      er.addr = 'Required';
    }

    if (!f.city.trim()) {
      er.city = 'Required';
    }

    if (!/^\d{6}$/.test(f.pin)) {
      er.pin = 'Enter a 6-digit PIN';
    }

    setErrs(er);

    if (Object.keys(er).length) {
      return toast(
        'Please fix the highlighted fields',
        'warning'
      );
    }

    const paymentMethod =
      f.pay === 'UPI'
        ? `UPI - ${upiApp}`
        : f.pay;

    const res = placeOrder({
      payment: paymentMethod,
      address: `${f.name}, ${f.addr}, ${f.city} - ${f.pin}. Ph: ${f.phone}`
    });

    if (res.error) {
      return toast(res.error, 'danger');
    }

    setSuccess(res.order);
  };

  const Field = ({
    k,
    label,
    col = 'col-md-6',
    ...rest
  }) => (
    <div className={col}>
      <label className="form-label">
        {label}
      </label>

      <input
        className={`form-control ${
          errs[k] ? 'is-invalid' : ''
        }`}
        value={f[k]}
        onChange={set(k)}
        {...rest}
      />

      {errs[k] && (
        <div className="invalid-feedback">
          {errs[k]}
        </div>
      )}
    </div>
  );

  return (
    <main className="container py-4">
      <h2 className="mb-4">Checkout</h2>

      <div className="row g-4">

        {/* DELIVERY ADDRESS */}
        <div className="col-lg-8">
          <form
            className="bg-white p-4 rounded-4 border"
            onSubmit={submit}
            noValidate
          >
            <h5 className="mb-3">
              Delivery address
            </h5>

            <div className="row g-3">
              {Field({
                k: 'name',
                label: 'Full name'
              })}

              {Field({
                k: 'phone',
                label: 'Phone',
                maxLength: 10
              })}

              <div className="col-12">
                <label className="form-label">
                  Address
                </label>

                <textarea
                  rows="2"
                  className={`form-control ${
                    errs.addr ? 'is-invalid' : ''
                  }`}
                  value={f.addr}
                  onChange={set('addr')}
                />

                {errs.addr && (
                  <div className="invalid-feedback">
                    {errs.addr}
                  </div>
                )}
              </div>

              {Field({
                k: 'city',
                label: 'City'
              })}

              {Field({
                k: 'pin',
                label: 'PIN code',
                maxLength: 6
              })}
            </div>

            {/* PAYMENT */}
            <h5 className="mt-4 mb-3">
              Payment
            </h5>

            {[
              'Cash on Delivery',
              'UPI',
              'Card'
            ].map(m => (
              <div
                className="form-check mb-2"
                key={m}
              >
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  id={m}
                  checked={f.pay === m}
                  onChange={() =>
                    setF({ ...f, pay: m })
                  }
                />

                <label
                  className="form-check-label"
                  htmlFor={m}
                >
                  {m}
                </label>
              </div>
            ))}

            {/* UPI OPTIONS */}
            {f.pay === 'UPI' && (
              <div className="upi-panel mt-3 p-3 rounded-4">
                <h5 className="mb-2">
                  Pay using UPI
                </h5>

                <p className="small text-muted mb-3">
                  Select your preferred UPI application
                </p>

                <div className="upi-apps">
                  {upiOptions.map(app => (
                    <button
                      type="button"
                      key={app.name}
                      className={`upi-app ${
                        upiApp === app.name ? 'active' : ''
                      }`}
                      onClick={() =>
                        setUpiApp(app.name)
                      }
                    >
                      <span className="upi-app-icon">
                        <img
                          src={app.icon}
                          alt={`${app.name} logo`}
                        />
                      </span>

                      <span>{app.name}</span>

                      {upiApp === app.name && (
                        <span className="upi-selected">
                          ✓ Selected
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                <p className="small mb-2">
                  Selected app: <strong>{upiApp}</strong>
                </p>

              </div>
            )}

            {/* PLACE ORDER */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="btn btn-accent btn-lg mt-4"
            >
              Place order
            </motion.button>
          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="col-lg-4">
          <div className="summary-box">
            <h5>Summary</h5>

            {rows.map(r => (
              <div
                key={r.id + r.size + (r.color || '')}
                className="d-flex justify-content-between small mb-1"
              >
                <span>
                  {r.p.name} ({r.color || 'Default'}, UK {r.size}) × {r.qty}
                </span>

                <span>
                  {money((r.p.price * (1 - (r.p.discount || 0) / 100)) * r.qty)}
                </span>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between">
              <span>Delivery</span>
              <span>
                {ship ? money(ship) : 'FREE'}
              </span>
            </div>

            <div className="d-flex justify-content-between fw-bold fs-5 mt-1">
              <span>Total</span>
              <span>{money(sub + ship)}</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
