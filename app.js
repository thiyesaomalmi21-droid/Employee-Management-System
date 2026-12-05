
saveEmployees?.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        SaveInfo();
    }
});


async function SaveInfo() {
    console.log("Hello");

    const fullName = document.getElementById("fullName").value.trim();
    const departmentName = document.getElementById("departmentName").value.trim();
    const salary = Number(document.getElementById("salary").value.trim());
    const designation = document.getElementById("designation").value.trim();
    const email = document.getElementById("email").value.trim();
    const contactNumber = document.getElementById("ContactNumber").value.trim();
    const gender = document.getElementById("gender").value.trim();
    const iD = Number(document.getElementById("empId").value.trim());


    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");
    myHeaders.append("Content-Type", "application/json");



    const raw = JSON.stringify({
        "employeeId": 0,
        "employeeName": fullName,
        "contactNo": contactNumber,
        "emailId": email,
        "deptId": 1,
        "password": "string",
        "gender": gender,
        "role": designation
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };


    try {
        const response = await fetch(`${createEmpAPI}`, requestOptions);

        const result = await response.json();

        console.log("API Response:", result);

        if (response.ok && result.result === true) {
            alert("Employee saved successfully!");
        } else {
            alert("Employee saving failed: " + result.message);
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong!");
    }
}


async function getEmp() {
    try {
        const response = await fetch(`${getAllEmplAPI}`);

        if (!response.ok) {
            throw new Error("Failed to fetch employees: " + response.status);
        }

        const result = await response.json();

        console.log("Employees API Response:", result);

        const employees = Array.isArray(result) ? result : (result.data || []);

        const tableBody = document.getElementById("employeeTableBody");
        tableBody.innerHTML = "";

        if (employees.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        No employees found.
                    </td>
                </tr>
            `;
            return;
        }

        employees.forEach((emp) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${emp.employeeId ?? ""}</td>
                <td>${emp.employeeName ?? ""}</td>
                <td>${emp.role ?? ""}</td>
                <td>${emp.emailId ?? ""}</td>
                <td>${emp.gender ?? ""}</td>
                <td>${emp.contactNo ?? ""}</td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error fetching employees:", error);
        alert("Unable to load employees!");
    }
}

function update() {

    const fullName = document.getElementById("fullName").value.trim();
    const departmentName = document.getElementById("departmentName").value.trim();
    const salary = Number(document.getElementById("salary").value.trim());
    const designation = document.getElementById("designation").value.trim();
    const email = document.getElementById("email").value.trim();
    const contactNumber = document.getElementById("ContactNumber").value.trim();
    const gender = document.getElementById("gender").value.trim();
    const iD = Number(document.getElementById("empId").value.trim());

    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");
    myHeaders.append("Content-Type", "application/json");



    const raw = JSON.stringify({
        "employeeId": iD,
        "employeeName": fullName,
        "contactNo": contactNumber,
        "emailId": email,
        "deptId": 1,
        "password": "string",
        "gender": "string",
        "role": designation
    });

    const requestOptions = {
        method: "PUT",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    fetch(`${updateEmpApi}`, requestOptions)
        .then((response) => response.text())
        .then((result) => console.log(result))
        .catch((error) => console.error(error));

    getEmp();
}

async function deleteEmp(idFromRow = null) {
    const inputId = Number(document.getElementById("empId").value.trim());
    const empId = idFromRow ?? inputId;

    if (!empId) {
        alert("Please select an employee or enter a valid Employee ID to delete.");
        return;
    }

    const confirmed = confirm(`Are you sure you want to delete Employee ID ${empId}?`);
    if (!confirmed) return;

    const myHeaders = new Headers();
    myHeaders.append("Accept", "application/json, text/plain, */*");

    const requestOptions = {
        method: "DELETE",
        headers: myHeaders,
        redirect: "follow"
    };

    try {
        const response = await fetch(`${deleteAPI}?id=${empId}`, requestOptions);
        const result = await response.json();
        const notDeleted =
            typeof result.message === "string" &&
            result.message.toLowerCase().includes("not delete");

        console.log("Delete API Response:", result);

        if (response.ok && result.result === true && !notDeleted) {
            alert("Employee deleted successfully!");
            document.getElementById("empId").value = "";
            getEmp();
        } else {
            alert(result.message || "Employee could not be deleted.");
        }
    } catch (error) {
        console.error("Error deleting employee:", error);
        alert("Something went wrong while deleting the employee!");
    }
}








