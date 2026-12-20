# AgentForge Product Requirements Document

## 1. Product overview

AgentForge is a full-stack AI development workspace for users who want help planning, designing, debugging, and building software. The product combines a modern Next.js interface with a FastAPI backend and Gemini-powered conversational assistance.

The initial release focuses on:

- Secure account registration and login
- Authenticated AI chat
- Persistent chat history
- A focused, responsive development workspace
- Clear separation between frontend and backend services

## 2. Goals

- Give developers a simple workspace for conversational software assistance.
- Provide secure, authenticated access to AI chat.
- Preserve user-specific chat history.
- Deliver a polished experience across desktop and mobile screens.
- Keep frontend and backend independently runnable and maintainable.

## 3. Non-goals

The first release does not include:

- Team workspaces or shared conversations
- Billing or paid plans
- Source-control integration
- Automated code execution or sandboxed deployment
- File upload or repository import
- Real-time collaboration
- Multi-model selection
- Admin dashboards

## 4. Users

### Primary user

A developer or technical user who wants quick help with:

- Application architecture
- Debugging
- Code explanations
- Feature planning
- Technical design decisions
- Software development questions

### Secondary user

A product-minded user who needs help describing or refining an application idea before implementation.

## 5. Current system architecture

### Frontend

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS and custom CSS
- Lucide icons
- Browser local storage for bearer tokens

The frontend is located in `frontend/` and runs on port `3000` by default.

### Backend

- FastAPI
- SQLAlchemy
- SQLite by default
- Pydantic settings
- JWT authentication
- Gemini API integration
- LangGraph agent support

The backend is located in `backend/` and runs on port `8000` by default.

### Data flow

1. A user registers or logs in through the Next.js UI.
2. The frontend sends requests to `http://127.0.0.1:8000/api`.
3. The backend validates credentials and issues a JWT bearer token.
4. The frontend stores the token in browser local storage.
5. Authenticated chat requests include the bearer token.
6. The backend stores users, chat messages, and related application data.
7. The frontend retrieves chat history and displays it in the dashboard.

## 6. User journeys

### 6.1 Registration

1. A new user opens `/register`.
2. The user enters a name, email, and password.
3. The frontend validates required fields and minimum password length.
4. The backend creates the account.
5. The frontend logs the user in automatically.
6. The user is redirected to `/dashboard`.

### 6.2 Login

1. An existing user opens `/login`.
2. The user enters email and password.
3. The backend validates credentials.
4. The frontend stores the returned bearer token.
5. The user is redirected to `/dashboard`.

### 6.3 Authenticated dashboard

1. The dashboard checks whether a bearer token exists.
2. The frontend requests the current user from `/api/auth/me`.
3. If valid, the dashboard displays the user's workspace.
4. If invalid or missing, the user is redirected to `/login`.

### 6.4 AI chat

1. The user enters a software-related question or development request.
2. The frontend adds the user message to the visible conversation.
3. The frontend sends an authenticated request to `/api/chat/`.
4. The backend invokes the Gemini-powered agent.
5. The assistant response appears in the conversation.
6. The conversation remains available through chat history.

### 6.4.1 Chat error handling

- Loading indicators must appear while a request is pending.
- Errors must be shown in the chat area without removing prior messages.
- Empty or whitespace-only messages must not be sent.
- Enter sends a message; Shift+Enter inserts a newline.
- The user can clear the local chat view.

## 7. Functional requirements

### 7.1 Authentication

FR-01: The system must allow users to register with name, email, and password.

FR-02: The system must reject invalid or incomplete registration input.

FR-03: The system must allow registered users to log in with email and password.

FR-04: The system must issue a JWT bearer token after successful login.

FR-05: The frontend must store the bearer token in browser local storage.

FR-06: The frontend must retrieve the current user through `/api/auth/me`.

FR-07: The frontend must redirect unauthenticated users away from protected dashboard pages.

FR-08: Logout must remove the local bearer token and redirect to `/login`.

### 7.2 Chat

FR-09: Authenticated users must be able to send chat messages.

FR-10: The backend must reject unauthenticated chat requests.

FR-11: The frontend must display a loading indicator while a response is pending.

FR-12: The frontend must display assistant responses in the conversation.

FR-13: The frontend must retrieve chat history from `/api/chat/history`.

FR-14: The frontend must show a useful empty state before the first message.

FR-15: The frontend must provide example prompts to help users begin.

FR-16: The frontend must allow the user to clear the local chat view.

