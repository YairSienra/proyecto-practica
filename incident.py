"""Incidente plantado para el ejercicio de observabilidad.

Cuando la variable de entorno INCIDENT_MODE esta activa, se inyecta una llamada
BLOQUEANTE y sin cache que simula una dependencia externa lenta (por ejemplo, un
servicio de rankings FIFA consultado de forma sincronica en cada request).

Efecto: congela el event loop y dispara la latencia p95 de los endpoints
/simulator y /metrics. Ese pico es lo que debe descubrirse en Grafana y
diagnosticarse con el Prompt 2 de PROMPT_RTC_OBS.md.

El fix consiste en desactivar/eliminar esta llamada bloqueante (INCIDENT_MODE=off).
"""
import logging
import os
import random
import time

logger = logging.getLogger("incident")

_AFFECTED_PREFIXES = ("/simulator", "/metrics")


def incident_enabled() -> bool:
    return os.getenv("INCIDENT_MODE", "off").strip().lower() in ("on", "1", "true", "yes")


async def incident_latency_middleware(request, call_next):
    path = request.url.path
    if incident_enabled() and path.startswith(_AFFECTED_PREFIXES):
        # === INCIDENTE PLANTADO ===
        # Llamada bloqueante sincronica que simula un servicio externo lento y sin cache.
        # Bloquea el event loop => la latencia p95 se dispara en Grafana.
        delay = random.uniform(0.5, 1.5)
        logger.error(
            "Slow blocking dependency on %s took %.2fs (INCIDENT_MODE=on) "
            "-- llamada sincronica sin cache al servicio de rankings",
            path,
            delay,
        )
        time.sleep(delay)  # <-- BUG a diagnosticar y corregir
    return await call_next(request)
