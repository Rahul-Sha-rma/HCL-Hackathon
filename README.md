# Vitalsync — React (Vite + TypeScript) frontend & Node (Express + MongoDB) server

Structure:
- original/   -> original uploaded project (untouched)
- client/     -> migrated frontend (Vite + TypeScript files copied from original)
- server/     -> Node.js + Express server with MongoDB, Mongoose, JWT auth

Quick start:

1) Server
   - Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`
   ```
   cd server
   npm install
   npm run dev
   ```

2) Client
   ```
   cd client
   npm install
   npm run dev
   ```

Notes:
- Server provides auth endpoints at `/api/auth/register` and `/api/auth/login`.
- Protected endpoint `/api/me` requires `Authorization: Bearer <token>`.
- User model supports roles: `patient` and `doctor`. Add extra fields as needed.
