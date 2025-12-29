// Global API base for frontend -> backend calls
// Backend is now fixed on port 8080 (see application.properties server.port)
const API_BASE = "http://localhost:8080/api";
const API_BASE_URL = API_BASE; // backward compatibility for dashboard.js inline scripts

console.log("EVC Ward frontend using API:", API_BASE);
