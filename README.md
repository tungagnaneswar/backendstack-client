# BackendStack Client

Web frontend for **BackendStack**, a Java backend engineering learning platform built with Next.js.

## Purpose

BackendStack helps developers learn Java and backend engineering through structured lessons, in-browser Java and SQL coding workspaces, graded quizzes, interview preparation, technical articles, curated developer resources, and a downloadable Spring Boot + PostgreSQL concurrency/idempotency lab (`reservation-lab`).

This repository provides the Next.js App Router frontend, WebAssembly code runners, learner dashboard, and permission-scoped admin/superadmin console, backed by [`backendstack-server`](https://github.com/tungagnaneswar/backendstack-server).

## Key Features & Routes

- **Public Learning Catalog** (`src/app/(public)/`):
  - `/courses` — Self-paced Java, SQL, Spring, and system design lessons with inline lesson feedback (`LessonFeedback`) and the downloadable `reservation-lab.zip` project (`public/labs/reservation-lab.zip`).
  - `/practice` — Interactive coding & review exercises across Java, DSA, SQL, Hibernate, and Spring Boot with example runs, full-suite submissions, hints, and reference solution breakdowns.
  - `/articles`, `/blog`, `/jobs`, `/resources`, `/pricing`, `/login`, `/register` — Technical articles, job listings, curated resources, and cookie-backed authentication.
- **Learner Workspace** (`src/app/(student)/`):
  - `/dashboard`, `/quizzes`, `/interview-prep`, `/my-articles`, `/profile` — Progress tracking, XP/streaks, timed or self-paced quizzes, written interview prep, and saved drafts.
- **Admin & Superadmin Console** (`src/app/(admin)/`):
  - `/admin`, `/superadmin`, `/users`, `/content`, `/analytics`, `/admin/billing`, `/admin/support`, `/superadmin/audit` — Role- and permission-scoped workspace (`content`, `users`, `analytics`, `support`, `billing`) plus audit log access for superadmins.

## Real Usage Walkthrough

### 1. Run Java & SQL Practice Directly in the Browser (`/practice`)
1. Open `/practice` and filter by track (e.g., `Java`, `SQL`, `DSA`, `Hibernate`, or `Spring Boot`), difficulty, or keyword.
2. Open a problem to launch the split CodeMirror workspace (`Workbench.tsx`):
   - **SQL exercises** run against a real PostgreSQL engine compiled to WebAssembly (`@electric-sql/pglite` served from `public/practice-db/`).
   - **Java exercises** compile and execute in-browser via `@live-codes/java-wasm` (served from `public/practice-java/`).
3. Click **Run** to verify against the two sample cases, **Submit** to validate the full test suite (including edge cases and row/column checks), and inspect the reference explanation (`solutionParts`) once completed.

### 2. Study Courses, Download the Spring Boot Lab, and Take Quizzes (`/courses`, `/quizzes`)
1. Browse `/courses` and step through lessons sequentially; signed-in visits are recorded via `/api/learning/lessons/visit` and learners can submit corrections inline using the feedback form under any lesson.
2. Download the Spring Boot 3.5 + PostgreSQL 17 lab archive from `/labs/reservation-lab.zip` (`public/labs/reservation-lab.zip`) to practice transactional stock locking and idempotency keys locally with Maven and Docker Compose.
3. Open `/quizzes` while signed in to complete module quizzes graded server-side via `/api/learning/quizzes/:id`.

### 3. Run the Full Stack Locally
Start [`backendstack-server`](https://github.com/tungagnaneswar/backendstack-server) on port `5000`, then start the client on port `3000`:

```bash
# Terminal 1: backendstack-server
npm install
npm run dev

# Terminal 2: backendstack-client
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Browser requests target same-origin `/api/*`, which `next.config.ts` rewrites to `API_URL` (`http://127.0.0.1:5000/api`) during local development.

## Tech Stack

- **Framework & UI**: Next.js 16 (`App Router`), React 19, TypeScript 5, Tailwind CSS 4, Lucide icons, Recharts
- **Browser Runtimes**: `@electric-sql/pglite` (PostgreSQL WASM), `@live-codes/java-wasm` (Java WASM), CodeMirror 6
- **Content**: MDX (`next-mdx-remote`, `gray-matter`, `remark-gfm`, `rehype-pretty-code`, `shiki`)

## Project Structure

```text
public/
└── labs/
    └── reservation-lab.zip   # Downloadable Spring Boot 3.5 + PostgreSQL 17 lab archive
scripts/
└── prepare-practice-db.mjs   # Copies PGlite & Java WASM binaries into public/ before dev/build
src/
├── app/
│   ├── (public)/             # Courses, practice, articles, jobs, resources, auth, support/legal pages
│   ├── (student)/            # Dashboard, quizzes, interview-prep, my-articles, profile
│   └── (admin)/              # Permission-scoped admin & superadmin console routes
├── data/                     # Local MDX courses, articles, and fallback catalog data
├── features/                 # Domain modules (admin, articles, courses, dashboard, interview-prep, jobs, payments, practice, profile, resources, support)
└── shared/                   # API client, Auth/Learning contexts, layout/MDX components, UI primitives
tests/                        # Node test suite (practice runners, solution parsing, navigation, lesson/course integrity, persistence)
```

## Setup & Environment Variables

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` (never commit `.env*` files):

   | Variable | Purpose | Default |
   | --- | --- | --- |
   | `API_URL` | Server-side Express API base URL for `/api/*` rewrites | `http://127.0.0.1:5000/api` |
   | `BEHIND_NGINX` | Set `true` before `npm run build` when deploying behind a same-host NGINX reverse proxy | `false` |
   | `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, metadata, and `sitemap.xml` | `http://localhost:3000` |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | Optional public general contact address | — |
   | `NEXT_PUBLIC_PRIVACY_EMAIL` | Optional public privacy contact address | — |
   | `NEXT_PUBLIC_LEGAL_EMAIL` | Optional public legal contact address | — |
   | `NEXT_PUBLIC_SECURITY_EMAIL` | Optional public security contact address | — |

3. Start development mode (`predev` automatically prepares `public/practice-db/` and `public/practice-java/`):

   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Prepare WASM practice assets and start Next.js dev server (`http://localhost:3000`) |
| `npm run build` | Prepare WASM practice assets and build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint src`) |
| `npm test` | Run tests (`node --require tsx/cjs --test tests/*.test.cjs`) |
| `npm run test:java` | Run Java WASM verification (`node --require tsx/cjs tests/java-wasm.cjs`) |

## Related Documentation

- [Release Checklist](RELEASE.md)
- [Backend API Repository (`backendstack-server`)](https://github.com/tungagnaneswar/backendstack-server)
