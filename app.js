const API_BASE = "https://your-api-domain.com/api";

function showAlert(type, msg) {
    document.getElementById("alertBox").innerHTML = `<div class="alert alert-${type}">${msg}</div>`
}

document.getElementById("searchForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const from = document.getElementById("fromLocation").value;
    const to = document.getElementById("toLocation").value;
    const date = document.getElementById("travelDate").value;

    const url = `${API_BASE}/BusBooking/searchBus?fromLocation=${from}&toLocation=${to}&travelDate=${date}`;
    const res = await fetch(url);
    const data = await res.json();

    const buses = Array.isArray(data) ? data : (data.data || []);
    const list = document.getElementById("busList");

    if (buses.length === 0) {
        list.innerHTML = `<p>Buses not found.</p>`;
        return;
    }

    list.innerHTML = buses.map(function (bus) {
        const id = bus.scheduleId ?? bus.id;
        return `
      <div class="card p-3 mb-2">
        <h5>${bus.busName || "Bus"}</h5>
        <p>Price: ${bus.price ?? "-"} | Seats: ${bus.availableSeats ?? "-"}/${bus.totalSeats ?? "-"}</p>
        <button class="btn btn-primary btn-sm" onclick="selectBus(${id})">Select</button>
      </div>
    `;
    }).join("");
});

async function selectBus(scheduleId) {
    document.getElementById("scheduleId").value = scheduleId;
    document.getElementById("bookingForm").classList.remove("d-none");

    const res = await fetch(`${API_BASE}/BusBooking/getBookedSeats?scheduleId=${scheduleId}`);
    const bookedData = await res.json();
    const getBookedSeats = Array.isArray(bookedData) ? bookedData : (bookedData.data || []);

    showAlert("info", `Schedule #${scheduleId} selected. Booked seats: ${bookedSeats.join(", ") || "no"}`);
}

document.getElementById("bookingForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const bodyData = {
        custId: Number(document.getElementById("custId").value),
        bookingDate: new Date().toISOString(),
        scheduleId: Number(document.getElementById("scheduleId").value),
        busBookingPassengers: [
            {
                passengerName: document.getElementById("passengerName").value,
                age: Number(document.getElementById("age").value),
                gender: document.getElementById("gender").value,
                seatNo: Number(document.getElementById("seatNo").value)
            }
        ]
    };

    const res = await fetch(`${API_BASE}/BusBooking/PostBusBooking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData)
    });

    const result = await res.json();

    if (result.result === false) {
        showAlert("danger", result.message || "your booking is canceled.");
    } else {
        showAlert("success", result.message || "Your booking is succesfully!");
    }
});
