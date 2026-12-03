# ✅ My To-Do List

A small to-do list website built with **plain HTML, CSS and JavaScript**.
No frameworks, no installation, no build step — just open it and start typing.

![preview: a clean card with a task input, filter buttons and a task list](https://img.shields.io/badge/status-ready%20to%20use-4f46e5)

## Features

- ➕ Add tasks (press **Enter** or click **Add**)
- 📅 Optional due dates with "Due Today" / "Due Tomorrow" and overdue highlighting
- ✅ Check tasks off as done
- 🗑️ Delete a single task
- 🔎 Filter: **All / Active / Done**
- 🧹 Clear all completed tasks
- 💾 Tasks are saved in your browser with `localStorage`
- 🌙 Automatic dark mode (follows your system theme)
- 📱 Responsive and keyboard-friendly

## Run it on your computer

1. Open the `todo-app` folder.
2. Double-click **`index.html`**.

That's it — it runs in any modern browser (Chrome, Edge, Firefox, Safari).

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page structure (header, form, list, buttons) |
| `style.css` | All the colors, spacing and layout |
| `app.js` | The logic: add, complete, delete, filter, save |
| `README.md` | This guide |

## How it works (learning notes)

- `app.js` keeps all tasks in one array called `todos`.
- Every change **updates the array → saves it → calls `render()`** to redraw the list.
- `localStorage.setItem("todo-list-app", ...)` saves the tasks in the browser,
  so they survive a page refresh. There is no server or database.
- Due dates are stored as `YYYY-MM-DD` and rebuilt as a local date before comparing,
  so a timezone can't shift the day.
- `textContent` is used to show task text, which prevents HTML injection.
- Filtering is just `todos.filter(...)` before rendering.

Planned work lives as tickets in `.scratch/todo-app/issues/`.

## Publish it on GitHub

You need a free [GitHub account](https://github.com/signup).

### Option A — Upload with the GitHub website (easiest, no installs)

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** button (top right) → **New repository**.
3. Fill in:
   - **Repository name:** `todo-app`
   - **Visibility:** Public
   - Leave "Add a README file" **unchecked** (this folder already has one).
4. Click **Create repository**.
5. On the new page, click the link **"uploading an existing file"**.
6. Drag these files into the page: `index.html`, `style.css`, `app.js`, `README.md`.
7. Click **Commit changes**.

### Option B — Use Git on your computer (recommended long term)

Install Git from [git-scm.com](https://git-scm.com/downloads), then open
**Git Bash** or **PowerShell** in the `todo-app` folder and run:

```bash
git init
git add .
git commit -m "First version of my to-do app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/todo-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.
(Create the empty `todo-app` repository on GitHub first, exactly like steps 1–4 above.)

If Git asks you to sign in, follow the browser pop-up — GitHub handles authentication.

### Put it online with GitHub Pages (free)

Your app is a static website, so GitHub can host it for free:

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes, refresh the page, and open the link shown at the top:
   `https://YOUR-USERNAME.github.io/todo-app/`

Share that link with anyone — the app runs entirely in their browser.

### Update the site later

After editing any file:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

GitHub Pages updates automatically within a minute or two.

## Ideas to make it your own

- ✏️ Double-click a task to edit its text
- 📅 Change or remove a due date after adding
- 🔀 Drag tasks to reorder them
- 🏷️ Add categories or priority levels
- ☁️ Sync tasks across devices with a backend (Supabase or Firebase)

Happy building! 🚀
