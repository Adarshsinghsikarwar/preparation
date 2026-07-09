# 🚀 Coding Platform & AI Learning Assistant: Technical Interview Handbook

This document serves as your complete guide to explaining the architecture, code implementation, technical trade-offs, and design choices of this project during a technical interview.

---

## 📌 1. Project Executive Summary

### What is the Platform?
It is a **Full-Stack Online Judge & AI-Assisted Learning Platform** where users can browse algorithmic coding challenges, write code in an interactive in-browser Monaco Editor, run their code against visible test cases, and submit their solutions to be graded against hidden test cases. 

### Key Project Highlights (What will impress interviewers):
1. **Sandboxed Code Execution**: Real-time multi-language execution (JavaScript, Java, C++) using the **Judge0 API** with dynamic Java wrapper compilation.
2. **AI Coding Mentor**: Context-aware coding assistant integrated via the **Mistral AI API** that analyzes user editor code and provides concept-focused hints without giving away the direct solution.
3. **Enterprise-Grade Auth & Session Security**: Secure authentication featuring **Google OAuth 2.0 (Passport)** and local authentication. Implements access token/refresh token rotation, HTTP-only cookies, password hashing with `bcrypt`, and session-level revocation (Logout All).
4. **Admin Verification Loop**: Before administrators can publish a new coding problem, the backend runs their reference solution against the test cases using Judge0. This prevents broken challenges or incorrect test cases from reaching the database.

---

## 🛠️ 2. Technology Stack

| Layer | Technology Used | Reason for Choice |
| :--- | :--- | :--- |
| **Frontend Core** | React 19, React Router v7 | Dynamic view rendering, fast SPA navigation, and modern component lifecycle hooks. |
| **State Management** | Redux Toolkit (RTK), React-Redux | Centralized global state for user authentication and active problem execution workspace variables. |
| **Styling & UI** | TailwindCSS v4, DaisyUI | Modern utility-first styling with high-performance CSS compilation and premium components. |
| **Code Editor** | `@monaco-editor/react` | Visual and functional parity with VS Code (intellisense, syntax coloring) directly in the browser. |
| **Backend Core** | Node.js, Express (v5) | Event-driven, non-blocking I/O ideal for API routing and orchestrating multiple external services. |
| **Database** | MongoDB, Mongoose ODM | Document database for flexible schemaless definitions of test cases and problem data structures. |
| **Sandboxed Exec** | Judge0 API | Securely compiles and executes user code in sandboxed containers, protecting the primary server. |
| **AI Integration** | Mistral AI API (`open-mistral-7b`) | High-performance open-source LLM for real-time code reviews and hints. |
| **Email & Alerts** | Nodemailer, Google OAuth2, Ethereal | Transactional welcome emails and admin status alerts with robust testing fallbacks. |

---

## 📐 3. System Architecture & Request Flows

### High-Level System Architecture
```mermaid
graph TD
    User([User's Browser])
    
    subgraph Frontend [React Single Page Application]
        Vite[Vite Bundler / Dev Server]
        Monaco[Monaco Code Editor]
        Redux[Redux Store Auth & Problem state]
    end
    
    subgraph Backend [Express API Server]
        AuthRouter[Auth Route & JWT Verify]
        ProblemRouter[Problem CRUD Controller]
        SubmitRouter[Submission Exec Controller]
        AIService[AI Prompt Service]
    end
    
    subgraph Databases [Data Storage]
        MongoDB[(MongoDB Atlas)]
        Redis[(Redis Cloud - Configured)]
    end
    
    subgraph ThirdParty [Third-Party APIs]
        Judge0[Judge0 Sandbox Execution]
        Mistral[Mistral AI API]
        Gmail[Google Gmail API / SMTP]
    end

    User -->|HTTP / Cookies| Frontend
    Frontend -->|REST API Requests| AuthRouter
    Frontend -->|REST API Requests| ProblemRouter
    Frontend -->|REST API Requests| SubmitRouter
    
    AuthRouter -->|Store User & Sessions| MongoDB
    ProblemRouter -->|Store Challenges| MongoDB
    SubmitRouter -->|Record Submissions| MongoDB
    
    SubmitRouter -->|Batch Compile Code| Judge0
    SubmitRouter -->|Send Registration Alerts| Gmail
    AIService -->|Contextual Prompting| Mistral
    SubmitRouter -.->|Pre-configured Cache/Queue| Redis
```

