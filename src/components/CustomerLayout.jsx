
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate
} from 'react-router-dom';

import {
  motion,
  AnimatePresence
} from 'framer-motion';

import {
  useState,
  useEffect
} from 'react';

import { useStore } from '../context/StoreContext.jsx';
import { PageTransition } from './Motion.jsx';
import AIAssistant from './AIAssistant.jsx';

// ===============================
// NAVBAR COMPONENT
// ===============================

function Navbar() {
  const {
    customer,
    isAdmin,
    cartCount,
    wishlistCount,
    logout
  } = useStore();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const nav = useNavigate();
  const loc = useLocation();

  // Close mobile menu after navigation
  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg fw-nav sticky-top ${
        scrolled ? 'scrolled' : ''
      }`}
    >
      <div className="container">

        {/* Website Logo */}
        <Link className="navbar-brand" to="/">
          Step<span>Style</span>
        </Link>

        {/* Cart and Account Buttons */}
        <div className="d-flex align-items-center gap-2 order-lg-3">

          <button type="button" className="btn btn-light border nav-icon-btn"
            aria-label="Open product search" title="Search footwear"
            onClick={() => { setSearchOpen(value => !value); setOpen(false); }}>
            <i className="bi bi-search" />
          </button>

          <Link className="btn btn-light position-relative border nav-icon-btn wishlist-nav-btn"
            to="/wishlist" aria-label="Wishlist" title="My wishlist">
            <i className="bi bi-heart-fill" />
            {wishlistCount > 0 && <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">{wishlistCount}</span>}
          </Link>

          <Link
            className="btn btn-light position-relative border cart-btn"
            to="/cart"
            aria-label="Cart"
          >
            <i className="bi bi-bag" />

            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle"
                  initial={{ scale: 0.3 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 12
                  }}
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Customer Account */}
          {customer ? (
            <div className="dropdown">
              <button
                className="btn btn-outline-dark btn-sm dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-person-circle" />{' '}
                {customer.name.split(' ')[0]}
              </button>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <Link
                    className="dropdown-item"
                    to="/orders"
                  >
                    My orders
                  </Link>
                </li>

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      logout();
                      nav('/');
                    }}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : isAdmin ? (
            <Link
              className="btn btn-dark btn-sm"
              to="/admin"
            >
              Admin panel
            </Link>
          ) : (
            <Link
              className="btn btn-dark btn-sm"
              to="/login"
            >
              <i className="bi bi-box-arrow-in-right" /> Login
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="navbar-toggler"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.form className="nav-search-panel"
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              onSubmit={event => {
                event.preventDefault();
                nav(`/shop?q=${encodeURIComponent(searchText.trim())}`);
                setSearchOpen(false);
                setSearchText('');
              }}>
              <div className="input-group">
                <span className="input-group-text bg-white"><i className="bi bi-search" /></span>
                <input className="form-control" value={searchText}
                  onChange={event => setSearchText(event.target.value)}
                  placeholder="Search sports, casual, formal shoes..." autoFocus />
                <button className="btn btn-dark" type="submit">Search</button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Navigation Links */}
        <div
          className={`nav-collapse ${
            open ? 'open' : ''
          } navbar-collapse d-lg-flex`}
        >
          <ul className="navbar-nav mx-lg-auto">

            <li className="nav-item">
              <NavLink
                end
                className="nav-link"
                to="/"
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item"><NavLink className="nav-link" to="/shop">Shop All</NavLink></li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/#about"
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/#contact"
              >
                Contact
              </Link>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/orders"
              >
                My Orders
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

// ===============================
// FOOTER COMPONENT
// ===============================

function Footer() {
  return (
    <footer className="fw-footer mt-5 pt-5 pb-4">
      <div className="container">
        <div className="row gy-4">

          {/* Brand Information */}
          <div className="col-md-4">
            <h5 className="text-white">
              Step<span className="text-accent">Style</span>
            </h5>

            <p className="small">
              Comfortable, stylish shoes for every step.
              Frontend demo store.
            </p>
          </div>

          {/* Shop Links */}
          <div className="col-6 col-md-2">
            <h6 className="text-white">Shop</h6>

            <ul className="list-unstyled small">
              {[
                'Sports',
                'Casual',
                'Formal',
                'Sandals'
              ].map(category => (
                <li key={category}>
                  <Link to={`/shop?cat=${category}`}>
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Links */}
          <div className="col-6 col-md-3">
            <h6 className="text-white">Account</h6>

            <ul className="list-unstyled small">
              <li>
                <Link to="/login">
                  Login / Register
                </Link>
              </li>

              <li>
                <Link to="/orders">
                  My orders
                </Link>
              </li>

              <li>
                <Link to="/admin/login">
                  Admin login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="col-md-3">
            <h6 className="text-white">Contact</h6>

            <p className="small mb-0">
              support@footwear.demo
              <br />
              Mon–Sat, 9am–6pm
            </p>
          </div>

        </div>

        <hr className="border-secondary" />

        <p className="small text-center mb-0">
          © {new Date().getFullYear()} StepStyle.
          Demo project – no real payments.
        </p>
      </div>
    </footer>
  );
}

// ===============================
// CUSTOMER LAYOUT COMPONENT
// ===============================

export default function CustomerLayout() {
  const { pathname, hash } = useLocation();

  // Handle page scrolling and section navigation
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({
            behavior: 'smooth'
          });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <Navbar />

      <PageTransition key={pathname}>
        <Outlet />
      </PageTransition>

      <Footer />

      {/* Floating StepStyle AI Assistant */}
      <AIAssistant />
    </>
  );
}
