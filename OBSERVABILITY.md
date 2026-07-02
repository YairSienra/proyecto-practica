# Observabilidad — Simulador Mundial 2026

Stack de observabilidad del proyecto: **OpenTelemetry → OTel Collector → Prometheus → Grafana**,
levantado con `docker-compose`.

## Arquitectura

```
FastAPI (app)  --OTLP:4317-->  OTel Collector  --:8889/metrics-->  Prometheus  -->  Grafana (:3000)
```

- La app se instrumenta en `telemetry.py` (trazas + metricas) y exporta por OTLP gRPC.
- El **OTel Collector** recibe OTLP y expone las metricas en `:8889` para Prometheus.
- **Prometheus** (`:9090`) scrapea al collector cada 5s.
- **Grafana** (`:3000`) viene pre-provisionado con el datasource Prometheus y el
  dashboard *"Mundial 2026 - Observabilidad"*.
- Un contenedor `loadgen` genera trafico continuo para que el dashboard tenga datos.

## Como levantarlo

```bash
docker compose up --build
```

Servicios:

| Servicio       | URL                     | Notas                              |
|----------------|-------------------------|------------------------------------|
| App (FastAPI)  | http://localhost:8000   | `/docs` para la API                |
| Grafana        | http://localhost:3000   | usuario/clave: `admin` / `admin`   |
| Prometheus     | http://localhost:9090   | targets y consultas                |
| OTel Collector | http://localhost:8889/metrics | metricas crudas expuestas    |

## Metricas

**HTTP (automaticas por OTEL):**
- `http_server_duration_milliseconds_bucket` / `_count` — latencia y throughput por ruta.

**De negocio (definidas en `telemetry.py`):**
- `worldcup_simulations_total` — simulaciones ejecutadas.
- `worldcup_simulation_duration_seconds_bucket` — duracion de la simulacion.

## El incidente plantado

El proyecto incluye un incidente controlado por la variable `INCIDENT_MODE` (ver `incident.py`).

**Activarlo** (dispara latencia p95 en `/simulator` y `/metrics`):

```bash
INCIDENT_MODE=on docker compose up --build
# o en PowerShell:
#   $env:INCIDENT_MODE="on"; docker compose up --build
```

1. Abrir Grafana → dashboard → ver el pico de latencia p95.
2. Ver los logs: `docker compose logs app | grep incident`.
3. Diagnosticar con el **Prompt 2** de `PROMPT_RTC_OBS.md`.
4. **Fix:** volver a `INCIDENT_MODE=off` (o remover el `time.sleep` de `incident.py`) y
   `docker compose up -d` → la p95 vuelve a verde. Incidente cerrado.

## Apagar el stack

```bash
docker compose down
```
