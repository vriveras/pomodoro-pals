// avatars.js — Canvas pixel-art pals with 4 evolution stages.
// Exposes window.Avatars = { STAGES, count, draw(ctx, stageIndex, t) }.
(function () {
  "use strict";

  const GRID = 16; // logical pixels per side
  const CELL = 8;  // device px per logical pixel (128 / 16)

  const C = {
    shell: "#f4e7cb",
    shellHi: "#fffaf0",
    speckle: "#cda86a",
    eggLine: "#d9b382",
    body: "#7cc478",
    bodyDk: "#57a157",
    belly: "#bce9ac",
    eye: "#27332b",
    eyeHi: "#ffffff",
    cheek: "#f0a088",
    leaf: "#8fd673",
    stem: "#5fa05f",
    wing: "#cdeeff",
    wingDk: "#a6ddf6",
    spark: "#fff2a6",
    sparkHi: "#ffffff",
  };

  function px(ctx, gx, gy, color) {
    ctx.fillStyle = color;
    ctx.fillRect(gx * CELL, gy * CELL, CELL, CELL);
  }

  function ellipse(ctx, cx, cy, rx, ry, color) {
    ctx.fillStyle = color;
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const dx = (gx - cx) / rx;
        const dy = (gy - cy) / ry;
        if (dx * dx + dy * dy <= 1) {
          ctx.fillRect(gx * CELL, gy * CELL, CELL, CELL);
        }
      }
    }
  }

  function sparkle(ctx, gx, gy, color) {
    px(ctx, gx, gy, color);
    px(ctx, gx - 1, gy, color);
    px(ctx, gx + 1, gy, color);
    px(ctx, gx, gy - 1, color);
    px(ctx, gx, gy + 1, color);
  }

  function drawEgg(ctx) {
    ellipse(ctx, 7.5, 8.5, 4.2, 5.4, C.eggLine);
    ellipse(ctx, 7.5, 8.5, 3.6, 4.8, C.shell);
    px(ctx, 6, 6, C.speckle);
    px(ctx, 9, 8, C.speckle);
    px(ctx, 7, 11, C.speckle);
    px(ctx, 10, 11, C.speckle);
    px(ctx, 5, 9, C.speckle);
    px(ctx, 6, 5, C.shellHi);
  }

  function drawBlobling(ctx) {
    ellipse(ctx, 7.5, 9, 5, 4.6, C.bodyDk);
    ellipse(ctx, 7.5, 8.8, 4.5, 4.2, C.body);
    ellipse(ctx, 7.5, 10, 3, 2.4, C.belly);
    px(ctx, 5, 8, C.eye);
    px(ctx, 5, 9, C.eye);
    px(ctx, 10, 8, C.eye);
    px(ctx, 10, 9, C.eye);
    px(ctx, 6, 8, C.eyeHi);
    px(ctx, 11, 8, C.eyeHi);
    px(ctx, 7, 11, C.eye);
    px(ctx, 8, 11, C.eye);
  }

  function drawSproutling(ctx) {
    px(ctx, 7, 2, C.stem);
    px(ctx, 7, 3, C.stem);
    px(ctx, 8, 2, C.stem);
    px(ctx, 8, 3, C.stem);
    px(ctx, 5, 1, C.leaf);
    px(ctx, 6, 1, C.leaf);
    px(ctx, 6, 2, C.leaf);
    px(ctx, 9, 1, C.leaf);
    px(ctx, 10, 1, C.leaf);
    px(ctx, 9, 2, C.leaf);
    ellipse(ctx, 7.5, 9.5, 5.6, 5, C.bodyDk);
    ellipse(ctx, 7.5, 9.3, 5.1, 4.6, C.body);
    ellipse(ctx, 7.5, 10.4, 3.4, 2.8, C.belly);
    px(ctx, 5, 8, C.eye);
    px(ctx, 5, 9, C.eye);
    px(ctx, 10, 8, C.eye);
    px(ctx, 10, 9, C.eye);
    px(ctx, 6, 8, C.eyeHi);
    px(ctx, 11, 8, C.eyeHi);
    px(ctx, 4, 10, C.cheek);
    px(ctx, 11, 10, C.cheek);
    px(ctx, 6, 11, C.eye);
    px(ctx, 7, 12, C.eye);
    px(ctx, 8, 12, C.eye);
    px(ctx, 9, 11, C.eye);
  }

  function drawLumewing(ctx) {
    sparkle(ctx, 2, 3, C.spark);
    sparkle(ctx, 13, 4, C.spark);
    px(ctx, 3, 11, C.sparkHi);
    px(ctx, 12, 12, C.sparkHi);
    px(ctx, 1, 8, C.wingDk);
    px(ctx, 2, 7, C.wing);
    px(ctx, 2, 8, C.wing);
    px(ctx, 2, 9, C.wing);
    px(ctx, 3, 8, C.wing);
    px(ctx, 14, 8, C.wingDk);
    px(ctx, 13, 7, C.wing);
    px(ctx, 13, 8, C.wing);
    px(ctx, 13, 9, C.wing);
    px(ctx, 12, 8, C.wing);
    px(ctx, 7, 2, C.stem);
    px(ctx, 8, 2, C.stem);
    px(ctx, 6, 1, C.leaf);
    px(ctx, 9, 1, C.leaf);
    px(ctx, 7, 1, C.leaf);
    px(ctx, 8, 1, C.leaf);
    ellipse(ctx, 7.5, 9.5, 5.6, 5, C.bodyDk);
    ellipse(ctx, 7.5, 9.3, 5.1, 4.6, C.body);
    ellipse(ctx, 7.5, 10.4, 3.4, 2.8, C.belly);
    px(ctx, 5, 8, C.eye);
    px(ctx, 5, 9, C.eye);
    px(ctx, 10, 8, C.eye);
    px(ctx, 10, 9, C.eye);
    px(ctx, 6, 8, C.eyeHi);
    px(ctx, 11, 8, C.eyeHi);
    px(ctx, 4, 10, C.cheek);
    px(ctx, 11, 10, C.cheek);
    px(ctx, 6, 12, C.eye);
    px(ctx, 7, 12, C.eye);
    px(ctx, 8, 12, C.eye);
    px(ctx, 9, 12, C.eye);
    px(ctx, 6, 11, C.eye);
    px(ctx, 9, 11, C.eye);
    px(ctx, 7, 0, C.spark);
    px(ctx, 8, 0, C.spark);
  }

  const DRAWERS = [drawEgg, drawBlobling, drawSproutling, drawLumewing];

  const STAGES = [
    { name: "Egg" },
    { name: "Blobling" },
    { name: "Sproutling" },
    { name: "Lumewing" },
  ];

  function draw(ctx, stageIndex, t) {
    const i = Math.max(0, Math.min(STAGES.length - 1, stageIndex | 0));
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, GRID * CELL, GRID * CELL);
    const bob = Math.round(Math.sin((t || 0) / 420) * 3);
    ctx.save();
    ctx.translate(0, bob);
    DRAWERS[i](ctx);
    ctx.restore();
  }

  window.Avatars = { STAGES: STAGES, count: STAGES.length, draw: draw };
})();
