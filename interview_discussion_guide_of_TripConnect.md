# Project Technical Blueprint & Interview Guide: AI TripConnect

This document serves as a comprehensive preparation guide for your technical interview with the Head of Engineering. It details the architectural decisions, security practices, transaction flows, and database designs of **AI TripConnect**, framed in professional engineering terms.

---

## 📌 Executive Summary (The 1-Minute Elevator Pitch)

**AI TripConnect** is a full-featured, AI-powered trip-planning and local service-marketplace platform. It bridges the gap between travelers and verified service providers (guides, drivers, homestay hosts, photographers) through real-time communication, secure transactions, and custom itineraries.

### 🌟 Technical Highlights to Emphasize in the Interview:
1. **Decoupled Monorepo Architecture**: Express.js REST/WebSocket server communicating with a Next.js 14 App Router client.
2. **Context-Aware AI Assistant (RAG)**: Function-calling integration via Mistral AI SDK that grounds responses in real database records while enforcing strict user-level authorization filters.
3. **Robust Security & Identity**: State-of-the-art JWT auth utilizing **Refresh Token Rotation (RTR)** with active reuse/theft detection, account lockout, and custom recursive NoSQL injection sanitizers.
4. **Resilient Transaction Flow**: Razorpay checkout integration backed by an idempotent, raw-buffer-verified webhook listener.
5. **Real-time Engine**: Authenticated Socket.IO rooms with server-side validation and HTML sanitization for chat security.

---

## 🏗️ High-Level System Architecture

```mermaid
graph TD
    subgraph Client [Next.js 14 Frontend App]
        UI[App Router & UI Pages]
        Axios[Axios Client + Auto-Refresh Interceptor]
        SocketC[Socket.IO Client]
        Zustand[Zustand State Store]
    end

    subgraph Server [Express.js Backend API]
        Gateway[Helmet, CORS, Rate Limiters, HPP Middlewares]
        Sanitizer[In-place NoSQL Sanitizer]
        AuthCtrl[Passport.js & Local JWT Auth]
        Routes[API Routes & Controllers]
        SocketS[Socket.IO Server + Handshake Auth]
        Jobs[Cron / Background Expiry Jobs]
    end

    subgraph DB [Data & Storage Layer]
        Mongo[(MongoDB Database)]
        Geo[2dsphere Geospatial Indexing]
    end

    subgraph External [Third-Party Integrations]
        Mistral[Mistral AI LLM SDK]
        Razorpay[Razorpay Payment API & Webhooks]
        Brevo[Brevo SMTP Transactional Mailer]
        Cloudinary[Cloudinary Media Assets CDN]
    end

    %% Connections
    UI <--> Zustand
    UI --> Axios
    UI <--> SocketC
    
    Axios <-->|HTTPS / REST API| Gateway
    SocketC <-->|WebSockets / room-based| SocketS
    
    Gateway --> Sanitizer
    Sanitizer --> AuthCtrl
    AuthCtrl --> Routes
    
    Routes <-->|Mongoose ODM| Mongo
    SocketS <-->|Mongoose ODM| Mongo
    Jobs <-->|Mongoose ODM| Mongo
    Mongo --- Geo

    Routes <-->|API Calls / Tools Loop| Mistral
    Routes <-->|HMAC Verify / Refunds| Razorpay
    Routes -.->|Async Email Alerts| Brevo
    Routes -.->|Asset Uploads| Cloudinary
```

---

## ⚙️ Core Technical Deep Dives (Talking Points)

### 1. Custom AI Itinerary & RAG Chatbot (Mistral AI)
* **Itinerary Generation via Structured JSON Output**: 
  When a user enters travel parameters, the backend prompts the LLM to output a precise, valid JSON format. To avoid hallucinating service providers, the prompt configures a `search_providers` function tool. The model searches for real, verified local providers near the destination city *before* structuring the days, linking actual provider database ObjectIDs (`suggestedProviderId`) directly in the stops.
* **Retrieval-Augmented Generation (RAG)**: 
  The AI Travel Assistant chatbot (`/api/v1/assistant/ask`) leverages a recursive tool-calling loop. When a user asks a question, the LLM requests data through JavaScript function calls (`search_providers`, `get_provider_reviews`, `get_booking_status`) rather than querying the database directly.
