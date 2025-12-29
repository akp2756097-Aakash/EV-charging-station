
const BACKEND_BASE = 'http://10.0.2.2:8080/api';  // Android emulator -> Spring Boot
const AI_BASE = 'http://10.0.2.2:7000';           // Android emulator -> FastAPI

export async function fetchStations() {
  const res = await fetch(`${BACKEND_BASE}/stations`);
  return res.json();
}

export async function predictBattery(payload) {
  const res = await fetch(`${AI_BASE}/predict-battery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
