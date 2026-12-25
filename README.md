# Webster Code Academy
Learn programming with structured lessons, examples and a browser-based Java IDE.

**Stack:** Next.js (TypeScript) on Vercel · NestJS API (TypeScript) on Railway · PostgreSQL on Railway · isolated Java 21 execution with Vercel Sandbox.

## Start locally (Windows PowerShell)

Requirements: Node.js 22+, npm, Docker Desktop (for local PostgreSQL and optional local Java execution).

```powershell
git clone https://github.com/WebsterFever/websterCodeAcademy.git
cd websterCodeAcademy
docker compose up -d postgres
cd apps/api
npm ci
notepad .env
npm run dev
```

In a **second terminal**, from the repository:

```powershell
cd apps/web
npm ci
notepad .env
npm run dev
```

Open http://localhost:3000. The API runs at http://localhost:4000/health. The install scripts create an ignored local .env from .env.example only if one does not already exist. Never commit credentials.

To enable **real Java** locally without a Vercel account, start Docker Desktop, run `docker pull eclipse-temurin:21-jdk`, set `RUNNER_MODE=docker` in apps/web/.env and restart the Next development server. Register a practice account. Open Java Tutorial, write Main.java, click Run code. Standard input is entered before execution. This local Docker mode is for your workstation only; production deliberately rejects it.

## What is included
- The starting course follows all 15 actual JavaPro packages in order, with 48 runnable lessons. Additional practice and backend engineering are organized separately after Module 15 (108 lessons total).
- 99 hands-on single-file exercises (remaining lessons are guided local projects), professionally formatted Java examples and solutions with Eclipse-inspired syntax highlighting, line numbers, copy buttons, expected output and explanations. Light and dark themes persist locally.
- Browser editor with Java syntax highlighting, line numbers, bracket matching, indentation, autocomplete and Ctrl/Cmd+Enter, plus input/output terminal, compiler/runtime errors, reset and exercise checks.
- Register, login and logout, saved progress per user in PostgreSQL; local code drafts stay in the browser.
- Responsive landing page, course navigation and study workspace. Python, JavaScript, TypeScript, SQL and C# are future courses, not yet implemented.
- The starting curriculum in `apps/web/lib/javapro.ts` is based on reviewed source files in `projeto-java-prod/src/main/java` (source revision `ccc4091036f25e59f5234264ab68b0026e62aad5`). Every lesson maps to real source filenames through internal origin metadata. Modules 6 and 7 correspond to the two M06 source packages. Examples are adapted into standalone, original explanations and exercises; the learner studies directly inside the Academy, without links to the source repository. Earlier lessons remain as additional practice so existing IDs and progress are preserved.
- The roadmap follows the topics in the Java roadmap the owner supplied; lesson content and exercise solutions are original. It is not a copy of W3Schools or roadmap.sh.

## Production deployment

### 1. Railway: NestJS & PostgreSQL
1. Create a new Railway project, then add a PostgreSQL database and a service from this GitHub repository.
2. Set the API service Root Directory to `/apps/api`, use Dockerfile builder and set the config-file path to `/apps/api/railway.toml` if needed.
3. Set `DATABASE_URL` as a Railway reference to the new database's internal DATABASE_URL. Do not copy a secret into GitHub. Railway provides PORT.
4. Set `RUNS_PER_USER_PER_DAY=15`, `RUNS_GLOBAL_PER_DAY=100` (review quota and billing before opening the site). Deploy. Generate a public API HTTPS domain. Verify /health returns {"ok":true}.
5. The API creates the initial tables if absent. Back up before schema changes; use formal tracked migrations for future releases.

### 2. Vercel: Next.js
1. Import this repository. Select Root Directory `apps/web`, framework Next.js, Node.js 24 or 22. For a commercial release use a Vercel plan that permits commercial use.
2. Set server-side `API_URL=https://your-api.up.railway.app`, `RUNNER_MODE=sandbox`. Don't add NEXT_PUBLIC_ prefixes to secrets.
3. Deploy a preview, verify login and lesson progress, then configure the isolated Java runner.

