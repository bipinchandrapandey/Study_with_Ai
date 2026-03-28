# MockGen Server

Production-grade backend for the MockGen application. Built with Express, BetterAuth, SQLite (via Drizzle), and Google Gemini AI.

## Features
- **Authentication**: Secure Email/Password auth using BetterAuth.
- **Database**: SQLite with Drizzle ORM for robust, zero-config data storage.
- **AI Integration**: Google Gemini 2.5 Flash for test generation.
- **Security**: Helmet, CORS, Rate Limiting, Zod Validation.
- **Logging**: Winston structured logging.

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
    **Critical**: Update `.env` with:
    - `BETTER_AUTH_SECRET`: Generate one using `openssl rand -base64 32` or just a random string.
    - `GEMINI_API_KEY`: Get your key from Google AI Studio.

3.  **Database Setup**
    Initialize the SQLite database:
    ```bash
    npx drizzle-kit push
    ```

4.  **Start Server**
    ```bash
    npm run dev
    ```
    The server will start on **http://localhost:9008**.

## API & Testing
- **Postman**: Import `postman_collection.json` to test endpoints.
- **Health Check**: `GET http://localhost:9008/health`

## License
ISC
