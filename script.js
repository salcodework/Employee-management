
let employees = JSON.parse(localStorage.getItem("employees")) || [];

let editId = null;

const form = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const search = document.getElementById("search");
const submitBtn = document.getElementById("submitBtn");

// Save data in Local Storage
function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

// Display employees
function displayEmployees(data = employees) {

    employeeList.innerHTML = "";

    data.forEach(function(employee) {

        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.name,
            employee.email,
            employee.department,
            employee.position
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = function() {
            editEmployee(employee.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {
            deleteEmployee(employee.id);
        };

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        employeeList.appendChild(row);
    });
}

// Add or Update Employee
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const employee = {
        id: editId || Date.now(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        position: document.getElementById("position").value.trim()
    };

    if (editId !== null) {

        employees = employees.map(function(emp) {
            return emp.id === editId ? employee : emp;
        });

        editId = null;
        submitBtn.textContent = "Add Employee";

    } else {

        employees.push(employee);
    }

    saveData();
    displayEmployees();
    form.reset();
});

// Edit Employee
function editEmployee(id) {

    const employee = employees.find(function(emp) {
        return emp.id === id;
    });

    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("position").value = employee.position;

    editId = id;
    submitBtn.textContent = "Update Employee";

    window.scrollTo(0, 0);
}

// Delete Employee
function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        employees = employees.filter(function(emp) {
            return emp.id !== id;
        });

        saveData();
        displayEmployees();
    }
}

// Search Employee
search.addEventListener("input", function() {

    const value = search.value.toLowerCase();

    const filteredEmployees = employees.filter(function(emp) {

        return (
            emp.name.toLowerCase().includes(value) ||
            emp.department.toLowerCase().includes(value) ||
            emp.email.toLowerCase().includes(value)
        );
    });

    displayEmployees(filteredEmployees);
});

// Show saved records on page load
displayEmployees();
