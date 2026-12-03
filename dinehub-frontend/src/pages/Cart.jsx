import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from "react-icons/fa";

import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../redux/slices/cartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const { items, total } = useSelector((state) => state.cart);

  // Delivery fee and final amount
  const deliveryFee = items.length > 0 ? 40 : 0;
  const grandTotal = total + deliveryFee;

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <div className="container">
          <div className="cart-heading">
            <span className="details-tag">YOUR ORDER</span>
            <h1>Shopping Cart</h1>
            <p>Review your delicious food selections.</p>
          </div>

          {items.length === 0 ? (
            <div className="empty-cart">
              <FaShoppingBag />

              <h2>Your cart is empty</h2>

              <p>Looks like you haven't added any food yet.</p>

              <Link to="/restaurants" className="continue-shopping">
                Explore Restaurants
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Cart Items */}

              <div className="cart-items">
                {items.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p>{item.restaurantName}</p>
                      <strong>₹{item.price}</strong>
                    </div>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <FaMinus />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <FaPlus />
                      </button>
                    </div>

                    <div className="cart-item-total">
                      ₹{item.price * item.quantity}
                    </div>

                    <button
                      className="remove-cart-item"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label={`Remove ${item.name}`}
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}

                <button
                  className="clear-cart-button"
                  onClick={() => {
                    const confirmed = window.confirm(
                      "Are you sure you want to remove all items from your cart?",
                    );

                    if (confirmed) {
                      dispatch(clearCart());
                    }
                  }}
                >
                  Clear Cart
                </button>
              </div>

              {/* Order Summary */}

              <div className="cart-summary">
                <h2>Order Summary</h2>

                <div className="summary-row">
                  <span>Items</span>

                  <span>
                    {items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>

                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>

                <div className="summary-total">
                  <span>Grand Total</span>
                  <strong>₹{grandTotal}</strong>
                </div>

                <Link to="/checkout" className="checkout-button">
                  Proceed to Checkout
                </Link>

                <Link to="/restaurants" className="continue-shopping-link">
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Cart;
