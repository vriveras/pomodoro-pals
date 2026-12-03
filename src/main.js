// main.js — Pomodoro Pals: timer, evolution, clicker loop, persistence.
(function () {
  "use strict";

  const STORAGE_KEY = "pomodoro-pals.v1";
  const EVOLVE_AT = [0, 2, 6, 12]; // focus sessions required for each stage
  const AUTO_START_BREAK = true;
  const AUTO_START_FOCUS = false;

  const $ = (id) => document.getElementById(id);

  const el = {
    app: $("app"),
    modeBadge: $("modeBadge"),
    time: $("time"),
    hint: $("phaseHint"),
    startPause: $("startPause"),
    reset: $("reset"),
    skip: $("skip"),
    sparks: $("sparks"),
    xpBar: $("xpBar"),
    xpText: $("xpText"),
    sessionsTotal: $("sessionsTotal"),
    palName: $("palName"),
    stageLabel: $("stageLabel"),
    settingsToggle: $("settingsToggle"),
    settingsPanel: $("settingsPanel"),
    focusMins: $("focusMins"),
    breakMins: $("breakMins"),
    resetProgress: $("resetProgress"),
    stage: document.querySelector(".stage"),
    canvas: $("avatar"),
  };

  const ctx = el.canvas.getContext("2d");

  const state = {
    mode: "focus",
    running: false,
    remainingMs: 25 * 60000,
    endTime: 0,
    focusSessions: 0,
    sparks: 0,
    focusMins: 25,
    breakMins: 5,
    alwaysOnTop: false,
  };

  let ticker = null;

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (typeof d.focusSessions === "number") state.focusSessions = d.focusSessions;
        if (typeof d.sparks === "number") state.sparks = d.sparks;
        if (typeof d.focusMins === "number") state.focusMins = d.focusMins;
        if (typeof d.breakMins === "number") state.breakMins = d.breakMins;
        if (typeof d.alwaysOnTop === "boolean") state.alwaysOnTop = d.alwaysOnTop;
      }
    } catch (e) {
      /* ignore (e.g. file://) */
    }
  }

  function save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          focusSessions: state.focusSessions,
          sparks: state.sparks,
          focusMins: state.focusMins,
          breakMins: state.breakMins,
          alwaysOnTop: state.alwaysOnTop,
        })
      );
    } catch (e) {
      /* ignore */
    }
  }

  function durationMs(mode) {
    const m = mode === "focus" ? state.focusMins : state.breakMins;
    return Math.max(1, m) * 60000;
  }

  function stageIndex() {
    let s = 0;
    for (let i = 0; i < EVOLVE_AT.length; i++) {
      if (state.focusSessions >= EVOLVE_AT[i]) s = i;
    }
    return s;
  }

  function fmt(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function render() {
    const stg = stageIndex();
    const pal = Avatars.STAGES[stg];
    el.time.textContent = fmt(state.remainingMs);
    el.app.setAttribute("data-mode", state.mode);
    el.modeBadge.textContent = state.mode === "focus" ? "Focus" : "Break";
    el.modeBadge.className = "badge badge--" + state.mode;
    el.startPause.textContent = state.running ? "Pause" : "Start";
    el.sparks.textContent = state.sparks;
    el.palName.textContent = pal.name;
    el.stageLabel.textContent = "Stage " + (stg + 1) + " / " + Avatars.count;

    const isMax = stg >= EVOLVE_AT.length - 1;
    if (isMax) {
      el.xpBar.style.width = "100%";
      el.xpText.textContent = "Final form — " + pal.name + "!";
    } else {
      const base = EVOLVE_AT[stg];
      const next = EVOLVE_AT[stg + 1];
      const have = state.focusSessions - base;
      const need = next - base;
      el.xpBar.style.width = Math.round((have / need) * 100) + "%";
      el.xpText.textContent = have + " / " + need + " sessions to evolve";
    }
    el.sessionsTotal.textContent =
      state.focusSessions + " focus session" + (state.focusSessions === 1 ? "" : "s") + " completed";

    if (!state.running) {
      el.hint.textContent = state.mode === "focus" ? "Ready to focus" : "Time for a break";
    } else {
      el.hint.textContent = state.mode === "focus" ? "Stay focused…" : "Relax a little…";
    }
  }

  function start() {
    if (state.running) return;
    state.running = true;
    state.endTime = Date.now() + state.remainingMs;
    ticker = setInterval(onTick, 250);
    render();
  }

  function pause() {
    if (!state.running) return;
    state.remainingMs = Math.max(0, state.endTime - Date.now());
    state.running = false;
    clearInterval(ticker);
    ticker = null;
    render();
  }

  function toggle() {
    if (state.running) {
      pause();
    } else {
      start();
    }
  }

  function resetPhase() {
    state.running = false;
    clearInterval(ticker);
    ticker = null;
    state.remainingMs = durationMs(state.mode);
    render();
  }

  function onTick() {
    state.remainingMs = Math.max(0, state.endTime - Date.now());
    if (state.remainingMs <= 0) {
      completePhase();
    } else {
      el.time.textContent = fmt(state.remainingMs);
    }
  }

  function switchMode(mode, autoStart) {
    clearInterval(ticker);
    ticker = null;
    state.running = false;
    state.mode = mode;
    state.remainingMs = durationMs(mode);
    render();
    if (autoStart) start();
  }

  function completePhase() {
    clearInterval(ticker);
    ticker = null;
    state.running = false;
    chime(state.mode === "focus");
    if (state.mode === "focus") {
      const before = stageIndex();
      state.focusSessions += 1;
      state.sparks += 1;
      const after = stageIndex();
      save();
      floatText("+✦");
      if (after > before) celebrate(after);
      switchMode("break", AUTO_START_BREAK);
    } else {
      state.sparks += 1;
      save();
      switchMode("focus", AUTO_START_FOCUS);
    }
  }

  function skip() {
    switchMode(state.mode === "focus" ? "break" : "focus", false);
  }

  function floatText(text) {
    const n = document.createElement("div");
    n.className = "spark-float";
    n.textContent = text;
    el.stage.appendChild(n);
    setTimeout(() => n.remove(), 1000);
  }

  function celebrate(stg) {
    el.app.classList.add("is-evolving");
    setTimeout(() => el.app.classList.remove("is-evolving"), 1200);
    floatText("Evolved: " + Avatars.STAGES[stg].name + "!");
  }

  let audioCtx = null;
  function chime(up) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const notes = up ? [523.25, 659.25, 783.99] : [659.25, 523.25];
      notes.forEach((f, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "sine";
        o.frequency.value = f;
        const t0 = now + i * 0.12;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(t0);
        o.stop(t0 + 0.24);
      });
    } catch (e) {
      /* no audio */
    }
  }

  function pet() {
    state.sparks += 1;
    save();
    el.sparks.textContent = state.sparks;
    floatText("✦");
  }

  function applyAlwaysOnTop(flag) {
    try {
      const api = window.__TAURI__ && window.__TAURI__.window;
      const w = api && api.getCurrentWindow && api.getCurrentWindow();
      if (w && typeof w.setAlwaysOnTop === "function") w.setAlwaysOnTop(flag);
    } catch (e) {
      /* not running under Tauri */
    }
  }

  function loop(ts) {
    Avatars.draw(ctx, stageIndex(), ts);
    requestAnimationFrame(loop);
  }

  function init() {
    load();
    state.remainingMs = durationMs(state.mode);
    el.focusMins.value = state.focusMins;
    el.breakMins.value = state.breakMins;

    el.startPause.addEventListener("click", toggle);
    el.reset.addEventListener("click", resetPhase);
    el.skip.addEventListener("click", skip);
    el.canvas.addEventListener("click", pet);

    const winAction = (method) => {
      try {
        const api = window.__TAURI__ && window.__TAURI__.window;
        const w = api && api.getCurrentWindow && api.getCurrentWindow();
        if (w && typeof w[method] === "function") w[method]();
      } catch (e) {
        /* not running under Tauri */
      }
    };
    const winMin = document.getElementById("winMin");
    const winClose = document.getElementById("winClose");
    if (winMin) winMin.addEventListener("click", () => winAction("minimize"));
    if (winClose) winClose.addEventListener("click", () => winAction("close"));

    el.settingsToggle.addEventListener("click", () => {
      el.settingsPanel.hidden = !el.settingsPanel.hidden;
    });

    const alwaysOnTop = document.getElementById("alwaysOnTop");
    if (alwaysOnTop) {
      alwaysOnTop.checked = state.alwaysOnTop;
      alwaysOnTop.addEventListener("change", () => {
        state.alwaysOnTop = alwaysOnTop.checked;
        save();
        applyAlwaysOnTop(state.alwaysOnTop);
      });
    }
    applyAlwaysOnTop(state.alwaysOnTop);

    el.focusMins.addEventListener("change", () => {
      let v = parseInt(el.focusMins.value, 10);
      if (!Number.isFinite(v)) v = 25;
      v = Math.min(120, Math.max(1, v));
      el.focusMins.value = v;
      state.focusMins = v;
      save();
      if (!state.running && state.mode === "focus") state.remainingMs = durationMs("focus");
      render();
    });

    el.breakMins.addEventListener("change", () => {
      let v = parseInt(el.breakMins.value, 10);
      if (!Number.isFinite(v)) v = 5;
      v = Math.min(60, Math.max(1, v));
      el.breakMins.value = v;
      state.breakMins = v;
      save();
      if (!state.running && state.mode === "break") state.remainingMs = durationMs("break");
      render();
    });

    el.resetProgress.addEventListener("click", () => {
      state.focusSessions = 0;
      state.sparks = 0;
      save();
      resetPhase();
      el.settingsPanel.hidden = true;
      render();
    });

    render();
    requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
