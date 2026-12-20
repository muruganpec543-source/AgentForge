# AgentForge

AgentForge is a full-stack AI software development workspace with a Next.js frontend and a FastAPI backend.

## Project structure

- `frontend/` - Next.js 16, React 19, and TypeScript UI.
- `backend/` - FastAPI API, SQLAlchemy database access, authentication, and Gemini-powered chat agent.

The frontend calls the backend at `http://127.0.0.1:8000/api` by default. Set `NEXT_PUBLIC_API_URL` in `frontend/.env.local` to override it.

## Prerequisites

- Node.js and npm
- Python 3.10 or newer

## Frontend setup

```powershell
cd frontend
npm install
```

Create `frontend/.env.local` if you need a custom backend URL:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Start the frontend:

```powershell
npm run dev
```

Open `http://localhost:3000`.

Useful frontend commands:

```powershell
npm run build
npm run lint
npm run start
```

## Backend setup

Create and activate a virtual environment from the repository root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create `backend/.env` with the required settings:

```env
GEMINI_API_KEY=your-google-api-key
SECRET_KEY=your-long-random-secret

# Optional overrides
GEMINI_MODEL=gemini-2.5-flash
DATABASE_URL=sqlite:///./agentforge.db
FRONTEND_URL=http://localhost:3000
```

Start the backend:

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API is available at `http://127.0.0.1:8000`, with interactive documentation at `http://127.0.0.1:8000/docs`.

Run backend tests:

```powershell
python -m pytest -q
```

## Verified status

The following checks completed successfully:

- Backend: 3 pytest tests passed.
- Backend runtime: `/health` returned `{"status":"healthy"}`.
- Frontend: production build and TypeScript checks passed.
- Frontend runtime: `/login` returned HTTP 200.

## API overview

- `GET /health` - backend health check
- `POST /api/auth/register` - register a user
- `POST /api/auth/login` - log in and receive a bearer token
- `GET /api/auth/me` - retrieve the authenticated user
- `POST /api/chat/` - send an authenticated chat request
- `GET /api/chat/history` - retrieve authenticated chat history
