const API_BASE = "http://127.0.0.1:5501/index.html";

saveEmployees.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        SaveInfo();
    }
})

async function SaveInfo() {
    console.log("Hello");

    const newEmployee = {
        fullName: document.getElementById("fullName").value,
        salary: Number(document.getElementById("salary").value),
        email: document.getElementById("email").value
    };
    const response= await fetch(`${API_BASE}/api/EmployeeApp/CreateEmployee`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmployee)
    })

    if (!response.ok) {
      console.log("Server returned status:", response.status);
      return;
    }

    const data = await response.json();
    console.log("Server response:", data);

}