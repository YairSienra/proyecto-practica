# Reporte de Evidencia — Actividad de Observabilidad

**Proyecto:** Simulador Mundial 2026
**Autor:** Yair Sienra
**Stack:** OpenTelemetry → OTel Collector → Prometheus → Grafana (docker-compose)

---

## Resumen de la actividad

| Parte | Consigna | Estado |
|-------|----------|--------|
| 1 | `docker-compose up` → Grafana en `:3000` con dashboard cargado | ✅ |
| 2 | Agregar métrica nueva → verla en Grafana | ✅ `worldcup_simulations_total` + `worldcup_simulation_duration_seconds` |
| 3 | Activar incidente (`INCIDENT_MODE=on`) → detectar el pico en Grafana | ✅ p95 saltó a **2303 ms** |
| 4 | Aplicar fix (`INCIDENT_MODE=off`) → Grafana vuelve a verde | ✅ p95 volvió a **~48 ms** |

---

## Evidencia — Latencia p95 (baseline → incidente → fix)

![Latencia p95](evidencia-observabilidad.png)

| Fase | Latencia p95 | Estado |
|------|--------------|--------|
| Baseline (INCIDENT_MODE=off) | ~46 ms | 🟢 |
| Incidente (INCIDENT_MODE=on) | **2303 ms** | 🔴 (supera umbral 400 ms) |
| Fix (INCIDENT_MODE=off) | ~48 ms | 🟢 |

---

## Métricas verificadas en Prometheus (`:9090`)

**HTTP (automáticas por OTEL):**
- `http_server_duration_milliseconds_bucket` / `_count` / `_sum`
- `http_server_active_requests`

**De negocio (definidas en `telemetry.py`):**
- `worldcup_simulations_total` = 164 simulaciones ejecutadas
- `worldcup_simulation_duration_seconds_bucket` / `_count` / `_sum`

**Query del panel p95:**
```promql
histogram_quantile(0.95, sum(rate(http_server_duration_milliseconds_bucket[1m])) by (le, http_route))
```

---

## Diagnóstico del incidente (Prompt 2)

**Causa raíz:** `incident.py` — llamada bloqueante síncrona (`time.sleep`) dentro de un
middleware `async`. Al bloquear el event loop, degrada la latencia de **todos** los
requests (no solo el afectado), no únicamente los endpoints `/simulator` y `/metrics`.

**Logs observados:**
```
ERROR incident: Slow blocking dependency on /metrics/dashboard took 0.54s (INCIDENT_MODE=on) -- llamada sincronica sin cache al servicio de rankings
ERROR incident: Slow blocking dependency on /simulator/run took 1.06s (INCIDENT_MODE=on) -- ...
ERROR incident: Slow blocking dependency on /metrics/dashboard took 1.25s (INCIDENT_MODE=on) -- ...
```

**Fix:** desactivar la llamada bloqueante (`INCIDENT_MODE=off`) / remover el `time.sleep`
de `incident.py`. Verificado en Grafana: la p95 vuelve a ~48 ms.

---

## Cómo reproducir

```bash
docker compose up --build                     # levanta todo; Grafana en http://localhost:3000
INCIDENT_MODE=on  docker compose up -d app     # activa el incidente  -> pico en Grafana
INCIDENT_MODE=off docker compose up -d app     # aplica el fix         -> vuelve a verde
```

- **Grafana:** http://localhost:3000 (`admin`/`admin`) — dashboard *"Mundial 2026 - Observabilidad"*
- **Prometheus:** http://localhost:9090
- **Collector (métricas crudas):** http://localhost:8889/metrics
