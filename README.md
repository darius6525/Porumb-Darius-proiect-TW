## Stage 2: data logic
Plain JavaScript, no DOM. taskuri.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (users, categorii, tasks), with foreign keys,
parameterized queries and a JOIN that brings the category name with every
service job. Editing and deleting are done on the detail page.

    cp .env.example .env
    docker compose up -d
    cd backend
    cp .env.example .env
    npm install
    npm start

## Stage 11: authentication
Register and login with hashed passwords (bcrypt) and JWT. Every service job belongs
to a user, and the user id always comes from the token, never from the request
body. Demo accounts: ana@autoservice.local and bogdan@autoservice.local,
password parola123.

## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend,
Node runs the API, MariaDB keeps the data.

    cp .env.example .env
    docker compose up --build

App: http://localhost:8080 · API: http://localhost:3001

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Stage 2 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | index.html#L30 | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | taskuri.js#L2-L6 | read |
| S2-R3 | list, count, search, add, toggle, delete | taskuri.js#L11-L60 | console output |
| S2-R4 | add rejects empty name and invalid tag | taskuri.js#L29-L38 | last 2 console lines |
| S2-R5 | original array unchanged after add | taskuri.js#L68 | console line |
| S2-R6 | README Stage 2 section + AI log | README.md, ai-log/etapa-02.md | read |
| S2-R7 | commit "Stage 2" pushed | [Commit Link](https://github.com/darius6525/Porumb-Darius-proiect-TW) | commit history |

## Stage 10 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | [schema.sql#L18-L44](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/database/schema.sql#L18-L44) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L21 (volume db_data)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/docker-compose.yml#L17-L21) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [tasks.js#L11-L16 (SELECT_TASK)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/tasks.js#L11-L16) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [TaskDetaliuPage.jsx#L39-L54](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/frontend/src/pages/TaskDetaliuPage.jsx#L39-L54) | try each |
| S10-R5 | no SQL built from client values | [tasks.js (all queries use ?)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/tasks.js) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/.gitignore), [.env.example](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/.env.example) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/README.md), [etapa-10.md](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [Commit Link](https://github.com/darius6525/Porumb-Darius-proiect-TW/commit/75b5645f468fdcf1478ad334bdc8819a256edf87) | commit history |

## Stage 11 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [auth.js#L27-L55](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/auth.js#L27-L55) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [auth.js#L58-L75](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/auth.js#L58-L75) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L20](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/app.js#L20), [middleware/auth.js](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/middleware/auth.js) | curl without header |
| S11-R4 | two users see different lists | [tasks.js (req.user.id)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/tasks.js) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [tasks.js#L32-L46 (loadTask)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/tasks.js#L32-L46) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [tasks.js](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/backend/src/routes/tasks.js) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L17-L25](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/frontend/src/auth/AuthContext.jsx#L17-L25) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/README.md), [etapa-11.md](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/75b5645f468fdcf1478ad334bdc8819a256edf87/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Commit Link](https://github.com/darius6525/Porumb-Darius-proiect-TW/commit/75b5645f468fdcf1478ad334bdc8819a256edf87) | commit history |

## Stage 12 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S12-R1 | on a clean clone, compose up --build starts all three services | [docker-compose.yml](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/docker-compose.yml), [backend/Dockerfile](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/backend/Dockerfile), [frontend/Dockerfile](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/frontend/Dockerfile) | clone, cp .env.example .env, up |
| S12-R2 | app opens on 8080 and login works | [docker-compose.yml#L30 (CORS_ORIGIN)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/docker-compose.yml#L30), [docker-compose.yml#L49 (VITE_API_URL)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/docker-compose.yml#L49) | open localhost:8080 |
| S12-R3 | refresh on a detail page is not a 404 | [nginx.conf#L9 (try_files)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/frontend/nginx.conf#L9) | refresh /tasks/1 |
| S12-R4 | data survives compose down + up | [docker-compose.yml#L15 (db_data)](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/docker-compose.yml#L15) | down, up, check |
| S12-R5 | .env.example in the repo, .env not | [.env.example](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/.env.example), [.gitignore](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/.gitignore) | repo file list |
| S12-R6 | package-lock.json committed for both projects | [backend/package-lock.json](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/backend/package-lock.json), [frontend/package-lock.json](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/README.md), [etapa-12.md](https://github.com/darius6525/Porumb-Darius-proiect-TW/blob/1d0d960d847c898950f6591eb391747d77987a65/ai-log/etapa-12.md) | read |
| S12-R8 | commit "Stage 12" pushed | [Commit Link](https://github.com/darius6525/Porumb-Darius-proiect-TW/commit/1d0d960d847c898950f6591eb391747d77987a65) | commit history |
