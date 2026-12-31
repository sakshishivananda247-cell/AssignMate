let assignments = [];
let editIndex = -1;

const form = document.getElementById("assignmentForm");

async function loadAssignments() {

    let response = await fetch("/api/assignments");

    assignments = await response.json();

    displayAssignments();
}

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    let assignment = {
        title: document.getElementById("title").value,
        subject: document.getElementById("subject").value,
        description: document.getElementById("description").value,
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value,
        status: "Pending"
    };

    if (editIndex === -1) {

        await fetch("/api/assignments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(assignment)
        });

    } else {

        assignment.status = assignments[editIndex].status;

        await fetch("/api/assignments/" + editIndex, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(assignment)
        });

        editIndex = -1;
    }

    form.reset();

    loadAssignments();

});

function displayAssignments() {

    let container = document.getElementById("assignments");

    let search = document.getElementById("search").value.toLowerCase();

    container.innerHTML = "";

    assignments.forEach(function(assignment, index) {

        if (!assignment.title.toLowerCase().includes(search) &&
            !assignment.subject.toLowerCase().includes(search)) {
            return;
        }

        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let due = new Date(assignment.dueDate + "T00:00:00");

        let overdue = due < today && assignment.status !== "Completed";

        let card = document.createElement("div");

        card.className = "assignment-card";

        card.innerHTML = `
            <h3>${assignment.title}</h3>
            <p><b>Subject:</b> ${assignment.subject}</p>
            <p><b>Description:</b> ${assignment.description}</p>
            <p><b>Due Date:</b> ${assignment.dueDate}</p>
            <p><b>Priority:</b> ${assignment.priority}</p>
            <p><b>Status:</b> ${assignment.status}</p>
            <p><b>Deadline:</b> ${overdue ? "Overdue" : "Not Overdue"}</p>

            <button onclick="editAssignment(${index})">Edit</button>
            <button onclick="deleteAssignment(${index})">Delete</button>
            <button onclick="startAssignment(${index})">Mark In Progress</button>
            <button onclick="completeAssignment(${index})">Mark Completed</button>
        `;

        container.appendChild(card);

    });

    updateDashboard();
}

function editAssignment(index) {

    let assignment = assignments[index];

    document.getElementById("title").value = assignment.title;
    document.getElementById("subject").value = assignment.subject;
    document.getElementById("description").value = assignment.description;
    document.getElementById("dueDate").value = assignment.dueDate;
    document.getElementById("priority").value = assignment.priority;

    editIndex = index;
}

async function deleteAssignment(index) {

    await fetch("/api/assignments/" + index, {
        method: "DELETE"
    });

    loadAssignments();
}

async function startAssignment(index) {

    assignments[index].status = "In Progress";

    await fetch("/api/assignments/" + index, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(assignments[index])
    });

    loadAssignments();
}

async function completeAssignment(index) {

    assignments[index].status = "Completed";

    await fetch("/api/assignments/" + index, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(assignments[index])
    });

    loadAssignments();
}

function updateDashboard() {

    let total = assignments.length;
    let pending = 0;
    let completed = 0;
    let overdue = 0;

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    assignments.forEach(function(assignment) {

        if (assignment.status === "Completed") {

            completed++;

        } else {

            pending++;

            let due = new Date(assignment.dueDate + "T00:00:00");

            if (due < today) {
                overdue++;
            }
        }

    });

    document.getElementById("total").innerText = total;
    document.getElementById("pending").innerText = pending;
    document.getElementById("completed").innerText = completed;
    document.getElementById("overdue").innerText = overdue;
}

document.getElementById("search").addEventListener("input", displayAssignments);

loadAssignments();