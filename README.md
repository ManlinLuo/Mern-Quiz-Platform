# Quiz App

COMP5347 group project — a single-player MERN stack quiz application with a **player interface** and a **dedicated admin interface**.

**Repository:** [github.sydney.edu.au/xili0379/comp5347](https://github.sydney.edu.au/xili0379/comp5347)

**Approved variation:** Categorised quizzes (players choose a category before each attempt).

---

## Documentation Requirements

This README satisfies the assignment documentation checklist:


| Requirement                                          | Section                                                        |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| Setup instructions (including environment variables) | [Setup Instructions](#setup-instructions)                      |
| System overview and architecture diagram             | [System Overview](#system-overview)                            |
| Approved variation — description and justification   | [Approved Variation](#approved-variation--categorised-quizzes) |
| Team role breakdown with links to key commits        | [Team Role Breakdown](#team-role-breakdown)                    |
| Self-hosted API documentation                        | [API Documentation](#api-documentation)                        |
| Technical requirements & constraints                 | [Technical Requirements & Constraints](#technical-requirements--constraints) |


---

## Technical Requirements & Constraints

This project implements the COMP5347 technical stack and security mandates as follows.

### Backend — Node.js + Express (separation of concerns)

| Layer | Location | Role |
| ----- | -------- | ---- |
| Routes | `backend/src/routes/*.routes.js` | HTTP paths, middleware chain, auth guards |
| Controllers | `backend/src/controllers/*.controller.js` | Parse requests, call services, `res.success` / `next(err)` |
| Services | `backend/src/services/*.service.js` | Business logic (quiz scoring, admin CRUD, auth) |
| Models | `backend/src/models/*.js` | Mongoose schemas (`User`, `Question`, `Score`) |

**Mongoose population:** `GET /api/scores/me` populates `answers.questionId` with question text/options for history — see `backend/src/services/score.service.js`.

### Database — MongoDB + Mongoose

The **Score** model stores every answer in the attempt:

```js
{ questionId, selectedAnswer, isCorrect }  // subdocument array on Score
```

See `backend/src/models/Score.js` and `backend/src/services/quiz.service.js` (`submitQuiz`).

### Frontend — React

| Requirement | Implementation |
| ----------- | -------------- |
| Functional components | All pages/components under `frontend/src/` |
| Quiz state | `frontend/src/context/QuizContext.jsx` — **Context + useReducer** |
| All forms | **React Hook Form + Zod** — register/login (`auth.schema.js`), admin question/import (`question.schema.js`, `import.schema.js`), admin filters (`adminFilters.schema.js`) |
| Dark mode | `frontend/src/context/ThemeContext.jsx` — `localStorage` key `quiz-theme`; toggle in **TopBar**, **PlayerLayout**, and **AdminLayout** |

### Authentication

- **JWT** issued on register/login; stored client-side (`quiz_token` in `localStorage`)
- **Protected routes:** `authenticate` middleware on quiz, scores, leaderboard; `authenticate` + `requireAdmin` on `/api/admin/*`
- Frontend: `ProtectedRoute`, `AdminRoute` (`frontend/src/components/`)

### Rate limiting

| Endpoint | Limiter | File |
| -------- | ------- | ---- |
| `POST /api/auth/login` | `loginLimiter` (20 / 15 min) | `backend/src/middleware/rateLimiters.js` |
| `POST /api/quiz/submit` | `submitLimiter` (10 / min) | `backend/src/routes/quiz.routes.js` |

### Additional mandates

| Mandate | Implementation |
| ------- | -------------- |
| API envelope `{ success, data?, error? }` | `backend/src/middleware/envelope.js`; all controllers use `res.success` / `res.fail`; frontend `api/client.js` unwraps `data` |
| Random question shuffle per attempt | `shuffleArray` in `backend/src/utils/shuffle.js`, used in `startQuiz` (`quiz.service.js`) |
| Dark mode (player + admin) | `ThemeProvider` in `main.jsx`; CSS via `:root[data-theme="dark"]` in `app.css` |
| Server validation + XSS protection | `express-validator` + `validateRequest` on auth, quiz, admin routes; `sanitizeRequest` (strip HTML) applied globally in `app.js` |

### Out of scope (not implemented)

OAuth, WebSockets, file uploads, advanced animations.

---

## Setup Instructions

### Prerequisites

- **Node.js** 18+
- **MongoDB** — local instance or [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Git**

### 1. Clone the repository

```bash
git clone https://github.sydney.edu.au/xili0379/comp5347.git
cd comp5347
```

### 2. Configure environment variables

Copy the example files and edit them with your own values:

```bash
cp .env.backend.example backend/.env
cp .env.frontend.example frontend/.env
```

#### Backend (`backend/.env`)


| Variable         | Description               | Example                                                           |
| ---------------- | ------------------------- | ----------------------------------------------------------------- |
| `MONGODB_URI`    | MongoDB connection string | `mongodb://localhost:27017/quiz-app` or Atlas `mongodb+srv://...` |
| `JWT_SECRET`     | Secret for signing JWTs   | Strong random string (do not commit real values)                  |
| `JWT_EXPIRES_IN` | Token lifetime            | `7d`                                                              |
| `PORT`           | HTTP port for the API     | `5000`                                                            |
| `NODE_ENV`       | Runtime environment       | `development`                                                     |


#### Frontend (`frontend/.env`)


| Variable       | Description                              | Example                     |
| -------------- | ---------------------------------------- | --------------------------- |
| `VITE_API_URL` | Backend API base URL (must match `PORT`) | `http://localhost:5000/api` |


> If you change `PORT` in `backend/.env`, update `VITE_API_URL` to use the same host/port.

### 3. Install dependencies

From the repository root:

```bash
npm run install:all
```

### 4. Seed demo data (questions + admin user)

```bash
cd backend && npm run seed
```

This imports active questions across multiple categories (minimum 6 per category for quiz start) and creates the demo **admin** account defined in `[backend/src/data/demoUsers.js](backend/src/data/demoUsers.js)`:


| Field    | Value          |
| -------- | -------------- |
| Username | `admin_demo`   |
| Password | `Admin@123456` |
| Role     | `admin`        |


Log in at `http://localhost:5173/admin/login` with these credentials after seeding.

### 5. Start the application

From the repository root:

```bash
npm run dev
```


| Service    | Default URL                         |
| ---------- | ----------------------------------- |
| Player UI  | `http://localhost:5173`             |
| Admin UI   | `http://localhost:5173/admin/login` |
| API        | `http://localhost:5000/api`         |
| Swagger UI | `http://localhost:5000/api-docs`    |


### Useful scripts


| Command                      | Description                           |
| ---------------------------- | ------------------------------------- |
| `npm run dev`                | Start backend + frontend concurrently |
| `npm run dev:backend`        | Backend only                          |
| `npm run dev:frontend`       | Frontend only                         |
| `cd backend && npm run seed` | Re-import demo questions              |
| `npm run build`              | Build frontend for production         |
| `npm run lint`               | Run frontend ESLint                   |


---

## System Overview

The application has three cooperating subsystems:


| Subsystem                      | Code                                                                        | Primary owner  | Responsibility                                                                                 |
| ------------------------------ | --------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| **S1** — Auth & infrastructure | `backend/src/routes/auth.routes.js`, `frontend/src/context/AuthContext.jsx` | **Xinnuo Li**  | Registration, login, JWT, protected routes, API client, login rate limiting                    |
| **S2** — Quiz & scoring        | `backend/src/routes/quiz.routes.js`, `frontend/src/context/QuizContext.jsx` | **Yue Hu**     | Category-based quiz flow, scoring, history, leaderboard                                        |
| **S3** — Admin & platform      | `backend/src/routes/admin.routes.js`, `docs/openapi.yaml`                   | **Manlin Luo** | Admin CRUD/import, validation/sanitization, seed data, OpenAPI/Swagger, shared form components |


**Stack:** React (Vite) + Express + MongoDB (Mongoose).

**Security:** JWT authentication, `requireAdmin` middleware on admin routes, express-validator on inputs, `sanitize-html` on request bodies, rate limits on login and quiz submit.

**State management:** Quiz gameplay uses **React Context + useReducer**; forms use **React Hook Form + Zod**.

**API contract:** All responses use `{ success: boolean, data?: any, error?: string }`.

### Architecture diagram

```mermaid
flowchart TB
  subgraph client [React Frontend]
    PlayerUI[Player Interface]
    AdminUI[Admin Interface]
    ThemeCtx[ThemeContext localStorage]
    AuthCtx[AuthContext JWT]
    QuizCtx[QuizContext useReducer]
  end

  subgraph api [Express API]
    Routes[routes]
    Ctrl[controllers]
    Svc[services]
    MW[middleware auth admin rateLimit validate sanitize]
    Routes --> Ctrl --> Svc
    MW --> Routes
  end

  subgraph db [MongoDB]
    UserM[(User)]
    QuestionM[(Question + category)]
    ScoreM[(Score + answers)]
  end

  PlayerUI --> AuthCtx
  AdminUI --> AuthCtx
  PlayerUI --> QuizCtx
  PlayerUI --> ThemeCtx
  AdminUI --> ThemeCtx
  client -->|REST JSON envelope| api
  Svc --> UserM
  Svc --> QuestionM
  Svc --> ScoreM
```



### Quiz flow (categorised variation)

```mermaid
sequenceDiagram
  participant P as Player
  participant API as Backend
  participant DB as MongoDB

  P->>API: GET /api/quiz/categories
  API->>DB: distinct active categories
  API-->>P: category list

  P->>API: POST /api/quiz/start { category }
  API->>DB: find active questions by category
  API->>API: shuffle and pick 6 to 10
  API-->>P: questions without correctAnswer

  loop each question sequentially
    P->>P: select one answer immutable
  end

  P->>API: POST /api/quiz/submit
  API->>API: rate limit validate score
  API->>DB: save Score with full answers
  API-->>P: final score
```



### Data models (summary)

**User:** `username`, `passwordHash`, `role` (`player` | `admin`)

**Question:** `text`, `options[4]`, `correctAnswer` (0–3), `category`, `isActive`

**Score:** `userId`, `category`, `score`, `answers[]` where each answer is `{ questionId, selectedAnswer, isCorrect }`, plus `createdAt`

### Leaderboard policy

Each user appears **once** with their **best score** across all attempts (`$max` per `userId`), sorted by score descending; ties allowed and broken alphabetically by `username`.

---

## Approved Variation — Categorised Quizzes

**Type:** Categorised quizzes (tutor-approved group variant).

### Behaviour

1. The player selects a **category** before starting a quiz.
2. The backend returns only **active** questions (`isActive: true`) in that category.
3. The server **shuffles** and randomly selects **6–10** questions for the attempt.
4. Questions are presented **sequentially**; each answer is **final** once selected.
5. The `Question` schema includes a required `**category`** field used for filtering and admin management.

### Design justification


| Decision                               | Rationale                                                                |
| -------------------------------------- | ------------------------------------------------------------------------ |
| Category-first UX                      | Reduces cognitive load; players choose topics they care about            |
| `distinct('category')` + indexed query | Simple, efficient filtering; easy to extend with more categories         |
| Category on `Score`                    | History and leaderboard context show which topic each attempt covered    |
| Admin import by category               | Bulk JSON import and CRUD align with maintaining separate question banks |


### Demonstration path (for live demo)

1. Log in as a player → **Start Quiz** → pick a category (e.g. `Science`).
2. Complete 6–10 questions → view final score.
3. Open **History** to see saved answers for that category.
4. Log in as admin → create/edit questions with different `category` values → show bulk import.

---

## Team Role Breakdown

Three-member team. Each member owns one subsystem and has commits on **both** frontend and backend.

**Repository base URL for commits:** `(https://github.sydney.edu.au/xili0379/comp5347/commits/main/)`


| Member | Name           | GitHub                                                                                   | Subsystem                  | Summary                                                                                                                   | Commits |
| ------ | -------------- | ---------------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------- |
| **A**  | **Xinnuo Li**  | [xili0379](https://github.sydney.edu.au/xili0379/comp5347/commits/main/?author=xili0379) | S1 — Auth & infrastructure | Express/Mongo setup, JWT auth, rate-limited login, API client, AuthContext, register/login pages, quiz category/start API | 17      |
| **B**  | **Yue Hu**     | [yuhu0860](https://github.sydney.edu.au/xili0379/comp5347/commits/main/?author=yuhu0860) | S2 — Quiz & scoring        | Score model, submit scoring, QuizContext, quiz/history/score UI, leaderboard, player layout                               | 16      |
| **C**  | **Manlin Luo** | [mluo0276](https://github.sydney.edu.au/xili0379/comp5347/commits/main/?author=mluo0276) | S3 — Admin & platform      | Admin middleware/CRUD/import, validation & XSS middleware, seed script, OpenAPI/Swagger, admin UI, routing                | 15      |


### Key commits — Xinnuo Li (S1, xili0379)


| Area                | Commit                                                                     | Message                                                       |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Backend foundation  | `[1a0fdf2](https://github.sydney.edu.au/xili0379/comp5347/commit/1a0fdf2)` | `chore(backend): init express app and project structure`      |
| Database / envelope | `[0b83e72](https://github.sydney.edu.au/xili0379/comp5347/commit/0b83e72)` | `feat(backend): add MongoDB connection and response envelope` |
| Auth API            | `[12bebcf](https://github.sydney.edu.au/xili0379/comp5347/commit/12bebcf)` | `feat(backend): add JWT utilities and auth endpoints`         |
| Auth middleware     | `[50bd121](https://github.sydney.edu.au/xili0379/comp5347/commit/50bd121)` | `feat(backend): add auth middleware and login rate limit`     |
| Frontend auth       | `[2e604b3](https://github.sydney.edu.au/xili0379/comp5347/commit/2e604b3)` | `feat(frontend): add AuthContext and token storage`           |
| Variation API       | `[649c0af](https://github.sydney.edu.au/xili0379/comp5347/commit/649c0af)` | `feat(backend): add quiz categories and start endpoints`      |


### Key commits — Yue Hu (S2, yuhu0860)


| Area             | Commit                                                                     | Message                                                    |
| ---------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Score model      | `[ff6733f](https://github.sydney.edu.au/xili0379/comp5347/commit/ff6733f)` | `feat(backend): add Score model with answers subdocuments` |
| Submit & scoring | `[0ceadf2](https://github.sydney.edu.au/xili0379/comp5347/commit/0ceadf2)` | `feat(backend): add quiz submit scoring and rate limit`    |
| Quiz state       | `[6935ac2](https://github.sydney.edu.au/xili0379/comp5347/commit/6935ac2)` | `feat(frontend): add QuizContext with useReducer`          |
| History API      | `[b797d11](https://github.sydney.edu.au/xili0379/comp5347/commit/b797d11)` | `feat(backend): add GET scores me with populate`           |
| Leaderboard      | `[e0dd386](https://github.sydney.edu.au/xili0379/comp5347/commit/e0dd386)` | `feat(backend): add leaderboard best score per user`       |
| Quiz UI flow     | `[5ea8c14](https://github.sydney.edu.au/xili0379/comp5347/commit/5ea8c14)` | `feat(frontend): add QuizPage sequential question flow`    |


### Key commits — Manlin Luo (S3, mluo0276)


| Area             | Commit                                                                     | Message                                                               |
| ---------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Admin auth       | `[e179245](https://github.sydney.edu.au/xili0379/comp5347/commit/e179245)` | `feat(backend): add admin middleware and ping route`                  |
| Admin CRUD       | `[4a6e5f0](https://github.sydney.edu.au/xili0379/comp5347/commit/4a6e5f0)` | `feat(backend): add admin question list and create endpoints`         |
| Bulk import      | `[ac1dd30](https://github.sydney.edu.au/xili0379/comp5347/commit/ac1dd30)` | `feat(backend): add admin bulk import questions endpoint`             |
| Validation / XSS | `[e495800](https://github.sydney.edu.au/xili0379/comp5347/commit/e495800)` | `feat(backend): add input validation and XSS sanitization middleware` |
| Seed data        | `[8cbb69b](https://github.sydney.edu.au/xili0379/comp5347/commit/8cbb69b)` | `feat(backend): add database seed script for demo questions`          |
| API docs         | `[d2e5268](https://github.sydney.edu.au/xili0379/comp5347/commit/d2e5268)` | `docs: add openapi spec swagger ui and finalize README`               |


### Cross-cutting commits (shared platform)


| Feature                                  | Commit                                                                     | Author     |
| ---------------------------------------- | -------------------------------------------------------------------------- | ---------- |
| Dark mode (`ThemeContext` + styles)      | `[36b8075](https://github.sydney.edu.au/xili0379/comp5347/commit/36b8075)` | Xinnuo Li  |
| Persistent theme toggle (player + admin) | `[23a0179](https://github.sydney.edu.au/xili0379/comp5347/commit/23a0179)` | Yue Hu     |
| Category select UI                       | `[9e41d7a](https://github.sydney.edu.au/xili0379/comp5347/commit/9e41d7a)` | Xinnuo Li  |
| Legacy user DB migration                 | `[427fae6](https://github.sydney.edu.au/xili0379/comp5347/commit/427fae6)` | Manlin Luo |


---

## API Documentation

Self-hosted **OpenAPI 3** specification with **Swagger UI** served by the backend (no external Postman dependency required).


| Resource              | Location                                                                      |
| --------------------- | ----------------------------------------------------------------------------- |
| OpenAPI spec (source) | `[docs/openapi.yaml](docs/openapi.yaml)`                                      |
| Swagger UI (runtime)  | `http://localhost:<PORT>/api-docs` (default `http://localhost:5000/api-docs`) |
| Loaded in app         | `backend/src/config/openapi.js`                                               |


### Covered endpoints


| Group       | Routes                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------- |
| Health      | `GET /api/health`                                                                                             |
| Auth        | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`                                         |
| Quiz        | `GET /api/quiz/categories`, `POST /api/quiz/start`, `POST /api/quiz/submit`                                   |
| Scores      | `GET /api/scores/me`                                                                                          |
| Leaderboard | `GET /api/leaderboard`                                                                                        |
| Admin       | `GET/POST /api/admin/questions`, `PUT/DELETE /api/admin/questions/:id`, `PATCH .../toggle`, `POST .../import` |


### Example envelope

```json
{ "success": true, "data": { } }
```

```json
{ "success": false, "error": "Unauthorized" }
```

Protected routes expect `Authorization: Bearer <jwt>`.

---

## Application Features

### Player interface

- Register, log in, log out
- Choose a **category**, then take a quiz (6–10 shuffled questions, one answer per question, no changes after selection)
- View immediate final score
- View past attempts with selected answers (Mongoose `populate` on question text/options)
- View leaderboard (best score per user)
- **Dark mode** toggle persisted in `localStorage` (`quiz-theme`)

### Admin interface (`/admin`)

- Admin-only login (role enforced on backend and `AdminRoute` on frontend)
- Create, edit, delete questions; toggle `isActive`
- Bulk import questions via JSON textarea (validated server-side)
- Dark mode (shared `ThemeContext`)

---

## License

Course project — internal academic use only.