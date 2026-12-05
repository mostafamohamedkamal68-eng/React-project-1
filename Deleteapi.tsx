import { useState } from 'react';
import { createPortal } from 'react-dom';

interface ProductToDelete { id: string | number; name: string; }
interface DeleteapiProps {
  product: ProductToDelete;
  onDeleteLocal?: (productId: ProductToDelete['id']) => void;
}

export default function Deleteapi({ product, onDeleteLocal = () => {} }: DeleteapiProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function deleteProduct() {
    if (!product || loading) return;

    setError('');
    setLoading(true);
    try {
      onDeleteLocal(product.id);
      setOpen(false);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  if (!product) return null;

  return (
    <>
      <button className="eco-product-admin-button eco-product-admin-button--danger" type="button" onClick={() => { setError(''); setOpen(true); }} aria-label={`Delete ${product.name}`} title={`Delete ${product.name}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5M14 11v5" /></svg>
      </button>
      {error && !open && <span className="eco-product-admin-error" role="alert">{error}</span>}
      {open && createPortal(
        <div className="eco-product-modal-backdrop" onClick={event => { if (event.target === event.currentTarget) setOpen(false); }} onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
          <section className="eco-product-modal" role="dialog" aria-modal="true" aria-labelledby={`eco-delete-product-title-${product.id}`}>
            <button className="eco-product-modal-close" type="button" onClick={() => setOpen(false)} aria-label="Close">×</button>
            <h2 id={`eco-delete-product-title-${product.id}`}>Delete {product.name}?</h2>
            <p className="eco-product-delete-copy">This removes the product from this browser's saved catalog.</p>
            <>
                {error && <p className="eco-api-error" role="alert">{error}</p>}
                <div className="eco-product-modal-actions">
                  <button className="eco-product-modal-cancel" type="button" onClick={() => setOpen(false)} disabled={loading}>Cancel</button>
                  <button className="eco-product-delete-confirm" type="button" onClick={deleteProduct} disabled={loading}>{loading ? 'Deleting…' : 'Delete product'}</button>
                </div>
            </>
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
