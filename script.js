const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Add Task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = taskText;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.textContent = "Edit";

  const saveBtn = document.createElement("button");
  saveBtn.className = "save-btn";
  saveBtn.textContent = "Save";
  saveBtn.style.display = "none";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  // Edit Task
  editBtn.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "text";
    input.value = span.textContent;
    span.innerHTML = "";
    span.appendChild(input);

    editBtn.style.display = "none";
    saveBtn.style.display = "inline-block";
  });

  // Save Task
  saveBtn.addEventListener("click", () => {
    const input = span.querySelector("input");
    if (input.value.trim() !== "") {
      span.textContent = input.value.trim();
      editBtn.style.display = "inline-block";
      saveBtn.style.display = "none";
    }
  });

  // Delete Task
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  actions.appendChild(editBtn);
  actions.appendChild(saveBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(actions);
  taskList.appendChild(li);

  taskInput.value = "";
});