* **RAG Security & Prevention of Horizontal Privilege Escalation**:
  > [!IMPORTANT]
  > A key talking point in system security is **preventing unauthorized data access through AI prompts**. If the LLM requests a booking check via `get_booking_status`, the backend does *not* blindly accept the booking ID. The tool uses a closure capturing the authenticated user's ID (`userId`) derived from the JWT. The database query verifies that the booking actually belongs to the requesting user before returning data. If an attacker prompts the AI to "Check booking status for ID X," the backend catches the mismatch and returns a generic "access denied" message, preventing ID harvesting.

### 2. Bulletproof Authentication: JWT + Refresh Token Rotation (RTR)
* **Access Tokens**: Short-lived, stored in the frontend's memory/Zustand store, and attached to every API request via an Axios request interceptor (`Authorization: Bearer <token>`).
- **Refresh Tokens**: Long-lived (7 days), stored in an `httpOnly`, `secure`, `sameSite: strict` (or `none` in production) cookie.
- **Rotation Mechanics**: To prevent replay attacks, the server uses **Refresh Token Rotation (RTR)**. Every time a client requests a new access token via `/auth/refresh`, the server verifies the current refresh token, invalidates it, hashes a *new* refresh token using `bcrypt` (cost factor 10), and saves it to the database (`refreshTokenHash`) while returning the new pair to the client.
- **Token Hijacking & Reuse Detection**:
  > [!WARNING]
  > **What happens if a refresh token is stolen?**
  > If an attacker steals a valid refresh token and attempts to use it *after* the legitimate client has already rotated it, the incoming token will not match the current hash in the database. Because the signature is valid but the hash doesn't match, the backend immediately identifies this as **token reuse**. As a safety mechanism, the system immediately wipes the user's `refreshTokenHash`, logging out all active sessions on all devices and forcing a fresh credential login.

### 3. Payment Integrity & Idempotency (Razorpay)
* **The Checkout Signature Challenge**: 
  We never trust the client application regarding successful payments. When checkout completes, the Razorpay SDK returns an `orderId`, `paymentId`, and a cryptographic `signature`. The backend verifies the signature by calculating an HMAC-SHA256 signature using the server's private `keySecret`:
  $$\text{Expected Signature} = \text{HMAC-SHA256}(\text{orderId} + "|" + \text{paymentId}, \text{keySecret})$$
  Only when this matches does the booking status update.
* **Resilient Webhook Handlers**:
  If a user pays but closes their browser tab before the client can redirect, the database status could get stuck. To prevent this, the backend exposes a webhook endpoint `/api/v1/webhooks/razorpay` to listen for server-to-server `payment.captured` events.
* **Raw Request Body & Webhook Security**:
  > [!IMPORTANT]
  > In `app.js`, the webhook route is declared using `express.raw()` **before** `express.json()` is globally registered. This is because calculating HMAC signatures over a JSON-parsed request body can fail due to minor spacing/formatting discrepancies. We must verify the signature against the **raw, untouched buffer** received from the network.
* **Idempotency**: 
  Webhooks can be delivered multiple times by design. The controller function (`handleWebhookPaymentCaptured`) checks if the booking's payment status is already marked as `paid`. If so, it returns a `200 OK` immediately without re-triggering notifications or updates.

### 4. Real-time Communications (Socket.IO)
* **Handshake Authorization**: 
  The Socket.IO server uses a custom middleware `socketAuthMiddleware` that extracts the JWT token from the socket auth handshake. If the token is missing or expired, the connection is closed immediately, preventing unauthenticated clients from connecting.
* **Room-based Isolation**: 
  When joining a chat room, the client requests to join a room named `booking:<bookingId>`. 
* **Server-side Message Validation**:
  Even though the client is placed in a socket room, the backend re-verifies on every `send_message` event that the sending `userId` is either the traveler or the provider associated with that booking. This prevents clients from guessing a room name and injecting messages.
* **Stored XSS Prevention**:
  Before writing the chat message to MongoDB, the backend runs the text through `sanitize-html` with `allowedTags: []` and `allowedAttributes: {}`. This strips out any `<script>`, `onload`, or iframe tags, neutralizing any stored Cross-Site Scripting (XSS) attempts.

### 5. Database Optimization & Geospatial Indexing
* **Geospatial Queries**:
  The `Provider` model stores the coordinates using a GeoJSON `Point` schema:
  `location: { type: "Point", coordinates: [longitude, latitude] }`
  We define a `2dsphere` index on the `location` field. This enables high-performance queries to search for nearby providers using MongoDB operators like `$near` or `$geoWithin`.
