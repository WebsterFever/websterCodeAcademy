# Java Fullstack Developer
Full-Stack Java development from zero to junior: begin with the 15-module Core Java curriculum, real projects and an interactive browser-based IDE.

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

To enable **real Java** locally without a Vercel account, start Docker Desktop, run `docker pull eclipse-temurin:21-jdk`, set `RUNNER_MODE=docker` in apps/web/.env and restart the Next development server. Register a practice account. Sign in to open Java Tutorial, open or write the Java files, click Run project. Standard input is entered before execution. This local Docker mode is for your workstation only; production deliberately rejects it.

## What is included
- The entire course follows only the 15 actual JavaPro packages in order, with 48 runnable lessons.
- 48 hands-on Java project exercises, professionally formatted Java examples and solutions with Eclipse-inspired syntax highlighting, line numbers, copy buttons, expected output and explanations. Light and dark themes persist locally.
- Browser project editor with separate English-named Java file tabs, adding/removing files, Java syntax highlighting, line numbers, bracket matching, indentation, autocomplete and Ctrl/Cmd+Enter, plus input/output terminal, compiler/runtime errors, reset and exercise checks.
- Register, login and logout; the public landing page contains only an overview. The complete curriculum, lessons, source examples and IDE require a validated session on the server. Saved progress per user in PostgreSQL; local multi-file code drafts stay in the browser; older single-file drafts are restored without losing work.
- Responsive landing page, course navigation and study workspace. English, French, Spanish, Italian, German and Brazilian Portuguese are available. Every lesson title, explanation, key concept and task is localized; Java source, filenames, input and expected output remain in English. Language preference is stored in a cookie.
- The curriculum in `apps/web/lib/javapro.ts` is based on reviewed source files in `projeto-java-prod/src/main/java` (source revision `ccc4091036f25e59f5234264ab68b0026e62aad5`). Every lesson maps to real source filenames through internal origin metadata. Modules 6 and 7 correspond to the two M06 source packages. Examples are adapted into standalone, original explanations and exercises; the learner studies directly inside the Academy, without links to the source repository. The 48 JavaPro lesson IDs are unchanged. Other coursework has been removed from the Academy; existing database rows and browser drafts are left intact.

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

Each Run starts a fresh nonpersistent microVM with deny-all network, no secrets, one vCPU, a 40-second VM lifetime, 12-second compile and 8-second process limits, restricted file output, bounded response size, validated source filenames passed as separate command arguments, and shutdown in finally. Code runs outside the Next/Nest host. No arbitrary program is executed on the application/database server. The quota is charged before starting a VM, even for failed executions. In local Docker mode the same Java command is run in a network-disabled temporary container with resource limits.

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
The output check is a learning aid, not a secure certification/grading system. The editor supports up to 12 Java files (16 KB per file, 32 KB total source) with clickable file tabs. The compiler compiles all files together and runs Main.java. Files use the default package; Maven and external dependencies are not supported. Before commercial launch: configure the real runner and test its isolation and timeouts, review cost limits, add email verification/password recovery, distributed abuse protection, database backup/migrations, accessibility and privacy review. Billing, paid subscriptions and admin course management are not implemented yet.

