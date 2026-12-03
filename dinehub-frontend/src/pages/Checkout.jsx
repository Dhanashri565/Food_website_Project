
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { clearCart } from '../redux/slices/cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import {
  FaMapMarkerAlt,
  FaShoppingBag,
  FaCreditCard,
  FaArrowLeft,
} from 'react-icons/fa';

function Checkout() {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const deliveryFee = items.length > 0 ? 40 : 0;
  const grandTotal = total + deliveryFee;

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'Cash on Delivery',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();

 sessionStorage.setItem(
  "paymentMethod",
  formData.paymentMethod
);

dispatch(clearCart());

window.location.href = "/order-success";
};

  const inputStyle = {
    width: '100%',
    padding: '13px 15px',
    marginTop: '8px',
    background: '#181818',
    color: '#fff',
    border: '1px solid #333',
    borderRadius: '8px',
    outline: 'none',
  };

  const labelStyle = {
    display: 'block',
    marginTop: '18px',
    color: '#ddd',
    fontSize: '14px',
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: '80vh',
          padding: '50px 5%',
          background: '#121212',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: 'auto' }}>

          <Link
            to="/cart"
            style={{
              color: '#FF8C42',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '25px',
            }}
          >
            <FaArrowLeft />
            Back to Cart
          </Link>

          <h1 style={{ fontSize: '32px', marginBottom: '10px' }}>
            Checkout
          </h1>

          <p style={{ color: '#B0B0B0', marginBottom: '35px' }}>
            Complete your details to review your order.
          </p>

          {items.length === 0 ? (
            <div
              style={{
                background: '#1E1E1E',
                padding: '50px 20px',
                borderRadius: '12px',
                textAlign: 'center',
              }}
            >
              <FaShoppingBag
                size={45}
                color="#FF8C42"
              />

              <h2 style={{ margin: '20px 0 10px' }}>
                Your cart is empty
              </h2>

              <p style={{ color: '#B0B0B0', marginBottom: '20px' }}>
                Add some delicious food before checkout.
              </p>

              <Link
                to="/restaurants"
                style={{
                  background: '#FF8C42',
                  color: '#121212',
                  padding: '12px 25px',
                  borderRadius: '8px',
                  display: 'inline-block',
                  fontWeight: 'bold',
                }}
              >
                Explore Restaurants
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                alignItems: 'start',
              }}
            >

              {/* Delivery Details */}

              <form
                onSubmit={handleSubmit}
                style={{
                  background: '#1E1E1E',
                  padding: '30px',
                  borderRadius: '12px',
                }}
              >
                <h2
                  style={{
                    fontSize: '21px',
                    marginBottom: '15px',
                  }}
                >
                  <FaMapMarkerAlt color="#FF8C42" /> Delivery Details
                </h2>

                <label style={labelStyle}>
                  Full Name
                  <input
                    style={inputStyle}
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label style={labelStyle}>
                  Phone Number
                  <input
                    style={inputStyle}
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label style={labelStyle}>
                  Email Address
                  <input
                    style={inputStyle}
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label style={labelStyle}>
                  Complete Address
                  <textarea
                    style={{
                      ...inputStyle,
                      minHeight: '100px',
                      resize: 'vertical',
                    }}
                    name="address"
                    placeholder="House number, street, area..."
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </label>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '15px',
                  }}
                >
                  <label style={labelStyle}>
                    City
                    <input
                      style={inputStyle}
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label style={labelStyle}>
                    Pincode
                    <input
                      style={inputStyle}
                      type="text"
                      name="pincode"
                      placeholder="Pincode"
                      pattern="[0-9]{6}"
                      maxLength="6"
                      value={formData.pincode}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <h2
                  style={{
                    fontSize: '21px',
                    marginTop: '30px',
                    marginBottom: '15px',
                  }}
                >
                  <FaCreditCard color="#FF8C42" /> Payment Method
                </h2>

                <label style={labelStyle}>
                  Select Payment Method

                  <select
                    style={inputStyle}
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="Cash on Delivery">
                      Cash on Delivery
                    </option>
                    <option value="UPI">
                      UPI
                    </option>
                    <option value="Credit/Debit Card">
                      Credit/Debit Card
                    </option>
                  </select>
                </label>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    marginTop: '30px',
                    padding: '15px',
                    background: '#FF8C42',
                    color: '#121212',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                  }}
                >
                  Place Order · ₹{grandTotal}
                </button>
              </form>

              {/* Order Summary */}

              <div
                style={{
                  background: '#1E1E1E',
                  padding: '30px',
                  borderRadius: '12px',
                }}
              >
                <h2 style={{ fontSize: '21px', marginBottom: '25px' }}>
                  Your Order
                </h2>

                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '15px',
                      alignItems: 'center',
                      marginBottom: '20px',
                      paddingBottom: '20px',
                      borderBottom: '1px solid #333',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '65px',
                        height: '65px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <h4>{item.name}</h4>

                      <p style={{ color: '#B0B0B0', fontSize: '13px' }}>
                        {item.restaurantName}
                      </p>

                      <p style={{ color: '#B0B0B0', fontSize: '13px' }}>
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <strong style={{ color: '#FF8C42' }}>
                      ₹{item.price * item.quantity}
                    </strong>
                  </div>
                ))}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '15px',
                    color: '#B0B0B0',
                  }}
                >
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '15px',
                    color: '#B0B0B0',
                  }}
                >
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>

                <div
                  style={{
                    borderTop: '1px solid #444',
                    paddingTop: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '19px',
                  }}
                >
                  <strong>Grand Total</strong>

                  <strong style={{ color: '#FF8C42' }}>
                    ₹{grandTotal}
                  </strong>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;
