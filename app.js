const API_BASE = "https://your-api-domain.com/api";

function showAlert(type,msg) {
    document.getElementById("alertBox").innerHTML=`<div class="alert alert-${type}">${msg}</div>`
}

document.getElementById("searchForm").addEventListener("submit",async function (e){
    e.preventDefault();

    
})