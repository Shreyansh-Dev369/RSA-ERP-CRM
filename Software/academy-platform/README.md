# Aviation Training Academy Platform

Phase 1 delivers the monorepo foundation, async FastAPI auth API, JWT access/refresh token flow, API-level RBAC, and a React login/control-center shell.

## Local development

Copy `.env.example` to `.env`, then run `docker compose -f infra/docker-compose.yml up --build`.

The API is available at `http://localhost:8000/docs`; the web app is at `http://localhost:5173`.

For API tests: `cd apps/api && python -m pytest`.
