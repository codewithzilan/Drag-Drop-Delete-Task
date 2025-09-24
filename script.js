let dragged = null;

// Create a new task element with delete button
function createTask(text) {
  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;

  const span = document.createElement("span");
  span.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑️"; 
  delBtn.className = "delete-btn";


  // Delete task on click
  delBtn.addEventListener("click", () => {
    task.remove();
    saveBoard();
  });

  task.appendChild(span);
  task.appendChild(delBtn);

  addDragEvents(task);
  return task;
}

// Add a new task to a column
function addTask(btn) {
  const input = btn.previousElementSibling;
  if (!input.value) return;

  const task = createTask(input.value);
  input.value = "";
  btn.closest(".column").querySelector(".tasks").appendChild(task);

  saveBoard();
}

// Enable dragging
function addDragEvents(task) {
  task.addEventListener("dragstart", () => {
    dragged = task;
    task.classList.add("dragging");
  });
  task.addEventListener("dragend", () => {
    dragged = null;
    task.classList.remove("dragging");
    saveBoard();
  });
}

// Allow dropping in columns
document.querySelectorAll(".column .tasks").forEach(col => {
  col.addEventListener("dragover", e => {
    e.preventDefault();
    col.appendChild(dragged);
  });
});

// Save current board state
function saveBoard() {
  const data = {};
  document.querySelectorAll(".column").forEach(col => {
    data[col.dataset.status] = Array.from(col.querySelectorAll(".task span")).map(t => t.textContent);
  });
  localStorage.setItem("kanbanBoard", JSON.stringify(data));
}

// Load saved board state
function loadBoard() {
  const data = JSON.parse(localStorage.getItem("kanbanBoard"));
  if (!data) return;

  Object.keys(data).forEach(status => {
    const col = document.querySelector(`.column[data-status="${status}"] .tasks`);
    data[status].forEach(text => {
      const task = createTask(text);
      col.appendChild(task);
    });
  });
}

// Setup add button click events
document.querySelectorAll(".add-task button").forEach(btn => {
  btn.addEventListener("click", () => addTask(btn));
});

// Initialize
loadBoard();
