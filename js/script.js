/* ========= STATE ========= */
const state = {
  tasks: [],
};

/* ========= STORAGE ========= */
function saveState() {
  localStorage.setItem("state", JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem("state");
  if (saved) {
    const parsed = JSON.parse(saved);
    state.tasks = parsed.tasks || [];
  }
}

/* ========= DOM ========= */
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

/* ========= RENDER ========= */
function render() {
  taskList.innerHTML = "";

  state.tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    li.addEventListener("click", () => {
      task.completed = !task.completed;
      saveState();
      render();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";

    deleteBtn.addEventListener("click", e => {
      e.stopPropagation();
      state.tasks = state.tasks.filter(t => t.id !== task.id);
      saveState();
      render();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

/* ========= ADD TASK ========= */
addTaskButton.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;

  state.tasks.push({
    id: Date.now(),
    text,
    completed: false,
  });

  taskInput.value = "";
  saveState();
  render();
});

/* ========= INIT ========= */
loadState();
render();

/* ========= COUNTER ========= */
const button = document.getElementById("myButton");
const textEl = document.getElementById("text");
const counter = document.getElementById("counter");

let clicks = 0;

button.addEventListener("click", () => {
  clicks++;
  counter.textContent = `Кликов: ${clicks}`;

  if (clicks === 1) textEl.textContent = "Ты начал кликать 👀";
  if (clicks === 5) textEl.textContent = "Ого, уже 5 кликов 🔥";

  if (clicks === 10) {
    textEl.textContent = "Хватит! 😄 Ты накликал 10 раз";
    button.style.display = "none";
  }
});
