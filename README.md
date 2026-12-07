# GymSets

A workout tracker where you log your exercises, workouts and sets (weight and reps), and see how many sets each muscle got in a workout.

I built it to learn the Spring Boot + React stack properly, end to end: database, REST API, JWT auth, tests, CI, Docker and deployment.

**Live demo:** https://gymsets-frontend.onrender.com

> The app runs on free hosting. If nobody has used it for a while, the backend goes to sleep, and the first request (register or login) can take up to a minute and a half. After that it is fast.

## Screenshots

<table>
  <tr>
    <th>Login</th>
    <th>Workouts</th>
    <th>Workout and volume</th>
    <th>Exercises</th>
    <th>Profile</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/login.png" width="160" alt="Login page"></td>
    <td><img src="docs/screenshots/workouts.png" width="160" alt="List of workouts"></td>
    <td><img src="docs/screenshots/workout.png" width="160" alt="A workout with its sets and the volume per muscle"></td>
    <td><img src="docs/screenshots/exercises.png" width="160" alt="List of exercises"></td>
    <td><img src="docs/screenshots/profile.png" width="160" alt="Profile page with the weekly volume"></td>
  </tr>
</table>

## Features

- Register and log in. Passwords are hashed with BCrypt, and the API uses JWT tokens that last 24 hours.
- Create exercises with one primary muscle and any number of secondary muscles.
- Create workouts (today's date or a custom one) and add sets with weight and reps.
- Edit the weight and reps of a set.
- Repeat a workout: creates a new workout for today with the same sets, which you can then edit.
- Volume per muscle for each workout: a set counts as 1 for the primary muscle and 1/3 for each secondary muscle.
- Weekly volume (Monday to Sunday) on the Profile page, with the same counting.
- Blue or pink theme, saved in the browser.
- Every user sees only their own data. Asking for someone else's workout or exercise returns 404, the same as if it did not exist.
- An exercise that is used in a set cannot be deleted (409).
- Sets can be edited.
- A former Workout can be repeated ,all of its sets are automatically recreated, editing of sets allow for efficient workout creation.
- Delete account (from the Profile page): removes the user and all their workouts, sets and exercises.
- Installable as a PWA: it can be added to a phone's home screen and opens full screen. It still needs a connection, because the data comes from the API.

## Tech stack

| Part | What I used |
|---|---|
| Backend | Java 21, Spring Boot 4.1.2, Spring Security 7, Spring Data JPA (Hibernate 7), Maven |
| Auth | JWT (JJWT) with a filter, BCrypt |
| Database | PostgreSQL (Docker locally, Neon in production) |
| Frontend | React 19, Vite, react-router, MUI, vite-plugin-pwa |
| Tests | JUnit, MockMvc, H2 for the tests |
| CI | GitHub Actions |
| Hosting | Render (backend in Docker, frontend as a static site), Neon |

## Run it locally

You need Docker, Node, and Java 21 if you want to run the backend outside Docker.

**1. Environment variables.** Create a `.env` file in the repo root (it is in `.gitignore`):

```
DB_PASSWORD=choose-a-password
JWT_SECRET=choose-a-long-random-string
```

**2. Database and backend.** From the repo root:

```bash
docker compose up -d --build
```

This starts PostgreSQL (exposed on `localhost:5433`) and the backend on `http://localhost:8080`. The backend image is built in two stages: Maven builds the jar in a JDK image, and a smaller JRE image runs it.

If you prefer to run the backend from your IDE, start only the database with `docker compose up -d db` and run `WorkoutTrackerApplication` with `DB_PASSWORD` and `JWT_SECRET` set as environment variables.

**3. Frontend.** Create `frontend/.env`:

```
VITE_LOCALURL=http://localhost:8080
```

Then:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Tests and CI

```bash
cd backend
./mvnw test
```

- Repository tests.
- MockMvc tests: requests without a token get 401, a user cannot see or delete another user's workouts and exercises, deleting an account removes that user's data and leaves other users untouched, the weekly volume counts only the current week and only the user's own sets, and editing a set or repeating a workout works only for its owner.
- The tests run on H2 with their own `application.properties`, so they do not need Docker.

GitHub Actions runs `mvn verify` for the backend on every push (`.github/workflows/ci.yml`, Java 21).

## API

All endpoints except `/auth/**` need the header `Authorization: Bearer <token>`.

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register` | Create a user |
| POST | `/auth/login` | Returns `{"token": "..."}` |
| POST | `/workouts` | Create a workout |
| GET | `/workouts` | List my workouts |
| DELETE | `/workouts/{id}` | Delete a workout and its sets |
| POST | `/workouts/{id}/repeat` | Copy a workout and its sets into a new workout for today |
| GET | `/workouts/weekly-volume` | Sets per muscle for the current week (Monday to Sunday) |
| GET | `/workouts/{id}/volume` | Sets per muscle for a workout |
| POST | `/workouts/{id}/sets` | Add a set to a workout |
| GET | `/workouts/{id}/sets` | List the sets of a workout |
| PUT | `/sets/{setId}` | Change the weight and reps of a set |
| DELETE | `/sets/{setId}` | Delete a set |
| POST | `/exercises` | Create an exercise |
| GET | `/exercises` | List my exercises |
| DELETE | `/exercises/{id}` | Delete an exercise (409 if a set uses it) |
| DELETE | `/account` | Delete my account and all my data |

## Deployment

- **Database:** Neon (PostgreSQL), with a direct connection, because the backend creates its tables with `ddl-auto=update`.
- **Backend:** a Render web service built from `backend/Dockerfile`.
- **Frontend:** a Render static site (`npm run build`, publish `dist`) with a rewrite rule from `/*` to `/index.html`, so page refreshes work with react-router.

Configuration is read from environment variables:

| Variable | Used by | Purpose |
|---|---|---|
| `SPRING_DATASOURCE_URL` | backend | JDBC URL of the database |
| `SPRING_DATASOURCE_USERNAME` | backend | Database user |
| `DB_PASSWORD` | backend | Database password |
| `JWT_SECRET` | backend | Key used to sign tokens |
| `CORS_ALLOWED_ORIGIN` | backend | Frontend address allowed by CORS (defaults to `http://localhost:5173`) |
| `PORT` | backend | Port Render forwards traffic to (`8080`) |
| `VITE_LOCALURL` | frontend | Backend address, read at build time |
