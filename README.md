# QuickAI

QuickAI is a full‑stack SaaS platform that bundles modern AI utilities — article writing, blog title brainstorming, image generation, background & object removal, and resume review — behind a single, polished dashboard.

Built with **React 19**, **Express 5**, **TypeScript**, **Neon Postgres**, **Clerk**, **Google Gemini**, **ClipDrop**, and **Cloudinary**.

---

## Features

- **Write Article** – Generate long‑form articles from a prompt and length preference.
- **Blog Titles** – Brainstorm catchy titles for any topic and category.
- **Generate Images** – Create images from text prompts (powered by Gemini / ClipDrop).
- **Remove Background** – Strip the background from any uploaded image.
- **Remove Object** – Erase unwanted objects from uploaded images.
- **Review Resume** – Get AI‑powered feedback on an uploaded PDF resume.
- **Community** – Browse and like images other users have published.
- **Dashboard** – Track your recent creations and usage at a glance.
- **Auth & Plans** – Clerk‑powered sign‑in with free/premium tier gating.

## Tech Stack

### Frontend (`/frontend`)
- React 19 + TypeScript + Vite 8
- Tailwind CSS 4
- React Router 7
- `@clerk/react` for authentication
- `axios`, `react-hot-toast`, `react-markdown`, `lucide-react`

### Backend (`/backend`)
- Node.js + Express 5 + TypeScript (ESM)
- Neon serverless Postgres (`@neondatabase/serverless`)
- `@clerk/express` middleware for auth & plan checks
- `@google/genai` (Gemini) for text & image generation
- ClipDrop API for background / object removal
- Cloudinary for image hosting & transformations
- `multer` for uploads, `pdf-parse` for resume parsing

## Project Structure

```text
QuickAI/
├── backend/
│   ├── src/
│   │   ├── config/           # cloudinary, db, multer
│   │   ├── middlewares/      # auth, apiAuth
│   │   ├── modules/          # ai + user controllers
│   │   ├── routes/           # ai.routes, user.routes
│   │   ├── types/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── components/       # navbar, sidebar, hero, etc.
    │   ├── pages/            # Home, Dashboard, WriteArticle, ...
    │   ├── App.tsx
    │   └── main.tsx
    ├── index.html
    ├── package.json
    └── vite.config.ts
```

## Getting Started

### Prerequisites
- Node.js **20+** and npm
- Accounts / API keys for: [Clerk](https://clerk.com), [Neon](https://neon.tech), [Google AI Studio (Gemini)](https://aistudio.google.com), [ClipDrop](https://clipdrop.co/apis), [Cloudinary](https://cloudinary.com)

### 1. Clone

```bash
git clone <your-fork-url> QuickAI
cd QuickAI
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `backend/.env`:

```env
DATABASE_URL=your_neon_database_url

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

GEMINI_API_KEY=your_gemini_api_key
CLIPDROP_API_KEY=your_clipdrop_api_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the dev server:

```bash
npm run dev
# → Backend running on http://localhost:3000
```

### 3. Frontend setup

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Fill in `frontend/.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BASE_URL=http://localhost:3000
```

Start Vite:

```bash
npm run dev
# → Frontend running on http://localhost:5173
```

## Docker (Dev)

This repo includes a root `docker-compose.yml` configured for local development with hot reload for both frontend and backend.

### Prerequisites
- Docker Desktop (or Docker Engine + Compose plugin)

### 1. Environment files

Create and fill env files before starting containers:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

`frontend/.env` should include:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BASE_URL=http://localhost:3000
```

`backend/.env` should include your Clerk, Neon, Gemini, ClipDrop, and Cloudinary credentials (same values used in the non-Docker setup).

### 2. Start containers

From the project root:

```bash
docker compose up --build
```

Services:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### 3. Useful commands

Run in another terminal from the project root:

```bash
# Start in background
docker compose up -d --build

# View logs
docker compose logs -f

# Rebuild a single service
docker compose build frontend
docker compose build backend

# Stop services
docker compose down
```

### Notes
- Source folders are bind-mounted into containers, so code changes reload automatically.
- `node_modules` are kept inside container volumes (`/app/node_modules`) to avoid host/container dependency conflicts.

## API Reference

All routes are mounted under `/api` and protected by Clerk authentication.

### `POST /api/ai/*`

| Endpoint | Body / Form | Description |
|---|---|---|
| `/generate-article` | `{ prompt, length }` | Generate a long‑form article |
| `/generate-blog-title` | `{ prompt }` | Suggest blog titles |
| `/generate-image` | `{ prompt, publish }` | Generate an image (premium) |
| `/remove-image-background` | `image` (multipart) | Remove background from upload |
| `/remove-image-object` | `image`, `object` (multipart) | Erase an object from upload |
| `/resume-review` | `resume` (PDF, multipart) | AI feedback on a resume |

### `GET/POST /api/user/*`

| Endpoint | Method | Description |
|---|---|---|
| `/get-user-creations` | GET | List the current user's creations |
| `/get-publish-creations` | GET | List images shared in the community |
| `/toggle-like-creation` | POST | Like / unlike a community creation |

## Scripts

### Backend
| Script | Action |
|---|---|
| `npm run dev` | Start `tsx` watcher on `src/server.ts` |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server |

### Frontend
| Script | Action |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Type‑check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Deployment

- **Backend** – Deploy as a Node service (Render, Railway, Fly.io, Vercel Functions, etc.). Set every variable from `backend/.env.example` in the host's environment.
- **Frontend** – Deploy the `frontend/dist/` output to any static host (Vercel, Netlify, Cloudflare Pages). Point `VITE_BASE_URL` at your deployed backend URL.

## Credits

This project is a clone from GreatStack Youtube Channel for learning purpose

## Acknowledgements

- [Clerk](https://clerk.com) — authentication & billing plans
- [Neon](https://neon.tech) — serverless Postgres
- [Google Gemini](https://ai.google.dev) — text & image generation
- [ClipDrop](https://clipdrop.co/apis) — background & object removal
- [Cloudinary](https://cloudinary.com) — image storage & transformations
