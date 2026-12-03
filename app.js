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
const dueInput = document.getElementById("todo-due");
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
function addTodo(text, due) {
  // New tasks go at the top of the list.
  todos.unshift({ id: createId(), text: text, done: false, due: due || null });
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      return { id: todo.id, text: todo.text, done: !todo.done, due: todo.due || null };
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

  // --- Task text (plus an optional due date badge) ---
  const content = document.createElement("div");
  content.className = "todo-item__content";

  const text = document.createElement("span");
  text.className = "todo-item__text";
  text.textContent = todo.text; // textContent is safe: no HTML injection
  content.append(text);

  if (todo.due) {
    const badge = createDueBadge(todo);
    if (badge) content.append(badge);
  }

  // --- Delete button ---
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "todo-item__delete";
  deleteButton.textContent = "✕";
  deleteButton.setAttribute("aria-label", "Delete task: " + todo.text);

  item.append(checkLabel, content, deleteButton);
  return item;
}

function createDueBadge(todo) {
  const info = describeDueDate(todo.due, todo.done);
  if (!info.label) return null;

  const badge = document.createElement("span");
  badge.className = "due-badge";
  badge.textContent = info.label;
  if (info.overdue) badge.classList.add("is-overdue");

  return badge;
}

function describeDueDate(value, done) {
  const dueDate = parseDate(value);
  if (!dueDate) return { label: "", overdue: false };

  const today = startOfDay(new Date());
  const dueDay = startOfDay(dueDate);
  const dayDiff = Math.round((dueDay - today) / 86400000); // milliseconds per day

  const formatted = dueDay.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: dueDay.getFullYear() === today.getFullYear() ? undefined : "numeric",
  });

  if (dayDiff < 0) {
    if (done) return { label: "Due " + formatted, overdue: false };
    const past = dayDiff === -1 ? "Yesterday" : formatted;
    return { label: "Overdue · " + past, overdue: true };
  }

  if (dayDiff === 0) return { label: "Due Today", overdue: false };
  if (dayDiff === 1) return { label: "Due Tomorrow", overdue: false };
  return { label: "Due " + formatted, overdue: false };
}

function parseDate(value) {
  if (!value) return null;

  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;

  // Build the date in local time so "2026-12-05" is not shifted by the timezone.
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return isNaN(date.getTime()) ? null : date;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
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

  addTodo(text, dueInput.value || null);
  input.value = "";
  dueInput.value = "";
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
