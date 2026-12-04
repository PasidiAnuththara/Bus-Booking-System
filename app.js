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

    const buses=Array.isArray(data)?data:(data.data || []);
    const list=document.getElementById("busList");
})