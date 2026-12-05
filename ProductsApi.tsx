import { useEffect, useState } from 'react';
import axios from 'axios';
import { normalizeProduct } from '../hooks/useProducts';

const STRAPI_URL = (import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');

interface ProductItem {
  id: string | number;
  name: string;
  price: number;
}

interface ProductsApiProps {
  refreshKey?: number;
}

export default function ProductsApi({ refreshKey = 0 }: ProductsApiProps) {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');

    const getProduct = async () => {
      const response = await axios.get(`${STRAPI_URL}/api/products`, {
        params: { populate: '*' },
      });
      const rows = response.data.data ?? [];
      const vegetableProducts = rows.map(normalizeProduct).filter((product) => String(product.category || '').trim().toLowerCase() === 'vegetables');
      if (mounted) setProducts(vegetableProducts);
    };

    getProduct()
      .catch((requestError) => {
        if (mounted) {
          const message = axios.isAxiosError(requestError)
            ? requestError.response?.data?.error?.message ?? requestError.message
            : 'تعذر تحميل المنتجات.';
          setError(message);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [refreshKey, retry]);

  if (loading) return <p role="status">Loading products...</p>;
  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => setRetry((current) => current + 1)}></button>
      </div>
    );
  }

  return (
    <div>
      {products.map((product) => (
        <article key={product.id}>
          <h2>{product.name}</h2>
          <p>${product.price}</p>
        </article>
      ))}
    </div>
  );
}
