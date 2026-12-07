# StudySpot

A web app that helps college students find, create and manage study sessions with their classmates.

- **Live site:** https://infr3120-fall26-project-drhd.netlify.app
- **Backend API:** https://studyspot-api-5fzw.onrender.com

> The API is hosted on Render's free tier, so the first visit after a while may take 30–60 seconds while the server wakes up.

## Features

- **Register and log in.** Accounts are saved in MongoDB Atlas, and passwords are stored as bcrypt hashes, never as plain text.
- **Navbar that follows your login state.** It shows only **Login** when you're logged out and only **Logout** when you're logged in. Register is linked from the Login page.
- **Protected pages.** Creating, editing and deleting study sessions need a login:
  - The Angular app hides the Edit/Delete buttons and redirects `/create` and `/edit/:id` to the Login page when you're logged out.
  - The API rejects create/update/delete requests without a valid login token (401).
- **Landing page** with the StudySpot logo and a table of all study sessions, soonest first.
- **Create, edit and delete** study sessions.
- **Responsive design** that works on phone-sized screens.

## How it works

```
Angular frontend (Netlify)  --HTTP + JSON-->  Express API (Render)  --Mongoose-->  MongoDB Atlas
```

1. When you log in, the API checks your password with bcrypt and sends back a **JWT** (a signed login token that lasts 1 day).
2. The Angular app saves the token in `localStorage` and sends it as `Authorization: Bearer <token>` with every create, edit and delete request.
3. The API's `requireAuth` middleware checks the token before letting those requests through.
4. Logging out deletes the saved token.

## Tech stack

| Part | Technology | Hosted on |
| --- | --- | --- |
| Frontend | Angular 22 (standalone components, signals, template-driven forms) | Netlify |
| Backend | Node.js + Express (JSON API), `cors`, `bcryptjs`, `jsonwebtoken` | Render |
| Database | MongoDB Atlas + Mongoose | MongoDB Atlas |

## API

| Method | Path | Login needed | What it does |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | no | Create an account `{ username, password }` |
| POST | `/api/auth/login` | no | Log in; returns `{ token, username }` |
| GET | `/api/sessions` | no | All study sessions, soonest first |
| GET | `/api/sessions/:id` | no | One study session |
| POST | `/api/sessions` | **yes** | Create a session `{ course, topic, date, location, host }` |
| PUT | `/api/sessions/:id` | **yes** | Update a session |
| DELETE | `/api/sessions/:id` | **yes** | Delete a session |

## Run locally

1. Clone the repo and install packages for both apps:

   ```
   git clone https://github.com/Dev-APkash/INFR3120-Fall26-Project.git
   cd INFR3120-Fall26-Project
   npm install
   cd client
   npm install
   cd ..
   ```

2. Create a `.env` file in the project root (see `.env.example`):

   ```
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/studyspot
   JWT_SECRET=<any long random string>
   ```

   On Render we also set `CLIENT_URL` to the Netlify address, so the API accepts requests from the live site. Locally it defaults to `http://localhost:4200`.

3. Start the API (in the project root). It runs on http://localhost:3000:

   ```
   npm start
   ```

4. In a second terminal, start the Angular app. It runs on http://localhost:4200:

   ```
   cd client
   npm start
   ```

## Deployment

- **Backend (Render):**
  - Web Service from this repo. Build command `npm install`, start command `npm start`.
  - Environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
- **Frontend (Netlify):**
  - Base directory `client`, build command `npm run build`, publish directory `client/dist/client/browser`.
  - `client/public/_redirects` sends every URL to `index.html`, so refreshing on a page like `/login` still loads the Angular app.
  - The live build reads the API address from `client/src/environments/environment.ts`.

## Project structure

| Path | What it does |
| --- | --- |
| `app.js` | Express setup: CORS, JSON body parsing, API routes, MongoDB connection, JSON error handler |
| `models/user.js` | Mongoose schema for a user (username + bcrypt password hash) |
| `models/studySession.js` | Mongoose schema for a study session |
| `routes/auth.js` | Register and login routes (bcrypt + JWT) |
| `routes/sessions.js` | Study session routes; create/update/delete are protected |
| `middleware/requireAuth.js` | Checks the `Authorization: Bearer <token>` header and answers 401 if it's missing or invalid |
| `client/src/app/services/auth.service.ts` | Register, login, logout; keeps the token and the `isLoggedIn` signal |
| `client/src/app/services/session.service.ts` | Calls the sessions API and sends the token on create/update/delete |
| `client/src/app/guards/auth.guard.ts` | Sends logged-out users from Create/Edit to the Login page |
| `client/src/app/pages/` | Home, Login, Register, Create and Edit pages |
| `client/src/app/app.html` | Header with the Login/Logout navbar, the current page, and the footer |
| `client/src/app/app.routes.ts` | Which page shows for each URL |
| `client/src/styles.css` | Site-wide styles |
| `client/src/environments/` | API address for local development and for the live build |
| `docs/Project-Plan.docx` | Project idea and Part 1 contribution table |

## Team

| Member | Part 2 work |
| --- | --- |
| Aarush | Express API conversion, User model, register/login (bcrypt + JWT), `requireAuth` middleware, Angular setup, auth service, Login and Register pages, Render and Netlify deployment, README, slides |
| Avanish | Sessions API, session service, Home/Create/Edit pages, Login/Logout navbar, auth guard, styling and responsive layout, Netlify redirects, demo |

**Part 1:** Aarush did the repo setup, Express + EJS scaffold, MongoDB connection and model, logo, landing page and Create feature. Avanish did the sessions table, Edit and Delete, styling, Render deployment and README.

## Citations

- Backend scaffold generated with [express-generator](https://expressjs.com/en/starter/generator.html) (Express.js team).
- Frontend scaffold generated with the [Angular CLI](https://angular.dev/tools/cli) (`ng new`, Angular team at Google).
- Password hashing with [bcryptjs](https://www.npmjs.com/package/bcryptjs), login tokens with [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) (Auth0), and cross-origin requests with [cors](https://www.npmjs.com/package/cors) (Express.js team). These are used as libraries, following their documentation.
- All other code was written by our team or adapted from INFR3120 lecture code.
