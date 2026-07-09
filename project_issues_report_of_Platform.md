# 🔍 Platform Code Audit: Stability, Security, and Architectural Review

While the project has a solid foundation with sandboxed code execution, AI integration, and session management, a thorough code audit has revealed several **critical security flaws**, **server-crashing bugs**, **usability issues**, and **performance bottlenecks**.

This document outlines these issues in detail and provides actionable guidance on how to fix them to make the application production-grade.

---

## 📋 Table of Contents
1. [🚨 Critical Bugs & Server Crashes](#1--critical-bugs--server-crashes)
   - [1.1 Mongoose Lifecycle Crash on User Deletion](#11-mongoose-lifecycle-crash-on-user-deletion)
   - [1.2 Concurrent Token Refresh Race Condition (Auto-Logout)](#12-concurrent-token-refresh-race-condition-auto-logout)
2. [🔒 Security Vulnerabilities](#2--security-vulnerabilities)
   - [2.1 Access Token Leakage in Redirect URL](#21-access-token-leakage-in-redirect-url)
   - [2.2 Session Leakage on Account Deletion](#22-session-leakage-on-account-deletion)
   - [2.3 Lack of Rate Limiting & Request Body Size Controls](#23-lack-of-rate-limiting--request-body-size-controls)
3. [🧩 Logical & Usability Bugs](#3--logical--usability-bugs)
   - [3.1 Google OAuth Password Setup vs. Local Login Conflict](#31-google-oauth-password-setup-vs-local-login-conflict)
   - [3.2 Fragile Regex-Based Java Code Wrapping](#32-fragile-regex-based-java-code-wrapping)
4. [⚡ Performance & Scaling Bottlenecks](#4--performance--scaling-bottlenecks)
   - [4.1 In-Memory Filtering and Scaling Bottleneck in Problem Queries](#41-in-memory-filtering-and-scaling-bottleneck-in-problem-queries)
   - [4.2 Inactive/Unconnected Redis Configuration](#42-inactiveunconnected-redis-configuration)
   - [4.3 Inconsistent Middleware Token Handling](#43-inconsistent-middleware-token-handling)
5. [🌐 System Configuration Issues](#5--system-configuration-issues)
   - [5.1 Invalid DNS Server Configuration](#51-invalid-dns-server-configuration)
6. [🛠️ Code Quality & Consistency](#6--code-quality--consistency)
   - [6.1 Inconsistent HTTP Response Formats](#61-inconsistent-http-response-formats)

---

## 🚨 1. Critical Bugs & Server Crashes

### 1.1 Mongoose Lifecycle Crash on User Deletion
* **Location**: [user.model.js](file:///c:/react-3/Platform/backend/src/models/user.model.js#L64-L68)
* **Problem**: 
  When a user deletes their profile, a database post-hook triggers to clean up their submission records. However, it references the model `"submission"` in lowercase:
  ```javascript
  userSchema.post("findOneAndDelete", async function (userInfo) {
    if (userInfo) {
      await mongoose.model("submission").deleteMany({ userId: userInfo._id });
    }
  });
  ```
  In [submit.model.js](file:///c:/react-3/Platform/backend/src/models/submit.model.js#L60), the model is registered with a capital **S**:
  ```javascript
  const submissionModel = mongoose.model("Submission", submissionSchema);
  ```
  Mongoose model registration is strictly case-sensitive. When this post-hook runs, Mongoose throws a fatal runtime error: `Schema hasn't been registered for model "submission"`. This crashes the request/process and prevents the profile deletion API from responding successfully.
* **How to Fix**:
  Change `"submission"` to `"Submission"` (matching the registered name) in [user.model.js](file:///c:/react-3/Platform/backend/src/models/user.model.js#L66):
  ```javascript
  await mongoose.model("Submission").deleteMany({ userId: userInfo._id });
  ```

---

### 1.2 Concurrent Token Refresh Race Condition (Auto-Logout)
* **Location**: [apiConfig.js](file:///c:/react-3/Platform/frontend/src/api/apiConfig.js#L52-L57)
* **Problem**: 
  When a page loads, it often fires multiple API requests in parallel (e.g., loading user statistics, fetching the problem list, and fetching active submission histories). If the Access Token has expired, all parallel requests fail with a `401 Unauthorized` status at almost the same millisecond:
  - The first request triggers the interceptor, sets `isRefreshing = true`, and initiates `/auth/refreshToken`.
  - The second parallel request hits the interceptor immediately after. Because `isRefreshing` is already `true`, it hits the safety check and **immediately logs the user out**:
    ```javascript
    if (isRefreshing) {
      store.dispatch(logout());
      window.location.href = "/login";
      return Promise.reject(error);
    }
    ```
  This creates a terrible user experience where users are randomly logged out when navigating around the platform on token expiration.
* **How to Fix**:
  Implement a **request queue** in the interceptor. Instead of logging out when `isRefreshing` is true, return a Promise that gets resolved and retried only when the refresh token request finishes:
  ```javascript
  let failedQueue = [];

  const processQueue = (error, token = null) => {
    failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token);
      }
    });
    failedQueue = [];
  };

  // Inside the 401 interceptor:
  if (isRefreshing) {
    return new Promise((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    })
      .then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      })
      .catch((err) => Promise.reject(err));
  }
  // Then inside the try block after refreshing:
  processQueue(null, newAccessToken);
  // Inside catch:
  processQueue(refreshError, null);
  ```

---

## 🔒 2. Security Vulnerabilities

### 2.1 Access Token Leakage in Redirect URL
* **Location**: [auth.controller.js](file:///c:/react-3/Platform/backend/src/controllers/auth.controller.js#L496)
* **Problem**: 
  After a successful Google OAuth login, the backend redirects the user back to the frontend by appending the access token directly to the URL query string:
  ```javascript
  res.redirect(`${redirectOrigin}?accessToken=${accessToken}`);
  ```
  Passing access tokens in URLs is a critical security vulnerability:
  1. The token is saved in the browser's history.
  2. The token is exposed in server logs.
  3. The token is sent to external sites in the `Referer` header if the landing page loads any third-party resources (analytics, images, fonts).
* **How to Fix**:
  Since the backend already drops a secure `refreshToken` HTTP-Only cookie, the frontend redirect doesn't need to receive the access token via URL. The frontend can simply start up, see that it has no access token in state, and trigger a `/api/auth/refresh-token` API call to retrieve the access token securely. Alternatively, pass the token through a short-lived authorization code or a secure session cookie that is immediately consumed.

---

### 2.2 Session Leakage on Account Deletion
* **Location**: [auth.controller.js](file:///c:/react-3/Platform/backend/src/controllers/auth.controller.js#L437-L450)
* **Problem**: 
  In the `deleteProfile` controller, the code deletes the user record:
  ```javascript
  await userModel.findByIdAndDelete(userId);
  ```
  However, it does not clean up the active sessions in the `sessions` collection associated with that user. These documents remain in the database as orphaned records.
* **How to Fix**:
  Delete the sessions associated with the user during deletion:
  ```javascript
  await sessionModel.deleteMany({ user: userId });
  ```

---

### 2.3 Lack of Rate Limiting & Request Body Size Controls
* **Location**: [app.js](file:///c:/react-3/Platform/backend/src/app.js)
* **Problem**: 
  There is no API rate limiting configured. Because compiling and running code (via Judge0) is a CPU-intensive and potentially expensive third-party API operation, a malicious user could write a simple script to spam `/api/problemSubmitting/submit/:id` and `/run/:id`, quickly exhausting your Judge0 credits or causing Denial of Service (DoS). Furthermore, there is no maximum limit on the `code` payload size, making the server vulnerable to payload-based memory exhaustion (e.g. sending 100MB of code text).
* **How to Fix**:
  1. Install `express-rate-limit` and configure limits for execution routes (e.g. maximum 10 submissions per minute per IP).
  2. Set a maximum size limit on the JSON parser in [app.js](file:///c:/react-3/Platform/backend/src/app.js#L21):
     ```javascript
     app.use(express.json({ limit: "50kb" })); // Standard programming solution code rarely exceeds 50KB.
     ```

---

## 🧩 3. Logical & Usability Bugs

### 3.1 Google OAuth Password Setup vs. Local Login Conflict
* **Location**: [auth.validator.js](file:///c:/react-3/Platform/backend/src/validators/auth.validator.js#L36-L55) and [auth.controller.js](file:///c:/react-3/Platform/backend/src/controllers/auth.controller.js#L507-L572)
* **Problem**: 
  1. When a user registers locally, `validateRegistration` enforces `isStrongPassword()`.
  2. On `/login`, the `validateLogin` middleware **also** enforces `isStrongPassword()`.
  3. When a Google OAuth user signs up, they are redirected to set a password via `/set-password`. However, `/set-password` has **no password strength validation** middleware. The user is free to set their password to `123456`.
  4. If that same Google OAuth user later attempts to log in via local credentials on the login page using `123456`, the `validateLogin` validator blocks them because `123456` fails the strength validation. The request is rejected by Express-Validator *before* it even reaches the password comparison check, locking the user out.
* **How to Fix**:
  1. **Remove** `isStrongPassword()` validation from `validateLogin`. Login routes should only validate that the password is a non-empty string; they should not enforce strength rules.
  2. **Add** `isStrongPassword()` validation to the `/set-password` route to ensure password quality is enforced upon creation.

---

### 3.2 Fragile Regex-Based Java Code Wrapping
* **Location**: [submit.controller.js](file:///c:/react-3/Platform/backend/src/controllers/submit.controller.js#L32-L39)
* **Problem**: 
  To support Java execution, the backend identifies the user's primary class using a regex:
  ```javascript
  const classMatch = code.match(/(?:public\s+)?class\s+([A-Za-z_$][\w$]*)/);
  ```
  If the matched class is not `Main`, it creates a `Main` class wrapper to forward execution.
  This regex matches the first occurrence of `class <Name>`. If a user includes a comment block or string at the top of their file containing the word "class" (e.g., `// This class represents a solution`), the regex matches `represents` or `solution` as the primary class name. This results in compilation failure when the backend attempts to wrap it.
* **How to Fix**:
  To parse comments properly without full AST parser overhead, strip single-line and multi-line comments from the code *before* running the regex match:
  ```javascript
  function stripComments(code) {
    return code
      .replace(/\/\*[\s\S]*?\*\//g, "") // remove block comments
      .replace(/\/\/.*/g, "");         // remove line comments
  }
  ```

---

## ⚡ 4. Performance & Scaling Bottlenecks

### 4.1 In-Memory Filtering and Scaling Bottleneck in Problem Queries
* **Location**: [problem.service.js](file:///c:/react-3/Platform/backend/src/services/problem.service.js#L29-L45)
* **Problem**: 
  To filter problems by status (`solved` vs `unsolved`), `fetchAllProblems` loads all problems from MongoDB into Node.js heap memory, maps over them to check status, and then performs in-memory javascript filtering:
  ```javascript
  const problems = await problemModel.find(mongoFilter).select("_id title difficulty tags").sort({ title: 1 });
  // ... maps and checks solvedSet
  if (status && status !== "all") {
    return problemsWithStatus.filter((problem) => problem.status === status);
  }
  ```
  This is an $O(N)$ operation that is extremely memory-intensive. As the database grows to thousands of problems, this code will exhaust server memory and block the Node.js event loop, preventing other users from interacting with the platform.
* **How to Fix**:
  Use **MongoDB Aggregation Pipelines** (`$lookup` and `$match`) to join and filter solved/unsolved problems directly at the database layer. This allows the database to filter records using indexes and returns only the necessary subset. Implement **Pagination** (using `.limit()` and `.skip()`) to avoid loading all problems at once.

---

### 4.2 Inactive/Unconnected Redis Configuration
* **Location**: [redis.js](file:///c:/react-3/Platform/backend/src/config/redis.js)
* **Problem**: 
  The file `redis.js` defines `connectRedis` and configuration, and the architecture diagram claims Redis is in use. However, **`connectRedis` is never imported or called** in `server.js` or `app.js`. Redis is completely inactive in the application, and no caching or submission queuing is actually taking place.
* **How to Fix**:
  1. Import and call `connectRedis()` in `server.js`:
     ```javascript
     import { connectRedis } from "./src/config/redis.js";
     // ...
     connectRedis();
     ```
  2. Implement Redis caching for static/semi-static data (like problem details) or use it for rate-limiting.

---

### 4.3 Inconsistent Middleware Token Handling
* **Location**: [auth.middleware.js](file:///c:/react-3/Platform/backend/src/middlewares/auth.middleware.js#L19) and [auth.middleware.js:L40](file:///c:/react-3/Platform/backend/src/middlewares/auth.middleware.js#L40)
* **Problem**: 
  - `authUser` queries the database and sets `req.user = user` (a Mongoose Document).
  - `authAdmin` sets `req.user = decoded` (a plain JavaScript object payload from the JWT).
  
  If any code or middleware shared by admin routes expects `req.user` to be a Mongoose Document (e.g. checking Mongoose virtuals, calling `.save()`, or populating fields), it will crash when invoked by an admin.
* **How to Fix**:
  Make `authAdmin` consistent with `authUser` by querying the user document:
  ```javascript
  const user = await userModel.findById(decoded.id);
  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }
  req.user = user; // Set as Mongoose Document, not decoded payload
  ```

---

## 🌐 5. System Configuration Issues

### 5.1 Invalid DNS Server Configuration
* **Location**: [server.js](file:///c:/react-3/Platform/backend/server.js#L6-L9)
* **Problem**: 
  The application entry point overrides the DNS resolvers using `dns.setServers()`:
  ```javascript
  dns.setServers([
    "0.0.0.0",
    "8.8.8.8"
  ]);
  ```
  `0.0.0.0` is a non-routable address; it cannot be queried as a DNS resolver. When Node.js tries to resolve external resources (like MongoDB Atlas, Judge0, or the Mistral AI API), it queries the first address in the array. This invalid lookup leads to timeouts or high latency as it waits to fall back to the secondary resolver (`8.8.8.8`).
* **How to Fix**:
  Remove `0.0.0.0` from the servers array. Better yet, let the host OS handle DNS resolution by removing the `dns.setServers` block entirely, or configure valid resolvers:
  ```javascript
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
  ```

---

## 🛠️ 6. Code Quality & Consistency

### 6.1 Inconsistent HTTP Response Formats
* **Location**: Multiple endpoints across [problem.controller.js](file:///c:/react-3/Platform/backend/src/controllers/problem.controller.js) and [submit.controller.js](file:///c:/react-3/Platform/backend/src/controllers/submit.controller.js)
* **Problem**: 
  Several controllers respond with plain text on errors or success (e.g., `res.status(400).send("ID is Missing")`), while others respond with structured JSON (e.g., `res.status(400).json({ message: "Problem not found" })`). 
  
  Inconsistent responses make it very difficult for the frontend client (like Axios interceptors or RTK Query) to parse errors cleanly, often leading to unhandled client-side JavaScript crashes when it attempts to call `.json()` or access properties on a raw string response.
* **How to Fix**:
  Standardize all controller outputs to return JSON responses:
  ```javascript
  // Change this:
  return res.status(400).send("ID is Missing");
  // To this:
  return res.status(400).json({ success: false, message: "ID is Missing" });
  ```