---

## 💾 4. Database Schema Design (MongoDB Model Specifications)

The database consists of four core models defined using Mongoose schemas. Knowing these schemas inside-out shows interviewers your ability to design normalized, relational-style structures in a NoSQL database.

### 4.1 User Schema (`User`)
Stores user profiles, roles, authentication providers, and solved problem tracking.
```javascript
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, minLength: 2, maxLength: 20 },
  lastName: { type: String, default: "" },
  emailId: { type: String, required: true, unique: true, trim: true, lowercase: true },
  age: { type: Number, min: 5, max: 80, default: 18 },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  problemSolved: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],
  password: { type: String, minLength: 8 },
  authProvider: { type: String, enum: ["local", "google"], default: "local" },
  verified: { type: Boolean, default: false }
}, { timestamps: true });
```
* **Key Detail**: A database post-hook triggers on user deletion to automatically clean up all submission documents linked to that user:
  ```javascript
  userSchema.post("findOneAndDelete", async function (userInfo) {
    if (userInfo) {
      await mongoose.model("Submission").deleteMany({ userId: userInfo._id });
    }
  });
  ```

### 4.2 Problem Schema (`Problem`)
Stores challenge details, difficulty tiers, tags, visible test cases, and hidden test cases.
```javascript
const problemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true },
  tags: { 
    type: [String], 
    enum: ["Array", "String", "Dynamic Programming", "Graph", "Tree", "Math"], 
    required: true 
  },
  visibleTestCases: [{
    input: { type: String, required: true },
    output: { type: String, required: true },
    explanation: { type: String, required: true }
  }],
  hiddenTestCases: [{
    input: { type: String, required: true },
    output: { type: String, required: true }
  }],
  startCode: [{
    language: { type: String, enum: ["javascript", "c++", "java"], required: true },
    initialCode: { type: String, required: true }
  }],
  referenceSolution: [{
    language: { type: String, enum: ["javascript", "c++", "java"], required: true },
    completeCode: { type: String, required: true }
  }],
  problemCreator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
});
```

### 4.3 Submission Schema (`Submission`)
Tracks code runs/submissions, execution speeds, memory usage, test outputs, and errors.
```javascript
const submissionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  problemId: { type: Schema.Types.ObjectId, ref: "Problem", required: true },
  code: { type: String, required: true },
  language: { type: String, enum: ["javascript", "c++", "java"], required: true },
  status: { type: String, enum: ["pending", "accepted", "wrong", "error"], default: "pending" },
  runtime: { type: Number, default: 0 }, // Milliseconds
  memory: { type: Number, default: 0 }, // Kilobytes
  errorMessage: { type: String, default: "" },
  testCasesPassed: { type: Number, default: 0 },
  testCasesTotal: { type: Number, default: 0 }
}, { timestamps: true });
```
* **Performance Optimization**: An index is created on `{ userId: 1, problemId: 1 }` to guarantee high-performance queries when fetching a user's submission history for a specific problem.

### 4.4 Session Schema (`Session`)
Tracks active sessions across different devices to enable single-sign-on (SSO) auditing and session revocation.
```javascript
const sessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  refreshTokenHash: { type: String, required: true },
  ip: { type: String, required: true },
  userAgent: { type: String, required: true },
  revoked: { type: Boolean, default: false }
});
```

---

## 🔒 5. Authentication, JWT, & Session Security Flow

Our auth architecture is designed to prevent session hijacking and cross-site scripting (XSS) while offering an elegant social login experience.

```
[Local Signup] ───────────────────> Hash Password (bcrypt) ──> Send Welcome Email (Nodemailer)
[Google OAuth Login] ──> Passport ──> User Exists? 
                             │
                             ├─(No)──> Save User (No Password) ──> Temp Set-Password Token ──> Redirect to Set Password
                             └─(Yes)─> Issue Session & Tokens ──> Redirect with AccessToken
```

### 5.1 Access vs. Refresh Token Strategy
1. **Access Token (JWT)**:
   - **Lifespan**: 15 minutes.
   - **Transmission**: Sent via HTTP headers (`Authorization: Bearer <token>`).
   - **Storage**: Kept in frontend memory (Redux State) to prevent XSS storage extraction.
