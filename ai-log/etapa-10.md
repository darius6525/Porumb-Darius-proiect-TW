# Jurnal AI — Etapa 10: Persistență și CRUD complet (MariaDB)

- **Obiectiv:** Mutarea lucrărilor de service auto din memoria serverului într-o bază de date MariaDB rulată în Docker, cu interogări parametrizate, un LEFT JOIN cu tabela de categorii și editarea din pagina de detaliu (CRUD complet).
- **Ce s-a realizat:**
  - `docker-compose.yml` (MariaDB 11.4, volum `db_data`, healthcheck) și `.env.example` în rădăcină; `.env` adăugat în `.gitignore`.
  - `database/schema.sql` cu tabelele `users`, `categorii` (Mecanică, Electrică, Caroserie) și `tasks`, chei străine (`ON DELETE CASCADE` / `SET NULL`), `ENUM` pentru prioritate și `BOOLEAN` pentru `gata`.
  - Backend: `db.js` (pool `mysql2`), `server.js` cu `dotenv` și verificarea conexiunii la pornire, `routes/tasks.js` rescris cu SQL parametrizat și `SELECT_TASK` cu JOIN, `routes/categorii.js`, validarea lui `categorie_id`, eroarea `ER_NO_REFERENCED_ROW_2` transformată în 400.
  - Frontend: `fetchCategorii` în `api.js`, `TaskForm` refolosibil (adăugare și editare, select de categorie, bifă „Finalizat”), categoria afișată pe card, pagina de detaliu cu Editează / Șterge.
  - `tw.json` actualizat cu `categorie_id` și cheia `categories`.
- **Verificare:** persistența după repornirea serverului și a containerului; încercarea de SQL injection din titlu salvată ca text; `categorie_id` inexistent răspunde cu 400.
