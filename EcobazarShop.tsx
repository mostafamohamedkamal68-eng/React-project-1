import { useState } from 'react';
import Addapi from './Addapi';
import Updateapi from './Updateapi';
import Deleteapi from './Deleteapi';
import { useZustand } from './zustand';

const healthyTags = ['Healthy', 'Vegetarian'];
const lowFatTags = ['Healthy', 'Low fat', 'Vegetarian'];
const vitaminTags = [...lowFatTags, 'Vitamins'];
const tags = ['Healthy', 'Low fat', 'Vegetarian', 'Vitamins'];
const categories = ['Vegetables'];
const localProductsStorageKey = 'ecobazar.local-products.v1';
const fallbackProducts = [
  { id: 18, name: 'Big Potatoes', emoji: '🥔', rating: 4.5, tags: [...healthyTags, 'Dinner'], stock: true },
  { id: 17, name: 'Chinese Cabbage', emoji: '🥬', rating: 4.8, tags: vitaminTags, stock: true },
  { id: 16, name: 'Ladies Finger', emoji: '🌽', rating: 4.3, tags: lowFatTags, stock: false },
  { id: 15, name: 'Eggplant', emoji: '🍆', rating: 4.2, tags: lowFatTags, stock: true },
  { id: 14, name: 'Fresh Cauliflower', emoji: '🥦', rating: 4.6, tags: vitaminTags, stock: true },
  { id: 12, name: 'Green Capsicum', emoji: '🫑', rating: 4.1, tags: [...healthyTags, 'Vitamins'], stock: true },
  { id: 11, name: 'Green Chili', emoji: '🌶️', rating: 4.4, tags: lowFatTags, stock: true },
  { id: 10, name: 'Green Cucumber', emoji: '🥒', rating: 4.1, tags: lowFatTags, stock: true },
  { id: 9, name: 'Green Lettuce', emoji: '🥬', rating: 4.3, tags: vitaminTags, stock: true },
  { id: 8, name: 'Red Capsicum', oldPrice: 20.99, emoji: '🫑', rating: 4.7, tags: [...healthyTags, 'Vitamins'], stock: true },
  { id: 7, name: 'Red Chili', emoji: '🌶️', rating: 4.2, tags: lowFatTags, stock: true },
  { id: 6, name: 'Red Tomato', emoji: '🍅', rating: 4.8, tags: vitaminTags, stock: true },
].map((product) => ({ category: 'Vegetables', price: 14.99, sale: Boolean(product.oldPrice), ...product }));

function isVegetable(product) {
  return String(product.category || '').trim().toLowerCase() === 'vegetables';
}

function loadLocalProducts() {
  try {
    const savedProducts = JSON.parse(window.localStorage.getItem(localProductsStorageKey));
    return Array.isArray(savedProducts) ? savedProducts.filter(isVegetable) : null;
  } catch {
    return null;
  }
}

function Stars({ rating }) {
  const filledStars = Math.round(rating);
  const emptyStars = 5 - filledStars;

  return (
    <span className="eco-product-stars" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(filledStars)}
      <span>{'★'.repeat(emptyStars)}</span>
    </span>
  );
}

function Heart({ filled }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={filled ? 'is-filled' : ''}>
      <path d="M20.4 8.7c0 4.2-8.4 10.2-8.4 10.2S3.6 12.9 3.6 8.7a4.4 4.4 0 0 1 8.4-1.8 4.4 4.4 0 0 1 8.4 1.8Z" />
    </svg>
  );
}

