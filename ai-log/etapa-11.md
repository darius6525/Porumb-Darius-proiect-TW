# Jurnal AI — Etapa 11: Autentificare (JWT)

- **Obiectiv:** Conturi de utilizator pentru aplicația de service auto (înregistrare, autentificare, ieșire din cont), parole salvate ca hash bcrypt, rute protejate cu JWT și lucrări separate pe utilizatori.
- **Ce s-a realizat:**
  - Backend: dependențele `bcryptjs` și `jsonwebtoken`; `JWT_SECRET` și `JWT_EXPIRES_IN` în `.env.example`; serverul refuză să pornească fără un secret de minimum 32 de caractere.
  - `routes/auth.js` cu `POST /auth/register` (409 la email duplicat), `POST /auth/login` (același mesaj 401 pentru email inexistent și parolă greșită) și `GET /auth/me`; hash-ul parolei nu este trimis niciodată clientului.
  - `middleware/auth.js` (`requireAuth`) pus în fața rutei `/tasks`; în `routes/tasks.js`, `DEMO_USER_ID` a fost înlocuit peste tot cu `req.user.id`, deci lucrarea altui utilizator răspunde 404.
  - `schema.sql`: doi utilizatori demo (Ana și Bogdan, parola `parola123` ca hash) cu lucrări diferite.
  - Frontend: token salvat în `localStorage` și trimis automat în `api.js`, ieșire automată la 401, `AuthContext`, `ProtectedRoute`, paginile `LoginPage` și `RegisterPage`, numele utilizatorului și butonul Ieșire în antet.
- **Observație:** token-ul în `localStorage` este o simplificare; o aplicație reală ar folosi cookie-uri `httpOnly`.
