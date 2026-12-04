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


    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "roleId": 0,
        "userName": fullName,
        "empCode": "string",
        "empId": 0,
        "empName": "string",
        "empEmailId": "string",
        "empDesignationId": 0,
        "empContactNo": contactNumber,
        "empAltContactNo": "string",
        "empPersonalEmailId": "string",
        "empExpTotalYear": 0,
        "empExpTotalMonth": 0,
        "empCity": "string",
        "empState": "string",
        "empPinCode": "string",
        "empAddress": "string",
        "empPerCity": "string",
        "empPerState": "string",
        "empPerPinCode": "string",
        "empPerAddress": "string",
        "password": "string",
        "erpEmployeeSkills": [
            {
                "empSkillId": 0,
                "empId": 0,
                "skill": "string",
                "totalYearExp": 0,
                "lastVersionUsed": "string"
            }
        ],
        "ermEmpExperiences": [
            {
                "empExpId": 0,
                "empId": 0,
                "companyName": "string",
                "startDate": "2026-01-01T09:00:00Z",
                "endDate": "2026-01-01T09:00:00Z",
                "designation": designation,
                "projectsWorkedOn": "string"
            }
        ]
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    fetch("https://api.freeprojectapi.com/api/MiniProject/EmployeeApp/CreateNewEmployee", requestOptions)
        .then((response) => response.text())
        .then((result) => console.log(result));
}