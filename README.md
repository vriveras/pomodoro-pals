<p align="center">
  <img src="assets/banner.png" alt="Pomodoro Pals" width="720">
</p>

<p align="center">
  A tiny, cozy <b>Pomodoro focus timer</b> where a pixel-art pal <b>evolves</b> as you complete focus
  sessions — part productivity timer, part clicker-game companion.
</p>

<p align="center">
  <img alt="Tauri v2" src="https://img.shields.io/badge/Tauri-v2-24C8DB?logo=tauri&logoColor=white">
  <img alt="Rust" src="https://img.shields.io/badge/Rust-stable-DEA584?logo=rust&logoColor=white">
  <img alt="Frontend: no build step" src="https://img.shields.io/badge/frontend-no%20build%20step-7cc478">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue">
</p>

---

## 📸 Screenshots

| Focus mode | Pet for sparks ✦ | Settings |
|:--:|:--:|:--:|
| <img src="assets/screenshot-focus.png" alt="Focus session with the Lumewing pal" width="230"> | <img src="assets/screenshot-sparks.png" alt="Petting the pal for sparks" width="230"> | <img src="assets/screenshot-settings.png" alt="Settings panel open" width="230"> |

## ✨ What it does

- **Pomodoro timer** with Focus and Break phases (default 25 / 5 minutes, adjustable in Settings ⚙️). Break auto-starts after a focus session; you start each focus session yourself.
- **An evolving pal.** Every completed focus session feeds your pal, and it grows through four stages:

  | Stage | Pal | Unlocks at |
  |------:|-----|-----------|
  | 1 | 🥚 **Egg** | start |
  | 2 | 🟢 **Blobling** | 2 focus sessions |
  | 3 | 🌱 **Sproutling** | 6 focus sessions |
  | 4 | ✨ **Lumewing** | 12 focus sessions |

- **Clicker vibes.** Tap your pal for sparks ✦. A gentle chime plays on each phase change, and a glow-burst celebration fires when it evolves.
- **Lives on top of your work.** A chromeless, rounded window with an **Always on top** toggle so your pal stays in view while you focus.
- **Remembers everything** between runs — progress and settings are saved via the webview's `localStorage`.

## 🧰 Requirements

- **Rust + Cargo** (stable). That's it — the frontend has no build step, no Node, no bundler.
- **Windows 10/11** with WebView2 (preinstalled on Windows 11).
- The first build downloads the Tauri crates (a few minutes); later builds are fast.

## ▶️ Run it

```powershell
cargo run --manifest-path src-tauri\Cargo.toml
```

A fixed 360 × 560 companion window opens.

> **Note:** the frontend is embedded into the binary at build time. If you edit anything in `src/`, re-run `cargo run` to see the change.

## 📦 Build a release binary

```powershell
cargo build --release --manifest-path src-tauri\Cargo.toml
```

The executable lands in `src-tauri\target\release\pomodoro-pals.exe`.

## 🧩 How it works

| Path | Role |
|---|---|
| `src-tauri/` | Minimal Tauri v2 Rust shell that hosts the webview. No custom commands; a small capability grants window drag / minimize / close / always-on-top. |
| `src/index.html` | App layout. |
| `src/styles.css` | Cozy twilight theme, glow + evolve animations, rounded chromeless frame. |
| `src/avatars.js` | Canvas pixel-art for the four evolution stages (`window.Avatars`). |
| `src/main.js` | Timer state machine, evolution thresholds, clicker loop, `localStorage` persistence. |

Because the UI uses only standard web APIs (no Tauri JS bridge beyond the window buttons), you can also just open `src/index.html` in any browser to play with it.

## 🎨 Tweak it

- **Evolution pace:** edit `EVOLVE_AT = [0, 2, 6, 12]` in `src/main.js`.
- **Timer defaults:** the Settings ⚙️ panel, or the `focusMins` / `breakMins` defaults in `main.js`.
- **Your pal's look:** the `draw*` functions in `src/avatars.js` (each a 16 × 16 pixel grid).

## 📄 License

[MIT](LICENSE)
