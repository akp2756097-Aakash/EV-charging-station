// Smooth scroll to section
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
    }
}

// Hero counters animation
window.addEventListener("load", () => {
    const counters = document.querySelectorAll(".stat-number");
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute("data-target"));
        let current = 0;
        const step = target / 80;

        const update = () => {
            current += step;
            if (current >= target) {
                counter.textContent = target;
            } else {
                counter.textContent = current.toFixed(target % 1 === 0 ? 0 : 1);
                requestAnimationFrame(update);
            }
        };
        update();
    });

    const yearSpan = document.getElementById("year");
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});
// Prefill appointment location when coming from map.html
(function prefillFromMap() {
    const hash = window.location.hash || "";
    const match = hash.match(/appointment-station=([^&]+)/);
    if (match) {
        const station = decodeURIComponent(match[1]);
        const locInput = document.getElementById("appLocation");
        if (locInput) {
            locInput.value = station;
        }
        // scroll to appointment section
        const section = document.getElementById("appointment");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    }
})();





async function submitAppointment(e) {
    e.preventDefault();

    const name = document.getElementById("appName").value;
    const phone = document.getElementById("appPhone").value;
    const email = document.getElementById("appEmail").value;
    const vehicle = document.getElementById("appVehicle").value;
    const date = document.getElementById("appDate").value;
    const time = document.getElementById("appTime").value;
    const location = document.getElementById("appLocation").value;
    const notes = document.getElementById("appNotes").value;
    const statusEl = document.getElementById("appStatus");

    const payload = { name, phone, email, vehicle, date, time, location, notes, status: "PENDING" };

    try {
        const res = await fetch(`${API_BASE}/appointments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            statusEl.style.color = "green";
            statusEl.innerText = "Appointment Submitted Successfully!";

            setTimeout(() => {
                document.querySelector(".appointment-form").reset();
            }, 1500);
        }
    } catch (err) {
        statusEl.style.color = "red";
        statusEl.innerText = "Server Error.";
    }
}
