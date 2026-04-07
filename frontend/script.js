const API_URL = "http://localhost:8080/tasks";

function loadTasks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("taskList");
            list.innerHTML = "";

            data.forEach((task, index) => {
                const li = document.createElement("li");
                li.innerHTML = `${task} 
                <button onclick="deleteTask(${index})">Delete</button>`;
                list.appendChild(li);
            });
        });
}

function addTask() {
    const task = document.getElementById("taskInput").value;

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    }).then(() => {
        loadTasks();
        document.getElementById("taskInput").value = "";
    });
}

function deleteTask(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(() => loadTasks());
}

loadTasks();