# Dome

Dome is a desktop app for **analyzing scientific papers**. Users upload one or more research PDFs/DOCXs/TXTs and, with the help of AI, get for each file:

- a **summary**;
- **tags**;
- an **analysis** covering the techniques used, the topics discussed and the details of the research.

A **graph** then shows how the topics of the different papers connect to each other (for example, when one paper uses a formula described in another), with a description on every link.

The AI model is selectable: a local model or an enterprise model (Claude, ChatGPT, DeepSeek and others).

Supported platforms: **macOS, Windows and Linux**.

` **Early development** (started December 2026). The AI features are not implemented yet.`

## Stack

| Part                | Technologies                            |
| ------------------- | --------------------------------------- |
| Desktop             | [Tauri 2](https://v2.tauri.app/) (Rust) |
| Interface           | React, TypeScript, Vite, Tailwind CSS 4 |
| State               | Zustand                                 |
| Graph               | React Flow                              |
| PDF analysis and AI | Python                                  |

## Project structure

```
Dome/
├── desktop/          # Tauri app
│   ├── src-tauri/    # Rust code and Tauri configuration
│   └── package.json
├── ui/               # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── stores/   # Zustand stores
│       ├── tabs/     # one view per tab
│       └── types/
└── python/           # Python backend
    └── main.py
```

## Requirements

- [Node.js](https://nodejs.org/) (LTS version) and npm
- [Rust](https://www.rust-lang.org/tools/install), installed with `rustup`
- [Python](https://www.python.org/downloads/) 3
- Tauri's system dependencies for your operating system:
  - **macOS:** Xcode Command Line Tools (`xcode-select --install`)
  - **Windows:** Microsoft C++ Build Tools and WebView2
  - **Linux:** WebKitGTK and the required development libraries

The full, up-to-date list is in the official guide: <https://v2.tauri.app/start/prerequisites/>

## Installation

From the project root:

```bash
cd ui && npm install
```

```bash
cd desktop && npm install
```

For the Python part, create a virtual environment:

```bash
cd python && python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

On Windows the last command is `.venv\Scripts\activate`.

The first time you start Tauri, Cargo downloads and compiles the Rust dependencies, which takes a few minutes.

## Development

### Full app (Tauri)

Inside the `desktop` folder:

```bash
npx tauri dev
```

This also starts the frontend automatically (`npm run dev` inside `ui`) and opens the app window.

### Frontend only

Inside the `ui` folder:

```bash
npm run dev
```

The interface is available in the browser at <http://localhost:5173>. Features that go through Tauri (Rust commands, file access) do not work outside the app window.

### Linting

Inside the `ui` folder:

```bash
npm run lint
```

## Build

To create the app installer, inside the `desktop` folder:

```bash
npx tauri build
```

The generated files are in `desktop/src-tauri/target/release/bundle/`.

## License

See the [LICENSE](LICENSE) and [NOTICE](NOTICE) files.