## Verification of the first release
- Frontend TypeScript production build and NestJS TypeScript build passed.
- Fourteen course, authentication, locale coverage and runner-input tests passed, including ordered coverage of all 15 JavaPro packages, the OOP six-file project and rejection of unsafe filenames. All 48 examples, 48 starter projects and 48 solutions compiled and ran on Java 21; solutions matched expected console output. Desktop and mobile editor tabs, file creation, copy, project submission and saved drafts were tested. No supplementary courses or projects are published.
- Isolated PostgreSQL integration: registration, duplicate email, login, session authorization, user-specific progress, quota enforcement and logout passed; browser signup/navigation/editor checks passed at desktop and mobile widths.
- [Live development beta](https://webster-code-academy.vercel.app/) is deployed on Vercel. Dedicated NestJS and PostgreSQL services are running on Railway; database connectivity was verified with the API health endpoint. The database has no public TCP proxy.
- An end-to-end cloud verification on December 25, 2026 passed: account registration, authenticated session, actual Java 21 compilation and execution, expected output validation, persisted lesson progress, compilation errors, logout and revoked session. The Java snapshot uses a separate short-lived network-disabled sandbox.
- The Java snapshot expires after inactivity; check its reported expiration and recreate it with npm run prepare:java before it expires, then update JAVA_SNAPSHOT_ID and redeploy. Do not expose tokens or database passwords.
- Railway API is connected to GitHub main for automatic backend deployments. The current frontend was deployed from the web source on GitHub; link the Vercel project to the same repository with root apps/web for automatic future frontend deployments. Personal development beta only: use a suitable commercial hosting plan before monetization.

Formatting new lessons: in apps/web, run `npm run format:lessons` then `npm run test:java`. The formatter preserves lesson IDs, business requirements, expected output.

### Detailed concept curriculum

Every one of the 48 Java Fundamentals lessons now has 12 independent concept IDEs (576 total), in addition to its original project and challenge. Each card includes a localized explanation, English Java source, expected console output, and supplied input where needed. Students can edit and run the code independently without altering their challenge draft. Optional inline explanation comments never modify the actual Java source.

The lesson packs under `apps/web/lib/expansions/` retain the JavaPro course order and define the six translated explanation texts plus the runnable project for each concept. `lib/expanded-course.ts` joins those packs with the existing lesson data. Run `npm test` for structural, locale, and comment coverage, and `npm run test:concepts` with Java 21 installed to compile all 576 trusted curriculum projects and compare actual output with expected output.

### Guided AI tutor (optional)

Every lesson introduction, concept IDE, worked example, and practice area has an Ask AI panel. The only accepted actions are simplifying the explanation and giving another related example. Runnable editors also offer help with a recent failed Java run. Practice areas offer a request for three related exercises without solutions. The available actions are validated server-side by context. No chat input or arbitrary prompt is accepted. The server reconstructs the current concept from the trusted curriculum and reads the selected locale. Error help uses a signed, expiring ticket tied to the authenticated session and lesson; it does not accept a free-form error message or the student's standard input. Explanations focus on the selected concept and reference code. Another-example requests return structured Java project data, validated against the existing compiler file limits and displayed as an independent interactive IDE with editable files, comments, optional standard input, predicted output and a Run button. AI-generated code is never executed automatically; Run uses the regular isolated compiler and never changes lesson progress or the original exercise. Predicted output is not a verified compiler result.

To activate, add an OpenAI project API key as a **server-only** `OPENAI_API_KEY` in the Vercel project's Production environment, and redeploy. The default `OPENAI_MODEL` is `gpt-6-luna`; set another compatible model if the API project requires it. Optionally configure a separate random `TUTOR_CONTEXT_SECRET` (at least 32 characters). For local development, copy `.env.example` to the Git-ignored `.env` if needed. Never commit, paste into the browser, or prefix the OpenAI key with NEXT_PUBLIC. Without the key the tutor shows that it is not yet enabled. OpenAI calls use the Responses API, bounded context and at most 1200 output tokens for explanations and 1800 for new runnable examples; no conversation is stored by the application or automatically reused.

When quota enforcement is enabled, the Nest API reserves an independent, transactional quota in PostgreSQL before making a paid API request. Defaults: 10 tutor questions per student per UTC day, 50 total per UTC day, and 1000 total per UTC month. Configure `TUTOR_PER_USER_PER_DAY`, `TUTOR_GLOBAL_PER_DAY` and `TUTOR_GLOBAL_PER_MONTH` on the Railway API service. In the current owner-authorized testing mode, all authenticated students can use the tutor without daily or monthly quota limits. Set server-only `TUTOR_UNLIMITED_TEST_MODE=false` on the Railway API before commercial launch to restore the transactional limits. Every actual provider request still incurs OpenAI usage charges. The separate Java execution limits are unchanged. Quota errors or an unavailable API fail closed. Actual failed requests may still consume a reserved request. Students are notified before sending their recent submitted code and compiler diagnostics to the AI provider. A valid signed-in session is presently required; subscription gating and billing must be implemented before offering paid access. Review model quality, data handling and costs in a controlled trial before commercial launch.

### Private administration and student support

Set the API-service variables `ACADEMY_ADMIN_EMAIL` and `ACADEMY_ADMIN_CREATED_BEFORE` to the existing administrator account's email and a UTC timestamp after that account was created. The API resolves the immutable account ID at startup; public signups and client-supplied roles cannot become administrators. Sign in with the existing account and open `/admin` to see registered students, recent registrations, and the human support inbox. These registrations are not paid subscriptions.

The learning pages show a floating human-support chat button to signed-in students. Conversation history is stored separately from AI requests in PostgreSQL; the student API always scopes messages to the authenticated user. Only the designated administrator can list students, view their conversations, and reply. The client polls open conversations every three seconds and pauses when hidden. Message history can be paged, read receipts/unread counts are persisted, and sending is protected against bursts. Messages stay in the Academy database and are not sent to OpenAI.

### Audio teacher

Each original concept, example project, additional example and solution includes a guided audio explanation in the selected course language. The server only accepts a registered curriculum reference and line number; it derives the narration from localized course explanations and source annotations, not user-supplied text. Real speech is synthesized using the existing server-side OpenAI API key (default model `gpt-realtime-2.1-mini`, voice coral; single-utterance Realtime WebSocket, WAV output). Individual clips are cached by content, model, voice and language in the Next.js Data Cache, and reused within the player for replay. Each clip advances the highlighted source line on completion; students can pause, resume, replay, stop, skip or adjust speed. Narration is disclosed as AI-generated. Editing code does not alter the approved narration; audio is available on the original course source. The feature generates clips on demand, not all at once, and provider charges apply on cache misses.
