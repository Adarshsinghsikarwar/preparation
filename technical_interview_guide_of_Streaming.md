# StreamVault — Adaptive Video Streaming Platform
## Technical Interview Preparation & Architecture Guide

This document provides a clean, comprehensive, and interview-ready analysis of the **StreamVault** video streaming project. It is structured to help you discuss the project's architecture, database design, asynchronous workflows, and trade-offs during technical interviews with a Technical Head.

---

## 1. Architectural Overview & Tech Stack

StreamVault is a modern, full-stack video library and streaming application designed to deliver smooth, buffer-free video playback through **Adaptive Bitrate (ABR)** streaming.

```
┌──────────────────────────────────────────────────────────────┐
│                  FRONTEND (Next.js App Router)               │
│   • TypeScript / React Hooks    • Custom CSS Variables       │
│   • Hls.js (MSE Engine)          • Axios Interceptors (JWT)   │
└──────────────────────────────┬───────────────────────────────┘
                               │ HTTP API Calls / HLS Stream
                               ▼
┌──────────────────────────────────────────────────────────────┐
│                    BACKEND (Express.js / Node)               │
│   • ES Modules / TypeScript      • JWT Authorization          │
│   • Multer (File Ingestion)      • Cloudinary SDK Transcoder   │
└──────────────────────────────┬───────────────────────────────┘
                               │
               ┌───────────────┴───────────────┐
               ▼                               ▼
┌──────────────────────────────┐┌──────────────────────────────┐
│      DATABASE (MongoDB)      ││   TRANSCODER (Cloudinary)    │
│   • Prisma Client ORM        ││   • Eager Asynchronous Trans │
│   • Users / Videos Schemas   ││   • Multi-Bitrate HLS (.m3u8)│
└──────────────────────────────┘└──────────────────────────────┘
```

### Key Technologies Utilized
*   **Frontend**: 
    *   **Next.js 15 (App Router)** & **TypeScript** for structured page design and type-safe development.
    *   **Hls.js**: A JavaScript library that implements an HLS client. It relies on HTML5 video and Media Source Extensions (MSE) to handle buffer management, adaptive switching, and decoding.
    *   **Axios**: Configured with request interceptors to dynamically attach JWT session tokens stored in `localStorage`.
*   **Backend**:
    *   **Express.js (v5.x)**: Serving as the API routing layer.
    *   **Prisma ORM**: Providing type-safe queries and relational modeling for MongoDB database collections.
    *   **Multer**: Handling multipart/form-data requests for binary file uploads.
*   **Cloud Ingestion & Video Processing**:
    *   **Cloudinary SDK**: Leveraged to upload raw video assets and execute **eager asynchronous transcoding** into an HTTP Live Streaming (HLS) stream with an adaptive streaming profile (`auto`).
*   **Database**:
    *   **MongoDB**: Flexible document database used to log user credentials and video processing states.

---

## 2. Core Concepts: HTTP Live Streaming (HLS)

To stand out in your interview, you must be able to detail exactly how the streaming protocol functions.

### What is HLS?
HTTP Live Streaming (HLS) is an HTTP-based adaptive bitrate streaming communications protocol developed by Apple.
1.  **Segmentation**: The source video file (e.g., `.mp4`) is chopped into short, chronological segments of equal duration—typically between 2 to 10 seconds. These are saved as `.ts` (Transport Stream) files.
2.  **Playlists (`.m3u8`)**: An HLS stream is defined by text index files called playlists. 
    *   **Master Playlist (`.m3u8`)**: A manifest listing the URLs and metadata of the individual variant streams (resolutions/bitrates) available.
    *   **Media Playlist (`.m3u8`)**: A playlist containing the direct URLs of the individual `.ts` segment chunks for a specific resolution.
3.  **Adaptive Bitrate Control (ABR)**: The client-side player (e.g., `Hls.js`) reads the Master Playlist, dynamically measures download speed and packet delay, and chooses the highest quality Media Playlist that the connection can support without buffer stalls. If bandwidth drops, it switches to a lower bitrate variant mid-stream seamlessly.

---

## 3. Database Schema Design (Prisma)

StreamVault uses a relational document layout inside MongoDB, managed via **Prisma ORM** (`schema.prisma`).

```prisma
datasource db {
  provider = "mongodb"
  url      = env("MONGODB_URI")
}

model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  videos    Video[]
}

model Video {
  id               String   @id @default(auto()) @map("_id") @db.ObjectId
  videoId          String   @unique
  processingStatus String   // PENDING, COMPLETED, FAILED
  streamUrl        String?
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
  userId           String?  @db.ObjectId
  user             User?    @relation(fields: [userId], references: [id])
}
```

