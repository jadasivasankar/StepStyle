
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Reveal, stagger } from '../components/Motion.jsx';

const CATS = [
  ['Sports', '🏃'],
  ['Casual', '👟'],
  ['Formal', '👞'],
  ['Sandals', '🩴']
];

const PERKS = [
  ['bi-truck', 'Free delivery', 'On orders above ₹1,999'],
  ['bi-arrow-repeat', 'Easy cancellation', 'Cancel before it ships'],
  ['bi-shield-check', 'Genuine products', 'Quality checked brands']
];

/** Interactive 3D perspective tilt wrapper with spring physics and spotlight glare. */
function TiltCard3D({ children, className = '', maxTilt = 10, scale = 1.03 }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), springCfg);
  const glareX = useSpring(useTransform(mx, [-0.5, 0.5], [15, 85]), springCfg);
  const glareY = useSpring(useTransform(my, [-0.5, 0.5], [15, 85]), springCfg);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.28), transparent 62%)`
  );

  const handleMove = e => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-3d-wrap ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d'
            }
      }
      whileHover={reduceMotion ? undefined : { scale }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {children}
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="tilt-3d-glare"
          style={{ background: glareBg }}
        />
      )}
    </motion.div>
  );
}

export default function Home() {
  const { products } = useStore();
  const reduceMotion = useReducedMotion();

  const heroRef = useRef(null);
  const heroMx = useMotionValue(0);
  const heroMy = useMotionValue(0);
  const heroSpring = { stiffness: 180, damping: 24, mass: 0.8 };

  const heroRotateX = useSpring(useTransform(heroMy, [-0.5, 0.5], [4.5, -4.5]), heroSpring);
  const heroRotateY = useSpring(useTransform(heroMx, [-0.5, 0.5], [-5.5, 5.5]), heroSpring);
  const shoeShiftX = useSpring(useTransform(heroMx, [-0.5, 0.5], [-16, 16]), heroSpring);
  const shoeShiftY = useSpring(useTransform(heroMy, [-0.5, 0.5], [-12, 12]), heroSpring);
  const shoeExtraRotateY = useSpring(useTransform(heroMx, [-0.5, 0.5], [-14, 14]), heroSpring);
  const textShiftX = useSpring(useTransform(heroMx, [-0.5, 0.5], [8, -8]), heroSpring);
  const textShiftY = useSpring(useTransform(heroMy, [-0.5, 0.5], [6, -6]), heroSpring);

  const onHeroMove = e => {
    if (reduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroMx.set((e.clientX - rect.left) / rect.width - 0.5);
    heroMy.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onHeroLeave = () => {
    heroMx.set(0);
    heroMy.set(0);
  };

  return (
    <main className="container py-4">

      {/* HERO SECTION WITH 3D STAGE */}
      <div className="hero-3d-stage mb-5">
        <motion.section
          ref={heroRef}
          className="hero hero-3d p-4 p-md-5"
          onMouseMove={onHeroMove}
          onMouseLeave={onHeroLeave}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, rotateX: 8 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={
            reduceMotion
              ? undefined
              : {
                  rotateX: heroRotateX,
                  rotateY: heroRotateY,
                  transformStyle: 'preserve-3d'
                }
          }
        >
          <div className="hero-3d-grid" aria-hidden="true" />

          <div
            className="row align-items-center position-relative w-100"
            style={{ zIndex: 1, transformStyle: 'preserve-3d' }}
          >
            <motion.div
              className="col-md-7 hero-3d-copy"
              style={
                reduceMotion
                  ? undefined
                  : { x: textShiftX, y: textShiftY, transformStyle: 'preserve-3d' }
              }
            >
              <motion.span
                className="badge bg-warning text-dark mb-3"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                New season · Up to 30% off
              </motion.span>

              <motion.h1
                className="mb-3"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -40, rotateY: -10 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, rotateY: 0 }}
                transition={{
                  delay: 0.14,
                  duration: 0.65
                }}
              >
                Walk further.
                <br />
                Look <span className="text-accent">sharper.</span>
              </motion.h1>

              <motion.p
                className="lead text-white-50"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Men's sports, casual, formal and sandals — all in one place.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                style={{ display: 'inline-block' }}
              >
                <Link
                  to="/shop"
                  className="btn btn-accent btn-lg btn-arrow"
                >
                  Shop now <i className="bi bi-arrow-right" />
                </Link>
              </motion.div>
            </motion.div>

            <div className="col-md-5 d-none d-md-block hero-3d-visual">
              <motion.div
                className="hero-3d-parallax"
                style={
                  reduceMotion
                    ? undefined
                    : {
                        x: shoeShiftX,
                        y: shoeShiftY,
                        rotateY: shoeExtraRotateY,
                        transformStyle: 'preserve-3d'
                      }
                }
              >
                <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
                <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

                <motion.span
                  className="hero-3d-chip"
                  animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
                >
                  ✦ 3D EDITION
                </motion.span>

                <motion.div
                  className="shoe hero-shoe-3d"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.55,
                          rotateZ: -38,
                          rotateY: -28
                        }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          rotateZ: [-14, -9, -14],
                          rotateY: [-10, 10, -10],
                          rotateX: [4, -4, 4],
                          y: [0, -16, 0]
                        }
                  }
                  transition={{
                    opacity: { duration: 0.6 },
                    scale: { type: 'spring', stiffness: 160, damping: 16, delay: 0.2 },
                    y: { repeat: Infinity, duration: 3.8, ease: 'easeInOut', delay: 0.4 },
                    rotateZ: { repeat: Infinity, duration: 5.2, ease: 'easeInOut', delay: 0.4 },
                    rotateY: { repeat: Infinity, duration: 6.2, ease: 'easeInOut', delay: 0.4 },
                    rotateX: { repeat: Infinity, duration: 4.6, ease: 'easeInOut', delay: 0.4 }
                  }}
                >
                  <div className="hero-shoe-glow" aria-hidden="true" />
                  <img
                    className="hero-shoe-image"
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
                    alt="Featured red sports sneaker"
                    loading="eager"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </div>


      {/* SHOP BY CATEGORY */}
      <section className="mb-5">
        <Reveal>
          <h2 className="h4 mb-3">
            Shop by category
          </h2>
        </Reveal>

        <motion.div
          className="row g-3 cat-3d-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {CATS.map(([c, e]) => (
            <motion.div
              key={c}
              className="col-6 col-md-3"
              variants={{
                hidden: reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 36, rotateX: 24, scale: 0.94 },
                show: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                  transition: { type: 'spring', stiffness: 200, damping: 20 }
                }
              }}
            >
              <TiltCard3D maxTilt={12} scale={1.04} className="h-100 rounded-4">
                <Link
                  className="cat-tile cat-tile-3d h-100"
                  to={`/shop?cat=${c}`}
                >
                  <div className="emoji">{e}</div>
                  <strong>{c}</strong>
                </Link>
              </TiltCard3D>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mb-5">
        <Reveal className="d-flex justify-content-between align-items-end mb-3">
          <h2 className="h4 mb-0">Featured</h2>

          <Link
            to="/shop"
            className="text-accent text-decoration-none"
          >
            View all →
          </Link>
        </Reveal>

        <motion.div
          className="row g-3 featured-3d-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            margin: '-60px'
          }}
        >
          {products.slice(0, 8).map(p => (
            <ProductCard
              key={p.id}
              p={p}
            />
          ))}
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="about-section about-3d row align-items-center g-4 mb-5 py-4"
      >
        <div className="col-md-6">
          <Reveal>
            <span className="text-accent fw-semibold small text-uppercase">
              About StepStyle
            </span>

            <h2 className="h3 mt-2">
              Shoes made for every step of your day
            </h2>

            <p className="text-muted mb-0">
              StepStyle brings men's sports, casual, formal and sandals
              footwear together in one simple store. Explore comfortable
              styles, compare products and find the right pair for your
              everyday moments.
            </p>
          </Reveal>
        </div>

        <motion.div
          className="col-md-6 about-3d-stage"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 36, rotateY: -12 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotateY: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <TiltCard3D maxTilt={9} scale={1.02} className="rounded-4">
            <div className="about-panel about-panel-3d p-4 p-md-5 rounded-4">
              <div className="row g-3 text-center about-stats-row">

                <div className="col-4 about-stat-item">
                  <div className="about-stat">{products.length}+</div>
                  <small>Styles</small>
                </div>

                <div className="col-4 about-stat-item">
                  <div className="about-stat">5</div>
                  <small>Categories</small>
                </div>

                <div className="col-4 about-stat-item">
                  <div className="about-stat">100%</div>
                  <small>Demo store</small>
                </div>

              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <div className="contact-3d-stage mb-4">
        <motion.section
          className="contact-section contact-3d rounded-4 p-4 p-md-5"
          id="contact"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32, rotateX: 14 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          whileHover={reduceMotion ? undefined : { y: -4, rotateX: 1.5 }}
        >
          <div className="row align-items-center g-3">

            <div className="col-md-8">
              <span className="small text-uppercase fw-semibold">
                Need help?
              </span>

              <h2 className="h3 mt-2 mb-2">
                We're here to help you find your fit.
              </h2>

              <p className="mb-0">
                For store-related questions, contact our demo support team at
                support@footwear.demo.
              </p>
            </div>

            <div className="col-md-4 text-md-end">
              <motion.a
                className="btn btn-light btn-lg"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sivasanakrreddyjada@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={reduceMotion ? undefined : { scale: 1.05, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              >
                <i className="bi bi-envelope me-2" />
                Email us
              </motion.a>
            </div>

          </div>
        </motion.section>
      </div>

      {/* STORE BENEFITS */}
      <section className="row g-3 text-center perks-3d-grid">
        {PERKS.map(([i, t, d], n) => (
          <motion.div
            className="col-md-4"
            key={t}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 32, rotateY: -16 }
            }
            whileInView={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, rotateY: 0 }
            }
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.55,
              delay: n * 0.1,
              ease: 'easeOut'
            }}
          >
            <TiltCard3D maxTilt={10} scale={1.03} className="h-100 rounded-4">
              <div className="perk perk-3d p-4 bg-white rounded-4 border h-100">
                <i className={`bi ${i} fs-2 text-accent`} />

                <h6 className="mt-2">{t}</h6>

                <p className="small text-muted mb-0">
                  {d}
                </p>
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </section>

    </main>
  );
}
