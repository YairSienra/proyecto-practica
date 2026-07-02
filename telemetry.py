"""Instrumentacion OpenTelemetry del Simulador Mundial 2026.

Configura trazas y metricas y las exporta por OTLP al OpenTelemetry Collector,
que a su vez las expone a Prometheus (y estas se visualizan en Grafana).

Ademas define las metricas de negocio propias del dominio:
- worldcup.simulations          (counter)   -> cantidad de simulaciones ejecutadas
- worldcup.simulation.duration  (histogram) -> duracion de cada simulacion completa

El modulo es defensivo: si OpenTelemetry no esta instalado (por ejemplo corriendo
el backend suelto sin el stack de observabilidad) usa instrumentos no-op y la app
sigue funcionando normalmente.
"""
import logging
import os

logger = logging.getLogger("telemetry")

_OTEL_AVAILABLE = False
try:
    from opentelemetry import metrics as _metrics
    from opentelemetry import trace as _trace

    _OTEL_AVAILABLE = True
except ImportError:  # pragma: no cover - solo cuando falta el stack de obs
    logger.warning("OpenTelemetry no esta instalado; la telemetria queda deshabilitada (no-op).")


class _NoopInstrument:
    """Instrumento que no hace nada, para cuando OTEL no esta disponible."""

    def add(self, *args, **kwargs):
        pass

    def record(self, *args, **kwargs):
        pass


# Instrumentos de negocio. Se reemplazan por los reales en setup_telemetry().
simulations_counter = _NoopInstrument()
simulation_duration = _NoopInstrument()


def setup_telemetry(app) -> None:
    """Inicializa proveedores OTEL y auto-instrumenta la app FastAPI."""
    global simulations_counter, simulation_duration

    if not _OTEL_AVAILABLE or os.getenv("OTEL_SDK_DISABLED", "").lower() == "true":
        return

    from opentelemetry.exporter.otlp.proto.grpc.metric_exporter import OTLPMetricExporter
    from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
    from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor
    from opentelemetry.sdk.metrics import MeterProvider
    from opentelemetry.sdk.metrics.export import PeriodicExportingMetricReader
    from opentelemetry.sdk.resources import Resource
    from opentelemetry.sdk.trace import TracerProvider
    from opentelemetry.sdk.trace.export import BatchSpanProcessor

    endpoint = os.getenv("OTEL_EXPORTER_OTLP_ENDPOINT", "http://otel-collector:4317")
    resource = Resource.create({"service.name": os.getenv("OTEL_SERVICE_NAME", "mundial-2026-api")})

    # --- Trazas ---
    tracer_provider = TracerProvider(resource=resource)
    tracer_provider.add_span_processor(
        BatchSpanProcessor(OTLPSpanExporter(endpoint=endpoint, insecure=True))
    )
    _trace.set_tracer_provider(tracer_provider)

    # --- Metricas ---
    reader = PeriodicExportingMetricReader(
        OTLPMetricExporter(endpoint=endpoint, insecure=True),
        export_interval_millis=5000,
    )
    meter_provider = MeterProvider(resource=resource, metric_readers=[reader])
    _metrics.set_meter_provider(meter_provider)

    meter = _metrics.get_meter("mundial-2026")
    simulations_counter = meter.create_counter(
        "worldcup.simulations",
        unit="1",
        description="Cantidad de simulaciones del mundial ejecutadas",
    )
    simulation_duration = meter.create_histogram(
        "worldcup.simulation.duration",
        unit="s",
        description="Duracion de una simulacion completa del mundial",
    )

    # Auto-instrumentacion HTTP (latencia, requests y errores por endpoint)
    FastAPIInstrumentor.instrument_app(app)

    logger.info("Telemetria OTEL inicializada; exportando a %s", endpoint)
