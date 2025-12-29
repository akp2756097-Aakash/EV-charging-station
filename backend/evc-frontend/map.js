// Map for nearby EV charging stations
// Uses Leaflet + backend /api/stations when available

const defaultCenter = [19.0760, 72.8777]; // Mumbai

const map = L.map('map').setView(defaultCenter, 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// User location
map.locate({ setView: true, maxZoom: 15 });

map.on('locationfound', (e) => {
    L.marker(e.latlng, { title: "You" })
        .addTo(map)
        .bindPopup("You are here ⚡")
        .openPopup();
});

map.on('locationerror', () => {
    // ignore, fallback to default center
});

async function loadStationsOnMap() {
    try {
        const res = await fetch(`${API_BASE}/stations`);
        if (!res.ok) throw new Error();
        const stations = await res.json();

        stations.forEach(st => {
            const lat = st.latitude || st.lat || defaultCenter[0];
            const lng = st.longitude || st.lng || defaultCenter[1];
            const status = (st.status || 'ACTIVE').toUpperCase();
            let color = 'green';
            if (status === 'OFFLINE' || status === 'DOWN') color = 'red';
            else if (status === 'MAINTENANCE') color = 'orange';

            const marker = L.marker([lat, lng]).addTo(map);
            marker.bindPopup(`
                <b>${st.name}</b><br/>
                ${st.location || ''}<br/>
                Status: <span style="color:${color}">${status}</span><br/>
                <button onclick="bookFromMap('${encodeURIComponent(st.name)}')">Book Slot</button>
            `);
        });
    } catch (e) {
        console.error("Failed to load stations from backend, using static demo data");

        const demoStations = [
            { name: "Powai Charging Center", lat: 19.1176, lng: 72.9060, status: "ACTIVE" },
            { name: "Chandivali Hub", lat: 19.1113, lng: 72.9002, status: "ACTIVE" },
            { name: "Saki Naka EV Point", lat: 19.0895, lng: 72.8836, status: "MAINTENANCE" }
        ];

        demoStations.forEach(st => {
            const marker = L.marker([st.lat, st.lng]).addTo(map);
            marker.bindPopup(`
                <b>${st.name}</b><br/>
                Status: ${st.status}<br/>
                <button onclick="bookFromMap('${encodeURIComponent(st.name)}')">Book Slot</button>
            `);
        });
    }
}

function bookFromMap(stationName) {
    // scroll to appointment section with station pre-filled
    const decoded = decodeURIComponent(stationName);
    window.location.href = `index.html#appointment-station=${encodeURIComponent(decoded)}`;
}

loadStationsOnMap();
