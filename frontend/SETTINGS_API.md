# SQLite Settings API

This branch implements a SQLite-based settings storage system using Cloudflare D1 database.

## Setup

1. Create a D1 database:
   ```bash
   wrangler d1 create e-commerce-settings
   ```

2. Update `wrangler.toml` with your database ID:
   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "e-commerce-settings"
   database_id = "your-actual-database-id"
   ```

## Database Schema

The settings table stores key-value pairs with timestamps:

```sql
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## API Endpoints

### Get All Settings
```http
GET /api/settings
```

**Response:**
```json
{
  "theme": "dark",
  "language": "en",
  "itemsPerPage": "20"
}
```

### Get Single Setting
```http
GET /api/settings/:key
```

**Response:**
```json
{
  "key": "theme",
  "value": "dark"
}
```

**Error Response (404):**
```json
{
  "error": "Setting not found"
}
```

### Create/Update Setting
```http
POST /api/settings
Content-Type: application/json

{
  "key": "theme",
  "value": "dark"
}
```

**Response:**
```json
{
  "success": true,
  "key": "theme"
}
```

### Update Specific Setting
```http
PUT /api/settings/:key
Content-Type: application/json

{
  "value": "light"
}
```

**Response:**
```json
{
  "success": true,
  "key": "theme"
}
```

### Delete Setting
```http
DELETE /api/settings/:key
```

**Response:**
```json
{
  "success": true,
  "key": "theme"
}
```

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request (missing required fields)
- `404` - Not Found
- `500` - Internal Server Error

## Local Development

Run the development server with D1 binding:

```bash
npm run dev
```

The database will be automatically initialized on the first API request.

## Deployment

Deploy to Cloudflare:

```bash
npm run deploy
```

Make sure your D1 database is created and the `database_id` in `wrangler.toml` is updated before deploying.
