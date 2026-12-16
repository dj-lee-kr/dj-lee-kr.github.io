// The feature layer uses the native 1254 x 1254 coordinates of glossy_face.png.
// All textures are drawn in the browser. Nothing is written back to the portrait.
(() => {
  "use strict";

  const head = document.querySelector("#face");
  if (!head) return;
  const photo = document.querySelector("#portrait");
  const screen = head.querySelector("canvas");
  const ctx = screen.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
  function smooth(a, b, t) {
    const u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  }
  function surface(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c.getContext("2d");
  }
  function stops(g, colors) {
    for (const [p, c] of colors) g.addColorStop(p, c);
    return g;
  }
  function oval(c, x, y, rx, ry, fill, rotation = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, 2 * Math.PI);
    c.fillStyle = fill;
    c.fill();
  }

  // Each row records x, top lash, lower waterline. The two eyes have
  // different curves and limits because the portrait is in three-quarter view.
  const eyes = [
    {
      cx: 634,
      cy: 658.5,
      rx: 27.6,
      ry: 27.8,
      travel: 26,
      contour: [
        [578, 670, 670],
        [584, 666.8, 670],
        [590, 662.4, 672.4],
        [598, 656.9, 675.7],
        [606, 652.7, 678.2],
        [616, 649.3, 679.7],
        [626, 646.8, 680.1],
        [636, 645.1, 680.1],
        [646, 644.6, 679.4],
        [656, 645.5, 677.5],
        [666, 648.0, 675.3],
        [676, 651.6, 673.8],
        [685, 656.0, 672.8],
        [694, 663, 672.2],
        [701, 672.4, 672.4],
      ],
      sclera: [
        [0, "#966360"],
        [0.13, "#c7b0ae"],
        [0.38, "#ded6d9"],
        [0.62, "#ded7dd"],
        [0.79, "#d0b5b8"],
        [0.89, "#bb7777"],
        [1, "#883e3c"],
      ],
    },
    {
      cx: 881.2,
      cy: 645.2,
      rx: 26,
      ry: 28.3,
      travel: 20.7,
      contour: [
        [839, 666, 666],
        [841, 659.3, 665.8],
        [845, 652, 665.4],
        [850, 646.5, 665.6],
        [857, 641.2, 666.0],
        [865, 636.3, 666.5],
        [874, 633, 666.6],
        [884, 631.0, 666.2],
        [893, 630.7, 665.1],
        [902, 631.4, 663.3],
        [912, 633.6, 661.2],
        [921, 636.9, 658.9],
        [929, 641.7, 655.3],
        [935, 647, 652],
        [938, 651.5, 651.5],
      ],
      sclera: [
        [0, "#6e3c37"],
        [0.12, "#b47572"],
        [0.26, "#c9abae"],
        [0.56, "#d2c6cc"],
        [0.76, "#cbbdc2"],
        [0.91, "#b46b68"],
        [1, "#78403b"],
      ],
    },
  ];

  // Paint a limbal ring, radial brown fibres, pupil and corneal reflections.
  // The iris turns within the eyelids; the catchlights move a little less.
  function makeIris() {
    const c = surface(128, 128);
    c.translate(64, 64);
    c.scale(2, 2);
    const brown = stops(c.createRadialGradient(1, 6, 4, 0, 0, 28), [
      [0, "#20161a"],
      [0.34, "#3a2421"],
      [0.73, "#59382c"],
      [0.89, "#422825"],
      [1, "#251c20"],
    ]);
    oval(c, 0, 0, 27.6, 27.6, brown);
    for (let i = 0; i < 159; i++) {
      const a = i * 2.39996;
      const radius = 20 + 6 * Math.cos(i * 4.17);
      c.strokeStyle = i % 2 ? "#ffce8b10" : "#120b0f2a";
      c.lineWidth = 0.55;
      c.beginPath();
      c.moveTo(10 * Math.cos(a), 10 * Math.sin(a));
      c.lineTo(radius * Math.cos(a + 0.02), radius * Math.sin(a + 0.02));
      c.stroke();
    }
    oval(
      c,
      0,
      0,
      27.7,
      27.7,
      stops(c.createLinearGradient(0, -18, 0, 24), [
        [0, "#100f19ef"],
        [0.6, "#1a151d73"],
        [1, "#dd957831"],
      ])
    );
    oval(c, 0, -0.6, 9.55, 9.7, "#181319");
    oval(
      c,
      -2,
      0,
      26,
      26,
      stops(c.createLinearGradient(-22, 0, 24, 0), [
        [0, "#e9e3ff10"],
        [0.6, "#a8a7d401"],
        [1, "#f6dbe211"],
      ])
    );
    return c.canvas;
  }
  const iris = makeIris();

  // Sample the lash guides once. Closing an eye moves mainly its upper lid.
  function prepareEye(eye) {
    const rows = eye.contour;
    eye.left = rows[0][0];
    eye.right = rows[rows.length - 1][0];
    eye.white = stops(ctx.createLinearGradient(eye.left, 0, eye.right, 0), eye.sclera);
    eye.lines = [];
    for (let j = 1; j < rows.length; j++) {
      const a = rows[j - 1],
        b = rows[j];
      for (let x = a[0]; x < b[0]; x++) {
        const t = (x + 0.5 - a[0]) / (b[0] - a[0]);
        const top = a[1] + (b[1] - a[1]) * t;
        const bottom = a[2] + (b[2] - a[2]) * t;
        eye.lines.push({ x, top, bottom });
      }
    }
  }

  function drawEye(eye, gx, gy, close) {
    const { cx, cy, rx, ry, travel, lines } = eye;
    const up = new Path2D(),
      opening = new Path2D();
    up.moveTo(eye.left, lines[0].top);
    opening.moveTo(eye.left, lines[0].top);
    for (const { x, top, bottom } of lines) {
      const edge = top + (bottom - top) * close;
      up.lineTo(x + 0.5, edge);
      opening.lineTo(x + 0.5, edge);
      if (close > 0.005) {
        // Grow the lid from the original skin texture, keeping the lash line sharp.
        const y = Math.floor(top) - 32;
        const shift = edge - top;
        const end = Math.ceil(edge + 1);
        const fold = end - 11;
        ctx.drawImage(photo, x, y, 1, fold - shift - y, x, y, 1, fold - y);
        ctx.drawImage(photo, x, fold - shift, 1, 11, x, fold, 1, 11);
      }
    }
    for (let j = lines.length - 1; j >= 0; j--) {
      const { x, bottom } = lines[j];
      opening.lineTo(x + 0.5, bottom);
    }
    opening.closePath();
    if (close < 0.995) {
      ctx.save();
      ctx.clip(opening);
      ctx.fillStyle = eye.white;
      ctx.fillRect(eye.left, 615, 132, 76);
      const ix = cx + gx * travel * (gx < 0 ? 0.9 : 1),
        iy = cy + gy * (gy > 0 ? 11.5 : 9.5) - gx * 1.1;
      const w = rx * (1 - 0.12 * gx * gx),
        h = ry * (1 - 0.065 * gy * gy);
      ctx.drawImage(iris, ix - w * 1.15, iy - h * 1.15, w * 2.3, h * 2.3);
      for (const [width, opacity] of [
        [26, 0.025],
        [22, 0.03],
        [18, 0.04],
        [15, 0.05],
        [13, 0.06],
        [11, 0.07],
        [9, 0.09],
        [7, 0.12],
        [5, 0.14],
        [3, 0.18],
        [2, 0.2],
      ]) {
        ctx.lineWidth = width;
        ctx.strokeStyle = "rgba(42,18,23," + opacity + ")";
        ctx.stroke(up);
      }
      const hx = ix - 10 - gx * 3,
        hy = iy - 2.4 - gy * 2;
      oval(ctx, hx, hy, 3.3, 2.05, "#fcfaff", -0.38);
      oval(ctx, ix + 7, iy - 3.8, 0.9, 1.2, "#fffaff90");
      oval(ctx, ix - 14, iy + 18, 0.92, 1.5, "#fff5efa3", -0.4);
      ctx.restore();
    }
    ctx.lineWidth = 1 + close * 1.2;
    ctx.strokeStyle = "rgba(66,31,27," + (0.36 + close * 0.35) + ")";
    ctx.stroke(up);
  }
  // Draw only the mouth and inner brows into a small set of reusable poses.
  // The mouth corners travel in an arc around the centre of the lips.
  function pose(x0, y0, width, height, amount, profile) {
    const c = surface(width, height);
    for (let i = 0; i < width; i++) {
      const { x, dy, scale = 1 } = profile(x0 + i + 0.5, amount);
      c.drawImage(photo, x - 0.5, y0 + height / 2 - (height / 2 + dy) / scale, 1, height / scale, i, 0, 1, height);
    }
    c.globalCompositeOperation = "destination-in";
    c.translate(width / 2, height / 2);
    c.scale(width / 2, height / 2);
    c.fillStyle = stops(c.createRadialGradient(0, 0, 0.63, 0, 0, 0.99), [
      [0, "#000"],
      [1, "transparent"],
    ]);
    c.fillRect(-1, -1, 2, 2);
    return { surface: c.canvas, x: x0, y: y0 };
  }
  function lips(x, smile) {
    // Keep the original lip width and volume, raising just the two corners.
    const distance = Math.abs(x - 779);
    const corner = smooth(18, 102, distance) * (1 - smooth(102, 151, distance));
    return { x, dy: -8.5 * smile * corner };
  }
  const poses = new Map();
  function getPose(key) {
    if (!poses.has(key)) {
      const amount = key / 10;
      const brow = (inner, outer) => (x, a) => {
        const u = clamp((x - inner) / (outer - inner));
        const dy = -a * (1 + 2 * Math.sin(Math.PI * u));
        return { x, dy };
      };
      poses.set(key, [
        pose(606, 838, 356, 168, amount, lips),
        pose(526, 516, 232, 104, amount, brow(713, 563)),
        pose(806, 504, 157, 106, amount, brow(830, 941)),
      ]);
    }
    return poses.get(key);
  }
  function expression(amount) {
    const value = 10 * amount;
    const first = Math.trunc(value),
      fraction = value - first;
    function draw(key, alpha) {
      if (key === 0 || alpha < 0.005) return;
      ctx.globalAlpha = alpha;
      for (const patch of getPose(key)) ctx.drawImage(patch.surface, patch.x, patch.y);
      ctx.globalAlpha = 1;
    }
    draw(first, 1);
    draw(first + 1, fraction);
    if (amount > 0.04) {
      for (const [x, y, r] of [
        [550, 762, 128],
        [914, 744, 74],
      ]) {
        const glow = ctx.createRadialGradient(x, y, 2, x, y, r);
        glow.addColorStop(0, "rgba(244,99,110," + 0.085 * amount + ")");
        glow.addColorStop(1, "rgba(244,114,123,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
    }
  }
  // A resting face reads along with the page. The smile is the only other pose.
  const pointer = { x: 0, y: 0, until: 0 };
  let gx = 0,
    gy = 0,
    leanX = 0,
    leanY = 0,
    emotion = 0;
  let last = 0,
    frame = 0,
    smileUntil = 0,
    timer;
  let ready = false,
    visible = true,
    stillSmile = false;
  const ease = (value, goal, dt, speed) => {
    const next = value + (goal - value) * (1 - Math.exp(-dt * speed));
    return Math.abs(next - goal) < 0.001 ? goal : next;
  };

  function paint() {
    ctx.clearRect(400, 480, screen.width, screen.height);
    expression(emotion);
    for (const eye of eyes) drawEye(eye, gx, gy, emotion * 0.06);
    head.style.transform = `perspective(1100px) translate(${leanX * 1.15}%, ${leanY * 0.75}%) rotateZ(${leanX * 2.4}deg) rotateY(${leanX * 5}deg) rotateX(${-leanY * 4}deg)`;
  }

  // Stop requesting frames once the pose settles, including when reading long sections.
  function schedule() {
    if (ready && visible && !frame && !document.hidden && !head.hasAttribute("data-paused")) frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    clearTimeout(timer);
    if (reduced.matches) {
      gx = gy = leanX = leanY = 0;
      emotion = Number(head.dataset.expression === "smile" || stillSmile);
      paint();
      return;
    }
    const dt = clamp((now - last) / 1000, 0.001, 0.055);
    last = now;
    const rect = (head.closest(".cv-head") || head).getBoundingClientRect();
    const dx = pointer.x - rect.left - rect.width * 0.586;
    const dy = pointer.y - rect.top - rect.height * 0.519;
    const distance = Math.hypot(dx, dy);
    const scale = Math.tanh(distance / (rect.width * 0.44)) / Math.max(1, distance);
    const tracking = now < pointer.until;
    const tx = tracking ? dx * scale : Number(head.dataset.lookX || 0);
    const ty = tracking ? dy * scale : Number(head.dataset.lookY || 0);
    const near = tracking && distance < rect.width * 0.39;
    const target = Number(now < smileUntil || head.dataset.expression === "smile" || (near && head.dataset.expression !== "rest"));

    gx = ease(gx, tx, dt, 14);
    gy = ease(gy, ty, dt, 14);
    leanX = ease(leanX, tx, dt, 5);
    leanY = ease(leanY, ty, dt, 5);
    emotion = ease(emotion, target, dt, 7);
    paint();
    if (leanX !== tx || leanY !== ty || gx !== tx || gy !== ty || emotion !== target) schedule();
    else {
      const next = Math.min(...[pointer.until, smileUntil].filter((t) => t > now));
      if (Number.isFinite(next)) timer = setTimeout(schedule, next - now + 10);
    }
  }

  function track(ev) {
    if (reduced.matches || !ev.isPrimary || head.hasAttribute("data-paused")) return;
    pointer.x = ev.clientX;
    pointer.y = ev.clientY;
    pointer.until = performance.now() + (ev.pointerType === "touch" ? 550 : 3200);
    schedule();
  }
  window.addEventListener("pointermove", track, { passive: true });
  window.addEventListener("pointerdown", track, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    pointer.until = 0;
    schedule();
  });
  head.addEventListener("click", () => {
    stillSmile = !stillSmile;
    smileUntil = performance.now() + 1550;
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  new MutationObserver(schedule).observe(head, {
    attributes: true,
    attributeFilter: ["data-expression", "data-look-x", "data-look-y", "data-paused"],
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  }).observe(head);
  function init() {
    ctx.translate(-400, -480);
    eyes.forEach(prepareEye);
    ready = true;
    schedule();
  }
  if (photo.complete && photo.naturalWidth) init();
  else photo.addEventListener("load", init, { once: true });
})();
