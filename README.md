# URL Shortener with Analytics

Features:
- Create short URLs with optional custom shortcodes
- Expiry (TTL) for short URLs
- Click analytics (count, referrer, user-agent, ip, timestamps)
- MongoDB schema and logging middleware for insights
- REST API with endpoints to create, retrieve, and list analytics
- Docker + docker-compose for easy deployment

Tech: Node.js, Express, MongoDB, Mongoose, Docker

Quick start (dev):
1. Copy env: `cp .env.example .env` and edit `MONGO_URI`.
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`

Docker:
`docker compose up --build`

API examples:
- Create: `POST /api/shorten` body: { "url": "...", "customCode": "abc", "expireAt": "2025-09-30T00:00:00Z" }
- Redirect: `GET /:code` (redirects to original URL and records analytics)
- Analytics: `GET /api/analytics/:code` (shows click logs and counts)
