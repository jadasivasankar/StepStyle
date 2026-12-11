import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { stagger } from '../components/Motion.jsx';

const categoryLabel = category => category;

export default function Shop() {
  const { products } = useStore();
  const [params] = useSearchParams();
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    setCategory('');
  }, [params]);

  // Show category filters immediately; the Shop page is not gender-based.
  const categories = useMemo(() => {
    const values = [...new Set(products.map(product => categoryLabel(product.category)).filter(Boolean))];
    const preferredOrder = ['Sports', 'Casual', 'Formal', 'Sandals', 'Loafers', 'Heels', 'Flats'];
    return values.sort((a, b) => {
      const ai = preferredOrder.findIndex(value => value.toLowerCase() === a.toLowerCase());
      const bi = preferredOrder.findIndex(value => value.toLowerCase() === b.toLowerCase());
      return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi) || a.localeCompare(b);
    });
  }, [products]);

  const list = useMemo(() => {
    let result = products.filter(product => {
      const [minPrice, maxPrice] = price
        ? price.split('-').map(Number)
        : [0, Infinity];
      const productCategory = categoryLabel(product.category);
      return (
        (!category || productCategory === category) &&
        Number(product.price) >= minPrice &&
        Number(product.price) < maxPrice
      );
    });

    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [products, category, price, sort]);

  return (
    <main className="container py-4">
      <section className="collection-heading mb-4">
        <h1 className="fw-bold">Shop footwear</h1>
        <p className="text-muted mb-0">
          Explore footwear by category — sports, casual, formal and more.
        </p>
        <div className="d-flex flex-wrap gap-2 mt-3" aria-label="Footwear categories">
          <button
            type="button"
            className={`btn ${!category ? 'btn-dark' : 'btn-outline-secondary'}`}
            onClick={() => setCategory('')}
          >All Categories</button>
          {categories.map(value => (
            <button
              type="button"
              key={value}
              className={`btn ${category === value ? 'btn-dark' : 'btn-outline-secondary'}`}
              onClick={() => setCategory(current => current === value ? '' : value)}
            >{value}</button>
          ))}
        </div>
      </section>

      <div className="row g-2 align-items-center mb-3">
        <div className="col-6 col-md-3">
          <select className="form-select" value={price} onChange={event => setPrice(event.target.value)}>
            <option value="">Any price</option>
            <option value="0-1500">Under ₹1,500</option>
            <option value="1500-3000">₹1,500 – ₹3,000</option>
            <option value="3000-99999">Above ₹3,000</option>
          </select>
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" value={sort} onChange={event => setSort(event.target.value)}>
            <option value="">Sort: Featured</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      <p className="text-muted small">
        {list.length} product{list.length === 1 ? '' : 's'}
        {' in Shop'}
        {category ? ` · ${category}` : ''}
      </p>

      <motion.div
        className="row g-3"
        variants={stagger}
        initial="hidden"
        animate="show"
        key={category || 'all'}
      >
        <AnimatePresence mode="popLayout">
          {list.map(product => (
            <ProductCard key={product.id} p={product} />
          ))}
        </AnimatePresence>
      </motion.div>

      {!list.length && (
        <motion.div className="text-center py-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="display-3">🔍</div>
          <h5>No footwear found</h5>
          <p className="text-muted">Try another category or price range.</p>
        </motion.div>
      )}
    </main>
  );
}
