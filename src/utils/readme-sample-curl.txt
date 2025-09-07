# Create a short url
curl -X POST http://localhost:3000/api/shorten -H "Content-Type: application/json" -d '{"url":"https://example.com", "customCode":"ex1", "expireAt":"2025-12-31T00:00:00Z"}'

# Redirect (open in browser)
# http://localhost:3000/ex1

# Analytics
curl http://localhost:3000/api/analytics/ex1
