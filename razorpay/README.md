# 💳 Razorpay Payment Integration (Beginner Friendly)

This is a clean, simple, and secure Razorpay payment gateway integration using a **Node.js (Express) Backend** and a **React (Vite) Frontend**.

---

## 🔄 Payment Lifecycle Flow

Here is how the payment flow works in simple terms:

```mermaid
sequenceDiagram
    participant User as Client/User
    participant React as React Frontend
    participant Server as Express Backend
    participant Razor as Razorpay Servers

    User->>React: Clicks "Pay Now"
    React->>Server: 1. Request Order Creation (amount)
    Server->>Razor: 2. Create Order API Call
    Razor-->>Server: Returns Order details (order_id, currency, amount)
    Server-->>React: Sends Order details to Frontend
    React->>User: 3. Opens Razorpay Checkout Modal
    User->>Razor: 4. Enters Payment Details & Authorizes
    Razor-->>React: Returns Payment IDs & Signature (on success)
    React->>Server: 5. Sends IDs & Signature for Verification
    Server->>Server: 6. Computes HMAC-SHA256 signature match
    Server-->>React: Verification Success/Failure Status
    React->>User: Displays Success Screen 🎉
```

---

## 📁 Project Directory Structure

```text
razorpay/
├── backend/
│   ├── config/
│   │   └── razorpayConfig.js     # Configures Razorpay client with your credentials
│   ├── src/
│   │   ├── controllers/
│   │   │   └── payment.controller.js # Handles order creation and signature verification
│   │   └── routes/
│   │       └── payment.routes.js     # Defines API routes
│   ├── .env                      # Holds environment API keys (git ignored)
│   ├── server.js                 # Entry point, starts Express server
│   └── package.json              # Defines backend scripts and dependencies
│
└── frontend/
    ├── src/
    │   ├── App.jsx               # Renders the main Payment component
    │   ├── Payment.jsx           # Contains the Checkout UI and payment scripts
    │   ├── index.css             # Beautiful styles (dark mode & glassmorphism)
    │   └── main.jsx              # Mounts the React application
    └── package.json              # Frontend scripts and dependencies
```

---

## 🛠️ Step-by-Step Code Explanation

### 1. Backend Implementation

#### 🔌 `config/razorpayConfig.js`
This file loads environment variables and creates an instance of the `razorpay` client using your API credentials:
- `key_id`: Your public API key (starts with `rzp_test_`).
- `key_secret`: Your private API key (must NEVER be exposed to the frontend).

#### 🎛️ `src/controllers/payment.controller.js`
Contains two primary functions:
1. **`createOrderController`**:
   - Multiplies the Rupees amount by `100` because Razorpay expects the amount in the smallest currency unit (paise).
   - Requests Razorpay to create a unique transaction order and returns it to the client.
2. **`verifyOrderController`**:
   - Razorpay provides a payment signature upon successful checkout.
   - We verify this signature on the server side using the native `crypto` module (HMAC SHA-256) to ensure the payment request was not tampered with.

#### 🛣️ `src/routes/payment.routes.js`
Maps HTTP requests to their corresponding controllers:
- `POST /api/payment/order` ➡️ `createOrderController`
- `POST /api/payment/verify` ➡️ `verifyOrderController`

#### 🌐 `server.js`
Initializes our Express web server, mounts CORS (so the frontend on port 5173 can talk to port 5000), parses incoming JSON, and listens on port `5000`.

---

### 2. Frontend Implementation

#### 🎨 `src/index.css`
A premium dark-themed design system featuring glassmorphism (translucent cards), glowing indigo accents, custom Google Font (Inter), and subtle transition effects.

#### 📦 `src/Payment.jsx`
- **Dynamic Script Loading**: We dynamically inject the Razorpay checkout script (`https://checkout.razorpay.com/v1/checkout.js`) into the DOM when the checkout process starts.
- **Handling Checkout**:
  1. Requests a new order from our server (`/api/payment/order`).
  2. Opens the Razorpay checkout popup with prefilled billing info.
  3. On success, receives the payment details and signature, sends them to our server (`/api/payment/verify`) for verification, and alerts the user of the final status.

---

## 🚀 How to Run the Project Locally

### 1. Run the Backend Server
```bash
cd backend
npm install
npm start
```
*You should see the message: `Server is running on port 5000`.*

### 2. Run the React Frontend
```bash
cd ../frontend
npm install
npm run dev
```
*Open `http://localhost:5173/` in your browser.*

---

## 🧪 Testing the Checkout

1. Fill out the **Full Name** and **Email Address** in the checkout card.
2. Click **Pay ₹499**.
3. The Razorpay modal will open.
4. Select **Netbanking** and choose any bank (e.g., SBI).
5. Click **Pay**.
6. On the simulated bank test page, click **Success**.
7. See the success status message: `Payment successful! Order ID: order_...`!
