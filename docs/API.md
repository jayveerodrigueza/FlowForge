# API Specification

## Base URL

**Development**: `http://localhost:5000`

## Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Endpoints

### Health Check

```
GET /health
```

Returns server status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-05-08T12:00:00Z"
}
```

### API Documentation

```
GET /docs
```

Returns API documentation and endpoints.

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Rate Limiting

Rate limiting is applied to prevent abuse:

- **Default**: 100 requests per minute per IP
- **Authenticated**: 1000 requests per minute per user

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1620000000
```

## Error Codes

| Code | Message | Status |
|------|---------|--------|
| `INVALID_REQUEST` | Request validation failed | 400 |
| `UNAUTHORIZED` | Missing or invalid token | 401 |
| `FORBIDDEN` | Access denied | 403 |
| `NOT_FOUND` | Resource not found | 404 |
| `CONFLICT` | Resource already exists | 409 |
| `INTERNAL_ERROR` | Server error | 500 |

## Pagination

List endpoints support pagination:

```
GET /api/items?page=1&limit=20
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

## Filtering

List endpoints support filtering:

```
GET /api/items?status=active&created_after=2026-01-01
```

Supported operators:
- `eq` - Equals
- `ne` - Not equals
- `gt` - Greater than
- `gte` - Greater than or equal
- `lt` - Less than
- `lte` - Less than or equal
- `in` - In list
- `contains` - String contains

## Sorting

```
GET /api/items?sort=created_at&order=desc
```

**Query Parameters:**
- `sort` - Field to sort by
- `order` - `asc` or `desc` (default: asc)

## Versioning

API versions are specified via the `Accept` header:

```
Accept: application/json;version=1
```

Current version: `1`

---

For more details, visit http://localhost:5000/docs
