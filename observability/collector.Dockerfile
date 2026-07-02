# La imagen distroless oficial del OTel Collector no arranca en algunos entornos
# de Docker Desktop (falta el ELF interpreter: "exec /otelcol-contrib: no such
# file or directory"). Copiamos el binario sobre una base Debian que si trae el
# dynamic linker de glibc.
FROM debian:bookworm-slim
COPY --from=otel/opentelemetry-collector-contrib:0.116.0 /otelcol-contrib /usr/local/bin/otelcol-contrib
ENTRYPOINT ["/usr/local/bin/otelcol-contrib"]