FR-17: The frontend must prevent duplicate submission while a request is pending.

### 7.3 UI and navigation

FR-18: The application must provide login and registration routes.

FR-19: The application must provide a protected dashboard route.

FR-20: The UI must support desktop and mobile layouts.

FR-21: The UI must show the current user's name and avatar initial.

FR-22: The UI must provide clear loading, error, and disabled states.

FR-23: The UI must maintain a consistent visual system across auth and dashboard screens.

## 8. API requirements

The backend exposes the following routes:

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| `GET` | `/` | No | API identity and active model |
| `GET` | `/health` | No | Health check |
| `POST` | `/api/auth/register` | No | Register a user |
| `POST` | `/api/auth/login` | No | Log in and receive a token |
| `GET` | `/api/auth/me` | Bearer token | Retrieve current user |
| `POST` | `/api/chat/` | Bearer token | Send a chat request |
| `GET` | `/api/chat/history` | Bearer token | Retrieve chat history |

The frontend API base URL defaults to:

```text
http://127.0.0.1:8000/api
```

It can be overridden with `NEXT_PUBLIC_API_URL`.

## 9. Configuration

### Frontend environment

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

### Backend environment

```env
GEMINI_API_KEY=your-google-api-key
SECRET_KEY=your-long-random-secret
GEMINI_MODEL=gemini-3.5-flash-lite
DATABASE_URL=sqlite:///./agentforge.db
FRONTEND_URL=http://localhost:3000
```

Secrets must never be committed to source control.

## 10. Non-functional requirements

### Performance

- The frontend should produce a successful optimized production build.
- Chat requests should show immediate local feedback before the backend response arrives.
- The UI should avoid blocking interactions during loading where possible.

### Security

- Passwords must not be returned in API responses.
- Protected API routes must require a valid bearer token.
- CORS must allow the configured frontend origin.
- API keys and JWT secrets must be loaded from environment variables.
- The frontend must not expose backend secrets.

### Reliability

- The backend must expose a health endpoint.
- Database tables must be created during application startup.
- API errors must be surfaced to users in understandable messages.
- Existing conversation messages must remain visible when a new request fails.

### Accessibility

- Form fields must have associated labels.
- Interactive controls must have accessible names.
- Keyboard navigation must remain available.
- Status and error information must be understandable without relying only on color.
- The interface must maintain readable contrast.

### Responsiveness

- Login and registration must work on mobile and desktop.
- Dashboard controls must remain usable on narrow screens.
- The chat panel must resize to the available viewport.
- Long messages must wrap without overflowing the layout.

## 11. Design requirements

- Use a consistent dark workspace theme.
- Use purple and cyan accents for primary actions and status signals.
- Keep the interface visually quiet so chat content remains the focus.
- Use clear hierarchy for headings, labels, messages, and secondary text.
- Apply soft borders, restrained shadows, and consistent corner radii.
- Use responsive layouts rather than fixed-width desktop-only designs.
- Preserve the existing authentication and chat behavior during visual changes.

## 12. Acceptance criteria

The initial release is accepted when:

- A new user can register and reach the dashboard.
- An existing user can log in and reach the dashboard.
- Unauthenticated users cannot access protected dashboard behavior.
- An authenticated user can submit a chat message.
- Chat history loads for an authenticated user.
- Unauthenticated chat requests return an authentication error.
- The backend health endpoint returns a healthy status.
- The frontend production build completes successfully.
- The frontend login and registration routes return HTTP 200.
- Desktop and mobile layouts render without horizontal overflow.
- Environment secrets are excluded by source control rules.

## 13. Validation and test strategy

### Backend

Run:

```powershell
cd backend
python -m pytest -q
```

Required test coverage includes:

- Root API response
- Health endpoint
- Authentication requirement for chat
- Registration and login behavior
- Protected user retrieval
- Chat history behavior

### Frontend

Run:

```powershell
cd frontend
npm run build
npm run lint
```

Required checks include:

- TypeScript compilation
- Production build
- Login and registration route rendering
- Dashboard route behavior
- Responsive visual review

## 14. Future roadmap

Potential follow-up releases may include:

- Conversation creation, rename, delete, and search
- Markdown and code-block rendering
- Copy-code actions
- Streaming AI responses
- File and repository context
- Agent mode selection
- Project-specific workspaces
- Team accounts and shared conversations
- Usage limits and billing
- Production database support
- Observability and audit logging
- Automated frontend testing
