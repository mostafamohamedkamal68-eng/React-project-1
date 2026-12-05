import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import EcobazarBreadcrumb from '../EcobazarBreadcrumb';
import EcobazarHeader from '../EcobazarHeader';
import EcobazarNav from '../EcobazarNav';
import EcobazarShop from '../EcobazarShop';
import ProductsApi from '../ProductsApi';
import EcobazarFooter from '../EcobazarFooter';
import { selectCartCount, selectCartTotal, useZustand } from '../zustand';
import { useProducts } from '../../hooks/useProducts';

export default function AppRoutes() {
  const location = useLocation();
  const favorites = useZustand((state) => state.favorites);
  const favoritesOnly = useZustand((state) => state.favoritesOnly);
  const setSearchQuery = useZustand((state) => state.setSearchQuery);
  const toggleFavorites = useZustand((state) => state.toggleFavoritesOnly);
  const cartItems = useZustand((state) => state.cartItems);
  const cartOpen = useZustand((state) => state.cartOpen);
  const cartCount = useZustand(selectCartCount);
  const cartTotal = useZustand(selectCartTotal);
  const toggleCart = useZustand((state) => state.toggleCart);
  const addToCart = useZustand((state) => state.addToCart);
  const removeFromCart = useZustand((state) => state.removeFromCart);
  const isProductsPage = location.pathname === '/products';
  const { products, error: productsError, loading: productsLoading } = useProducts(0, !isProductsPage);

  const header = (
    <EcobazarHeader
      cartTotal={`$${cartTotal.toFixed(2)}`}
      cartCount={cartCount}
      favoritesCount={favorites.length}
      favoritesActive={favoritesOnly}
      onSearch={setSearchQuery}
      onFavoritesClick={toggleFavorites}
      onCartClick={toggleCart}
    />
  );
  const navigation = <EcobazarNav />;
  const breadcrumb = <EcobazarBreadcrumb />;
  const shop = (
    <EcobazarShop
      products={products}
      productsError={productsError}
      productsLoaded={!productsLoading && !productsError}
      onClearSearch={() => setSearchQuery('')}
      onAddToCart={addToCart}
      cartItems={cartItems}
      cartOpen={cartOpen}
      onCartClick={toggleCart}
      onRemoveFromCart={removeFromCart}
    />
  );
  const shopPage = <>{header}{navigation}{breadcrumb}{shop}<EcobazarFooter /></>;

  return (
    <Routes>
      <Route path="/" element={shopPage} />
      <Route path="/shop" element={shopPage} />
      <Route path="/nav" element={navigation} />
      <Route path="/breadcrumb" element={breadcrumb} />
      <Route path="/header" element={header} />
      <Route path="/products" element={<ProductsApi />} />
      <Route path="/login" element={<Navigate to="/shop" replace />} />
      <Route path="/add-user" element={<Navigate to="/shop" replace />} />
      <Route path="*" element={<Navigate to="/shop" replace />} />
    </Routes>
  );
}
