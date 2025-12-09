# Design Document: Patient Health Portal

## 1. Tech Stack Choices

### Q1. What frontend framework did you use and why?
**Choice:** React.js (Vite)
**Justification:**
- **Component-Based Architecture:** I split the UI into reusable components (`UploadForm`, `DocumentList`, `Header`) to make the code maintainable and readable.
- **State Management:** React's `useState` and `useEffect` hooks efficiently handle the asynchronous data fetching and UI updates.
- **Vite:** Used for instant server start and fast hot-module replacement (HMR) during development.

### Q2. What backend framework did you choose and why?
**Choice:** Node.js with Express.js
**Justification:**
- **MVC Architecture:** I implemented a Model-View-Controller pattern (separating `routes`, `controllers`, and `middlewares`) to ensure the codebase is scalable and follows industry best practices.
- **Multer:** efficient middleware for handling `multipart/form-data` (file uploads).
- **Simplicity:** Express provides a thin layer of fundamental web application features without obscuring Node.js features.

### Q3. What database did you choose and why?
**Choice:** SQLite
**Justification:**
- **Portability:** It is serverless and zero-configuration. The database lives in a single file (`database.sqlite`), allowing the application to run locally on any machine without installing a database server.
- **Sufficiency:** For a single-user prototype handling file metadata, SQLite offers excellent read/write performance.

### Q4. If you were to support 1,000 users, what changes would you consider?
1.  **Cloud Storage:** Move away from local disk storage (`uploads/` folder) to Amazon S3 or Google Cloud Storage to ensure durability and infinite scalability.
2.  **Database Migration:** Switch to PostgreSQL to handle concurrent write operations and implement Row-Level Security (RLS).
3.  **Authentication:** Implement JWT (JSON Web Token) authentication to isolate user data.
4.  **CDN:** Serve static assets and downloaded PDFs via a CDN (Content Delivery Network) to reduce latency.

---

## 2. Architecture Overview

I have implemented a **Modular Architecture**:

**Frontend (React):**
- `components/`: Pure UI components (Forms, Lists).
- `services/`: Handles all HTTP/Axios requests to the backend.
- `App.jsx`: Manages application state.

**Backend (Express):**
- `controllers/`: Contains business logic (Upload, List, Delete).
- `routes/`: Defines API endpoints.
- `middlewares/`: Handles file validation (PDF only).
- `config/`: Database connection logic.

**Flow:**
[Browser] -> [React Service] -> [Express Router] -> [Controller] -> [SQLite DB] & [Local Disk]

---

## 3. API Specification

### 1. Upload Document
*   **URL:** `/api/documents/upload`
*   **Method:** `POST`
*   **Payload:** `multipart/form-data` (Key: `file`)
*   **Response:** `201 Created`
    ```json
    { "message": "File uploaded successfully", "id": 12 }
    ```

### 2. List Documents
*   **URL:** `/api/documents`
*   **Method:** `GET`
*   **Response:** `200 OK`
    ```json
    [ { "id": 1, "filename": "scan.pdf", "size": 1024, "created_at": "..." } ]
    ```

### 3. Download Document
*   **URL:** `/api/documents/:id`
*   **Method:** `GET`
*   **Response:** Binary File Stream (Download trigger)

### 4. Delete Document
*   **URL:** `/api/documents/:id`
*   **Method:** `DELETE`
*   **Response:** `200 OK`

---

## 4. Data Flow Description

**Scenario: User Uploads a File**
1.  User selects a PDF in `UploadForm`.
2.  `api.js` sends a POST request with the file.
3.  **Backend Middleware** (`fileUpload.js`) intercepts the request, checks if it is a PDF, and saves it to `uploads/`.
4.  **Controller** (`docController.js`) receives the file path and saves metadata (name, size) to SQLite.
5.  Frontend receives success response and auto-refreshes the list.

---

## 5. Assumptions
1.  **Single User:** The app assumes a single-tenant environment (no login required).
2.  **File Safety:** We assume the local file system is persistent.
3.  **Validation:** Only `.pdf` extensions and MIME types are allowed.