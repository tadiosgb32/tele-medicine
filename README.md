# Telemedicine API

Node.js + TypeScript REST API for a telemedicine platform with a Vue.js frontend and doctor-owned Google Meet consultations.

## Technology
- Node.js 22+, TypeScript, Express 5
- MySQL 8+ with Prisma ORM
- Google OAuth 2.0, Google Calendar API and Google Meet
- Zod, Helmet, CORS and Pino

## Backend structure (MVC; no server-rendered Views)

```text
src/
├── config/          # Environment, database and logger configuration
├── models/          # MySQL-backed application models (Prisma)
├── controllers/     # HTTP request/response handlers
├── routes/          # REST API route definitions
├── services/        # Business logic and integrations
├── repositories/    # Data access abstractions
├── validators/      # Request validation
├── middleware/      # Authentication, authorization and error handling
├── shared/          # Shared types, errors and response helpers
├── modules/         # Feature implementations during modular development
├── app.ts
└── server.ts
prisma/
└── schema.prisma    # MySQL schema and migrations
```

The frontend is Vue.js, so this backend intentionally has **no `views/` directory** and does not render HTML pages. Controllers return JSON for the Vue application. The explicit MVC entry points are `src/models`, `src/controllers`, and `src/routes`. Services and repositories keep business rules and persistence concerns separate.

## Setup
1. Create a MySQL 8+ database named `telemedicine`.
2. Copy `.env.example` to `.env` and configure `DATABASE_URL`.
3. Run `npm install`.
4. Run `npm run db:generate`.
5. Run `npm run db:migrate`.
6. Run `npm run dev`.

## Health endpoint
`GET /api/v1/health`

## Security and implementation status
This repository is an application scaffold. Add and enforce authentication/role authorization before exposing doctor and patient management endpoints. Google OAuth state must be stored and validated server-side, tokens encrypted at rest, and each doctor's Google credentials must only be used for that authenticated doctor's consultations. Google Meet creation is not yet production-ready.
