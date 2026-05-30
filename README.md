## Running Locally (Docker)
The easiest way to get the API running along with Mongo and Redis is via Docker Compose. Ensure you have the `.env` file present in the root directly before building.

```bash
# Start all services in the background
docker-compose up -d --build

# Stop all services
docker-compose down
```

## Endpoints

### GET `/api/home`
Fetches the aggregated payload for the home page. Includes featured projects, latest listings, top builders, trending cities, luxury properties, banners, and platform stats.

- **Personalization**: Send `userId` in query params (`?userId=123`) or via the `x-user-id` HTTP header to fetch and cache personalized property recommendations.


