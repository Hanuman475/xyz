const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", addTask);

function addTask() {
  const task = input.value;

  if (task.trim() === "") return;

  const li = document.createElement("li");
li.innerHTML = `
    <span>${task}</span>
    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
  `;
  li.className = "task";

  list.appendChild(li);
  input.value = "";
}

function deleteTask(btn) {
  btn.parentElement.remove();
}

