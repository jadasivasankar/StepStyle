
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useStore,
  productImg,
  money
} from '../context/StoreContext.jsx';

const EMPTY = {
  name: '',
  brand: '',
  category: 'Sports',
  price: '',
  stock: '',
  sizes: '6,7,8,9,10',
  desc: '',
  image: ''
};

function ProductModal({ initial, onClose, onSave }) {
  const [f, setF] = useState(initial);
  const [bad, setBad] = useState(false);

  const set = key => e => {
    setF({ ...f, [key]: e.target.value });
  };

  // Resize uploaded images to reduce localStorage usage
  const pickImage = e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const scale = Math.min(
          1,
          600 / Math.max(img.width, img.height)
        );

        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(
          img,
          0,
          0,
          canvas.width,
          canvas.height
        );

        setF(current => ({
          ...current,
          image: canvas.toDataURL('image/jpeg', 0.75)
        }));
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  };

  const submit = e => {
    e.preventDefault();

    const sizes = String(f.sizes)
      .split(',')
      .map(size => parseInt(size.trim(), 10))
      .filter(size => size > 0);

    if (
      !f.name.trim() ||
      !f.brand.trim() ||
      !(Number(f.price) > 0) ||
      f.stock === '' ||
      Number(f.stock) < 0 ||
      !sizes.length
    ) {
      setBad(true);
      return;
    }

    onSave({
      ...f,
      name: f.name.trim(),
      brand: f.brand.trim(),
      price: Number(f.price),
      stock: Number(f.stock),
      sizes
    });
  };

  const invalid = condition =>
    bad && condition ? 'is-invalid' : '';

  return (
    <>
      <motion.div
        className="modal-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.form
        className="modal-box"
        onSubmit={submit}
        noValidate
        initial={{
          opacity: 0,
          y: 50,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }}
        exit={{
          opacity: 0,
          y: 30,
          scale: 0.95
        }}
      >
        <div className="d-flex justify-content-between mb-3">
          <h5 className="mb-0">
            {f.id ? 'Edit product' : 'Add product'}
          </h5>

          <button
            type="button"
            className="btn-close"
            onClick={onClose}
          />
        </div>

        <div className="row g-3">
          <div className="col-md-8">
            <label className="form-label">Name</label>
            <input
              className={`form-control ${invalid(!f.name.trim())}`}
              value={f.name}
              onChange={set('name')}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Brand</label>
            <input
              className={`form-control ${invalid(!f.brand.trim())}`}
              value={f.brand}
              onChange={set('brand')}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={f.category}
              onChange={set('category')}
            >
              {[
                'Sports',
                'Casual',
                'Formal',
                'Sandals'
              ].map(category => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label">Price (₹)</label>
            <input
              type="number"
              min="1"
              className={`form-control ${invalid(
                !(Number(f.price) > 0)
              )}`}
              value={f.price}
              onChange={set('price')}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Stock</label>
            <input
              type="number"
              min="0"
              className={`form-control ${invalid(
                f.stock === '' || Number(f.stock) < 0
              )}`}
              value={f.stock}
              onChange={set('stock')}
            />
          </div>

          <div className="col-12">
            <label className="form-label">
              Sizes (UK, comma separated)
            </label>
            <input
              className="form-control"
              value={
                Array.isArray(f.sizes)
                  ? f.sizes.join(',')
                  : f.sizes
              }
              onChange={set('sizes')}
            />
          </div>

          <div className="col-12">
            <label className="form-label">Description</label>
            <textarea
              rows="2"
              className="form-control"
              value={f.desc}
              onChange={set('desc')}
            />
          </div>

          <div className="col-md-8">
            <label className="form-label">
              Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={pickImage}
            />
          </div>

          <div className="col-md-4">
            {f.image && (
              <img
                src={f.image}
                className="img-fluid rounded"
                alt="Product preview"
              />
            )}
          </div>
        </div>

        <div className="text-end mt-3">
          <button
            type="button"
            className="btn btn-light me-2"
            onClick={onClose}
          >
            Cancel
          </button>

          <button className="btn btn-dark" type="submit">
            Save
          </button>
        </div>
      </motion.form>
    </>
  );
}

export default function AdminProducts() {
  const {
    products,
    saveProduct,
    deleteProduct,
    toast
  } = useStore();

  const [q, setQ] = useState('');
  const [modal, setModal] = useState(null);

  const list = products.filter(product =>
    (
      product.name +
      product.brand +
      product.category
    )
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  const save = data => {
    saveProduct(data);
    setModal(null);

    toast(
      data.id ? 'Product updated' : 'Product added',
      'success'
    );
  };

  const del = product => {
    if (window.confirm(`Delete "${product.name}"?`)) {
      deleteProduct(product.id);
      toast('Product deleted');
    }
  };

  return (
    <>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <input
          className="form-control"
          style={{ maxWidth: 320 }}
          placeholder="Search products"
          value={q}
          onChange={e => setQ(e.target.value)}
        />

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="btn btn-accent ms-auto"
          onClick={() => setModal({ ...EMPTY })}
        >
          <i className="bi bi-plus-lg" /> Add product
        </motion.button>
      </div>

      <div className="stat-card p-0">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th />
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence initial={false}>
                {list.map(product => (
                  <motion.tr
                    key={product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                      opacity: 0,
                      x: 60
                    }}
                  >
                    <td>
                      <img
                        className="thumb"
                        src={productImg(product)}
                        alt={product.name}
                        onError={e => {
                          if (!e.currentTarget.dataset.fallback) {
                            e.currentTarget.dataset.fallback = '1';
                            e.currentTarget.src = productImg({
                              ...product,
                              image: ''
                            });
                          }
                        }}
                      />
                    </td>

                    <td>
                      <strong>{product.name}</strong>
                      <div className="small text-muted">
                        {product.brand}
                      </div>
                    </td>

                    <td>{product.category}</td>

                    <td>{money(product.price)}</td>

                    <td>
                      <span
                        className={`badge ${
                          product.stock === 0
                            ? 'bg-danger'
                            : product.stock <= 5
                              ? 'bg-warning text-dark'
                              : 'bg-success'
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td className="text-end text-nowrap">
                      <button
                        className="btn btn-sm btn-outline-dark me-1"
                        onClick={() => setModal(product)}
                      >
                        <i className="bi bi-pencil" />
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => del(product)}
                      >
                        <i className="bi bi-trash" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {!list.length && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center text-muted py-4"
                  >
                    No products
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <ProductModal
            key={modal.id || 'new'}
            initial={modal}
            onClose={() => setModal(null)}
            onSave={save}
          />
        )}
      </AnimatePresence>
    </>
  );
}
