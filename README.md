# 🎉 EventHive API

> **Event & Ticket Booking Platform — Backend API**

EventHive is a scalable, modular backend API for managing community events, ticket reservations, seat inventory, authentication, and role-based event organization.

This project was developed for **Assignment 2** with a feature-based layered architecture using **Bun, TypeScript, Express 5, PostgreSQL, native `pg`, JWT, bcrypt, and Zod**.

---

## 🚀 Live Demo

**Live API:** `https://your-eventhive-api-url.com`

> Replace the URL above with your actual deployed backend URL.

---

## 📦 GitHub Repository

**Repository:** `https://github.com/yourusername/eventhive-api`

> Replace with your actual GitHub repository URL.

---

# 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **Bun** | JavaScript/TypeScript runtime & package manager |
| **TypeScript** | Strictly typed backend development |
| **Express 5** | HTTP server and API framework |
| **PostgreSQL** | Relational database |
| **pg** | Native PostgreSQL driver |
| **Raw SQL** | Database queries |
| **bcrypt** | Password hashing |
| **jsonwebtoken** | JWT authentication |
| **Zod** | Request validation |

### Important

This project does **not** use an ORM.

Database operations are performed using the native PostgreSQL `pg` driver and parameterized SQL queries.

---

# 🏗️ Architecture

The project follows a feature-based layered architecture:

```text
Route
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
PostgreSQL
```

Project structure:

```text
eventhive-api/
│
├── README.md
├── package.json
├── bun.lock
├── tsconfig.json
├── .env
├── .env.example
├── .gitignore
│
├── sql/
│   └── schema.sql
│
└── src/
    │
    ├── app.ts
    ├── server.ts
    │
    ├── config/
    │   ├── db.ts
    │   └── env.ts
    │
    ├── middleware/
    │   ├── auth.middleware.ts
    │   ├── error.middleware.ts
    │   └── validate.middleware.ts
    │
    ├── types/
    │   └── express.d.ts
    │
    ├── utils/
    │   ├── AppError.ts
    │   ├── jwt.ts
    │   └── response.ts
    │
    └── modules/
        │
        ├── auth/
        │   ├── auth.route.ts
        │   ├── auth.controller.ts
        │   ├── auth.service.ts
        │   ├── auth.repository.ts
        │   └── auth.validation.ts
        │
        ├── event/
        │   ├── event.route.ts
        │   ├── event.controller.ts
        │   ├── event.service.ts
        │   ├── event.repository.ts
        │   └── event.validation.ts
        │
        └── booking/
            ├── booking.route.ts
            ├── booking.controller.ts
            ├── booking.service.ts
            ├── booking.repository.ts
            └── booking.validation.ts
```

---

# 👥 User Roles

EventHive supports two roles:

### Attendee

An attendee can:

- Register
- Login
- Browse events
- Search events
- Book event tickets
- View own booking history
- Cancel own bookings

### Organizer

An organizer has all attendee permissions except:

- An organizer cannot book tickets for their own event.

Organizers can also:

- Create their own events
- Update their own events
- Delete their own events

---

# 🔐 Authentication

Authentication uses **JWT**.

JWT payload:

```json
{
  "id": 1,
  "role": "organizer"
}
```

Protected endpoints accept both formats:

```http
Authorization: Bearer <JWT_TOKEN>
```

or:

```http
Authorization: <JWT_TOKEN>
```

### Authentication Errors

| Status | Meaning |
|---|---|
| `401` | Missing, expired, malformed, or invalid token |
| `403` | Valid token but insufficient permissions |

---

# 🗄️ Database

EventHive uses PostgreSQL with three main tables:

```text
users
events
bookings
```

## Users

```text
id
name
email
password
role
created_at
updated_at
```

Roles:

```text
attendee
organizer
```

## Events

```text
id
title
description
category
date
location
total_seats
available_seats
price
organizer_id
created_at
updated_at
```

## Bookings

```text
id
event_id
attendee_id
tickets_booked
total_price
status
created_at
updated_at
```

Booking statuses:

```text
confirmed
cancelled
```

---

# ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
PORT=5000
```

Example:

```env
DATABASE_URL=postgresql://username:password@host:5432/eventhive
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=7d
PORT=5000
```

> Never commit your `.env` file to GitHub.

---

# 📥 Installation

## 1. Clone the repository

```bash
git clone https://github.com/yourusername/eventhive-api.git
```

```bash
cd eventhive-api
```

## 2. Install dependencies

Using Bun:

```bash
bun install
```

## 3. Configure environment variables

Create:

```text
.env
```

and add:

```env
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=7d
PORT=5000
```

## 4. Setup PostgreSQL

Create a PostgreSQL database and execute:

```text
sql/schema.sql
```

This will create the required tables and database constraints.

---

# ▶️ Running the Project

### Development

```bash
bun run dev
```

### Type checking

```bash
bun run typecheck
```

### Production

```bash
bun run start
```

The API will run on:

```text
http://localhost:5000
```

---

# 🌐 API Base URL

Local:

```text
http://localhost:5000/api/v1
```

Production:

```text
https://your-eventhive-api-url.com/api/v1
```

---

# 📚 API Documentation

## 🔑 Authentication

### 1. Register User

```http
POST /api/v1/auth/signup
```

**Access:** Public

### Request

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

`role` is optional.

Default:

```text
attendee
```

### Success — `201`

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Sarah Connor",
    "email": "sarah@eventhive.com",
    "role": "organizer",
    "created_at": "2026-11-15T09:00:00.000Z",
    "updated_at": "2026-11-15T09:00:00.000Z"
  }
}
```

---

## 2. Login

```http
POST /api/v1/auth/login
```

**Access:** Public

### Request

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

### Success — `200`

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "JWT_TOKEN",
    "user": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com",
      "role": "organizer"
    }
  }
}
```

Invalid credentials return:

```text
401 Unauthorized
```

---

# 🎫 Events

## 3. Create Event

```http
POST /api/v1/events
```

**Access:** Organizer only

### Header

```http
Authorization: Bearer <JWT_TOKEN>
```

### Request

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

`organizer_id` must never be supplied by the client.

It is obtained from the authenticated user's JWT.

### Success — `201`

```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "available_seats": 50,
    "price": "1500.00",
    "organizer_id": 1,
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T10:30:00.000Z"
  }
}
```

---

## 4. Get All Events

```http
GET /api/v1/events
```

**Access:** Public

### Search

```http
GET /api/v1/events?search=TypeScript
```

Search performs a case-insensitive partial match against:

```text
title
description
```

Events are returned newest first when no search parameter is supplied.

### Success — `200`

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": []
}
```

---

## 5. Get Event by ID

```http
GET /api/v1/events/:id
```

**Access:** Public

Example:

```http
GET /api/v1/events/1
```

### Success — `200`

The response includes organizer information:

```json
{
  "success": true,
  "message": "Event retrieved successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "available_seats": 50,
    "price": "1500.00",
    "organizer_id": 1,
    "organizer": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com"
    },
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T10:30:00.000Z"
  }
}
```

---

## 6. Update Event

```http
PATCH /api/v1/events/:id
```

**Access:** Organizer who owns the event

### Request

