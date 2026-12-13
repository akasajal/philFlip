# PhilFlip

> A quiet philosophy knowledge library for quotes, thinkers, treatises, paradoxes, parables, traditions, and historical timelines.

PhilFlip connects philosophical ideas across centuries—linking primary quotes, canonical authors, foundational treatises, thought experiments, parables, themes, schools of thought, and historical milestones in a unified reading and discovery experience.

---

## Key Features

- **Omni-Search & Command Palette (`⌘K` / `Ctrl+K`)**: Unified search across **Quotes**, **Thinkers**, **Books**, **Ideas**, **Stories**, **Events**, and **Themes** on `/search` and via an app-wide keyboard-navigable command palette.
- **Thinkers Gallery & Monographs (`/authors`, `/authors/[slug]`)**: Philosopher profiles with cameo portraits and classical monogram fallbacks, formatted BCE/CE lifespans, authored books shelf, and intellectual lineage trees (*Influenced by* → *Influenced*).
- **Canonical Treatises Folio (`/books`, `/books/[slug]`)**: Era-coded book cards with cloth-bound spine accents, BCE/CE publication years, synopses, and linked author profiles.
- **Quotes Directory & Broadsides (`/quotes`, `/quotes/[slug]`)**: Searchable author and theme filter comboboxes, source citations, verification badges, and one-click formatted copy actions.
- **Paradox Codex (`/ideas`, `/ideas/[slug]`)**: Categorized philosophical concepts, thought experiments, paradoxes, and principles.
- **Philosophical Anthology (`/stories`, `/stories/[slug]`)**: Parables, dialogues, and historical anecdotes with reading-time estimates and highlighted key retorts.
- **Chronological Timeline (`/events`, `/events/[slug]`)**: Alternating vertical historical timeline of key philosophical milestones.
- **Schools & Traditions (`/schools`) & Themes (`/themes`, `/themes/[slug]`)**: Directory of philosophical movements and branch-categorized thematic explorations.
- **Personal Anthology (`/collection`)**: Save bookmarked quotes (backed by account persistence), curate a local reading list of treatises (*To Read*, *Reading*, *Completed*), bookmark concepts/parables, star thinkers, and export your notebook to Markdown.
- **Authentication & Themes (`/login`, `/register`)**: JWT authentication with an editorial split-screen layout and Light/Dark theme support.

---

## Tech Stack

### Frontend (`/frontend`)
- **Framework**: Next.js 16 (App Router, Turbopack) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Data & Validation**: TanStack React Query, Axios, Zod, React Hook Form
- **UI & Icons**: Lucide React, Framer Motion, `next-themes`, `@radix-ui/react-slot`

### Backend (`/backend`)
- **Framework**: FastAPI & Uvicorn
- **ORM & Migrations**: SQLAlchemy 2.0 & Alembic
- **Database**: PostgreSQL (`psycopg`)
- **Validation & Settings**: Pydantic v2 & `pydantic-settings`
- **Authentication**: PyJWT, Passlib, `bcrypt`

---

## Project Structure

```text
PhilFlip/
├── frontend/               # Next.js 16 web application
│   ├── src/app/            # App Router pages (/quotes, /authors, /books, /ideas, /stories, /events, /schools, /themes, /search, /collection, /login, /register)
│   ├── src/components/     # Shared layout, theme, and UI primitives
│   └── src/features/       # Feature-sliced modules (api, components, hooks, types)
├── backend/                # FastAPI REST API & database layer
│   ├── alembic/            # Database schema migrations
│   ├── app/
│   │   ├── api/v1/         # Versioned API routers (/auth, /authors, /books, /events, /ideas, /quotes, /schools, /search, /stories, /themes)
│   │   ├── models/         # SQLAlchemy models
│   │   ├── schemas/        # Pydantic request/response schemas
│   │   └── services/       # Business logic & query services
│   ├── data/               # Structured JSON source datasets
│   ├── scripts/            # Data ingestion and maintenance scripts
│   └── seed_all.py         # Master idempotent archive seeder
├── docs/                   # Architecture, API, Database, and Workflow guides
├── assets/                 # Static project assets (fonts, icons, illustrations, images)
└── ROADMAP.md              # Product & architectural roadmap
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+ and **npm**
- **Python** 3.11+
- **PostgreSQL**

### 1. Backend Setup

1. Navigate to the backend directory and create a virtual environment:
   ```bash
   cd backend
   python -m venv .venv
   ```
   Activate the environment:
   - **Windows (PowerShell)**: `.venv\Scripts\Activate.ps1`
   - **macOS / Linux**: `source .venv/bin/activate`

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Create `backend/.env` with your configuration:
   ```env
   APP_NAME=PhilFlip API
   APP_VERSION=1.0.0
   DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/philflip
   DEBUG=true
   JWT_SECRET_KEY=your-secret-key
   JWT_ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=10080
   ```

4. Run database migrations and seed the archive:
   ```bash
   alembic upgrade head
   python seed_all.py
   ```

5. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The API will be available at `http://localhost:8000` (interactive docs at `http://localhost:8000/docs`).

### 2. Frontend Setup

1. Navigate to the frontend directory and install packages:
   ```bash
   cd frontend
   npm install
   ```

2. Create `frontend/.env.local` (see `frontend/.env.example`):
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

### Frontend Scripts
- `npm run dev` — Start the Next.js development server
- `npm run build` — Run TypeScript checks and build for production
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint

---

## API Overview

All REST endpoints are mounted under `/api/v1`:

- `GET /api/v1/quotes/` & `GET /api/v1/quotes/{slug}`
- `GET /api/v1/authors/` & `GET /api/v1/authors/{slug}`
- `GET /api/v1/books/` & `GET /api/v1/books/{slug}`
- `GET /api/v1/ideas/` & `GET /api/v1/ideas/{slug}`
- `GET /api/v1/stories/` & `GET /api/v1/stories/{slug}`
- `GET /api/v1/events/` & `GET /api/v1/events/{slug}`
- `GET /api/v1/themes/` & `GET /api/v1/themes/{slug}`
- `GET /api/v1/schools/` & `GET /api/v1/schools/{slug}`
- `GET /api/v1/search/?q=...`
- `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, and `/api/v1/auth/bookmarks`

---

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API Reference](docs/API.md)
- [Database Design](docs/DATABASE.md)
- [Development Workflow](docs/WORKFLOW.md)
- [Product Roadmap](ROADMAP.md)