### Schema Architecture Points
*   **One-to-Many Relationship**: A `User` can upload multiple `Video` files. This is mapped via Prisma's `@relation` mechanism linking `Video.userId` to `User.id`.
*   **Object ID Mapping**: Since MongoDB is the target, database keys map explicitly to `@db.ObjectId` using `@map("_id")`.
*   **Processing States**: The `processingStatus` string tracks the pipeline stage:
    1.  `PENDING`: Local file uploaded; cloud transcoding initiated.
    2.  `COMPLETED`: Cloudinary transcoding completed; `.m3u8` URL stored in `streamUrl`.
    3.  `FAILED`: Transcoding failed or was aborted.

---

## 4. End-to-End Workflows

### A. Video Upload & Asynchronous Transcoding Flow
The backend operates asynchronously to avoid keeping client requests hanging during CPU-heavy video compression.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Frontend Client
    participant Server as Express Server
    participant DB as MongoDB (Prisma)
    participant Cloud as Cloudinary SaaS

    Client->>Server: POST /api/v1/videos/upload (Multipart Video File + JWT)
    Note over Server: Multer saves file to temporary local path
    Server->>DB: Create Video Record (status: PENDING)
    
    Server->>Cloud: Upload File Asynchronously (eager_async: true, profile: 'auto', format: 'm3u8')
    Note over Server: Trigger background callback loop
    
    Server-->>Client: 200 OK Response (Video Uploaded, Processing Started)
    Note over Client: Frontend displays "Transcoding Video..." spinner
    Note over Server: Delete temporary local file (fs.unlink)
    
    Note over Cloud: Cloudinary transcodes video to multi-bitrate HLS (144p - 1080p)
    
    Cloud->>Server: Async Ingest Callback Complete
    Server->>DB: Update Status to COMPLETED & Save streamUrl (.m3u8)
```

### B. Client Polling & Playback Flow
While transcoding occurs in the background, the client continuously requests updates.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Frontend Client
    participant Server as Express Server
    participant DB as MongoDB (Prisma)
    
    loop Every 5 Seconds
        Client->>Server: GET /api/v1/videos/:videoId
        Server->>DB: Query Video Status
        DB-->>Server: Return record
        Server-->>Client: 200 OK Status Response
    end
    Note over Client: Status changes from PENDING to COMPLETED
    Client->>Client: Instantiate Hls.js with streamUrl (.m3u8)
    Client->>Client: Mount video player & play stream
```

---

## 5. API Specification

All API endpoints are prefixed with `/api/v1`.

