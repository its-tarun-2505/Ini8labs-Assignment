# Project Design — Medical Documents Portal

1. Tech Stack Choices

- Frontend: React (Vite)
  - Why: The client folder uses Vite and React components (`client/package.json`, `client/src`). Vite provides a fast dev server and modern build tooling which is suitable for an intern-level project.
- Backend: Node.js + Express
  - Why: The server is implemented with Express (`server/app.js`, `server/server.js`). Express is minimalist, well-documented, and easy to reason about for CRUD-style REST APIs.
- Database: PostgreSQL (local)
  - Why: The project connects to PostgreSQL via `pg` in `server/config/db.js`. Postgres was chosen here for reliability and simple SQL features; for a local demo it works fine.

Q4 — Supporting 1,000 users (short notes)
- Use cloud object storage (S3) for files instead of local `uploads/`.
- Move DB to a managed cloud instance (RDS, Cloud SQL) with read replicas as needed.
- Add authentication/authorization (JWT/OAuth) and per-user isolation.
- Add pagination and lazy-loading for lists, background jobs for heavy processing.
- Use connection pooling, caching (Redis), and deploy backend behind a load balancer.

2. Architecture Overview

- Browser (React app) ↔ HTTP ↔ Express backend (/api/documents)
- Express stores file bytes in local `uploads/` and file metadata in PostgreSQL `documents` table.
- Endpoints are exposed under `/api/documents` and static files served at `/uploads`.

3. API Specification

Base URL: `http://localhost:5000/api/documents`

- POST /documents (Upload a PDF)
  - URL & Method: `POST /api/documents`
  - Request: multipart/form-data with field `file` (PDF)
  - Success Response: 201
    {
      "message": "File uploaded successfully"
    }
  - Errors: 400/500 (invalid file, server error)

- GET /documents (List all documents)
  - URL & Method: `GET /api/documents`
  - Request: none
  - Success Response: 200 JSON array of document records
    [
      {
        "id": 1,
        "filename": "1680000000000-example.pdf",
        "original_name": "example.pdf",
        "size": 12345,
        "created_at": "2025-12-28T..."
      }
    ]

- GET /documents/:id/download (Download a file)
  - URL & Method: `GET /api/documents/:id/download`
  - Response: triggers file download with original filename

- GET /documents/:id/preview (Preview file inline)
  - URL & Method: `GET /api/documents/:id/preview`
  - Response: `Content-Type: application/pdf` and the PDF bytes (for embedding via iframe)

- DELETE /documents/:id (Delete a file)
  - URL & Method: `DELETE /api/documents/:id`
  - Success Response: 200
    {
      "message": "File deleted successfully"
    }

4. Data Flow Description

- Upload flow:
  1. User selects or drops a PDF in the React UI (`client/src/components/Upload.jsx`).
  2. Client builds a `FormData` with field `file` and POSTs to `/api/documents`.
  3. Express `multer` middleware (`server/middleware/upload.js`) stores the file in `uploads/` and provides `req.file`.
  4. Controller (`server/controllers/document.controller.js`) saves metadata (filename, original_name, size) to Postgres `documents` table.
  5. Client refreshes list from `GET /api/documents`.

- Download/Preview flow:
  1. Client opens `/api/documents/:id/preview` in iframe or calls `:id/download` to download.
  2. Controller looks up filename in DB and streams the file from `uploads/`.

5. Assumptions

- Single-user demo: no authentication implemented (project assumes one user).
- File type restricted to PDF (enforced by `multer` fileFilter in `server/middleware/upload.js`).
- No explicit file-size enforcement in code; assume reasonable limit (e.g., 10–20 MB) for local testing.
- Postgres is available locally and database `patient_docs` is set up (connection in `server/config/db.js`).

Notes & Next steps

- To fully harden this for more users, add authentication, input validation, rate limiting, and move file storage to S3. For tests, add integration tests for endpoints.
