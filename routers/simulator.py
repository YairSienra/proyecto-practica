import time

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services.simulator_service import SimulatorService
from schemas.simulator import SimulatorResponse
import telemetry

router = APIRouter(prefix="/simulator", tags=["Simulator"])


@router.post("/run", response_model=SimulatorResponse)
def run_simulation(db: Session = Depends(get_db)):
    start = time.perf_counter()
    service = SimulatorService(db)
    result = service.run()
    # Metricas de negocio (visibles en Grafana)
    telemetry.simulations_counter.add(1)
    telemetry.simulation_duration.record(time.perf_counter() - start)
    return result