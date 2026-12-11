
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';

export default function AdminLogin() {
  const { isAdmin, adminLogin } = useStore();
  const nav = useNavigate();

  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  if (isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const submit = e => {
    e.preventDefault();

    const r = adminLogin(email, pass);

    if (r) {
      setErr(r);
    } else {
      nav('/admin/dashboard');
    }
  };

  return (
    <div className="admin-login-bg d-flex align-items-center min-vh-100">

      <div className="container">

        <motion.div
          className="auth-card my-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          <h3 className="text-center mb-1">
            Foot<span className="text-accent">wear</span> Admin
          </h3>

          <p className="text-center text-muted small mb-4">
            Sign in to manage the store
          </p>

          <form onSubmit={submit}>

            {/* EMAIL */}
            <div className="mb-3">

              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                className="form-control"
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  setErr('');
                }}
                placeholder="Enter admin email"
                required
              />

            </div>

            {/* PASSWORD */}
            <div className="mb-3">

              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                value={pass}
                onChange={e => {
                  setPass(e.target.value);
                  setErr('');
                }}
                placeholder="Enter password"
                required
              />

            </div>

            {/* ERROR MESSAGE */}
            {err && (
              <motion.div
                className="text-danger small mb-2"
                animate={{ x: [0, -6, 6, -4, 0] }}
              >
                {err}
              </motion.div>
            )}

            {/* LOGIN BUTTON */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-dark w-100"
              type="submit"
            >
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Login
            </motion.button>

          </form>
           <div className="auth-admin-link">
              Shopping as an admin?{' '}
              <Link to="/login">
                 login
              </Link>
            </div>

          {/* BACK TO STORE */}
          <p className="small text-center mt-3 mb-0">
            <Link to="/">
              <i className="bi bi-arrow-left"></i> Back to store
            </Link>
          </p>

        </motion.div>

      </div>
    </div>
  );
}
