const todoList = document.querySelector("#todoList");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const addTaskBtn = document.querySelector(".obtn");
const modal = document.querySelector(".new_main");

const createBtn = document.querySelector(".createBtn");
const cancelBtn = document.querySelector(".cancelBtn");

const taskTitle = document.querySelector("#taskTitle");
const taskDesc = document.querySelector("#taskDesc");

let draggedTask = null;

/* =========================
   TASK COUNT
========================= */

function updateCounts() {
  document.querySelectorAll(".task-columns").forEach((column) => {
    const count = column.querySelectorAll(".task").length;
    const countElement = column.querySelector(".count");

    if (countElement) {
      countElement.textContent = count;
    }
  });
}

/* =========================
   DRAG EVENTS
========================= */

function addDragEvents(task) {
  task.addEventListener("dragstart", () => {
    draggedTask = task;
  });

  task.addEventListener("dragend", () => {
    draggedTask = null;
  });
}

/* =========================
   DELETE EVENT
========================= */

function addDeleteEvent(task) {
  const deleteBtn = task.querySelector(".deleteBtn");

  deleteBtn.addEventListener("click", () => {
    task.remove();
    updateCounts();
  });
}

/* =========================
   COLUMN EVENTS
========================= */

function setupColumn(column) {
  column.addEventListener("dragenter", () => {
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedTask) {
      column.appendChild(draggedTask);
      updateCounts();
    }

    column.classList.remove("hover-over");
  });
}

/* =========================
   INITIAL TASKS
========================= */

document.querySelectorAll(".task").forEach((task) => {
  addDragEvents(task);
  addDeleteEvent(task);
});

/* =========================
   DRAG COLUMNS
========================= */

setupColumn(todoList);
setupColumn(progress);
setupColumn(done);

/* =========================
   OPEN MODAL
========================= */

addTaskBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  taskTitle.focus();
});

/* =========================
   CLOSE MODAL
========================= */

cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";

  taskTitle.value = "";
  taskDesc.value = "";
});

/* =========================
   CREATE TASK
========================= */

createBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const title = taskTitle.value.trim();
  const description = taskDesc.value.trim();

  if (!title || !description) {
    alert("Please fill all fields.");
    return;
  }

  const task = document.createElement("div");

  task.classList.add("task");
  task.setAttribute("draggable", "true");

  task.innerHTML = `
    <h3>${title}</h3>
    <p>${description}</p>
    <button class="deleteBtn">Delete</button>
  `;

  addDragEvents(task);
  addDeleteEvent(task);

  todoList.appendChild(task);

  updateCounts();

  taskTitle.value = "";
  taskDesc.value = "";

  modal.style.display = "none";
});

/* =========================
   INITIAL COUNT
========================= */

updateCounts();
