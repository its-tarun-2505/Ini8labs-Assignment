# Medical Documents Portal — README

Overview

This repository is a simple full-stack application for uploading and managing PDF medical documents. It includes a React frontend (Vite) and an Express backend that stores files in a local `uploads/` folder and metadata in a PostgreSQL database.

Project layout

- `client/` — React + Vite frontend (UI for upload, preview, download, delete)
- `server/` — Express backend and API logic
- `uploads/` — storage for uploaded PDF files
- `design.md` — design document (tech choices, API spec)

Quick start (local)

Prerequisites
- Node.js (16+)
- npm or yarn
- PostgreSQL running locally with a database named `patient_docs`

1) Create the database and table (Postgres)

Run these SQL commands in psql or your DB GUI:

```sql
CREATE DATABASE patient_docs;

-- Connect to patient_docs and create table:
CREATE TABLE IF NOT EXISTS documents (
  id SERIAL PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT NOT NULL,
  size INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

2) Backend — install and run

```bash
cd server
npm install
node server.js
# ensure Postgres credentials in server/config/db.js match your local setup
```

Server runs at `http://localhost:5000` and API base is `http://localhost:5000/api/documents`.

3) Frontend — install and run

```bash
cd client
npm install
npm run dev
```

Frontend runs on Vite dev server (by default `http://localhost:5173`). The UI talks to the backend at `http://localhost:5000` (hardcoded in `client/src/api.js`).

Example API calls

- Upload (curl):
```bash
curl -F "file=@/path/to/document.pdf" http://localhost:5000/api/documents
```
- List:
```bash
curl http://localhost:5000/api/documents
```
- Download:
```bash
curl -LO http://localhost:5000/api/documents/1/download
```
- Delete:
```bash
curl -X DELETE http://localhost:5000/api/documents/1
```
