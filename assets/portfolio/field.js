// A rotating, rippled annulus of samples. Each vertex belongs to one strand.
// The surface folds periodically, keeping the central opening free for type.
(() => {
  const canvas = document.querySelector("#field");
  const button = document.querySelector("#motion");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  const vertex = `
    precision highp float;
    attribute vec4 a;
    uniform float time, pixel, aspect;
    varying vec3 light;
    void main() {
      float t = time * 0.16;
      float u = a.x + t*.38;
      float v = a.y;
      float fold = u*3.0 + v*2.4 - t;
      float twist = u*2.0 - v*1.45 + t*.72;
      float loose = a.z * a.z;
      float ripple = .055*sin(fold*2.0 + v + .33*t) + .04*cos(u*7.0 - v*1.1 - t);
      float radius = 1.0 + v*.275 + .115*sin(fold) + .105*cos(twist) + ripple
                   + loose*.29 + a.w*.009;
      float z = .47*sin(2.0*u + v*3.0 + t*.36) + .22*sin(fold) + .28*v;
      float perspective = 1.0/(1.0 - .18*z);
      float compact = 1.0 - smoothstep(.52,1.56,aspect);
      float x = cos(u)*radius*.848;
      float y = sin(u)*radius*.935 + .245*x + .09*sin(twist);
      x *= mix(1.0, 1.66, compact);
      x *= min(1.,2.25/aspect);
      vec2 p = vec2(x,y)*perspective;
      gl_Position = vec4(p,0.,1.);
      float band = .5 + .5*cos(5.0*u + 3.5*v -t);
      float flash = pow(.5+.5*sin(9.*u - t*3. + v*4.),6.);
      float focus = smoothstep(.0,.69,abs(z-.12));
      float bright = pow(.5+.5*a.w,4.);
      float size = (1.38 + 1.85*bright + .54*band + 1.4*loose)*perspective;
      gl_PointSize = max(1.,pixel*(size + 4.5*focus));
      vec3 blue = vec3(.065,.32,1.);
      vec3 cyan = vec3(.15,.82,1.);
      vec3 violet = vec3(.49,.23,1.);
      vec3 color = mix(blue,cyan,smoothstep(-.24,.95,cos(u*2.0+v*1.4-.6*t)));
      color = mix(color,violet,smoothstep(.19,1.,sin(u*3.-.6*t+v)));
      float energy = (.16 + bright*.85 + .17*flash + .14*band)
                   * (1.0-.88*focus) * (1.0-.84*loose) * (.87+.22*z);
      light = color * energy;
    }`;
  const fragment = `
    precision mediump float;
    varying vec3 light;
    void main() {
      vec2 q = 2.0*gl_PointCoord - 1.0;
      float d = dot(q,q);
      gl_FragColor = vec4(light*(exp(-4.5*d)+.12*max(0.,1.-d)),1.);
    }`;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return;
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const attr = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const time = gl.getUniformLocation(program, "time");
  const density = gl.getUniformLocation(program, "pixel");
  const aspect = gl.getUniformLocation(program, "aspect");
  let count = 0,
    elapsed = 0,
    last = 0,
    raf = 0,
    visible = false,
    lost = false;
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let paused = reduced.matches;
  function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, elapsed);
    gl.drawArrays(gl.POINTS, 0, count);
  }
  function uploadPoints(rows, steps) {
    // Viewport changes within a breakpoint only affect the shader uniforms.
    if (count === rows * steps) return;
    count = rows * steps;
    const points = new Float32Array(count * 4);
    let seed = 2607;
    const random = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / steps);
      points[4 * i] = (Math.PI * 2 * ((i % steps) + 0.28 * random() + row * 0.618)) / steps;
      points[4 * i + 1] = (2 * row) / rows - 1;
      points[4 * i + 2] = Math.pow(random(), 5);
      points[4 * i + 3] = random() * 2 - 1;
    }
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || lost || gl.isContextLost()) return;
    const scale = Math.min(devicePixelRatio, 2, 2350 / w);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    if (w < 700) uploadPoints(108, 760);
    else uploadPoints(176, 1320);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(density, scale * Math.max(0.75, Math.min(1.45, w / 1400)));
    gl.uniform1f(aspect, w / h);
    draw();
    canvas.classList.add("ready");
    button.hidden = false;
  }
  function tick(now) {
    if (now - last >= 32) {
      elapsed += Math.min((now - last) * 0.001, 0.07);
      last = now;
      draw();
    }
    raf = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(raf);
    button.classList.toggle("paused", paused);
    button.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    if (!paused && !lost && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  button.addEventListener("click", () => {
    paused = !paused;
    update();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    update();
  });
  document.addEventListener("visibilitychange", update);
  canvas.addEventListener("webglcontextlost", () => {
    lost = true;
    visible = false;
    update();
    canvas.classList.remove("ready");
    button.hidden = true;
  });
})();
