export async function addNewUser() {
    const response = await fetch(
        "https://api.freeprojectapi.com/api/BusBooking/AddNewUser",
        {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        }
    );

    const data = await response.json();

    console.log(data);
}