2. **Refresh Token (JWT)**:
   - **Lifespan**: 7 days.
   - **Transmission**: Sent via `httpOnly`, `secure`, and `sameSite` cookies.
   - **Storage**: Decoupled from JavaScript reach, mitigating CSRF risks via lax/strict policies.
   - **Database Store**: The backend hashes refresh tokens inside the `Session` schema. To verify a session, the backend decodes the cookie JWT, checks active sessions for that user ID, and matches the refresh token against `Session.refreshTokenHash` using `bcrypt.compare`.

### 5.2 Logout All Sessions (Session Revocation)
When a user clicks "Logout of all devices," the backend updates all sessions associated with that user's ID to `revoked: true`:
```javascript
await sessionModel.updateMany(
  { user: decoded.id, revoked: false },
  { revoked: true }
);
```
During the next API call, any matching session check will fail, forcing an automatic re-login on all devices.

---

## 💻 6. Deep-Dive: Code Execution Engine (Judge0 API Integration)

When a user clicks **Run** or **Submit**, their code undergoes automated validation and compilation on a remote Judge0 server.

### 6.1 Run Code vs. Submit Code
- **Run Code**: The backend compiles and executes user code against **visible test cases** only. It does not record the submission in the database or update the user's solved statistics.
- **Submit Code**: The backend runs the code against **hidden test cases**. It saves a `Submission` document, computes overall CPU execution time, aggregates peak memory usage (KB), and updates the User's `problemSolved` array if all test cases pass.

### 6.2 The Java Execution Challenge: Dynamic Source Wrapping
Online compilers (like Judge0) compile Java files that must contain a `class Main` with a `public static void main(String[] args)` method. However, users often write class names matching the challenge (e.g. `class Solution`) or omit public access modifiers.

To solve this, the backend dynamically inspects and pre-processes Java submissions using regex in `submit.controller.js`:
```javascript
function prepareJavaSourceForJudge(code) {
  // 1. Confirm class and main method are present
  const validation = validateJavaMainClass(code);
  if (!validation.ok) return validation;

  // 2. If Main class is already defined, run as-is
  if (/(?:public\s+)?class\s+Main\b/.test(code)) {
    return { ok: true, sourceCode: code };
  }

  // 3. Otherwise, locate the custom primary class
  const classMatch = code.match(/(?:public\s+)?class\s+([A-Za-z_$][\w$]*)/);
  const primaryClassName = classMatch[1];

  // 4. Remove 'public' from the user's custom class to avoid multiple public classes
  const dePublicizedSource = code.replace(
    new RegExp(`public\\s+class\\s+${primaryClassName}\\b`),
    `class ${primaryClassName}`
  );

  // 5. Append a wrapper 'Main' class that redirects command line execution to the user's custom class
  const wrappedSource = `${dePublicizedSource}\n\nclass Main {\n  public static void main(String[] args) {\n    ${primaryClassName}.main(args);\n  }\n}`;

  return { ok: true, sourceCode: wrappedSource };
}
```

### 6.3 Batching and Polling Logic
To avoid blocking thread execution, Judge0 handles queries asynchronously via a batch submission loop:
1. **Submit Batch**: Backend sends a `POST` request to `/submissions/batch` containing array objects of `{ source_code, language_id, stdin, expected_output }`.
2. **Tokens Retrieval**: Judge0 immediately returns unique transaction tokens (`{ token: "abc-123" }`) for each case.
3. **Optimized Polling**: The backend polls Judge0 using a `GET` request containing comma-separated tokens: `/submissions/batch?tokens=abc,def,ghi`. It repeats this every 1000ms until all submissions show a completed state (`status.id > 2`).

---

## 🤖 7. Deep-Dive: AI Coding Mentor (Mistral AI Integration)

Rather than acting as a simple shortcut that dumps code answers, the AI Coding Mentor acts as a tutor. It uses **prompt engineering** to evaluate code and suggest conceptual approaches.

### 7.1 System Prompts Design
When a user chats with the AI, the backend extracts:
1. The user's query (`message`).
2. The problem details (title, description, and visible test cases).
3. The user's current editor code and chosen programming language.

It structures a specialized **System Prompt** inside `user.controller.js` to bound the AI's behavior:
```javascript
const systemPrompt = `You are an encouraging and helpful AI coding assistant...
Challenge Title: ${problem.title}
Difficulty: ${problem.difficulty}
Description: ${problem.description}
Example Test Cases: ${...}

