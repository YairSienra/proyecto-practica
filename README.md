# Mundial 2026 — Simulador (Full Stack)

Proyecto de capacitación full stack: una API en **FastAPI** con un frontend en **React**
que simula el torneo del Mundial 2026 (fase de grupos + eliminatorias), gestiona equipos y
jugadores, y expone métricas y un ranking de goleadores.

Autor: **Yair Sienra**

## Stack

- **Backend:** Python 3.11+, FastAPI, SQLAlchemy 2.0, Pydantic 2.x, Uvicorn
- **Frontend:** React 19 + Vite
- **Testing:** pytest / pytest-cov (backend), Vitest + Testing Library (frontend)

## Arquitectura

El backend sigue el patrón **Repository → Service → Router**:

- `repositories/` — persistencia (CRUD contra la base de datos)
- `services/` — lógica de negocio
- `routers/` — endpoints HTTP
- `schemas/` — modelos Pydantic (entrada/salida)
- `models/` — modelos SQLAlchemy

Ver [`ARQUITECTURA.md`](ARQUITECTURA.md), [`CONTEXT.md`](CONTEXT.md) y
[`FRONTEND.md`](FRONTEND.md) para el detalle.

## Cómo correrlo

### Backend

```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# Linux/Mac
source .venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

La API queda en `http://127.0.0.1:8000` (docs en `/docs`).

### Frontend

```bash
cd frontend_react
npm install
npm run dev
```

El frontend queda en `http://127.0.0.1:5173`.

## Tests

```bash
# Backend
pytest

# Frontend
cd frontend_react && npm test
```

## Endpoints principales

| Método | Path                | Descripción                       |
|--------|---------------------|-----------------------------------|
| GET    | `/api/teams/`       | Listar equipos                    |
| GET    | `/api/teams/{id}`   | Obtener equipo con jugadores      |
| POST   | `/api/teams/`       | Crear equipo                      |
| GET    | `/api/players/`     | Listar jugadores (filtro team_id) |
| POST   | `/api/players/`     | Crear jugador                     |
| POST   | `/simulator/`       | Ejecutar simulación del torneo    |
| GET    | `/api/metrics/`     | Métricas / goleadores             |
