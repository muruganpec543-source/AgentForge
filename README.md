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
GEMINI_MODEL=gemini-3.5-flash-lite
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

## Deployment

The repository is prepared for:

- **Backend + PostgreSQL:** Render Blueprint (`render.yaml`)
- **Frontend:** Vercel

### 1. Deploy the backend to Render

1. Push the repository to GitHub.
2. In Render, choose **New > Blueprint**.
3. Select this repository and approve the `render.yaml` blueprint.
4. Enter your Gemini API key when Render asks for `GEMINI_API_KEY`.
5. Set `FRONTEND_URL` to the Vercel URL after the frontend is deployed.
6. Confirm the service health check at:

   ```text
   https://agentforge-api.onrender.com/health
   ```

The blueprint creates a PostgreSQL database and sets `DATABASE_URL` automatically.

### 2. Deploy the frontend to Vercel

1. Import the GitHub repository in Vercel.
2. Set the project root directory to `frontend`.
3. Add this environment variable:

   ```env
   NEXT_PUBLIC_API_URL=https://agentforge-api.onrender.com/api
   ```

4. Deploy the project.
5. Copy the generated Vercel URL.

### 3. Connect the services

In Render, update `FRONTEND_URL` to the Vercel URL, for example:

```env
FRONTEND_URL=https://agentforge.vercel.app
```

Redeploy the Render service after changing `FRONTEND_URL`.

For a Vercel preview URL, add that exact origin to the backend CORS configuration or deploy a production domain first.

## API overview

- `GET /health` - backend health check
- `POST /api/auth/register` - register a user
- `POST /api/auth/login` - log in and receive a bearer token
- `GET /api/auth/me` - retrieve the authenticated user
- `POST /api/chat/` - send an authenticated chat request
- `GET /api/chat/history` - retrieve authenticated chat history