Guidelines:
1. Explain concepts, algorithmic patterns, and data structures.
2. If the user asks for a hint, give them a conceptual clue or pseudo-logic instead of the direct answer.
3. If they ask for a code review, analyze their logic for bugs, syntax errors, or complexity optimizations. Highlight issues clearly but don't just dump the completed solution code unless explicitly asked to do so.
4. Format all responses cleanly using Markdown, including bolding and code blocks.`;
```

### 7.2 Zero-API Key Fallback Simulation
To ensure a graceful developer experience when no `MISTRAL_API_KEY` is configured, the server executes deterministic, simulated responses. By parsing keywords in the incoming message, the AI service replies with customized concept explanations, hint guides, or code reviews:
* Keyword **"explain"** -> Concept explanation checklist.
* Keyword **"hint"** -> Hint constraints & algorithmic analysis hints.
* Keyword **"review"** / **"code"** -> Structural checks for syntax, division-by-zero, and off-by-one errors.

---

## 💡 8. Key Architectural & System Design Decisions

### 1. Servicing Both Frontend and Backend from a Single App Host
* **Decision**: In production, the React app's static build (`dist`) is served directly by the Express backend using `express.static`.
* **Trade-off**: While separating them (e.g. Frontend on Vercel, Backend on EC2) is standard for larger teams, hosting them together eliminates CORS preflight overhead in production, simplifies deployment pipelines, and avoids complex domain routing configurations.

### 2. Relational Aggregation Emulation in MongoDB
* **Decision**: Instead of mapping solved problems directly into user documents, we query solved problems dynamically by combining distinct submission ids and the user's solved array.
* **Trade-off**: This reduces database duplicate writes and keeps user objects lean, resulting in fast login times while maintaining referential integrity.

---

## 🙋 9. Anticipated Technical Interview Questions & Answers

### Q1: "Your code execution relies on external APIs (Judge0). If the network is slow or Judge0 goes down, how does your backend react?"
> **Answer**: "Currently, the backend will catch the Axios network failure, log the error, and return an HTTP 500 status code to the client to ensure the user is notified. To scale this, I would implement a **circuit breaker pattern** (using libraries like `opossum`). If Judge0 timeouts exceed a threshold, the breaker trips, and the backend immediately returns a friendly 'Execution server busy' message without wasting server sockets. I would also introduce an asynchronous task queue (like BullMQ backed by Redis) so users can submit code, get a job ID, and receive execution results asynchronously via WebSockets once Judge0 finishes, freeing up Express request threads."

### Q2: "Why did you use HTTP-Only Cookies for the Refresh Token and not LocalStorage?"
> **Answer**: "Storing authentication tokens in `LocalStorage` makes them vulnerable to **Cross-Site Scripting (XSS)**. If an attacker injects a malicious script via a third-party dependency, they can read `localStorage.getItem('token')` and steal the user's session. By using `httpOnly` cookies, the browser automatically appends the token to outgoing requests, but client-side JavaScript is completely blocked from reading the cookie. Setting the `secure: true` flag ensures it is only sent over HTTPS, and `sameSite: lax/strict` protects against **Cross-Site Request Forgery (CSRF)**."

### Q3: "Explain how you handle the database relationships between Users, Problems, and Submissions."
> **Answer**: "I designed a Hybrid Relational/Document schema using Mongoose. The `Problem` document is self-contained: it embeds the visible and hidden test cases, starting templates, and solutions as nested subdocuments since they are always fetched together. For submissions, I chose a reference-based model: the `Submission` schema stores the `userId` and `problemId` as ObjectIds. To query a user's dashboard statistics efficiently, I query `Submission.distinct('problemId', { userId, status: 'accepted' })` and populate the fields, which avoids heavy nested document queries."

### Q4: "How does your Java source code wrapper function work, and what security measures protect it?"
> **Answer**: "Since Judge0 requires Java classes to have the filename `Main.java` and a public class `Main` containing the entry point, the backend parses user code. It strips the `public` modifier from the user's custom class name (to avoid multiple public classes) and appends a thin class `Main` that invokes the user's class `main` method. 
> To protect against malicious code execution (like running `System.exit()` or accessing `Runtime.getRuntime().exec()`), the Judge0 platform executes the code inside isolated sandbox containers (with `gvisor` or `docker`) with strict resource constraints (CPU execution limits, memory limits, and disabled write access to the host file system)."

---

*Use this guide to review before your interviews. It covers database schema decisions, advanced security designs, code compiling workflows, and mock questions. Good luck!*
