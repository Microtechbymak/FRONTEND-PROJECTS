**Project Collection — Frontend Practice Projects**

This repository contains a set of small frontend projects created as practice exercises. Each project is a self-contained, static web app built with plain HTML, CSS and JavaScript. The projects are intended to be opened in a browser (or served from a lightweight static server) and do not require a build step.

**Contents**
- **01. Spotify Clone**: A simple music player UI demonstrating audio playback, playlist controls and UI animations. Files: [01. Spotify Clone/index.html](01.%20Spotify%20Clone/index.html), [01. Spotify Clone/script.js](01.%20Spotify%20Clone/script.js), [01. Spotify Clone/style.css](01.%20Spotify%20Clone/style.css)
- **02. Tic Tac Toe**: A browser-based Tic Tac Toe game with game state, win detection, and basic AI or multiplayer on single device. Files: [02. Tic Tac Toe/index.html](02.%20Tic%20Tac%20Toe/index.html), [02. Tic Tac Toe/script.js](02.%20Tic%20Tac%20Toe/script.js), [02. Tic Tac Toe/style.css](02.%20Tic%20Tac%20Toe/style.css)
- **03. Analog Clock**: An analog clock UI using CSS transforms and JavaScript for time updates. Files: [03. Analog Clock/index.html](03.%20Analog%20Clock/index.html), [03. Analog Clock/index.css](03.%20Analog%20Clock/index.css), [03. Analog Clock/script.js](03.%20Analog%20Clock/script.js)
- **04. Dragon Game**: A small canvas / DOM game (platformer or runner) showcasing basic game loop, input handling, and collision detection. Files: [04. Dragon Game/index.html](04.%20Dragon%20Game/index.html), [04. Dragon Game/script.js](04.%20Dragon%20Game/script.js), [04. Dragon Game/style.css](04.%20Dragon%20Game/style.css)
- **05. Calculator**: A simple calculator implementing arithmetic operations and a clean UI. Files: [05. Calculator/index.html](05.%20Calculator/index.html), [05. Calculator/script.js](05.%20Calculator/script.js), [05. Calculator/style.css](05.%20Calculator/style.css)
- **06. To-do app**: A minimal to-do list with add/remove/complete functionality and local state persistence (localStorage). Files: [06. To-do app/index.html](06.%20To-do%20app/index.html), [06. To-do app/script.js](06.%20To-do%20app/script.js), [06. To-do app/style.css](06.%20To-do%20app/style.css)

**Tech Stack**
- **Languages**: HTML5, CSS3, JavaScript (ES6+). No transpilers or bundlers are required.
- **Assets**: Images and audio files are stored in local folders (for example: `01. Spotify Clone/covers/` and `01. Spotify Clone/songs/`).
- **Development tools (recommended)**: VS Code, Live Server extension (or any static server such as `http-server`), modern browsers (Chrome, Edge, Firefox).

**Architecture & Patterns**
- Each project is a static, client-side application with the following minimal structure:
  - `index.html`: markup and entry point.
  - `style.css` (or `index.css`): styling, responsive rules, animations.
  - `script.js`: DOM manipulation, event handling, and app logic.
  - `assets/` or project-specific media folders: images, audio, sprites.
- Projects favor simple, imperative DOM updates using vanilla JS. This is ideal for learning browser APIs, event handling, CSS transforms, and the audio/canvas APIs.
- State is usually kept in memory; small projects that need persistence (e.g., To-do app) use `localStorage`.

**How to run (local)**
1. Easiest: open a project's `index.html` directly in your browser by double-clicking the file. This works for most features.
2. Recommended: run a local static server to match typical web serving environments and avoid file:// restrictions:

```bash
# Install a simple static server (if you have Node.js):
npm install --global http-server

# Run it from the workspace root:
cd "d:\\DESKTOP\\FRONTEND PROJECTS"
http-server -c-1

# Visit the project in your browser, for example:
http://127.0.0.1:8080/01.%20Spotify%20Clone/index.html
```

Or use the VS Code Live Server extension and click "Go Live" while a project's `index.html` is open.

Notes: audio files and some modern APIs behave more consistently when served over HTTP(S) rather than opened via `file://`.

**Project-specific notes**
- **01. Spotify Clone**
  - Purpose: demonstrates audio playback, UI controls (play/pause/next/previous), progress tracking, and playlist UI.
  - Key folders: `01. Spotify Clone/covers/` (album art), `01. Spotify Clone/songs/` (audio files).
  - Browser behavior: Audio elements load relative paths; some browsers restrict autoplay — user interaction may be required to start playback.
  - Recommended: Serve the project via a local server to avoid path or CORS issues if you later replace local audio with remote resources.

- **02. Tic Tac Toe**
  - Purpose: game state management, win/tie detection, simple UI updates.
  - Possible additions: add a minimax-based AI, networked play using WebSockets, or CSS animations for win highlights.

- **03. Analog Clock**
  - Purpose: practice with transforms, CSS transitions, and time-based animation using `setInterval` or `requestAnimationFrame`.

- **04. Dragon Game**
  - Purpose: interactive game loop and keyboard input handling. The game likely uses `<canvas>` or DOM sprites.
  - Possible additions: scoring, levels, and sprite sheets.

- **05. Calculator**
  - Purpose: implement calculator logic and edge-case handling (decimal precision, operator chaining, clear behavior).

- **06. To-do app**n+  - Purpose: CRUD UI, storing tasks in `localStorage`, filtering and persisting completed tasks.
  - Notes: For reliable persistence across browsers, ensure the `script.js` handles serializing and deserializing JSON to/from `localStorage`.

**Code Quality & Conventions**
- Files use plain ES6 modules or script tags (check each `index.html`). If you plan to scale, consider converting repeated utilities into modules.
- Add `eslint` and Prettier for consistent style if you extend these projects.

**Testing & Debugging**
- Manual testing in the browser is the main approach. Use browser DevTools to:
  - Inspect console logs for runtime errors.
  - Check network panel for missing asset requests.
  - Use the Elements panel to debug layout/CSS issues.

**Possible Improvements / Next Steps**
- Convert projects to small modular builds using a bundler (Vite/Parcel) if you plan to introduce frameworks or NPM packages.
- Add unit tests where applicable (e.g., game logic, calculator functions) using a JS test runner (Jest or Vitest).
- Add a simple CI workflow (GitHub Actions) to lint and run tests on push.

**Credits & Licensing**
- These are practice projects. If you wish to publish or share, verify that any included audio/images are cleared for distribution.
- Suggested license: add a `LICENSE` file (for example, MIT) if you want to make these projects publicly reusable.

**Where to find files**
- Root of this workspace: [README.md](README.md)
- Project entry points: open the `index.html` files listed above for each project.

If you want, I can:
- run a quick pass to open each `index.html` and collect exact file lists and sizes,
- add live-server launch scripts or a minimal `package.json` with a `start` script,
- or produce separate README sections per project with screenshots and usage examples.

---

