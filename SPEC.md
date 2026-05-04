# SPEC.md — Production-Grade SaaS

## 1. Project Overview

**Project Name:** Production SaaS
**Type:** Full-stack multi-service SaaS application
**Core Functionality:** Production-ready SaaS with Next.js frontend, NestJS backend, and Golang microservice API
**Target Users:** Enterprise SaaS customers

---

## 2. Technical Stack

- **Frontend:** Next.js 14 + Tailwind CSS + TypeScript
- **Backend:** NestJS + TypeORM + PostgreSQL
- **API Microservice:** Golang + Gin framework
- **Database:** PostgreSQL 15
- **Containerization:** Docker + Docker Compose
- **Testing:** Jest (NestJS), Go testing

---

## 3. Architecture

```
├── frontend/          # Next.js 14 + Tailwind + TypeScript
│   ├── app/          # App router pages
│   ├── package.json
│   └── next.config.js
├── backend/           # NestJS + TypeORM
│   ├── src/
│   │   ├── modules/auth/      # JWT authentication
│   │   ├── modules/users/     # User entity + CRUD
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── golang/            # Go microservice API
│   ├── cmd/api/main.go
│   └── go.mod
└── docker/            # Docker deployment
    ├── Dockerfile
    ├── docker-compose.yml
    └── entrypoint.sh
```

---

## 4. Services

### Frontend (Next.js)
- App router with layout and pages
- Tailwind CSS styling
- API integration with backend

### Backend (NestJS)
- TypeORM ORM with PostgreSQL
- JWT authentication (Passport + JWT strategy)
- User entity with CRUD operations
- Auth module (register, login, JWT guard)

### Golang Microservice
- Gin HTTP framework
- Go module with dependencies

---

## 5. Authentication

- JWT-based authentication in NestJS backend
- Passport.js JWT strategy
- Protected routes via JWT guard
- User registration and login endpoints

---

## 6. Configuration

Environment variables:
- `DATABASE_URL` — PostgreSQL connection
- `JWT_SECRET` — JWT signing secret
- `PORT` — Server port

---

## 7. Deliverables

| # | Deliverable | Status |
|---|-------------|--------|
| 1 | Next.js 14 frontend with Tailwind | ✓ |
| 2 | NestJS backend with TypeORM | ✓ |
| 3 | PostgreSQL database models | ✓ |
| 4 | JWT authentication | ✓ |
| 5 | User management module | ✓ |
| 6 | Golang Gin microservice | ✓ |
| 7 | Docker Compose deployment | ✓ |
| 8 | README with setup instructions | ✓ |