At least one field is required.

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60
}
```

Updatable fields:

```text
title
description
category
date
location
total_seats
price
```

### Seat Adjustment

If an event has:

```text
total_seats = 50
sold = 10
```

and the organizer updates:

```text
total_seats = 60
```

then:

```text
available_seats = 60 - 10 = 50
```

If the new total seats are less than already-sold tickets, the API returns:

```text
400 Bad Request
```

Changing the event price does not modify existing booking prices.

---

## 7. Delete Event

```http
DELETE /api/v1/events/:id
```

**Access:** Organizer who owns the event

An event cannot be deleted if it has confirmed bookings.

Response:

```text
400 Bad Request
```

Otherwise:

### Success — `200`

```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": null
}
```

---

# 🎟️ Bookings

## 8. Book Event Tickets

```http
POST /api/v1/bookings
```

**Access:** Authenticated attendee or organizer

### Request

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

### Business Rules

The API checks:

1. Event exists.
2. User is not the organizer of the event.
3. Event has not already started.
4. Enough seats are available.
5. Total price is calculated automatically.
6. Available seats are decreased.
7. Booking is created as `confirmed`.

### Price Calculation

```text
total_price = tickets_booked × event.price
```

### Success — `201`

```json
{
  "success": true,
  "message": "Tickets booked successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "confirmed",
    "created_at": "2026-11-15T11:15:00.000Z",
    "updated_at": "2026-11-15T11:15:00.000Z"
  }
}
```

---

## 9. Get User Bookings

```http
GET /api/v1/bookings
```

**Access:** Authenticated users

The API returns only bookings belonging to the authenticated user.

Bookings are returned newest first.

### Success — `200`

```json
{
  "success": true,
  "message": "Bookings retrieved successfully",
  "data": [
    {
      "id": 1,
      "event": {
        "id": 1,
        "title": "TypeScript Masterclass",
        "date": "2026-12-10T10:00:00.000Z",
        "location": "Dhaka Tech Hub"
      },
      "tickets_booked": 2,
      "total_price": "3000.00",
      "status": "confirmed",
      "created_at": "2026-11-15T11:15:00.000Z"
    }
  ]
}
```

---

## 10. Cancel Booking

```http
PATCH /api/v1/bookings/:id/cancel
```

**Access:** Authenticated user who owns the booking

### Business Rules

The API checks:

1. Booking exists.
2. Booking belongs to the authenticated user.
3. Booking is not already cancelled.
4. Event has not already started.
5. Booking status changes to `cancelled`.
6. Reserved seats are returned to the event.

### Success — `200`

```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "cancelled",
    "created_at": "2026-11-15T11:15:00.000Z",
    "updated_at": "2026-11-15T12:00:00.000Z"
  }
}
```

---

# 📊 API Endpoint Summary

| # | Method | Endpoint | Access |
|---|---|---|---|
| 1 | POST | `/api/v1/auth/signup` | Public |
| 2 | POST | `/api/v1/auth/login` | Public |
| 3 | POST | `/api/v1/events` | Organizer |
| 4 | GET | `/api/v1/events` | Public |
| 5 | GET | `/api/v1/events/:id` | Public |
| 6 | PATCH | `/api/v1/events/:id` | Event Owner |
| 7 | DELETE | `/api/v1/events/:id` | Event Owner |
| 8 | POST | `/api/v1/bookings` | Authenticated |
| 9 | GET | `/api/v1/bookings` | Authenticated |
| 10 | PATCH | `/api/v1/bookings/:id/cancel` | Booking Owner |

---

# ❌ Error Response

Standard error format:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

Business-rule errors may return:

```json
{
  "success": false,
  "message": "Insufficient available seats for this event"
}
```

---

# 📋 HTTP Status Codes

| Status | Meaning |
|---|---|
| `200` | Successful GET/PATCH/DELETE |
| `201` | Resource successfully created |
| `400` | Validation/business-rule error |
| `401` | Missing or invalid authentication |
| `403` | Insufficient permissions |
| `404` | Resource not found |
| `409` | Conflict/duplicate resource |
| `500` | Internal server error |

---

# 🧪 Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia
- REST Client
- cURL

Recommended testing flow:

```text
1. Signup
   ↓
2. Login
   ↓
3. Copy JWT
   ↓
4. Create Organizer Event
   ↓
5. Browse Events
   ↓
6. Get Event Details
   ↓
7. Login as Attendee
   ↓
8. Book Tickets
   ↓
9. Check Bookings
   ↓
10. Cancel Booking
```

---

# 🔒 Security

The API implements:

- JWT authentication
- Role-based authorization
- bcrypt password hashing
- Zod request validation
- Parameterized SQL queries
- PostgreSQL constraints
- Centralized error handling
- Protected resource ownership checks

User passwords are never returned in API responses.

---

# 🧑‍💻 Development

### TypeScript Check

```bash
bun run typecheck
```

### Development Server

```bash
bun run dev
```

### Production Server

```bash
bun run start
```

---

# 🚀 Deployment

The assignment supports deployment to:

- Render
- Railway
- Vercel

PostgreSQL can be hosted using:

- NeonDB
- Supabase
- Aiven

Before deployment, configure:

```env
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=7d
PORT=
```

---

# 🎤 Technical Interview

### Selected Questions

The assignment provides the following technical interview topics:

1. JWT Authentication Flow
2. Role-Based Authorization
3. SQL Injection & Parameterized Queries
4. Database Connection Pooling
5. Centralized Error Handling

### Interview Video

**Video:** `YOUR_VIDEO_LINK_HERE`

Replace the placeholder with your Google Drive or unlisted YouTube link.

---

# 📝 Assignment Submission

### GitHub Repository

`https://github.com/yourusername/eventhive-api`

### Live API

`https://your-eventhive-api-url.com`

### Interview Video

`YOUR_VIDEO_LINK_HERE`

---

# 👨‍💻 Author

**Mahabub Alam**

Full Stack Web Developer

- React
- Next.js
- TypeScript
- Node.js / Bun
- Express
- PostgreSQL
- MongoDB

---

## 📄 License

This project was created as part of an academic assignment.
