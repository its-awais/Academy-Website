# Academy Management System — Frontend (React + TypeScript + Vite)

Phase 2 (foundation): routing, API client, login, protected routes, role-based dashboard shell, staff-accounts page.

```bash
npm install
cp .env.example .env.local    # VITE_API_BASE_URL=http://localhost:8002/api/v1
npm run dev                   # http://localhost:5173  (the backend must be running)
npm test                      # unit/integration tests
npm run lint && npm run build
```
The backend's `CORS_ORIGINS` must include the URL you open the app on.
