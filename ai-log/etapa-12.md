# Jurnal AI — Etapa 12: Containerizare (Docker Compose)

- **Obiectiv:** Pornirea întregii aplicații de service auto (MariaDB, backend Express, frontend React) cu o singură comandă, `docker compose up --build`, pe orice calculator cu Docker.
- **Ce s-a realizat:**
  - `backend/src/server.js`: reîncercări la conectarea cu baza de date (10 încercări, la 3 secunde), pentru pornirea în Docker.
  - `backend/Dockerfile` (node:22-alpine, `npm ci --omit=dev`, rulează ca utilizatorul `node`, nu root) și `backend/.dockerignore`.
  - `frontend/Dockerfile` în doi pași: build cu Node, apoi servire cu nginx; `VITE_API_URL` dat ca argument de build (`http://localhost:3001`, adresa văzută de browser). `frontend/nginx.conf` cu `try_files` pentru React Router și `frontend/.dockerignore`.
  - `docker-compose.yml` cu trei servicii (`db`, `backend`, `frontend`): backendul folosește `DB_HOST: db`, pornește după ce baza e `healthy`, iar `CORS_ORIGIN` este `http://localhost:8080`. Baza nu mai publică portul 3306.
  - `.env.example` cu `JWT_SECRET` de test, `FRONTEND_PORT=8080` și `BACKEND_PORT=3001`; secretele obligatorii folosesc `${VAR:?mesaj}`.
- **Verificare:** pornire de la zero cu `docker compose down -v` și `docker compose up --build`, autentificare pe portul 8080, reîncărcarea paginii `/tasks/1`, datele păstrate după `down` și `up`.