* **Compound Indices**:
  To support the dashboard where users filter providers, we created a compound index:
  `providerSchema.index({ serviceType: 1, 'location.city': 1, verificationStatus: 1 });`
  This reduces query scanning complexity from $O(N)$ (collection scan) to $O(\log N)$ (index scan).

---

## 📊 Database Schema Relationships

```mermaid
erDiagram
    USER ||--o| PROVIDER : "has a profile"
    USER ||--o{ TRIP : "plans"
    USER ||--o{ BOOKING : "books as traveler"
    USER ||--o{ MESSAGE : "sends"
    USER ||--o{ NOTIFICATION : "receives"
    USER ||--o{ REVIEW : "writes"

    PROVIDER ||--o{ BOOKING : "receives bookings"
    PROVIDER ||--o{ REVIEW : "reviewed by travelers"

    TRIP ||--o| ITINERARY : "contains"
    TRIP ||--o{ BOOKING : "associated with"
    
    ITINERARY }o--o| PROVIDER : "suggests"
    
    BOOKING ||--o{ MESSAGE : "hosts chat thread"
```

### Schema Definitions Summary
1. **User**: Authentication credentials, password hash (bcrypt), role assignments (`traveler`, `provider`, `admin`), OTP codes, failed login tracking, and lockout timestamps.
2. **Provider**: Marketplace profile details, price per day, availability dates, verification status, reviews average, and GeoJSON geospatial `Point`.
3. **Trip**: User's general travel information (destination, dates, budget, status).
4. **Itinerary**: Day-by-day stops (each stop has name, cost, notes, and a optional reference to a `Provider` in the database).
5. **Booking**: Connects Traveler, Provider, and Trip. Tracks financial fields (base price, platform commission, provider payout), status state machine, and Razorpay transaction records.
6. **Message**: Relates to a Booking, contains the sanitized text and the sender's user ID.

---

## 📡 Primary REST API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/v1/auth/register` | Public | Registers a new user, hashes password, generates OTP, sends verification email. |
| **POST** | `/api/v1/auth/login` | Public | Authenticates credentials, checks account lock, issues JWT pair. |
| **POST** | `/api/v1/auth/refresh` | Cookie | Validates refresh cookie, executes RTR, returns new access token. |
| **POST** | `/api/v1/auth/verify-otp` | Public | Verifies the email activation code and logs the user in. |
| **POST** | `/api/v1/trips/ai-draft` | JWT | Parses raw travel notes into a structured title, description, and budget. |
| **POST** | `/api/v1/itineraries/generate` | JWT | Triggers Mistral to generate a custom itinerary matching interests and linking providers. |
| **GET** | `/api/v1/providers/search/smart` | Public | Runs semantic search over provider profiles using LLM embeddings. |
| **POST** | `/api/v1/bookings` | JWT (Traveler) | Creates a pending booking request and calculates platform fees. |
| **PATCH** | `/api/v1/bookings/:id/respond`| JWT (Provider) | Accepts/rejects request; if accepted, creates a Razorpay payment order. |
| **POST** | `/api/v1/bookings/:id/pay` | JWT (Traveler) | Verifies Razorpay checkout signature and captures booking funds. |
| **POST** | `/api/v1/webhooks/razorpay` | Raw Signature| Razorpay payment captured callback (idempotent, server-to-server). |

---

## 💡 Anticipated Technical Interview Questions & Answers

### Q1: Why Next.js App Router for the frontend? What are the implications for SSR vs CSR?
**Answer:**
"Next.js App Router allows us to build a hybrid application. We leverage **Server-Side Rendering (SSR)** for public marketplace pages (like `/providers` and provider detail profiles) to optimize SEO and speed up the Initial Page Load. We use **Client-Side Rendering (CSR)** (indicated by the `'use client'` directive) for dynamic, interactive dashboards, real-time chat views, and payment checkout flows where browser-level APIs (like WebSockets and Razorpay overlays) are required. This ensures the best of both worlds: highly performant, indexable public pages, and smooth, app-like secure user dashboards."

