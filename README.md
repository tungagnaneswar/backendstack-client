# BackendStack Client

Next.js web application for the **BackendStack** Java backend learning platform, featuring structured courses, interactive in-browser Java and SQL practice workspaces, quizzes, interview prep, articles, jobs, curated resources, learner dashboards, and a permission-scoped admin/superadmin console.

## Tech Stack

- **Framework & UI**: Next.js 16 (`App Router`), React 19, TypeScript, Tailwind CSS 4, Lucide icons, Recharts
- **In-Browser Practice Engines**:
  - **SQL**: `@electric-sql/pglite` (PostgreSQL in WebAssembly)
  - **Java**: `@live-codes/java-wasm`
  - **Editors**: CodeMirror (`@codemirror/lang-java`, `@codemirror/lang-sql`)
- **Content Rendering**: MDX (`next-mdx-remote`, `gray-matter`, `remark-gfm`, `rehype-pretty-code`, `shiki`)

## Project Structure

```text
src/
├── app/
│   ├── (public)/      # Courses, practice, articles, blog, jobs, resources, pricing, login, register, support/legal pages
│   ├── (student)/     # Authenticated learner pages (dashboard, interview-prep, my-articles, profile, quizzes)
│   └── (admin)/       # Role- and permission-scoped admin & superadmin console (admin, billing, support, users, content, analytics, superadmin, audit)
├── data/              # Local MDX courses, articles, and mock/catalog data
├── features/          # Feature modules (admin, articles, courses, dashboard, home, interview-prep, jobs, payments, practice, profile, resources, support)
└── shared/            # API client, Auth/Learning contexts, MDX & layout components, UI primitives, redirect helpers
scripts/
└── prepare-practice-db.mjs  # Copies SQL & Java WASM assets to public/ before dev/build
tests/
├── *.test.cjs         # Node test suite (navigation, practice runners, course/lesson integrity, persistence)
└── java-wasm.cjs      # Java WASM verification script
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` (or `.env`) and adjust as needed:

   | Variable | Description | Default |
   | --- | --- | --- |
   | `API_URL` | Server-side API destination for `/api/*` rewrites | `http://127.0.0.1:5000/api` |
   | `BEHIND_NGINX` | Set `true` when deploying behind the same-host NGINX proxy (`next.config.ts` disables Next.js `/api/*` rewrites) | `false` |
   | `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, metadata, and sitemap | `http://localhost:3000` |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | Optional public contact address override | — |
   | `NEXT_PUBLIC_PRIVACY_EMAIL` | Optional public privacy address override | — |
   | `NEXT_PUBLIC_LEGAL_EMAIL` | Optional public legal address override | — |
   | `NEXT_PUBLIC_SECURITY_EMAIL` | Optional public security address override | — |

   > Browser requests always call same-origin `/api/*`. Ensure [`backendstack-server`](https://github.com/tungagnaneswar/backendstack-server) is running when testing authenticated or backend-backed flows.

3. **Run the development server**

   ```bash
   npm run dev
   ```

   `predev` automatically runs `scripts/prepare-practice-db.mjs` to copy the SQL (`public/practice-db`) and Java (`public/practice-java`) WASM runtime files before starting Next.js at `http://localhost:3000`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Prepare WASM practice assets and start Next.js in development mode |
| `npm run build` | Prepare WASM practice assets and create a production build |
| `npm run start` | Start the built Next.js production server |
| `npm run lint` | Run ESLint (`eslint src`) |
| `npm test` | Run tests (`node --require tsx/cjs --test tests/*.test.cjs`) |
| `npm run test:java` | Run the Java WASM test script (`node --require tsx/cjs tests/java-wasm.cjs`) |