export default function EcobazarShop({
  products: apiProducts = [],
  productsError = '',
  productsLoaded = false,
  onClearSearch = () => {},
  onAddToCart = (_product: any) => {},
  cartItems = [],
  cartOpen = false,
  onCartClick = () => {},
  onRemoveFromCart = (_productId: string | number) => {},
}) {
  const searchQuery = useZustand((state) => state.searchQuery);
  const favoritesOnly = useZustand((state) => state.favoritesOnly);
  const [filters, setFilters] = useState({ category: 'Vegetables', maxPrice: null, rating: 0, tags: [], sort: 'latest' });
  const [filtersOpen, setFiltersOpen] = useState(true);
  const favorites = useZustand((state) => state.favorites);
  const toggleFavorite = useZustand((state) => state.toggleFavorite);
  const [localProducts, setLocalProducts] = useState(loadLocalProducts);

  // استخدم منتجات Strapi عند توفرها، وإلا اعرض القائمة البديلة.
  const serverProducts = apiProducts.length || productsLoaded ? apiProducts : fallbackProducts;
  const products = (localProducts ?? serverProducts).filter(isVegetable);
  const maxAvailablePrice = Math.max(25, ...products.map((product) => Number(product.price) || 0));
  const activeMaxPrice = filters.maxPrice === null
    ? maxAvailablePrice
    : Math.min(filters.maxPrice, maxAvailablePrice);

  function changeFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function updateLocalProducts(update) {
    const currentProducts = localProducts ?? serverProducts.filter(isVegetable);
    const nextProducts = update(currentProducts);
    setLocalProducts(nextProducts);

    try {
      window.localStorage.setItem(localProductsStorageKey, JSON.stringify(nextProducts));
    } catch {
      // يظل المتجر قابلًا للاستخدام حتى لو كان التخزين المحلي غير متاح.
    }
  }

  function createLocalProduct({ name, price }) {
    const id = `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    updateLocalProducts((current) => [
      { id, name, price, category: 'Vegetables', rating: 5, emoji: '🥬', tags: [], stock: true },
      ...current,
    ]);
  }

  function updateLocalProduct(productId, updates) {
    updateLocalProducts((current) => current.map((product) => (
      product.id === productId ? { ...product, ...updates } : product
    )));
  }

  function deleteLocalProduct(productId) {
    updateLocalProducts((current) => current.filter((product) => product.id !== productId));
  }

  const discountedProducts = products.filter((product) => product.sale || product.oldPrice);
  const saleProducts = (discountedProducts.length ? discountedProducts : products).slice(0, 3);
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleProducts = products
    .filter((product) => {
      const matchesPrice = product.price <= activeMaxPrice;
      const matchesRating = product.rating >= filters.rating;
      const matchesTags = filters.tags.every((tag) => product.tags.includes(tag));
      const searchableText = `${product.name} ${product.category} ${product.tags.join(' ')}`.toLowerCase();
      const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);
      const matchesFavorites = !favoritesOnly || favorites.includes(product.id);

      return matchesPrice && matchesRating && matchesTags && matchesSearch && matchesFavorites;
    });

  const sortProducts = {
    latest: (a, b) => Number(b.id) - Number(a.id),
    'price-low': (a, b) => a.price - b.price,
    'price-high': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
  };
  visibleProducts.sort(sortProducts[filters.sort]);

  function toggleTag(tag) {
    changeFilter('tags', filters.tags.includes(tag)
      ? filters.tags.filter((item) => item !== tag)
      : [...filters.tags, tag]);
  }

  function clearFilters() {
    setFilters({ category: 'Vegetables', maxPrice: null, rating: 0, tags: [], sort: 'latest' });
    onClearSearch();
  }

  return (
    <main className="eco-shop" id="shop">
      <div className="eco-shop-toolbar">
        <button className="eco-filter-button" type="button" onClick={() => setFiltersOpen(open => !open)}>
          Filter <span aria-hidden="true">☷</span>
        </button>
        <label className="eco-sort">Sort by:
          <select value={filters.sort} onChange={event => changeFilter('sort', event.target.value)}>
            <option value="latest">Latest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </label>
        <p className="eco-result-count"><strong>{visibleProducts.length}</strong> Results Found</p>
        <button className="eco-cart-count-label" type="button" onClick={onCartClick}>
          Cart: {cartItems.reduce((count, item) => count + item.quantity, 0)}
        </button>
      </div>
      {normalizedSearch && <p className="eco-search-status">Search results for “{searchQuery.trim()}”</p>}
      {favoritesOnly && <p className="eco-search-status">Showing your favorites</p>}
      {cartOpen && <section className="eco-cart-summary" id="cart-summary" aria-label="Shopping cart">
        <h2>Your cart</h2>
        {cartItems.length === 0 ? <p>Your cart is empty.</p> : <>
          {cartItems.map(item => <div className="eco-cart-row" key={item.id}>
            <span>{item.name} × {item.quantity}<small>${item.price.toFixed(2)} each</small></span>
            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            <button type="button" onClick={() => onRemoveFromCart(item.id)}>Remove one</button>
          </div>)}
          <strong>Subtotal: ${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}</strong>
        </>}
      </section>}
       <div className={`eco-shop-layout${filtersOpen ? '' : ' filters-hidden'}`}>
        {filtersOpen && <aside className="eco-shop-sidebar">
          <section className="eco-filter-group">
            <div className="eco-filter-title"><h2>All Categories</h2><span>⌃</span></div>
            {categories.map(item => <label className="eco-category-option" key={item}>
              <input type="radio" name="category" checked={filters.category === item} onChange={() => changeFilter('category', item)} />
              <span>{item}</span><small>({products.filter(product => product.category === item).length})</small>
            </label>)}
          </section>

          <section className="eco-filter-group">
            <div className="eco-filter-title"><h2>Price</h2><span>⌃</span></div>
            <input className="eco-price-slider" type="range" min="1" max={maxAvailablePrice} step="0.5" value={activeMaxPrice} onChange={event => changeFilter('maxPrice', Number(event.target.value))} aria-label="Maximum price" />
            <p className="eco-price-range">Price: <strong>$1.00 — ${activeMaxPrice.toFixed(2)}</strong></p>
          </section>

          <section className="eco-filter-group">
            <div className="eco-filter-title"><h2>Rating</h2><span>⌃</span></div>
            {[0, 4, 3, 2, 1].map(rating => <label className="eco-rating-option" key={rating}>
              <input type="radio" name="rating" checked={filters.rating === rating} onChange={() => changeFilter('rating', rating)} />
              <Stars rating={rating || 5} /><span>{rating === 0 ? 'All ratings' : `${rating}.0 & up`}</span>
            </label>)}
               </section>

          <section className="eco-filter-group eco-tag-filter">
            <div className="eco-filter-title"><h2>Popular Tag</h2><span>⌃</span></div>
            <div className="eco-tag-list">{tags.map(tag => <button type="button" key={tag} className={filters.tags.includes(tag) ? 'selected' : ''} onClick={() => toggleTag(tag)}>{tag}</button>)}</div>
          </section>

          <section className="eco-sale-box">
            <div><strong>79%</strong> Discount<p>on your first order</p><button type="button" onClick={clearFilters}>Shop Now →</button></div>
            <span aria-hidden="true">🫑🧅</span>
          </section>

          <section className="eco-sale-products">
            <h2>Sale Products</h2>
            {saleProducts.map(product => <button type="button" className="eco-sale-item" key={product.id} aria-label={`Add ${product.name} to cart`} onClick={() => onAddToCart(product)}>
              <span className="eco-sale-emoji">{product.imageUrl ? <img src={product.imageUrl} alt="" /> : product.emoji}</span>
              <span className="eco-sale-details"><span className="eco-sale-name">{product.name}</span><span className="eco-sale-price"><strong>${product.price.toFixed(2)}</strong> <del>${(product.oldPrice || product.price + 5).toFixed(2)}</del></span><Stars rating={product.rating} /></span>
            </button>)}
          </section>
        </aside>}
         <section className="eco-products" aria-label="Products">
          <div className="eco-product-adminbar">
            <Addapi onCreateLocal={createLocalProduct} />
            {!productsLoaded && <p className="eco-product-admin-status">{productsError ? 'Strapi is not connected; changes will stay in this browser.' : 'Loading products from Strapi…'}</p>}
          </div>
          {productsError && <p className="eco-api-error" role="status">تعذّر تحميل منتجات Strapi؛ يتم عرض المنتجات الافتراضية مؤقتًا.</p>}
          {productsError && <p className="eco-product-local-note" role="status">Changes are saved in this browser while Strapi is unavailable.</p>}
          {visibleProducts.length === 0 ? <div className="eco-empty-state"><span>🥬</span><h2>No products found</h2><p>Try changing your filters.</p><button type="button" onClick={clearFilters}>Clear filters</button></div> : <div className="eco-product-grid">
            {visibleProducts.map(product => <article className="eco-product-card eco-product-card--admin-visible" key={product.id}>
              {product.sale && <span className="eco-sale-badge">Sale 50%</span>}
              {!product.stock && <span className="eco-stock-badge">Out of Stock</span>}
              <div className="eco-product-admin-actions" aria-label={`Manage ${product.name}`}>
                <Updateapi product={product} onUpdateLocal={updateLocalProduct} />
                <Deleteapi product={product} onDeleteLocal={deleteLocalProduct} />
              </div>
              <button type="button" className={`eco-favorite${favorites.includes(product.id) ? ' active' : ''}`} aria-label={favorites.includes(product.id) ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={favorites.includes(product.id)} onClick={() => toggleFavorite(product.id)}><Heart filled={favorites.includes(product.id)} /></button>
              <button type="button" className="eco-product-select" aria-label={`Add ${product.name} to cart`} disabled={!product.stock} onClick={() => onAddToCart(product)}>
                <span className="eco-product-art" aria-hidden="true">{product.imageUrl ? <img className="eco-product-image" src={product.imageUrl} alt="" /> : product.emoji}</span>
                <span className="eco-product-info">
                  <span className="eco-product-name">{product.name}</span>
                  <span className="eco-product-price"><strong>${product.price.toFixed(2)}</strong>{product.oldPrice && <del>${product.oldPrice.toFixed(2)}</del>}</span>
                  <Stars rating={product.rating} />
                </span>
              </button>
              <button type="button" className={`eco-add-cart${!product.stock ? ' disabled' : ''}`} aria-label={`Add ${product.name} to cart`} disabled={!product.stock} onClick={() => onAddToCart(product)}>{product.stock ? '+' : '▱'}</button>
            </article>)}
          </div>}
        </section>
      </div>
    </main>
  );
}
