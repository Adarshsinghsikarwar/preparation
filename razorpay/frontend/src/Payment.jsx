import React, { useState } from "react";

const Payment = () => {
  // Local state to manage user inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  
  // Local state to manage payment status UI
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null); // 'success', 'error', or null
  const [statusMessage, setStatusMessage] = useState("");

  // Product details
  const product = {
    name: "Frontend Masterclass",
    description: "Complete React & JavaScript Course",
    price: 1, // Amount in Rupees
  };

  /**
   * Helper function to dynamically load the Razorpay checkout script
   * inside our HTML head element.
   */
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      // Check if Razorpay script is already loaded
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  /**
   * Main function to handle checkout process
   */
  const handlePayment = async (e) => {
    e.preventDefault();
    
    if (!name || !email) {
      alert("Please fill in your name and email.");
      return;
    }

    setLoading(true);
    setPaymentStatus("loading");
    setStatusMessage("Initializing payment...");

    // 1. Load the Razorpay SDK script
    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      setPaymentStatus("error");
      setStatusMessage("Razorpay SDK failed to load. Are you offline?");
      setLoading(false);
      return;
    }

    try {
      // 2. Call backend server to create a payment order
      const response = await fetch("http://localhost:5000/api/payment/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: product.price,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        setPaymentStatus("error");
        setStatusMessage("Failed to create order on backend.");
        setLoading(false);
        return;
      }

      const { order } = data;

      // 3. Configure Razorpay checkout options
      const options = {
        // Use the test key matching backend
        key: "rzp_test_T7LA7Z6zINmguM", 
        amount: order.amount, // amount in paise
        currency: order.currency,
        name: "Antigravity Devs",
        description: product.name,
        image: "https://placekitten.com/200/200", // Optional logo URL
        order_id: order.id, // ID returned by backend order creation
        
        // This handler function runs when the payment checkout is completed by the user
        handler: async function (response) {
          try {
            setPaymentStatus("loading");
            setStatusMessage("Verifying signature...");

            // 4. Send verification payload to backend
            const verifyResponse = await fetch("http://localhost:5000/api/payment/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              setPaymentStatus("success");
              setStatusMessage(`Payment successful! Order ID: ${response.razorpay_order_id}`);
            } else {
              setPaymentStatus("error");
              setStatusMessage("Payment signature verification failed.");
            }
          } catch (err) {
            console.error("Verification error:", err);
            setPaymentStatus("error");
            setStatusMessage("Error connecting to server for verification.");
          }
        },
        prefill: {
          name: name,
          email: email,
          contact: "9999999999", // Mock contact number
          method: paymentMethod === "upi" ? "upi" : "card",
        },
        notes: {
          address: "Razorpay Corporate Office",
        },
        theme: {
          color: "#6366f1", // Match our styling accent color
        },
      };

      // 4. Open Razorpay checkout modal
      const paymentObject = new window.Razorpay(options);
      
      // Handle modal closure by user without paying
      paymentObject.on("payment.failed", function (response) {
        console.error("Payment failed", response.error);
        setPaymentStatus("error");
        setStatusMessage(response.error.description || "Payment failed or cancelled.");
      });

      paymentObject.open();
      setLoading(false);
      setPaymentStatus(null);
      setStatusMessage("");
    } catch (error) {
      console.error("Checkout initialization failed:", error);
      setPaymentStatus("error");
      setStatusMessage("Could not connect to the backend server.");
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <div className="payment-card">
        <div className="card-header">
          <span className="brand-badge">Secure Checkout</span>
          <h2>Course Checkout</h2>
          <p>Fill in details to proceed to payment</p>
        </div>

        <form onSubmit={handlePayment}>
          <div className="form-group">
            <label htmlFor="name-input">Full Name</label>
            <input
              id="name-input"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email-input">Email Address</label>
            <input
              id="email-input"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="payment-methods-selector">
            <label className="section-label">Select Payment Method</label>
            <div className="method-options">
              <div 
                className={`method-card ${paymentMethod === "upi" ? "active" : ""}`}
                onClick={() => !loading && setPaymentMethod("upi")}
              >
                <div className="card-radio">
                  <div className="radio-dot"></div>
                </div>
                <div className="card-info">
                  <span className="card-title">UPI (Instant Payment)</span>
                  <span className="card-desc">GPay, PhonePe, Paytm, QR Code</span>
                  <div className="method-badges">
                    <span className="method-badge upi">UPI</span>
                    <span className="method-badge app">GPay</span>
                    <span className="method-badge app">PhonePe</span>
                    <span className="method-badge qr">QR Code</span>
                  </div>
                </div>
              </div>

              <div 
                className={`method-card ${paymentMethod === "card_netbanking" ? "active" : ""}`}
                onClick={() => !loading && setPaymentMethod("card_netbanking")}
              >
                <div className="card-radio">
                  <div className="radio-dot"></div>
                </div>
                <div className="card-info">
                  <span className="card-title">Cards & Netbanking</span>
                  <span className="card-desc">Credit/Debit Cards, Netbanking, Wallets</span>
                  <div className="method-badges">
                    <span className="method-badge card">Card</span>
                    <span className="method-badge bank">Bank</span>
                    <span className="method-badge wallet">Wallet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="product-summary">
            <div className="product-details">
              <p className="product-name">{product.name}</p>
              <p className="product-desc">{product.description}</p>
            </div>
            <div className="product-price">₹{product.price}</div>
          </div>

          <button
            type="submit"
            className="pay-btn"
            disabled={loading}
          >
            {loading && <div className="spinner" />}
            {loading ? "Processing..." : `Pay ₹${product.price}`}
          </button>
        </form>

        {paymentStatus && (
          <div className={`status-msg ${paymentStatus}`}>
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
