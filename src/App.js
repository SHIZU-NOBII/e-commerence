import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart, Plus, Heart, User } from "lucide-react";
import { productActions } from "./_action/product.action";
import { userActions } from "./_action/user.action";
import { wishlistActions } from "./_action/wishlist.action";
import { filterActions } from "./_action/filter.action";
import SkeletonLoader from "./components/SkeletonLoader";
import LoadingSpinner from "./components/LoadingSpinner";
import CartSidebar from "./components/CartSidebar";
import WishlistSidebar from "./components/WishlistSidebar";
import AuthModal from "./components/AuthModal";
import SearchAndFilter from "./components/SearchAndFilter";

function App() {
  const dispatch = useDispatch();
  const {
    products,
    loading,
    error,
    cartCount,
    addingToCart,
    cart,
    isCartOpen,
  } = useSelector((state) => state.products);
  const { loggedIn, user, isAuthModalOpen } = useSelector(
    (state) => state.user
  );
  const { items: wishlistItems, isWishlistOpen } = useSelector(
    (state) => state.wishlist
  );
  const { searchQuery, selectedCategory, sortBy, categories } = useSelector(
    (state) => state.filters
  );

  React.useEffect(() => {
    dispatch(productActions.getProducts());
    dispatch(filterActions.getCategories());
    dispatch(userActions.getProfile());
  }, [dispatch]);

  // Filter and sort products
  const filteredProducts = React.useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const addToCart = (product) => {
    dispatch(productActions.addToCart(product));
  };

  const toggleCart = () => {
    dispatch(productActions.toggleCart());
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      dispatch(productActions.removeFromCart(productId));
    } else {
      dispatch(productActions.updateCartQuantity(productId, quantity));
    }
  };

  const removeFromCart = (productId) => {
    dispatch(productActions.removeFromCart(productId));
  };

  const toggleAuthModal = () => {
    dispatch(userActions.toggleAuthModal());
  };

  const handleLogout = () => {
    dispatch(userActions.logout());
  };

  const toggleWishlist = (product) => {
    const isInWishlist = wishlistItems.find((item) => item.id === product.id);
    if (isInWishlist) {
      dispatch(wishlistActions.removeFromWishlist(product.id));
    } else {
      dispatch(wishlistActions.addToWishlist(product));
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const toggleWishlistSidebar = () => {
    dispatch(wishlistActions.toggleWishlist());
  };

  const removeFromWishlist = (productId) => {
    dispatch(wishlistActions.removeFromWishlist(productId));
  };

  const moveToCartFromWishlist = (product) => {
    dispatch(productActions.addToCart(product));
    dispatch(wishlistActions.removeFromWishlist(product.id));
  };

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">ShopKaro</div>

        <div className="navbar-right">
          {/* Wishlist Icon */}
          <div className="wishlist-icon" onClick={toggleWishlistSidebar}>
            <Heart size={24} />
            {wishlistItems.length > 0 && (
              <span className="wishlist-count">{wishlistItems.length}</span>
            )}
          </div>

          {/* Cart Icon */}
          <div className="cart-icon" onClick={toggleCart}>
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>

          {/* User Menu */}
          <div className="user-menu">
            {loggedIn ? (
              <div className="user-info">
                <div className="user-avatar">
                  <User size={18} />
                </div>
                <div className="user-dropdown">
                  <span>Hi, {user?.name}</span>
                  <button onClick={handleLogout} className="logout-btn">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button className="login-btn" onClick={toggleAuthModal}>
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container">
        <h1>Products</h1>

        {/* Search and Filter */}
        <SearchAndFilter />

        {/* Loading State with Skeleton */}
        {loading && <SkeletonLoader />}

        {/* Error State */}
        {error && <div className="error">Error: {error}</div>}

        {/* Products Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                  />
                  <button
                    className={`wishlist-btn ${
                      isInWishlist(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product)}
                  >
                    <Heart
                      size={18}
                      fill={isInWishlist(product.id) ? "#ff4444" : "none"}
                    />
                  </button>
                </div>
                <div className="product-content">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-price">${product.price}</div>

                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                    disabled={addingToCart[product.id]}
                  >
                    <div className="button-content">
                      {addingToCart[product.id] ? (
                        <>
                          <LoadingSpinner size={16} />
                          Adding...
                        </>
                      ) : (
                        <>
                          <Plus size={16} />
                          Add to Cart
                        </>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Products Found */}
        {!loading &&
          !error &&
          filteredProducts.length === 0 &&
          products.length > 0 && (
            <div className="no-products">
              <p>No products found matching your criteria.</p>
              <button
                className="clear-filters-btn"
                onClick={() => dispatch(filterActions.clearFilters())}
              >
                Clear Filters
              </button>
            </div>
          )}
      </div>

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={toggleCart}
        cart={cart}
        cartCount={cartCount}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
      />

      {/* Wishlist Sidebar */}
      <WishlistSidebar
        isOpen={isWishlistOpen}
        onClose={toggleWishlistSidebar}
        wishlistItems={wishlistItems}
        onRemoveItem={removeFromWishlist}
        onMoveToCart={moveToCartFromWishlist}
      />

      {/* Auth Modal */}
      <AuthModal />
    </div>
  );
}

export default App;
