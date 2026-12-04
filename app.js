
saveEmployees.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        SaveInfo();
    }
})

async function SaveInfo() {
    console.log("Hello");
   const fullName = document.getElementById("fullName").value.trim();
    const departmentName = document.getElementById("departmentName").value.trim();
    const salary = Number(document.getElementById("salary").value.trim());
    const designation = document.getElementById("designation").value.trim();
    const email = document.getElementById("email").value.trim();
    const contactNumber = document.getElementById("ContactNumber").value.trim();

    let employee = {
        roleId: 0,
        userName: email,
        empCode: contactNumber,
        empId: 0,
        empName: fullName,
        empEmailId: email,
        departmentName: departmentName,
        salary: salary,
        designation: designation,
        contactNo: contactNumber
    }  
    

    const requestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body:JSON.stringify(employee),
        redirect: "follow"
    };



    try {
        const response = await fetch(
            "https://api.freeprojectapi.com/api/MiniProject/EmployeeApp/CreateNewEmployee",
            requestOptions
        );
        const result = await response.json();
        console.log("API result:", result);
    } catch (error) {
        console.error("Error saving employee:", error);
    }





}
