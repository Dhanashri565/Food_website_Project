
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";

import "./OrderSuccess.css";

function OrderSuccess() {
  const paymentMethod =
    sessionStorage.getItem("paymentMethod") || "Cash on Delivery";

  return (
    <>
      <Navbar />

      <main className="order-success-page">
        <div className="order-success-card">

          <div className="success-icon">
            <FaCheckCircle />
          </div>

          <h1>Order Placed Successfully!</h1>

          <p className="success-message">
            Thank you for ordering with DineHub.
            Your delicious food is on its way!
          </p>

          <div className="order-info">

            <p>
              <span>Order Status</span>
              <strong>Confirmed</strong>
            </p>

            <p>
              <span>Payment Method</span>
              <strong>{paymentMethod}</strong>
            </p>

            <p>
              <span>Estimated Delivery</span>
              <strong>30–45 minutes</strong>
            </p>

          </div>

          <div className="success-actions">

            <Link
              to="/restaurants"
              className="order-again-button"
            >
              <FaShoppingBag />
              Order More Food
            </Link>

            <Link
              to="/"
              className="home-button"
            >
              Back to Home
            </Link>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default OrderSuccess;
