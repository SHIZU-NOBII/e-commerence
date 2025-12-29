import React from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";

const CartSidebar = ({
  isOpen,
  onClose,
  cart,
  cartCount,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const getTotalPrice = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-backdrop ${isOpen ? "active" : ""}`}
        onClick={onClose}
      />

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="cart-header">
          <h2>Shopping Cart ({cartCount})</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Cart Content */}
        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
              <span>Add some products to get started!</span>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.addedAt}`} className="cart-item">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cart-item-image"
                    />
                    <div className="cart-item-details">
                      <h4 className="cart-item-title">
                        {item.title.length > 40
                          ? item.title.substring(0, 40) + "..."
                          : item.title}
                      </h4>
                      <div className="cart-item-price">${item.price}</div>

                      {/* Quantity Controls */}
                      <div className="quantity-controls">
                        <button
                          className="quantity-btn"
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Cart Footer */}
              <div className="cart-footer">
                <div className="cart-total">
                  <div className="total-row">
                    <span>Total: ${getTotalPrice()}</span>
                  </div>
                </div>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