### Authentication Endpoints
#### 1. Register User
*   **Endpoint**: `POST /auth/register`
*   **Request Body**:
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "password": "password123"
    }
    ```
*   **Response (201 Created)**:
    ```json
    {
      "message": "User registered successfully",
      "token": "eyJhbGciOiJIUzI1NiIsIn...",
      "user": {
        "id": "60d5ec49f3e4b213c49e7a83",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
    ```

#### 2. User Login
*   **Endpoint**: `POST /auth/login`
*   **Request Body**:
    ```json
    {
      "email": "john@example.com",
      "password": "password123"
    }
    ```
*   **Response (200 OK)**:
    ```json
    {
      "message": "User logged in successfully",
      "token": "eyJhbGciOiJIUzI1NiIsIn...",
      "user": {
        "id": "60d5ec49f3e4b213c49e7a83",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
    ```

#### 3. User Identity Profile
*   **Endpoint**: `GET /auth/me`
*   **Headers**: `Authorization: Bearer <token>`
*   **Response (200 OK)**:
    ```json
    {
      "user": {
        "id": "60d5ec49f3e4b213c49e7a83",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
    ```

---

### Video Management Endpoints (Protected by JWT Auth)
#### 1. Upload Video
*   **Endpoint**: `POST /videos/upload`
*   **Headers**: `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`
*   **Form Data**: `video: [File Binary]`
*   **Response (200 OK)**:
    ```json
    {
      "sucess": true,
      "message": "Video uploaded and is processing successfully",
      "data": "https://res.cloudinary.com/cloud_name/video/upload/sp_auto/video_streaming/17123456789.m3u8"
    }
    ```

#### 2. Get Video Status
*   **Endpoint**: `GET /videos/:videoId`
*   **Headers**: `Authorization: Bearer <token>`
*   **Response (200 OK)**:
    ```json
    {
      "success": true,
      "data": {
        "videoId": "17123456789",
        "processingStatus": "COMPLETED",
        "streamUrl": "https://res.cloudinary.com/cloud_name/video/upload/sp_auto/video_streaming/17123456789.m3u8"
      }
    }
    ```

#### 3. List Library Videos
*   **Endpoint**: `GET /videos`
*   **Headers**: `Authorization: Bearer <token>`
*   **Response (200 OK)**:
    ```json
    {
      "success": true,
      "data": [
        {
          "id": "60d5ec49f3e4b213c49e7a90",
          "videoId": "17123456789",
          "processingStatus": "COMPLETED",
          "streamUrl": "https://res.cloudinary.com/cloud_name/video/upload/sp_auto/video_streaming/17123456789.m3u8",
          "createdAt": "2026-07-06T10:00:00.000Z",
          "userId": "60d5ec49f3e4b213c49e7a83"
        }
      ]
    }
    ```

---

## 6. Technical Interview Questions & Discussion Points

These scenarios are specifically designed to simulate questions a **Technical Head** will ask to test your architectural depth and engineering decisions.

### Q1: Why did you choose HLS over simple MP4 progressive download?
> **Answer**: Progressive downloads (like loading a static `.mp4` link) force the user's browser to download the entire file linearly. This creates significant issues:
> 1. **High Bandwidth Waste**: If a user clicks a 2GB 1080p video, watches 10 seconds, and leaves, the browser may have pre-buffered 500MB of data. This causes high egress costs for the platform and high data usage for mobile users.
> 2. **No Adaptive Scaling**: If a user's network speed suddenly drops (e.g., entering a tunnel), an MP4 stream freezes to buffer. In contrast, HLS segments the video and uses Adaptive Bitrate (ABR). The player detects the latency increase and automatically drops from 1080p to 480p or 360p mid-stream, ensuring uninterrupted playback.

### Q2: Why offload transcoding to Cloudinary instead of running FFmpeg on your local Express server?
> **Answer**: Running FFmpeg transcoding processes directly on the application server is a major CPU bottleneck.
> * If three users simultaneously upload a 4K video, the server's CPU spikes to 100%, causing incoming API requests (login, list videos) to time out.
> * Offloading this to a dedicated SaaS provider (Cloudinary) using eager asynchronous transformations keeps the Node.js event loop free. Our server acts as an orchestrator, receiving the file, sending a quick upload request, and returning a 200 response immediately. The CPU-heavy processing happens entirely on Cloudinary's auto-scaling cloud infrastructure.

### Q3: How does the client player interface with the HLS stream, and what is Hls.js doing?
> **Answer**: HTML5 `<video>` tags do not natively support HLS playlists on all desktop browsers (like Chrome or Firefox).
> * The frontend uses `Hls.js`, which leverages **Media Source Extensions (MSE)**. MSE is a browser API that allows JavaScript to build media streams dynamically.
> * `Hls.js` fetches the `.m3u8` playlist index, requests the chronological `.ts` file segments via standard AJAX requests, feeds them into the MSE buffer, and plays them through the HTML5 audio/video engine.
> * On Safari (macOS/iOS), which supports HLS natively, we fall back to setting the video element's source (`video.src`) directly to the `.m3u8` file.

### Q4: Talk about CORS configuration. Why is it dynamic in your `index.ts`?
> **Answer**: CORS (Cross-Origin Resource Sharing) is handled dynamically to support seamless switching between development environments and production.
> * We check the incoming request headers. If the origin matches a local development host (`localhost` or `127.0.0.1` on any port) or matches the configured `FRONTEND_URL` environment variable, we whitelist it.
> * This prevents browser runtime security blocks during development, while ensuring that unauthorized third-party domains cannot hijack database actions or media assets in production.

### Q5: How is video security managed? Can someone access another user's stream?
> **Answer**: 
> 1. Database-level authorization: The `/videos` endpoint uses a custom Express authentication middleware (`authenticateToken`). It verifies the JWT signature and queries database records filtering by `req.user.id`. A user can only fetch their own catalog.
> 2. Public CDN vs Private Security: Currently, Cloudinary streaming URLs are public. To restrict access in a production environment, we would implement Cloudinary **Signed URLs** or **Token Authentication** headers. This ensures video URLs expire after a short time (e.g., 1 hour), requiring the user to authenticate through the application to get a fresh playback token.

---

## 7. Key Architecture Best Practices in the Codebase

1.  **Repository Pattern**: Controllers do not query the database directly. Database actions are isolated inside the `repositories` directory (e.g., `user.repository.ts`, `video.repository.ts`). This abstracts database query operations, making it easy to swap MongoDB/Prisma for PostgreSQL, MySQL, or another database in the future without modifying business logic in the controllers.
2.  **Stateless Session Management**: Authentication is entirely stateless using JWTs. The server signs the user details into a token and sends it to the client. The server does not store active sessions in RAM (which would limit scale-out capacity).
3.  **Local Storage Cleanup**: The backend deletes local files uploaded to `uploads/` immediately after uploading them to Cloudinary. This prevents server hard drives from running out of space when handling large file streams.
