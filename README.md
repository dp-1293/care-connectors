# Care Connect

Smart Anganwadi Monitoring and Decision Support System for child nutrition, maternal care, learning progress and centre operations.

## Quick start

```bash
docker compose up --build
```

Open http://localhost:8080. The API runs at http://localhost:4000/api and Swagger UI is at http://localhost:4000/api-docs.

Demo credentials: `worker@careconnect.in` / `CareConnect@123` (Anganwadi Worker), `admin@careconnect.in` / `CareConnect@123` (Super Admin), or `parent@careconnect.in` / `CareConnect@123` (Parent).

## Local development

Start MySQL with `docker compose up mysql -d`, then in separate terminals run `npm install && npm run dev` in `server` and `client`. Copy each `.env.example` to `.env` if needed.

## Architecture

React 19 + TypeScript frontend communicates with an Express/Prisma REST API. Prisma owns the normalized MySQL schema; the risk engine converts measurements, attendance and overdue vaccinations into actionable alerts and recommendations. Socket.IO emits live notification events.

## Included capabilities

- JWT access/refresh authentication and role-aware dashboard navigation
- Child, pregnant woman and lactating mother beneficiary records
- Growth, nutrition, vaccination, attendance, ANC, learning and meal records
- Configurable weighted risk scoring and automated alerts
- Inventory, notifications, audit log, analytics and CSV/PDF-ready report endpoints
- Seeded realistic Anganwadi centre, staff, beneficiaries and records

## Key API routes

`POST /api/auth/login`, `POST /api/auth/refresh`, `GET /api/dashboard`, `GET|POST /api/beneficiaries`, `GET|POST /api/beneficiaries/:id/growth`, `GET /api/alerts`, `GET /api/analytics/overview`, `GET /api/reports/beneficiaries.csv`.

## Deploying to Render via Git

This repository contains a `render.yaml` Blueprint file for automated deployment of both the **backend API** and **frontend web app** on Render.

### Prerequisites

1. **MySQL Database Connection String**: Care Connect requires a MySQL database (`DATABASE_URL`). You can use any managed cloud MySQL instance (e.g. Aiven, Railway, PlanetScale, Supabase MySQL) or host a MySQL instance on Render.
   - Example format: `mysql://username:password@hostname:3306/care_connect`

### 1-Click / Blueprint Deployment Steps

1. Push this repository to **GitHub** or **GitLab**.
2. Log in to your [Render Dashboard](https://dashboard.render.com).
3. Click **New +** and select **Blueprint**.
4. Connect your GitHub / GitLab repository containing this code.
5. Render will automatically detect `render.yaml` and prompt you for the required environment variables:
   - `DATABASE_URL`: Your MySQL database URL.
   - `CLIENT_URL`: Set to your frontend static site URL (e.g., `https://care-connect-web.onrender.com`).
   - `VITE_API_URL`: Set to your backend API URL + `/api` (e.g., `https://care-connect-api.onrender.com/api`).
6. Click **Apply**. Render will automatically build, run database push & seed scripts, and deploy your frontend and backend services!

