# Production-Grade SaaS

A production-ready SaaS application built with Next.js, NestJS, and Golang.

## Architecture

- **Frontend**: Next.js 14 with Tailwind CSS
- **Backend**: NestJS with TypeORM and PostgreSQL
- **API**: Golang with Gin framework
- **Database**: PostgreSQL 15
- **Container**: Docker & Docker Compose

## Getting Started

### Prerequisites

- Node.js 20+
- Go 1.21+
- PostgreSQL 15+
- Docker (optional)

### Installation

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install

# Golang
cd golang && go mod download
```

### Running Locally

```bash
# Start PostgreSQL
docker-compose up postgres

# Start Backend
cd backend && npm run start:dev

# Start Frontend
cd frontend && npm run dev

# Start Golang API
cd golang && go run ./cmd/api
```

### Running with Docker

```bash
docker-compose up --build
```

## Project Structure

```
.
├── backend/          # NestJS backend API
├── frontend/         # Next.js frontend
├── golang/           # Golang API service
├── docker/           # Docker configuration
└── tests/            # Test files
```

## License

MIT
