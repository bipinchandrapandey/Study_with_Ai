# MockGen - AI Powered Mock Test Generator

This repository contains the source code for MockGen, a full-stack application for generating and practicing mock tests using AI.

## Project Structure

- **`frontend/`**: Frontend (React + Vite + TailwindCSS)
- **`backend/`**: Backend (Express + BetterAuth + SQLite/Drizzle)

## 🚀 Quick Start (Run Locally)

You will need **two terminal windows** (or tabs) to run the application.

### Prerequisites
- Node.js v18+
- A Google Gemini API Key

### 1. Backend Setup (Terminal 1)

Navigate to the server directory and start the backend on port **9008**.

```bash
cd backend
npm install

# 1. Setup Environment Variables
cp .env.example .env
# Open .env and add your GEMINI_API_KEY and a random secret for BETTER_AUTH_SECRET

# 2. Setup Database
npx drizzle-kit push

# 3. Start Server
npm run dev
```
*Backend runs on: `http://localhost:9008`*

### 2. Frontend Setup (Terminal 2)

Navigate to the frontend directory and start the UI on port **5173**.

```bash
cd frontend
npm install

# 1. Setup Environment
cp .env.example .env

# 2. Start Application
npm run dev
```
*Frontend runs on: `http://localhost:5173`*

## Features
- **AI Test Generation**: Custom tests based on topic and difficulty.
- **Secure Auth**: Email/Password authentication.
- **Real-time**: Instant feedback and scoring.

## key Commands

| Component | Command | Description |
|-----------|---------|-------------|
| Server | `npm run dev` | Start backend with nodemon |
| Server | `npx drizzle-kit push` | Push DB schema changes |
| Server | `npx drizzle-kit studio` | Open DB viewer |
| Frontend | `npm run dev` | Start frontend dev server |
| Frontend | `npm run build` | Build for production |

## Enhanced Project Structure

### Frontend (`frontend/`)
```
src/
├── components/           # Reusable UI components
│   ├── common/          # Button, Input, Dropdown, Timer
│   ├── custom/          # QuestionCard, ResultChart
│   ├── layout/          # Header, Footer, Container
│   └── index.js         # Centralized exports
├── hooks/               # Custom React hooks
│   ├── useFetchQuestions.js
│   └── useTimer.js
├── lib/                 # Client-side libraries
│   ├── auth-client.js   # BetterAuth client
│   ├── openaiClient.js  # Gemini API wrapper
│   ├── testGenerator.js # Test generation logic
│   └── utils.js
├── pages/               # Page components
│   ├── Home.jsx
│   ├── MockTestGenerator.jsx
│   ├── MockTestPage.jsx
│   ├── ResultAnalysis.jsx
│   └── auth/            # Login, Signup
├── routes/              # AppRouter with protected routes
├── utils/               # Helper functions
└── services/            # API service layer (new)
```

### Backend (`backend/`)
```
src/
├── config/              # Configuration files
│   ├── auth.js          # BetterAuth setup
├── controllers/         # Request handlers
│   ├── aiController.js  # AI test generation
│   └── testController.js # CRUD for tests & results
├── db/                  # Database layer
│   ├── schema.js        # Drizzle schema (users, tests, questions, results)
│   └── sqlite.js        # Database connection
├── middleware/          # Custom middleware
│   ├── authMiddleware.js # Authentication guard
│   └── errorHandler.js  # Global error handling
├── routes/              # Route definitions
│   ├── aiRoutes.js      # /api/generate-test
│   └── testRoutes.js    # /api/tests, /api/results
├── utils/               # Utilities (logger, etc.)
└── app.js               # Express app configuration
```

## API Endpoints

All API endpoints are prefixed with `/api`.

### Authentication (BetterAuth)
- `POST /api/auth/signup` – User registration
- `POST /api/auth/login` – User login
- `POST /api/auth/logout` – User logout
- `GET /api/auth/session` – Get current session

### AI Test Generation
- `POST /api/generate-test` – Generate a mock test using AI (requires auth)

### Test Management
- `POST /api/tests` – Create a new test
- `GET /api/tests` – List all tests for the authenticated user
- `GET /api/tests/:testId` – Get a specific test with its questions
- `PUT /api/tests/:testId` – Update test metadata
- `DELETE /api/tests/:testId` – Delete a test

### Results
- `POST /api/tests/:testId/results` – Submit test results
- `GET /api/results` – Get all results for the authenticated user

## Database Schema

The database includes the following tables:

- `user` – User accounts (managed by BetterAuth)
- `session` – User sessions
- `account` – Linked authentication accounts
- `verification` – Email verification tokens
- `test` – Generated mock tests (title, topic, difficulty, status)
- `question` – Questions belonging to a test (stem, options, correct answer)
- `result` – Test results (score, time spent, correct answers)

## Recent Improvements

1. **Structured Frontend Components**
   - Reusable Button component with variants and loading states
   - Centralized component exports via index files
   - Improved folder organization

2. **Enhanced Backend Architecture**
   - Added CRUD endpoints for test management
   - Introduced shared authentication middleware
   - Expanded database schema to store tests and results
   - Improved error handling and validation

3. **Better Code Organization**
   - Separated concerns with controllers, routes, middleware
   - Consistent naming and file structure
   - Added comprehensive documentation

## Next Steps

- Add unit and integration tests
- Implement real-time collaboration features
- Add more question types (multiple‑choice, true/false, fill‑in‑blank)
- Deploy to a cloud platform (Vercel, Railway, or AWS)

## License

MIT
