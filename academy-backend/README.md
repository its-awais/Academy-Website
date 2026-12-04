# Academy Management System — Backend (FastAPI + PostgreSQL)

Phase 2 (foundation): staff authentication, Admin/Subadmin permissions, staff-account management, audit log.

## Setup
```bash
uv sync
cp .env.example .env          # then edit DATABASE_URL and SECRET_KEY (never commit .env)
uv run alembic upgrade head   # builds the schema
ADMIN_EMAIL=you@example.com ADMIN_FULL_NAME="Your Name" ADMIN_PASSWORD='...' uv run python Scripts/create_admin.py
uv run python main.py         # API on http://localhost:8002 , docs at /docs
```
The Admin password must be 10+ characters with a letter and a number. Only one Admin can exist.

## Tests (use a throwaway database; its public schema is dropped)
```bash
TEST_DATABASE_URL=postgresql+asyncpg://USER:PASS@localhost:5432/academy_test uv run pytest
```

## Notes
- All routes are under `/api/v1`. Login sets httpOnly cookies; state-changing requests need the `X-CSRF-Token` header (double-submit cookie). Frontend and API must be served from the same site in production (e.g. behind one reverse proxy) with `COOKIE_SECURE=true`.
- Schema changes go through Alembic only (no `create_all`).
- Permissions live in `app/core/permissions.py` and are enforced on the server.
