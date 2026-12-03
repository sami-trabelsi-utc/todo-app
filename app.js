/* =========================================================
   To-Do List App — logic
   Plain JavaScript. No libraries, no build step.

   How the app works:
   - `todos` is an array that holds every task.
   - Every change updates the array, saves it to localStorage,
     then calls render() to redraw the list on screen.
   ========================================================= */

// ---------- 1. Find the elements on the page ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const emptyState = document.getElementById("empty-state");
const emptyEmoji = document.getElementById("empty-emoji");
const emptyText = document.getElementById("empty-text");
const filterButtons = document.querySelectorAll(".filter");
const clearCompletedButton = document.getElementById("clear-completed");
const dateLabel = document.getElementById("today");

const STORAGE_KEY = "todo-list-app";

const EMPTY_MESSAGES = {
  all: { emoji: "🌱", text: "Nothing here yet. Add your first task above!" },
  active: { emoji: "🎉", text: "All done. Enjoy your day!" },
  done: { emoji: "✅", text: "No completed tasks yet." },
};

// ---------- 2. App state ----------
let todos = loadTodos(); // read saved tasks when the page opens
let currentFilter = "all"; // "all" | "active" | "done"

// ---------- 3. localStorage helpers ----------
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    // If the saved data is broken, start fresh instead of crashing.
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    // Storage can be blocked (private mode, full disk).
    // The app still works for this visit, it just won't remember.
  }
}

function createId() {
  if (window.crypto && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return String(Date.now()) + Math.random().toString(16).slice(2);
}

// ---------- 4. Actions ----------
function addTodo(text) {
  // New tasks go at the top of the list.
  todos.unshift({ id: createId(), text: text, done: false });
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      return { id: todo.id, text: todo.text, done: !todo.done };
    }
    return todo;
  });
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter(function (todo) {
    return !todo.done;
  });
  saveTodos();
  render();
}

// ---------- 5. Render: draw the list on screen ----------
function render() {
  list.innerHTML = ""; // start with an empty list, then rebuild it

  const visibleTodos = todos.filter(function (todo) {
    if (currentFilter === "active") return !todo.done;
    if (currentFilter === "done") return todo.done;
    return true;
  });

  visibleTodos.forEach(function (todo) {
    list.append(createTodoElement(todo));
  });

  list.hidden = visibleTodos.length === 0;
  emptyState.hidden = visibleTodos.length !== 0;

  const message = EMPTY_MESSAGES[currentFilter];
  emptyEmoji.textContent = message.emoji;
  emptyText.textContent = message.text;

  updateCounter();
}

function createTodoElement(todo) {
  const item = document.createElement("li");
  item.className = "todo-item" + (todo.done ? " is-done" : "");
  item.dataset.id = todo.id;

  // --- Checkbox ---
  const checkLabel = document.createElement("label");
  checkLabel.className = "todo-item__check";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.done;
  checkbox.setAttribute(
    "aria-label",
    (todo.done ? "Mark as not done: " : "Mark as done: ") + todo.text
  );

  const checkmark = document.createElement("span");
  checkmark.className = "checkmark";

  checkLabel.append(checkbox, checkmark);

  // --- Task text ---
  const text = document.createElement("span");
  text.className = "todo-item__text";
  text.textContent = todo.text; // textContent is safe: no HTML injection

  // --- Delete button ---
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "todo-item__delete";
  deleteButton.textContent = "✕";
  deleteButton.setAttribute("aria-label", "Delete task: " + todo.text);

  item.append(checkLabel, text, deleteButton);
  return item;
}

function updateCounter() {
  const total = todos.length;
  const done = todos.filter(function (todo) {
    return todo.done;
  }).length;
  const left = total - done;

  if (total === 0) {
    counter.textContent = "";
  } else if (left === 0) {
    counter.textContent = "All tasks done 🎉";
  } else {
    const word = left === 1 ? "task" : "tasks";
    counter.textContent = left + " " + word + " left · " + done + " done";
  }

  clearCompletedButton.disabled = done === 0;
}

// ---------- 6. Events ----------
// Add a task when the form is submitted (button click or Enter key)
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const text = input.value.trim();

  if (text === "") {
    input.focus();
    return;
  }

  addTodo(text);
  input.value = "";
  input.focus();
});

// Check / uncheck a task (event delegation: one listener for the whole list)
list.addEventListener("change", function (event) {
  if (!event.target.matches('input[type="checkbox"]')) return;
  const item = event.target.closest(".todo-item");
  if (item) toggleTodo(item.dataset.id);
});

// Delete a task
list.addEventListener("click", function (event) {
  const button = event.target.closest(".todo-item__delete");
  if (!button) return;
  const item = button.closest(".todo-item");
  if (item) deleteTodo(item.dataset.id);
});

// Switch between All / Active / Done
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function (other) {
      other.classList.toggle("is-active", other === button);
    });

    render();
  });
});

// Remove every completed task
clearCompletedButton.addEventListener("click", clearCompleted);

// ---------- 7. Start the app ----------
function showToday() {
  const today = new Date();
  dateLabel.textContent = today.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

showToday();
render();
