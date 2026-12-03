# Telemedicine API

A modular Node.js + TypeScript backend foundation for a telemedicine platform, designed around doctor-owned Google Meet consultations.

## Stack
- Node.js 22+
- TypeScript (ES modules)
- Express 5
- MySQL 8+ with Prisma ORM
- Google APIs (OAuth 2.0, Calendar, Meet)
- Zod, Helmet, CORS, Pino HTTP logging

## Architecture
Each business module follows a layered structure:
- `*.model.ts`: application-level model/types
- `*.dto.ts`: request input contracts
- `*.validator.ts`: input validation schemas
- `*.repository.ts`: database persistence
- `*.service.ts`: business rules and orchestration
- `*.controller.ts`: HTTP request/response handling
- `*.routes.ts`: endpoint registration

Prisma is retained only as the ORM and migration tool for MySQL. It does not replace controllers, services, repositories, or application models. MySQL uses CHAR(36) UUID columns and JSON for OAuth scopes.

## Getting started
1. Create a MySQL 8+ database named `telemedicine` and a dedicated database user.
2. Copy `.env.example` to `.env` and set the MySQL `DATABASE_URL`.
3. Install dependencies: `npm install`
4. Generate Prisma client: `npm run db:generate`
5. Apply migrations: `npm run db:migrate`
6. Start: `npm run dev`

## API
- `GET /api/v1/health` — service health
- Doctor, patient, consultation, and Google integration modules are organized under `src/modules`.

## Security status
This repository is an architecture scaffold, not a production-ready clinical system yet. Doctor/patient routes need authentication and authorization middleware before public deployment. Google OAuth state persistence/validation, encrypted token storage, callback handling, token refresh, and meeting creation must be completed before enabling real consultations. Never store Google passwords or allow a request-supplied doctor ID to select another doctor's Google credentials.
