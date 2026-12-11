
import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';

const LINKS = [
  ['dashboard', 'bi-speedometer2', 'Dashboard'],
  ['products', 'bi-box-seam', 'Products'],
  ['orders', 'bi-receipt', 'Orders'],
  ['customers', 'bi-people', 'Customers']
];

function Menu({ onPick }) {
  const { logout } = useStore();
  const nav = useNavigate();

  return (
    <nav className="nav flex-column">
      {LINKS.map(([to, ic, label]) => (
        <NavLink
          key={to}
          to={to}
          onClick={onPick}
          className="nav-link"
        >
          <i className={`bi ${ic} me-2`} />
          {label}
        </NavLink>
      ))}

      <a
        className="nav-link"
        href="#/"
        target="_blank"
        rel="noreferrer"
      >
        <i className="bi bi-shop me-2" />
        View store
      </a>

      <button
        className="nav-link text-start border-0 bg-transparent"
        onClick={() => {
          logout();
          nav('/admin/login');
        }}
      >
        <i className="bi bi-box-arrow-left me-2" />
        Logout
      </button>
    </nav>
  );
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const title =
    LINKS.find(l => pathname.endsWith(l[0]))?.[2] || 'Admin';

  return (
    <div className="d-flex admin-wrap">

      {/* DESKTOP SIDEBAR */}
      <aside className="sidebar d-none d-lg-block">
        <div className="brand">
          Foot<span>wear</span>
          <small className="fs-6 text-secondary">admin</small>
        </div>
        <Menu />
      </aside>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="drawer-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              className="sidebar drawer"
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{
                type: 'tween',
                duration: 0.25
              }}
            >
              <div className="brand">
                Foot<span>wear</span>
                <small className="fs-6 text-secondary">admin</small>
              </div>

              <Menu onPick={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <div className="admin-main">

        <header className="bg-white border-bottom px-3 px-md-4 py-3 d-flex align-items-center gap-3">

          <button
            className="btn btn-outline-dark d-lg-none"
            onClick={() => setOpen(true)}
            aria-label="Menu"
          >
            <i className="bi bi-list" />
          </button>

          <h4 className="mb-0">{title}</h4>

        </header>

        <motion.div
          key={pathname}
          className="p-3 p-md-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Outlet />
        </motion.div>

      </div>
    </div>
  );
}
