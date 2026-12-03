# Telemedicine API

A modular Node.js + TypeScript backend foundation for a telemedicine platform, including doctor-owned Google Meet consultation integration.

## Stack
- Node.js 22+
- TypeScript (ES modules)
- Express 5
- PostgreSQL + Prisma
- Google APIs (OAuth 2.0, Calendar, Meet)
- Zod, Helmet, CORS, Pino HTTP logging

## Getting started
1. Copy `.env.example` to `.env` and configure values.
2. Install dependencies: `npm install`
3. Generate Prisma client: `npm run db:generate`
4. Apply migrations after configuring PostgreSQL: `npm run db:migrate`
5. Start development server: `npm run dev`

## API
- `GET /api/v1/health` — service health
- Google OAuth and consultation meeting routes are organized as modules and will be implemented with authenticated doctor ownership.

## Architecture
Feature modules live under `src/modules`; shared infrastructure lives under `src/config`, `src/database`, `src/middleware`, and `src/shared`.

**Security:** Never store Google passwords. Each doctor authorizes the platform using OAuth. Store refresh tokens encrypted at rest, bind credentials to the authenticated doctor, validate OAuth state, and never accept a doctor ID from an untrusted request to choose credentials.
