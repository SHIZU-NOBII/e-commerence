import React from "react";
import { X, ShoppingCart, Trash2 } from "lucide-react";

const WishlistSidebar = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveItem,
  onMoveToCart,
}) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`wishlist-backdrop ${isOpen ? "active" : ""}`}
        onClick={onClose}
      />

      {/* Wishlist Sidebar */}
      <div className={`wishlist-sidebar ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="wishlist-header">
          <h2>Wishlist ({wishlistItems.length})</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Wishlist Content */}
        <div className="wishlist-content">
          {wishlistItems.length === 0 ? (
            <div className="empty-wishlist">
              <p>Your wishlist is empty</p>
              <span>Add some products you love!</span>
            </div>
          ) : (
            <div className="wishlist-items">
              {wishlistItems.map((item) => (
                <div key={item.id} className="wishlist-item">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="wishlist-item-image"
                  />
                  <div className="wishlist-item-details">
                    <h4 className="wishlist-item-title">
                      {item.title.length > 40
                        ? item.title.substring(0, 40) + "..."
                        : item.title}
                    </h4>
                    <div className="wishlist-item-category">
                      {item.category}
                    </div>
                    <div className="wishlist-item-price">${item.price}</div>

                    {/* Action Buttons */}
                    <div className="wishlist-actions">
                      <button
                        className="move-to-cart-btn"
                        onClick={() => onMoveToCart(item)}
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="remove-wishlist-btn"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default WishlistSidebar;
