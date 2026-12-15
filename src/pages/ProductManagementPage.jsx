import { useState } from 'react';
import { useStore } from '../context/StoreContext';

const blankProduct = { name: '', description: '', price: '', image: '', category: '' };

export default function ProductManagementPage() {
  const { products, createProduct, updateProduct, deleteProduct } = useStore();
  const [form, setForm] = useState(blankProduct);
  const [editingId, setEditingId] = useState(null);

  const reset = () => {
    setForm(blankProduct);
    setEditingId(null);
  };

  const submit = (event) => {
    event.preventDefault();
    const product = { ...form, name: form.name.trim(), description: form.description.trim(), price: Number(form.price), image: form.image.trim(), category: form.category.trim() };
    if (editingId === null) createProduct(product);
    else updateProduct(editingId, product);
    reset();
  };

  const edit = (product) => {
    setEditingId(product.id);
    setForm({ name: product.name, description: product.description, price: String(product.price), image: product.image, category: product.category });
  };

  return (
    <main className="content-page management-page">
      <h1>Product Management</h1>
      <p>Changes are stored in this browser using local storage. This management page is separate from the customer shopping flow.</p>
      <section className="management-form-section">
        <h2>{editingId === null ? 'Add a product' : 'Edit product'}</h2>
        <form className="management-form" onSubmit={submit}>
          <label>Product name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label>Description<textarea required rows="3" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <label>Price (₹)<input type="number" min="0" step="1" required value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label>
          <label>Image URL or path<input type="text" required value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="/images/product.jpeg" /></label>
          <label>Category<input required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} /></label>
          <div className="form-actions">
            <button type="submit" className="submit-btn">{editingId === null ? 'Create Product' : 'Save Changes'}</button>
            {editingId !== null && <button type="button" className="retry-btn" onClick={reset}>Cancel</button>}
          </div>
        </form>
      </section>
      <section className="managed-products">
        <h2>Products ({products.length})</h2>
        {products.length ? products.map((product) => (
          <article className="managed-product" key={product.id}>
            <img src={product.image} alt="" />
            <div><h3>{product.name}</h3><p>{product.category} · ₹{product.price}</p></div>
            <div className="managed-product-actions">
              <button type="button" className="retry-btn" onClick={() => edit(product)}>Edit</button>
              <button type="button" className="delete-btn" onClick={() => {
                if (window.confirm(`Delete "${product.name}"?`)) {
                  deleteProduct(product.id);
                  if (editingId === product.id) reset();
                }
              }}>Delete</button>
            </div>
          </article>
        )) : <p className="empty-state">No products yet. Add one using the form above.</p>}
      </section>
    </main>
  );
}
