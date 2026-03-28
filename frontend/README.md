# MockGen Frontend

Professional React frontend for the MockGen application. Built with Vite, TailwindCSS, and BetterAuth.

## Features
- **Authentication**: Login and Signup pages with secure session management.
- **UI/UX**: Enterprise-grade styling with TailwindCSS and Lucide icons.
- **Interactivity**: Real-time feedback with Sonner toasts.
- **AI Integration**: Seamless integration with backend AI generation.

## Prerequisites
- Node.js v18+

## Setup & Run Locally

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    Copy the example env file:
    ```bash
    cp .env.example .env
    ```
    Ensure `VITE_BACKEND_URL` points to your backend (default: `http://localhost:9008`).

3.  **Start Frontend**
    ```bash
    npm run dev
    ```
    Access the app at **http://localhost:5173**.

## Project Structure
- `src/pages`: Application pages (Home, Login, Signup, Generator).
- `src/components`: Reusable components (Header, Footer).
- `src/lib`: Utilities and API clients.
- `src/routes`: Router configuration.

## License
MIT
