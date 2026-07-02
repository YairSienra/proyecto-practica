# Prompt RTC — Observabilidad (OTEL + Prometheus + Grafana)

Copiar y pegar estos prompts en el agente de IA durante la actividad.

---

## Prompt 1 — Agregar una metrica nueva

[ROL]
Actua como un Ingeniero de Plataforma / SRE experto en Python, FastAPI y OpenTelemetry.
Tenes acceso a CONTEXT.md y a telemetry.py como contexto, pero **verifica siempre
contra el codigo fuente real**.

[TAREA]
El Simulador Mundial 2026 ya esta instrumentado con OpenTelemetry y exporta metricas
por OTLP al OpenTelemetry Collector, que las expone a Prometheus y se visualizan en
Grafana. Ademas de las metricas HTTP automaticas, quiero una **metrica de negocio nueva**:

1. Un contador `worldcup.simulations` que se incremente cada vez que se ejecuta una
   simulacion completa (`POST /simulator/run`).
2. Un histograma `worldcup.simulation.duration` (en segundos) con la duracion de cada
   simulacion.

Implementa:
- La creacion de los instrumentos en `telemetry.py` usando el `Meter` de OTEL.
- El registro de los valores en el endpoint `POST /simulator/run`.
- Un panel en el dashboard de Grafana que muestre el total de simulaciones y la p95 de
  la duracion.

[CRITERIO]
- Los instrumentos deben seguir la convencion de nombres OTEL (puntos, no guiones bajos).
- La app debe seguir funcionando aunque OTEL no este instalado (instrumentos no-op).
- Verificar en Prometheus (`http://localhost:9090`) que aparezcan
  `worldcup_simulations_total` y `worldcup_simulation_duration_seconds_bucket`.
- Verificar en Grafana que el panel se actualiza al correr simulaciones.

---

## Prompt 2 — Diagnosticar y corregir el incidente

[ROL]
Actua como un SRE senior haciendo un analisis de causa raiz (RCA). Tenes el codigo del
proyecto y los logs/stacktrace del incidente. Se preciso: archivo y linea exactos.

[TAREA]
Tras activar el incidente (variable de entorno `INCIDENT_MODE=on`), Grafana muestra un
**pico de latencia p95** en los endpoints `/simulator/*` y `/metrics/*`, y el servicio
se vuelve muy lento. En los logs aparece:

```
ERROR incident: Slow blocking dependency on /metrics/dashboard took 1.24s (INCIDENT_MODE=on)
    -- llamada sincronica sin cache al servicio de rankings
```

1. Identifica la **causa raiz** (archivo y linea exactos).
2. Explica por que dispara la latencia p95 de multiples endpoints (pista: event loop).
3. Propone el **fix** con el codigo corregido.
4. Indica como verificar en Grafana que la latencia vuelve a valores normales (verde).

[CRITERIO]
- Causa raiz con referencia a archivo y linea (`incident.py`).
- Explicacion de por que una llamada bloqueante sincronica en un middleware async
  degrada todos los requests, no solo el afectado.
- Fix: desactivar/eliminar la llamada bloqueante (`INCIDENT_MODE=off`) y/o remover el
  `time.sleep`. Confirmar en Grafana que la p95 baja y el incidente queda cerrado.
- Proponer un mensaje de commit descriptivo para el fix.
