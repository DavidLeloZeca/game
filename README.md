# 👾 Pac-Man — Offline Game

A classic Pac-Man-inspired arcade game built with **HTML5, CSS, and JavaScript**. Play directly in your browser, collect points, avoid ghosts, and try to beat your highest score!

## 🎮 About the Project

This project recreates the classic Pac-Man gameplay using JavaScript and the HTML5 Canvas API. It runs locally in your browser and does not require an internet connection or external libraries.

## ✨ Features

- Classic Pac-Man-inspired gameplay.
- Custom maze with walls and collectibles.
- Four ghosts with movement and chasing AI.
- Power pellets that allow Pac-Man to defeat ghosts temporarily.
- Score and lives tracking.
- Best score saved using `localStorage`.
- Pause and resume functionality.
- Restart the game at any time.
- Keyboard and on-screen directional controls.
- Offline support.

## 🕹️ Controls

| Key | Action |
|---|---|
| ↑ / W | Move Up |
| ↓ / S | Move Down |
| ← / A | Move Left |
| → / D | Move Right |
| Space | Pause / Resume |
| Enter | Restart after game over |

You can also use the on-screen directional buttons. Hold a direction to move and release to stop.

## 🛠️ Technologies Used

- **HTML5** — Game structure.
- **CSS3** — Interface styling.
- **JavaScript (Vanilla JS)** — Game logic and mechanics.
- **HTML5 Canvas API** — Rendering the game.
- **LocalStorage API** — Saving the highest score.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Enter the project directory

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Run the game

You can open `index.html` directly in your browser.

Alternatively, start a local server using Python:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open:

```text
http://localhost:8000
```

## 📂 Project Structure

```text
pacman/
│
├── index.html
├── game.js
└── README.md
```

## 🎯 Objective

Collect all the points in the maze while avoiding the ghosts.

- Regular points increase your score.
- Power pellets temporarily make ghosts vulnerable.
- Defeating a ghost awards additional points.
- You have three lives.
- Collect everything to win!

## 🌐 Offline Support

The game works without an internet connection. All game logic and resources are handled locally by the browser.

## 👨‍💻 Author

**DAVIRUSL**

Made with passion for programming and game development.

---

⭐ If you enjoy this project, consider giving the repository a star!

**Keep coding. Keep creating.** 🚀

[Gravação de ecrã a partir de 2026-12-28 15-43-09.webm](https://github.com/user-attachments/assets/9c004cad-9c87-4044-9cde-192507028616)