### 3. Vercel Sandbox (real compilation, not a simulated console)
Create a Java 21 snapshot once, using the Vercel project that serves the web app. On a workstation with Vercel CLI installed, in apps/web:
```powershell
npx vercel link
npx vercel env pull .env.local
npm run prepare:java
```
The script installs OpenJDK 21 into a temporary isolated VM and prints JAVA_SNAPSHOT_ID. Set this value in Vercel project environment variables, then redeploy; also set it in local .env when running in Sandbox mode. Snapshots expire according to Vercel retention policy; recreate when needed. Confirm Sandbox access and budget first. Do not expose a Vercel personal access token in frontend code or logs. In Vercel Functions, SDK authentication uses OIDC. If preparing outside Vercel without OIDC, provide the three server/local-only credentials from .env.example.

Each Run starts a fresh nonpersistent microVM with deny-all network, no secrets, one vCPU, a 40-second VM lifetime, 12-second compile and 8-second process limits, restricted file output, bounded response size, and shutdown in finally. Code runs outside the Next/Nest host. No arbitrary program is executed on the application/database server. The quota is charged before starting a VM, even for failed executions. In local Docker mode the same Java command is run in a network-disabled temporary container with resource limits.

## Data model
- academy_users (UUID, email unique, password hash)
- academy_sessions (SHA-256 token hash, FK user, expiry)
- academy_progress (user + lesson, unique, timestamp)
- academy_run_quota (UTC day + scope, atomic count)

Browser → Next.js same-origin API → NestJS → PostgreSQL. The browser receives an HttpOnly SameSite cookie instead of an accessible credential. The API uses parameterized SQL, salted scrypt password hashes, per-user progress and bounded daily execution. Next sends student code only to a short-lived compiler sandbox.

## Test and build
```powershell
cd apps/web
npm test
# With Java 21 installed and JAVA_HOME or PATH configured:
npm run test:java
npm run build
cd ../api
npm run build
```
The output check is a learning aid, not a secure certification/grading system. The editor supports one Java source file, not every IDE feature or a full Maven/Spring runtime. Advanced lessons include instructions for local Java projects. Before commercial launch: configure the real runner and test its isolation and timeouts, review cost limits, add email verification/password recovery, distributed abuse protection, database backup/migrations, accessibility and privacy review. Billing, paid subscriptions and admin course management are not implemented yet.

## Verification of the first release
- Frontend TypeScript production build and NestJS TypeScript build passed.
- Eight course and runner-input tests passed, including ordered coverage of all 15 JavaPro packages and absence of learner-facing repository links. All 48 new examples and all 48 new solutions compiled and ran on Java 21; solutions matched expected console output. The retained earlier solutions were previously verified. Guided Spring Boot and PostgreSQL projects remain local workshops rather than browser-compiled examples.
- Isolated PostgreSQL integration: registration, duplicate email, login, session authorization, user-specific progress, quota enforcement and logout passed; browser signup/navigation/editor checks passed at desktop and mobile widths.
- [Live development beta](https://webster-code-academy.vercel.app/) is deployed on Vercel. Dedicated NestJS and PostgreSQL services are running on Railway; database connectivity was verified with the API health endpoint. The database has no public TCP proxy.
- An end-to-end cloud verification on December 25, 2026 passed: account registration, authenticated session, actual Java 21 compilation and execution, expected output validation, persisted lesson progress, compilation errors, logout and revoked session. The Java snapshot uses a separate short-lived network-disabled sandbox.
- The Java snapshot expires after inactivity; check its reported expiration and recreate it with npm run prepare:java before it expires, then update JAVA_SNAPSHOT_ID and redeploy. Do not expose tokens or database passwords.
- Railway API is connected to GitHub main for automatic backend deployments. The current frontend was deployed from the web source on GitHub; link the Vercel project to the same repository with root apps/web for automatic future frontend deployments. Personal development beta only: use a suitable commercial hosting plan before monetization.

Formatting new lessons: in apps/web, run `npm run format:lessons` then `npm run test:java`. The formatter preserves lesson IDs, business requirements, expected output and non-Java guides.
