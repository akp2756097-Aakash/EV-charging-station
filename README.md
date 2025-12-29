
# EVC Ward – Smart EV Charging & Battery Health Suite

This repository contains a **multi-module project** for your MCA national-level presentation.

Modules:
- `mobile/` – React Native mobile app (EVC Ward client)
- `backend/` – Java Spring Boot REST API (stations, bookings, users)
- `ai-service/` – Python FastAPI AI microservice (battery health & suggestions)
- `db/` – MySQL schema & sample data

> Note: `node_modules`, build outputs, and IDE-specific files are intentionally excluded.
> You will install dependencies on your own machine.

---

## High-Level Architecture

Mobile App (React Native)  ⇄  Spring Boot Backend  ⇄  MySQL  
Spring Boot Backend       ⇄  Python FastAPI AI microservice

---

## 1. MySQL Setup

Create DB & tables:

```sql
SOURCE db/schema.sql;
```

Optionally load sample data:

```sql
SOURCE db/sample_data.sql;
```

Update DB credentials in:

`backend/src/main/resources/application.properties`

---

## 2. Backend (Spring Boot)

```bash
cd backend
mvnw spring-boot:run   # on Windows
# or: ./mvnw spring-boot:run  # on Linux/Mac
```

REST API base URL (default):

- `http://localhost:8080/api`

Key endpoints:

- `GET /api/stations` – list stations
- `GET /api/stations/{id}` – station details
- `GET /api/stations/city/{city}` – filter by city
- `POST /api/bookings` – create booking
- `GET /api/bookings/user/{userId}` – user bookings
- `POST /api/auth/register` / `/login` – basic auth (JWT placeholder)

Backend also calls AI service at:

- `http://localhost:7000/predict-battery`

---

## 3. AI Service (Python + FastAPI)

```bash
cd ai-service
python -m venv venv
venv\Scripts\activate  # Windows
# or: source venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --port 7000
```

Endpoint:

- `POST /predict-battery`

Input JSON:

```json
{
  "current_soc": 40,
  "cycles_used": 500,
  "avg_temp": 32.0,
  "fast_charges": 50
}
```

---

## 4. Mobile App (React Native / Expo-style)

This is a **minimal React Native client** showing:

- Home screen with:
  - EV vs Petrol/Diesel cost comparison
  - Battery health (from AI service)
- Stations list (data from backend)
- Booking list (mocked or via backend)

Steps (example with Expo CLI):

```bash
cd mobile
npm install
npm start
```

Update the API base URLs in:

`mobile/src/api/client.js`

Depending on whether you run on **Android Emulator**, **USB device**, or **real device**, the base URLs may be:

- `http://10.0.2.2:8080` (Android emulator → backend)
- `http://10.0.2.2:7000` (Android emulator → AI service)
- or your local IP, e.g. `http://192.168.1.10:8080`

---

## 5. Presentation Notes

For your national-level MCA presentation, you can highlight:

- Clean layered architecture (Mobile / API / DB / AI)
- Use of:
  - Java + Spring Boot + JPA + MySQL
  - Python + FastAPI for AI/ML
  - React Native for cross-platform mobile
- Smart features:
  - Cost comparison (EV vs Petrol/Diesel)
  - AI-based battery health prediction
  - Station discovery + booking

You can extend this skeleton with:

- JWT authentication & roles
- Admin panel screens & APIs
- Real payment gateway integration (e.g. Razorpay)
"# EV-charging-station" 
"# EV-charging-station" 
