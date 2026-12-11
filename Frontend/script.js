
const form = document.getElementById("incidentForm");
const incidentList = document.getElementById("incidentList");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const type = document.getElementById("type").value;
    const location = document.getElementById("location").value;
    const description = document.getElementById("description").value;

    const incident = document.createElement("div");
    incident.className = "incident";

    incident.innerHTML = `
        <h3>${type}</h3>
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Description:</strong> ${description}</p>
        <p><strong>Status:</strong> Reported</p>
    `;

    if (incidentList.querySelector("p")) {
        incidentList.innerHTML = "";
    }

    incidentList.prepend(incident);

    form.reset();

    alert("Incident reported successfully!");
});
