
import { useState } from 'react';
import {
  Navigate,
  useLocation,
  useNavigate,
  Link
} from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';

export default function Login() {
  const {
    customer,
    login,
    register
  } = useStore();

  const nav = useNavigate();
  const from = useLocation().state?.from || '/';

  const [tab, setTab] = useState('login');

  const [v, setV] = useState({
    name: '',
    email: '',
    pass: ''
  });

  const [err, setErr] = useState('');

  const set = k => e =>
    setV({
      ...v,
      [k]: e.target.value
    });

  if (customer) {
    return <Navigate to={from} replace />;
  }

  const submit = e => {
    e.preventDefault();
    setErr('');

    if (tab === 'register') {
      if (
        !v.name.trim() ||
        !/^\S+@\S+\.\S+$/.test(v.email)
      ) {
        return setErr(
          'Enter a valid name and email.'
        );
      }

      if (v.pass.length < 6) {
        return setErr(
          'Password must be at least 6 characters.'
        );
      }

      const r = register(
        v.name,
        v.email,
        v.pass
      );

      if (r) {
        return setErr(r);
      }
    } else {
      const r = login(
        v.email,
        v.pass
      );

      if (r) {
        return setErr(r);
      }
    }

    nav(from, { replace: true });
  };

  const isRegister = tab === 'register';

  return (
    <main className="auth-page container-fluid px-3 px-lg-5 py-4 py-lg-5">

      <motion.section
        className={`auth-shell ${
          isRegister ? 'register-mode' : ''
        }`}
        initial={{
          opacity: 0,
          y: 28,
          rotateX: 7
        }}
        animate={{
          opacity: 1,
          y: 0,
          rotateX: 0
        }}
        transition={{
          duration: 0.7,
          ease: 'easeOut'
        }}
      >

        {/* LEFT VISUAL SECTION */}
        <div className="auth-visual">

          <div className="auth-orbit orbit-one" />
          <div className="auth-orbit orbit-two" />

          <span className="auth-floating-tag tag-top">
            ✦ NEW SEASON
          </span>

          <div className="auth-copy">
            <span className="auth-kicker">
              STEPSTYLE MEMBERS CLUB
            </span>

            <h1>
              {isRegister ? (
                <>
                  Your next
                  <br />
                  <em>great step</em>
                  <br />
                  starts here.
                </>
              ) : (
                <>
                  Every step
                  <br />
                  deserves a
                  <br />
                  <em>great style.</em>
                </>
              )}
            </h1>

            <p>
              {isRegister
                ? 'Create your account and discover footwear made for every version of you.'
                : 'Sign in to explore fresh drops, save your favourites and make every step count.'}
            </p>

            <div className="auth-perks">
              <span>✦ Curated styles</span>
              <span>✦ Easy returns</span>
              <span>✦ Member offers</span>
            </div>
          </div>

          <motion.div
            className="auth-shoe-stage"
            animate={{
              y: [0, -13, 0],
              rotateZ: [-5, -1, -5],
              rotateY: [-8, 8, -8]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <div className="auth-shoe-glow" />

            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85"
              alt="Featured red and white sneaker"
            />
          </motion.div>

          <div className="auth-floating-tag tag-bottom">
            WALK YOUR WAY
          </div>

          <div className="auth-visual-foot">
            STYLE THAT MOVES WITH YOU
            <span>● ● ●</span>
          </div>

        </div>

        {/* RIGHT LOGIN FORM */}
        <div className="auth-form-side">
          <div className="auth-form-inner">

            <Link to="/" className="auth-back">
              ← Back to store
            </Link>

            <div className="auth-brand-mark">
              <span className="brand-mark-icon">
                S
              </span>

              <span>
                Step<span>Style</span>
              </span>
            </div>

            <div className="auth-heading">
              <span className="auth-kicker">
                {isRegister
                  ? 'JOIN THE COMMUNITY'
                  : 'WELCOME BACK'}
              </span>

              <h2>
                {isRegister
                  ? 'Create account'
                  : 'Sign in'}
              </h2>

              <p>
                {isRegister
                  ? 'A better shopping experience is one step away.'
                  : 'Good to see you again. Let’s find your next pair.'}
              </p>
            </div>

            {/* LOGIN / REGISTER TABS */}
            <div
              className="auth-switch"
              role="tablist"
              aria-label="Login or register"
            >
              {['login', 'register'].map(t => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  className={tab === t ? 'active' : ''}
                  onClick={() => {
                    setTab(t);
                    setErr('');
                  }}
                >
                  {tab === t && (
                    <motion.span
                      layoutId="auth-tab-pill"
                      className="auth-switch-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 30
                      }}
                    />
                  )}

                  <span>
                    {t === 'login'
                      ? 'Sign in'
                      : 'Create account'}
                  </span>
                </button>
              ))}
            </div>

            {/* AUTHENTICATION FORM */}
            <form
              onSubmit={submit}
              noValidate
              className="auth-form"
            >
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.div
                  key={tab}
                  initial={{
                    opacity: 0,
                    rotateY: isRegister ? 12 : -12,
                    x: isRegister ? 18 : -18
                  }}
                  animate={{
                    opacity: 1,
                    rotateY: 0,
                    x: 0
                  }}
                  exit={{
                    opacity: 0,
                    rotateY: isRegister ? -10 : 10,
                    x: isRegister ? -14 : 14
                  }}
                  transition={{ duration: 0.32 }}
                  style={{
                    transformOrigin: 'center'
                  }}
                >

                  {/* NAME FIELD */}
                  {isRegister && (
                    <div className="auth-field">
                      <label htmlFor="auth-name">
                        Full name
                      </label>

                      <input
                        id="auth-name"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={v.name}
                        onChange={set('name')}
                        required
                      />
                    </div>
                  )}

                  {/* EMAIL FIELD */}
                  <div className="auth-field">
                    <label htmlFor="auth-email">
                      Email address
                    </label>

                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={v.email}
                      onChange={set('email')}
                      required
                    />
                  </div>

                  {/* PASSWORD FIELD */}
                  <div className="auth-field">
                    <label htmlFor="auth-password">
                      Password
                    </label>

                    <input
                      id="auth-password"
                      type="password"
                      autoComplete={
                        isRegister
                          ? 'new-password'
                          : 'current-password'
                      }
                      placeholder={
                        isRegister
                          ? 'At least 6 characters'
                          : 'Enter your password'
                      }
                      value={v.pass}
                      onChange={set('pass')}
                      required
                      minLength={6}
                    />
                  </div>

                </motion.div>
              </AnimatePresence>

              {/* ERROR MESSAGE */}
              <AnimatePresence>
                {err && (
                  <motion.div
                    className="auth-error"
                    initial={{
                      opacity: 0,
                      y: -6
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{ opacity: 0 }}
                  >
                    {err}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SUBMIT BUTTON */}
              <motion.button
                whileHover={{
                  y: -2,
                  boxShadow: '0 15px 28px rgba(105,35,166,.25)'
                }}
                whileTap={{ scale: 0.98 }}
                className="auth-submit"
                type="submit"
              >
                {isRegister
                  ? 'Create my account'
                  : 'Sign in to StepStyle'}

                <span>→</span>
              </motion.button>

            </form>

            <p className="auth-terms">
              By continuing, you agree to our{' '}
              <a href="#terms">Terms</a> and{' '}
              <a href="#privacy">Privacy Policy</a>.
            </p>

            <div className="auth-admin-link">
              Shopping as an admin?{' '}
              <Link to="/admin/login">
                Admin login
              </Link>
            </div>

          </div>
        </div>

      </motion.section>
    </main>
  );
}
