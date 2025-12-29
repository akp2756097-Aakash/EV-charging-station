
EVC Ward – How to Run (Local Setup)

Backend (Spring Boot + MySQL)
1. Make sure MySQL is running and a database named `evc_ward` exists.
2. Update username/password in:
   backend/src/main/resources/application.properties
   (Currently: user=root, password=tcet@2025)
3. From the `backend` folder, run:
   mvn spring-boot:run
4. Backend will start on http://localhost:8080

Frontend (HTML, CSS, JS)
1. Go to: backend/evc-frontend
2. Option 1 (VS Code Live Server): open `index.html` with Live Server.
   or
   Option 2: simply open `index.html` in a browser.
3. Home page: index.html
   • Login: login.html
   • Register: register.html
   • Admin Dashboard: dashboard.html
   • Nearby Map: map.html

Default Admin for demo
• Email: akp2756097@gmail.com
• Password: Akp@7999

Main Features
• Homepage with EV branding (EVC Ward)
• Online appointment form (sends data to backend)
• Nearby stations map (Leaflet) with static + API data
• Admin Dashboard to manage stations and view appointments
• Simple login/register screens
• Dark neon theme suitable for EV product

Note: This is a college project demo. In production you would hash passwords, secure APIs and deploy backend + frontend on a server.
