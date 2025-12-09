# Patient Health Portal (Full Stack Assessment)

A robust full-stack application for managing medical records. It allows patients to upload, view, download, and delete PDF documents securely.

## 🚀 Features
- **Clean UI:** Centered, responsive, and professional medical-themed interface.
- **Modular Backend:** Built with MVC architecture (Controllers, Routes, Services).
- **File Validation:** Strict validation for PDF files only.
- **Persistent Storage:** Metadata stored in SQLite, files stored locally.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Axios, CSS Modules
- **Backend:** Node.js, Express.js, Multer
- **Database:** SQLite3

## 📂 Project Structure
```bash
patient-portal-assignment/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Business logic
│   ├── middlewares/    # File upload logic (Multer)
│   ├── routes/         # API Endpoints
│   ├── uploads/        # Local file storage
│   └── server.js       # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── services/   # API calls (Axios)
│   │   └── App.css     # Styling
│   └── index.html
└── design.md           # Architecture & Design decisions



⚡ How to Run Locally
Prerequisites
Node.js (v14 or higher) installed.


1. Setup & Start Backend
Open a terminal and run:
cd backend
npm install
node server.js
Output: Server running on http://localhost:5000


2. Setup & Start Frontend
Open a new terminal and run:
cd frontend
npm install
npm run dev
Output: Local: http://localhost:5173


3. Usage
Open http://localhost:5173 in your browser.
Upload a PDF file to test the functionality.


✅ API Endpoints
Method	Endpoint	Description
POST	/api/documents/upload	Upload a new PDF
GET	/api/documents	List all documents
GET	/api/documents/:id	Download a specific file
DELETE	/api/documents/:id	Delete a file