### Q2: Walk me through your Refresh Token Rotation (RTR). How does it protect against token theft?
**Answer:**
"Instead of keeping a static refresh token that is valid for days, we rotate the token on every usage. 
1. When the client calls `/auth/refresh`, they send the current refresh token via an `httpOnly`, `secure`, `sameSite` cookie.
2. The server decodes it, verifies the signature, and matches its hash against the `refreshTokenHash` stored in the database.
3. If it matches, the server generates a new access token and a *new* refresh token.
4. The server hashes the new refresh token, saves it back to the database, and overrides the cookie on the client.
5. If an attacker steals a refresh token, they will either try to use it before the user (which invalidates the user's next call) or after the user. In either case, the server detects a request using a refresh token that doesn't match the active database hash. The server treats this as token reuse/theft, invalidates the database hash immediately, logging out all sessions for security."

### Q3: What happens if a payment webhook fails to deliver, or is delivered twice?
**Answer:**
"We handle this through two patterns: **Resilient Webhook Fallback** and **Idempotency**.
1. **Fallback**: If the user closes the browser after payment before the client-side signature verification is sent, the server-to-server Razorpay webhook catches the `payment.captured` event and completes the booking state change.
2. **Idempotency**: Webhooks are at-least-once delivery, meaning Razorpay might send the same payment event twice. In `bookingService.handleWebhookPaymentCaptured`, we check if `booking.payment.status === 'paid'`. If it is already marked paid, we return early and respond with a `200 OK` to Razorpay. This prevents duplicate logic execution, double database writes, or duplicate user notifications."

### Q4: Why did you write a custom NoSQL input sanitizer instead of using `express-mongo-sanitize`?
**Answer:**
"In modern versions of Express and Node, `express-mongo-sanitize` can cause runtime exceptions because it attempts to reassign the `req.query` object. In recent versions of Express, `req.query` is configured with a getter-only property, meaning it does not support direct reassignment. 
To bypass this limitation without sacrificing security, I implemented a custom middleware `sanitizeInputs` that recursively traverses `req.body`, `req.query`, and `req.params`, mutating the properties **in-place**. It deletes any keys that begin with a `$` character or contain a dot `.`, neutralizing NoSQL queries like `{"$gt": ""}` without breaking Express compatibility."

### Q5: How does the AI Travel Assistant (RAG) avoid database hallucinations?
**Answer:**
"We ground the LLM's context using **Function-Calling Tools**. When the user asks a question, the LLM receives a strict system prompt telling it that it must *only* answer using data returned by the provided tools (`search_providers`, `get_provider_reviews`, `get_booking_status`).
Instead of guessing, the model outputs a request to execute a tool. The backend executes the corresponding database query locally, formats the results into clean JSON objects, and returns them to the model's message history. The model then synthesizes this actual database data into a conversational response. If the tool returns no records, the prompt instructs the model to say so honestly rather than inventing data."

### Q6: How do you secure WebSockets against unauthorized connections and eavesdropping?
**Answer:**
"We secure WebSockets in three layers:
1. **Handshake Token Verification**: In `chat.socket.js`, we hook into the connection phase using `socketAuthMiddleware`. The client must pass their JWT access token in the connection payload. The socket connection is rejected immediately if the token is invalid.
2. **Room Isolation**: Sockets join isolated rooms based on the booking ID (`booking:<bookingId>`).
3. **Operation-level Authorization**: Joining a room is not enough to send messages. On the `send_message` event, the backend handler queries the database to verify if the socket's authenticated `userId` is either the traveler or the provider associated with that booking. If they are not, the message is dropped and an error acknowledgment is sent."

### Q7: What happens if the AI model output is corrupt, slow, or fails entirely?
**Answer:**
"We treat AI as an external dependency that is prone to latency and failures. We handle this through:
1. **Input Validation**: The backend parses the LLM output. If the model fails to return valid JSON for Itinerary generation, the catch block catches the parsing error and throws an `ApiError` with status code `502 Bad Gateway`, prompting the client to retry.
2. **Graceful Fallbacks**: If the AI API key is not configured or the service is down, the code catches `AINotConfiguredError` or standard errors, returning a clean `503 Service Unavailable` status rather than crashing the node process.
3. **Size/Length limits**: The system prompt forces responses to remain under 150 words to prevent excessive token utilization and keep response times low."

### Q8: How did you stress-test the backend, and how would you scale it?
**Answer:**
"I used **Autocannon** for local load testing to simulate high request concurrency. 
To scale this application in production:
1. **Stateless Backend Nodes**: Since authentication tokens are JWTs and socket states can be shared via a **Redis Adapter** (using Redis Pub/Sub to synchronize rooms across nodes), we can deploy the Express server behind a load balancer (e.g., AWS ALB or Nginx) and scale horizontally.
2. **Database Scaling**: We can add read replicas for MongoDB to offload read-heavy dashboard and marketplace search operations, and leverage native indexing (like compound and `2dsphere` indexes) to keep query times at $O(\log N)$."
