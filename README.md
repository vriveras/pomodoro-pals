# Pomodoro Pals 🍅🌱

A tiny, cozy Pomodoro focus timer where a little pixel-art pal **evolves** as you complete focus sessions — part productivity timer, part clicker-game companion.

Built as a lightweight **Tauri v2 + Rust** desktop app with a dependency-free vanilla HTML/CSS/Canvas frontend. No Node, no bundler, no framework.

## What it does

- **Pomodoro timer** with Focus and Break phases (default 25 / 5 minutes, adjustable in Settings ⚙️).
- **An evolving pal.** Each completed focus session feeds your pal. It grows through 4 stages:
  - 🥚 **Egg** → 🟢 **Blobling** (2 sessions) → 🌱 **Sproutling** (6) → ✨ **Lumewing** (12).
- **Clicker vibes.** Tap your pal to shower it with sparks ✦. A chime and a celebration animation play when it evolves.
- **Remembers your progress** between runs (stored locally via the webview's localStorage).

## Requirements

- **Rust + Cargo** (stable). That's it — the frontend has no build step.
- Windows 10/11 with WebView2 (preinstalled on Windows 11).
- First build downloads the Tauri crates (a few minutes); later builds are fast.

## Run it

```powershell
cargo run --manifest-path src-tauri\Cargo.toml
```

The window is a fixed 360 × 560 companion panel.

> Note: the frontend is embedded into the binary at build time. If you edit anything in `src/`, re-run `cargo run` to see the change.

## Build a release binary

```powershell
cargo build --release --manifest-path src-tauri\Cargo.toml
```

The executable lands in `src-tauri\target\release\pomodoro-pals.exe`.

## How it works

| Path | Role |
|---|---|
| `src-tauri/` | Minimal Tauri v2 Rust shell that hosts the webview. No custom commands or IPC. |
| `src/index.html` | App layout. |
| `src/styles.css` | Cozy twilight theme, glow + evolve animations. |
| `src/avatars.js` | Canvas pixel-art for the 4 evolution stages (`window.Avatars`). |
| `src/main.js` | Timer state machine, evolution thresholds, clicker loop, localStorage persistence. |

Because the UI uses only standard web APIs (no Tauri JS bridge), you can also just open `src/index.html` in any browser to play with it.

## Tweak it

- **Evolution pace:** edit `EVOLVE_AT = [0, 2, 6, 12]` in `src/main.js`.
- **Timer defaults:** the Settings ⚙️ panel, or the `focusMins` / `breakMins` defaults in `main.js`.
- **Your pal's look:** the `draw*` functions in `src/avatars.js` (a 16×16 pixel grid each).

## License

MIT
