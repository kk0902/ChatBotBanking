# Banking FAQ Chatbot (Demo)

A simple Banking Assistant with a responsive HTML/CSS/JS interface and Express REST API. It uses entirely fictional account data—never connect this project to a real bank account.

## Run it

1. Install Node.js 18 or later.
2. Copy `.env.example` to `.env` and change `DEMO_API_KEY` if desired.
3. Run `npm install`.
4. Run `npm start`, then open `http://localhost:3001`.

## Groq AI setup (optional)

The app works immediately using local intent matching. To enable Groq's AI classification, create a [Groq API key](https://console.groq.com/keys), then add it to the server-only `.env` file:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
```

Restart the server. The key is never sent to browser JavaScript. If Groq is unavailable or returns an unexpected result, the chatbot safely falls back to its local intent matcher. The integration calls Groq's Chat Completions API directly using Node.js 18+ built-in `fetch`, so no extra AI SDK is required.

## Demo API authentication

All `/api/*` requests require `X-Demo-Api-Key`. The included browser demo uses the development-only value `demo-client-key`. This is not a substitute for real user authentication; use sessions/OAuth and HTTPS in production.

## Endpoints

`GET /api/account/balance` · `GET /api/account/transactions` · `GET /api/account/credits` · `GET /api/account/debits` · `GET /api/account/transactions/search?query=amazon` · `POST /api/chat`

Example chat request:

```json
{ "message": "What is my balance?" }
```

The built-in keyword matcher is a fallback for the Groq AI classifier in `backend/services/aiService.js`; the API key belongs only in `.env` on the server, never in frontend JavaScript.

## Safety

The app masks the account number, validates messages/searches, rate-limits chat requests, uses CORS controls, and rejects messages that appear to disclose PINs, passwords, CVVs, or OTPs. Configure a restrictive CORS origin and HTTPS before deployment.
