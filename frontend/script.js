function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "" ) {
        alert("Please enter a task!");
        return;
    }

    const list = document.getElementById("taskList");

    const li = document.createElement("li");
    li.textContent = taskText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.onclick = function () {
        list.removeChild(li);
    };

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";

    document.getElementById("taskInput")
    .addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            addTask();
        }
    });
}