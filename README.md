# Travel Management API

A Node.js Express API with JWT authentication and role-based authorization for travel management.

## Features

- **Authentication**: JWT-based with 15-minute token expiry
- **Authorization**: Role-based access control (RBAC)
- **Roles**: admin, owner, driver, customer
- **Security**: Password hashing with bcrypt
- **Database**: MongoDB with Mongoose

## Roles & Permissions

- **admin**: Can delete users, view all trips
- **owner**: Can add/manage vehicles
- **driver**: Can view assigned trips, update trip status
- **customer**: Can book trips, view own trips

## Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start the server
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Protected Routes
- `DELETE /api/users/delete/:id` - Delete user (admin only)
- `GET /api/users/all` - Get all users (admin only)
- `GET /api/users/profile` - Get current user profile

### Vehicles
- `POST /api/vehicles/add` - Add vehicle (owner only)
- `GET /api/vehicles` - Get vehicles (owner/admin)
- `PUT /api/vehicles/:id` - Update vehicle (owner only)
- `DELETE /api/vehicles/:id` - Delete vehicle (owner/admin)

### Trips
- `POST /api/trips/book` - Book trip (customer only)
- `GET /api/trips/assigned` - Get assigned trips (driver only)
- `GET /api/trips/my-trips` - Get customer's trips (customer only)
- `GET /api/trips/all` - Get all trips (admin only)
- `PUT /api/trips/:id/status` - Update trip status (driver/admin)

## Authentication Headers

Include the JWT token in requests:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Example Usage

### Register a user
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123","role":"admin"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'
```

### Access protected route
```bash
curl -X DELETE http://localhost:3000/api/users/delete/USER_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Token Expiry

Tokens expire after 15 minutes. When a token expires, users must login again to get a new token.

## Error Responses

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- 401: Unauthorized (missing/invalid/expired token)
- 403: Forbidden (insufficient permissions)
- 404: Not found
- 500: Internal server error