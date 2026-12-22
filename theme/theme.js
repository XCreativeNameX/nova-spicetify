// The swirling galaxy behind Spotify: Andromeda (M31), tipped towards you so its rings show (it is really seen at 77 degrees, here 56).
// Look: Hubble's 2025 mosaic of over 600 pictures (NASA, ESA, B. Williams, Z. Chen, L. C. Johnson, J. DePasquale).
// Motion, all distances in kiloparsecs, from:
//   speed at each distance, southwest side approaching ... Chemin, Carignan & Foster 2009 (arXiv:0909.3846), Corbelli+ 2010 (0912.4133)
//   old stars lag the gas and weave in and out ........... Quirk+ 2019 (1811.07037), Dorman+ 2015 (1502.03820)
//   disk size and thickness .............................. Dalcanton+ 2023 (2304.08613)
//   ring at 10-11 that stays put, arms not a fixed wave .. Lewis+ 2015 (1504.03338), Tenjes+ 2017 (1701.05815)
//   centre: round part, turning bar and inner speeds ..... Blana Diaz+ 2017, 2018 (1612.02319, 1808.07494)
// Estimated, not measured: exact orbit shapes in the centre, up and down speed, thickness of the young stars, how bright each kind looks.
(() => {
  const MYR = 3, LOOP = 3600, STEP = 2 * Math.PI / LOOP; // million years per second; every motion fits LOOP seconds, so it never jumps
  const LIFE = LOOP / 432;                               // clumps of gas last about 25 million years (Tenjes+ 2017)
  // seen from above, how much brighter or darker each spot is than its surroundings; the part Hubble did not cover repeats the other side
  const MAP = "data:image/webp;base64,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", EDGE = 16.84;
  // gas speed in km/s at 0, 1, 2 ... kpc: Blana Diaz+ 2017 up to 2, then Chemin+ 2009
  const SPEED = [0, 215, 240, 239, 214, 203, 230, 237, 244, 253, 260, 267, 265, 265, 259, 259, 266, 269, 261, 252, 245, 242, 237, 233, 229, 227, 227, 230, 230, 229, 229];
  const speed = r => { const i = Math.min(Math.floor(r), 29), f = Math.min(r - i, 1); return SPEED[i] * (1 - f) + SPEED[i + 1] * f; };
  const laps = kms => Math.round(kms * .0010227 * MYR / STEP); // km/s per kpc to whole laps in LOOP
  document.getElementById("nova-galaxy")?.remove();
  const canvas = Object.assign(document.createElement("canvas"), { id: "nova-galaxy" });
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
  if (!gl) return; // no graphics card support: the theme is plain black
  document.body.prepend(canvas);

  const view = window.novaView || { middle: ".6, .46", zoom: .0428 }; // the wallpaper sets its own
  const shared = `#version 300 es
  precision highp float;
  uniform vec2 size; uniform float time, speed[31];
  uniform sampler2D map;
  const float STEP = ${STEP}, TURN = .42, TIP = ${56 * Math.PI / 180};
  const vec2 MID = vec2(${view.middle});
  float kpc() { return max(size.x * .66, size.y) * ${view.zoom}; } // pixels per kiloparsec
  float omega(float r) { int i = int(min(r, 29.)); return mix(speed[i], speed[i + 1], min(r - float(i), 1.)) / max(r, .5) * ${.0010227 * MYR}; }
  float still(float r, float th) { return textureLod(map, .5 + .5 * r / ${EDGE} * vec2(cos(th), sin(th)), 0.).r * 2.55; }
  // the pattern stays, its clumps ride along with the gas while they last: two sets, one fading in as the other fades out
  float spot(float r, float th) {
    float p = fract(time / ${LIFE}), q = fract(p + .5), w = omega(max(r, 3.)) * ${LIFE};
    return mix(still(r, th + w * (q - .5)), still(r, th + w * (p - .5)), 1. - abs(2. * p - 1.));
  }
  float disk(float r) { return exp(-r / 5.5) + .42 * exp(-pow((r - 11.) / 1.7, 2.)); }
  vec2 place(vec3 p) { // y counts down the picture, z is height above the disk
    vec2 q = vec2(p.x, p.y * cos(TIP) - p.z * sin(TIP));
    return MID * size + kpc() * vec2(q.x * cos(TURN) + q.y * sin(TURN), q.y * cos(TURN) - q.x * sin(TURN));
  }`;

  // the glow of all the stars too small to see one by one; dust lanes stay dark
  const haze = program(`#version 300 es
  void main() { gl_Position = vec4(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1, 0, 1); }`, `${shared}
  out vec4 c;
  void main() {
    vec2 d = (vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) - MID * size) / kpc();
    d = vec2(d.x * cos(TURN) - d.y * sin(TURN), d.x * sin(TURN) + d.y * cos(TURN));
    float r = length(vec2(d.x, d.y / cos(TIP))), th = atan(d.y / cos(TIP), d.x), b = length(vec2(d.x, d.y / .8)); // the centre is a thick ball
    float glow = disk(r) * pow(spot(r, th), 2.6) * smoothstep(${EDGE * 1.02}, ${EDGE * .7}, r);
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5);
    c = vec4(vec3(1. - exp(-.38 * pow(glow, .75) - 2.6 * exp(-b / .55) - .55 * exp(-b / 2.)) + (grain - .5) / 128.), 1);
  }`);

  // single stars, each a dot or a short trail along its own orbit
  const stars = program(`${shared}
  layout(location = 0) in vec4 orbit; // distance, start angle, laps, weave
  layout(location = 1) in vec4 wave;  // laps of the weave (or lives), its start, height, tilt (or narrowness)
  layout(location = 2) in vec4 look;  // kind, chance, trail in seconds, width
  out float shade;
  float at(vec4 o, float t) { return o.y + mod(t * o.z, ${LOOP}.) * STEP; }
  vec3 where(float t) {
    int kind = int(look.x);
    float th = at(orbit, t);
    if (kind == 1) { // young: born in the ring and arms, rides with the gas, drifts a little, fades
      float age = fract(t * wave.x / ${LOOP}. + wave.y);
      float a = orbit.y + orbit.z * STEP * (age - .3) * ${LOOP}. / wave.x, r = orbit.x + orbit.w * age;
      return vec3(r * vec2(cos(a), sin(a)), wave.z);
    }
    if (kind == 3) { // bar: long loops in a frame that turns with the bar
      vec2 p = orbit.x * vec2(cos(th), wave.w * sin(th));
      float bar = -.955 - mod(t * ${laps(40)}., ${LOOP}.) * STEP;
      return vec3(p.x * cos(bar) - p.y * sin(bar), p.x * sin(bar) + p.y * cos(bar), wave.z * cos(2. * th + wave.y));
    }
    float w = at(vec4(0, wave.y, wave.x, 0), t), r = orbit.x * (1. + orbit.w * cos(w));
    th += 1.414 * orbit.w * sin(w); // in and out also means ahead and behind
    vec2 p = r * vec2(cos(th), sin(th));
    if (kind == 0) return vec3(p, wave.z * cos(2. * w + orbit.y * 7.));
    float node = look.y * 6.283; // round centre: every orbit has its own tilt
    p.y *= cos(wave.w);
    return vec3(p.x * cos(node) - p.y * sin(node), p.x * sin(node) + p.y * cos(node), r * sin(th) * sin(wave.w));
  }
  void main() {
    int kind = int(look.x);
    float along = float(gl_VertexID / 2), side = float(gl_VertexID % 2) * 2. - 1., wide = look.w * max(size.x * .5625, size.y) / 1080.; // same look on any screen
    float bright = .3 + .7 * pow(look.y, 3.);
    vec2 p, way = vec2(1, 0);
    if (kind == 4) p = orbit.xy * size - along * way * wide; // stars of our own galaxy in front: they do not turn
    else {
      vec3 now = where(time);
      float back = kind == 1 ? min(look.z, fract(time * wave.x / ${LOOP}. + wave.y) * ${LOOP}. * .99 / wave.x) : look.z; // no trail from before it was born
      vec2 head = place(now), tail = place(where(time - back));
      way = head - tail; way = length(way) > .001 ? normalize(way) : vec2(1, 0);
      p = mix(head, tail - way * wide, along);
      float r = length(now.xy), dust = spot(r, atan(now.y, now.x));
      if (kind == 0) bright *= .62 * smoothstep(.45, 1.05, dust);
      if (kind == 1) { float age = fract(time * wave.x / ${LOOP}. + wave.y); bright = (bright + .25) * smoothstep(0., .15, age) * smoothstep(1., .5, age); }
      if (kind == 2 || kind == 3) bright *= .8;
    }
    shade = bright * (.88 + .12 * sin(mod(time * floor(600. + 1500. * fract(look.y * 57.)), ${LOOP}.) * STEP + look.y * 400.)) * (1. - .6 * along);
    vec2 e = p + vec2(-way.y, way.x) * side * .5 * wide;
    gl_Position = vec4(e.x / size.x * 2. - 1., 1. - e.y / size.y * 2., 0, 1);
  }`, `#version 300 es
  precision mediump float; in float shade; out vec4 c;
  void main() { c = vec4(vec3(shade), 1); }`);

  const rand = Math.random, expo = () => -Math.log(1 - rand()), weave = s => Math.min(s * Math.sqrt(2 * expo()), .6);
  const trail = () => rand() < .5 ? .02 : .04 + .09 * expo(), width = () => .9 + 1.7 * rand() ** 6;
  function makeStars(light) { // light(r, angle): how much of the ring and arms is there
    const all = [];
    const add = (...star) => all.push(...star);
    for (let i = 0; i < 42000; i++) { // old disk stars: half lag the gas by 50 km/s, half by 63; weaving alone already causes 22 and 37 of that
      let r; do r = 5.5 * (expo() + expo()); while (r > 27);
      const old = i % 2, v = speed(r), scatter = (old ? 90 : 60) * (r < 10 ? 1.5 - r / 20 : 1);
      add(r, rand() * 6.283, -laps(Math.max(v - (old ? 26 : 28), 20) / Math.max(r, .3)), weave(scatter / (1.414 * Math.max(v, 100))),
        laps(1.414 * v / Math.max(r, .3)), rand() * 6.283, Math.min(.77 * expo(), 3) * Math.min(r / 3, 1), 0, 0, rand(), trail(), width());
    }
    for (let n = 0; n < 38000;) { // young stars, only where the ring and arms are
      const r = EDGE * Math.sqrt(rand()), th = rand() * 6.283;
      if (rand() * 1.1 > light(r, th)) continue;
      n++;
      add(r, th, -laps(speed(r) / Math.max(r, .5)), (rand() + rand() + rand() - 1.5) * 2, Math.round(LOOP * MYR / (20 + 60 * rand())), rand(),
        (rand() - .5) * .2, 0, 1, rand(), trail(), width() * 1.1);
    }
    for (let i = 0; i < 9500; i++) { // round part of the centre, 38%: mostly turning our way, more so further out
      let q, r; do { q = Math.sqrt(rand()); r = .22 * q / (1 - q); } while (r > 5);
      const ahead = rand() < .65 + .04 * r, tilt = Math.acos(rand());
      add(r, rand() * 6.283, laps(speed(r) / Math.max(r, .15)) * (ahead ? -1 : 1), rand() * .6, laps(1.414 * speed(r) / Math.max(r, .15)),
        rand() * 6.283, 0, tilt, 2, rand(), trail() * .5, .8 + rand() * .5);
    }
    for (let i = 0; i < 18000; i++) { // bar, 62%, and its thin ends out to 4
      const thin = i % 7 === 0, r = thin ? 3 + rand() : Math.min(3.2, .78 * (expo() + expo()) + .05), turn = speed(r) / Math.max(r, .15) * .6 - 40;
      add(r, rand() * 6.283, -laps(Math.max(turn, 8)), 0, 0, rand() * 6.283, thin ? .1 : .25 * r * rand(), thin ? .35 : .7 - .3 * Math.min(r / 3.2, 1) + rand() * .15,
        3, rand(), trail() * .6, .8 + rand() * .6);
    }
    for (let i = 0; i < 1400; i++) add(rand(), rand(), 0, 0, 0, 0, 0, 0, 4, rand(), 0, .8 + 1.4 * rand() ** 8);
    return new Float32Array(all);
  }
  let count = 0;
  const array = gl.createVertexArray(), none = gl.createVertexArray();
  function load(picture) {
    const page = Object.assign(document.createElement("canvas"), { width: picture.width, height: picture.height }).getContext("2d");
    page.drawImage(picture, 0, 0);
    const { data, width, height } = page.getImageData(0, 0, picture.width, picture.height);
    const light = (r, th) => {
      const x = Math.floor((.5 + .5 * r / EDGE * Math.cos(th)) * (width - 1)), y = Math.floor((.5 + .5 * r / EDGE * Math.sin(th)) * (height - 1));
      return (.35 * Math.exp(-r / 5.5) + .5 * Math.exp(-(((r - 11) / 1.7) ** 2))) * (data[(y * width + x) * 4] / 100) ** 3;
    };
    const all = makeStars(light);
    count = all.length / 12;
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, all, gl.STATIC_DRAW);
    for (const slot of [0, 1, 2]) {
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, 4, gl.FLOAT, false, 48, slot * 16);
      gl.vertexAttribDivisor(slot, 1);
    }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    requestAnimationFrame(tick);
  }
  const picture = new Image();
  picture.onload = () => load(picture);
  picture.src = MAP;

  function program(...sources) {
    const made = gl.createProgram();
    sources.forEach((source, i) => {
      const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(made, shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error("Nova:", gl.getShaderInfoLog(shader));
    });
    gl.linkProgram(made);
    return made;
  }
  function use(made, time) {
    gl.useProgram(made);
    gl.uniform1f(gl.getUniformLocation(made, "time"), time);
    gl.uniform1fv(gl.getUniformLocation(made, "speed"), SPEED);
    gl.uniform2f(gl.getUniformLocation(made, "size"), canvas.width, canvas.height);
  }
  function draw(time) {
    const w = Math.round(innerWidth * devicePixelRatio), h = Math.round(innerHeight * devicePixelRatio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(none);
    use(haze, time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); // stars add their light to the glow
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.bindVertexArray(array);
    use(stars, time);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let time = 0, last = 0;
  function tick(now) {
    if (!canvas.isConnected) return;
    requestAnimationFrame(tick); // the browser stops calling this while Spotify is covered or minimised
    if (now - last < 1000 / 60 - 4) return;
    if (!calm.matches) time = (time + Math.min(now - last, 100) / 1000) % LOOP;
    last = now;
    draw(time);
  }
})();
