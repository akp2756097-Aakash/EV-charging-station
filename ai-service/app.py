
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="EVC Ward AI Service")

class BatteryInput(BaseModel):
    current_soc: int
    cycles_used: int
    avg_temp: float
    fast_charges: int

class Prediction(BaseModel):
    health_percent: float
    suggested_soc_limit: int
    risk_level: str

@app.get("/")
def root():
    return {"service": "EVC Ward AI", "status": "ok"}

@app.post("/predict-battery", response_model=Prediction)
def predict_battery(data: BatteryInput):
    # Simple heuristic model (placeholder for ML)
    health = 100.0
    health -= data.cycles_used * 0.02
    health -= data.fast_charges * 0.05
    if data.avg_temp > 30:
        health -= (data.avg_temp - 30) * 0.3

    health = max(40.0, min(health, 100.0))

    if health > 80:
        risk = "LOW"
        limit = 90
    elif health > 60:
        risk = "MEDIUM"
        limit = 85
    else:
        risk = "HIGH"
        limit = 80

    return Prediction(
        health_percent=round(health, 2),
        suggested_soc_limit=limit,
        risk_level=risk
    )
