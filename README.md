# AI-Powered Blogging Platform (MVP)

Features included:
- Markdown-based editor with live preview
- AI content suggestions via OpenAI (backend endpoint)
- SEO fields on posts and analytics hooks (view counters)
- Subscription monetization stub via Stripe (checkout webhook stub)
- Tech stack: MongoDB, Express, React, Node (MERN)

Quickstart (local)

1. Clone repo and create two folders: `server` and `client`. Add the files provided above into the respective folders.

2. Backend
   - cd server
   - npm install
   - create a `.env` (see server/.env.example in project)
   - Start: npm run dev

   Required env variables:
   - MONGODB_URI
   - JWT_SECRET
   - OPENAI_API_KEY
   - STRIPE_SECRET_KEY
   - STRIPE_WEBHOOK_SECRET (optional for webhook verification)
   - FRONTEND_URL (http://localhost:3000)

3. Frontend
   - cd client
   - npm install
   - Add `.env` with REACT_APP_API_URL (default: http://localhost:5000/api)
   - Start: npm start

Contact:

-Repo owner: NahushaRavipudi
