export interface WorldController {
  setMode: (mode: "dark" | "light") => void;
  setScrollProgress: (p: number) => void;
  warp: (clientX?: number, clientY?: number, strength?: number) => void;
}

const PALETTES = {
  dark: {
    a: [0.045, 0.042, 0.039],
    b: [0.76, 0.33, 0.17],
    c: [0.92, 0.89, 0.84]
  },
  light: {
    a: [0.955, 0.938, 0.905],
    b: [0.85, 0.62, 0.48],
    c: [0.34, 0.25, 0.19]
  }
} as const;

const GLYPH_CHARS = ["অ", "আ", "ক", "ই", "খ", "জ", "ঠ", "{", "}", "λ", "#", ";", "<", ">", "|", "&"];

const VERT = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Seamless glyphLayer: zero tile-edge seams, soft radial & box feathering so glyphs never clip or fight text!
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uCamZ;
uniform vec2 uPointer;
uniform float uWarp;
uniform vec2 uWarpOrigin;
uniform float uMotes;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;
uniform sampler2D uGlyphAtlas;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float caustic(vec2 uv, float t) {
  vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    vec2 denom = vec2(sin(i.x + tt), cos(i.y + tt)) / inten;
    denom = (step(0.0, denom) * 2.0 - 1.0) * max(abs(denom), vec2(0.001));
    c += 1.0 / max(length(p / denom), 0.001);
  }
  c /= 4.0;
  c = 1.17 - pow(clamp(c, 0.0, 2.0), 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}

float rays(vec2 suv, float t) {
  vec2 d1 = suv - vec2(0.18, 1.30);
  float r = pow(max(sin(atan(d1.y, d1.x) * 9.0 + t * 0.35), 0.0), 4.0) * smoothstep(1.7, 0.2, length(d1));
  vec2 d2 = suv - vec2(0.95, 1.35);
  r += pow(max(sin(atan(d2.y, d2.x) * 7.0 - t * 0.28), 0.0), 4.0) * smoothstep(1.5, 0.25, length(d2)) * 0.6;
  return clamp(r, 0.0, 1.0);
}

vec4 moteLayer(vec2 suv, float camZ, float t, float z0, float dens, float size) {
  float rel = max(1.2, z0 - camZ * 0.45);
  float fade = clamp(3.8 / rel, 0.0, 1.0);
  vec2 g = suv * vec2(uRes.x / max(uRes.y, 1.0), 1.0) * (6.0 + z0 * 0.55) + vec2(t * 0.05, camZ * 0.28 - t * 0.03);
  vec2 id = floor(g);
  vec2 f = fract(g);
  float rnd = hash(id + z0 * 7.7);
  vec2 center = vec2(0.5) + (vec2(hash(id + 2.1), hash(id + 8.4)) - 0.5) * 0.55;
  float d = length(f - center);
  float a = smoothstep(size, 0.0, d) * step(1.0 - dens, rnd) * fade * 0.62;
  return vec4(uColC, a);
}

vec4 glyphLayer(vec2 suv, float camZ, float t, float planeZ, float density, float par) {
  float rel = planeZ - camZ * par * 0.55;
  float vis = step(1.2, rel);
  float fade = clamp(4.8 / max(rel, 1.2), 0.0, 1.0) * step(rel, 30.0);
  vec2 world = suv + (uPointer - 0.5) * rel * 0.011;
  world += vec2(t * 0.009, -t * 0.007) * (0.4 + planeZ * 0.05);
  vec2 g = world * (2.1 + planeZ * 0.36) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 id = floor(g);
  vec2 f = fract(g);
  float rnd = hash(id + planeZ * 13.1);
  vec2 jitter = (vec2(hash(id + 3.7), hash(id + 9.2)) - 0.5) * 0.22;
  vec2 local = f - 0.5 - jitter;
  // Smooth circular mask strictly inside cell bounds so ZERO rectangular tile seams can ever appear
  float mask = smoothstep(0.36, 0.16, length(local));
  vec2 cellUv = clamp(local * 1.35 + 0.5, 0.05, 0.95);
  float gate = step(1.0 - density, rnd);
  float idx = floor(hash(id + 5.3) * 15.99);
  vec2 cell = vec2(mod(idx, 4.0), floor(idx / 4.0));
  vec2 auv = (cell + cellUv * 0.82 + 0.09) / 4.0;
  auv.y = 1.0 - auv.y;
  float glyph = texture2D(uGlyphAtlas, auv).a;
  float a = glyph * mask * gate * fade * vis * 0.24;
  return vec4(uColC, a);
}

void main() {
  vec2 suv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  float camZ = uCamZ + uWarp * 2.2;
  vec3 col = uColA;
  col = mix(col, uColA * 1.35, smoothstep(1.0, -0.15, suv.y) * 0.45);
  col = mix(col, uColA * 0.78, smoothstep(0.25, 1.05, suv.y) * 0.40);
  float ca = caustic(suv * vec2(aspect, 1.0) * 1.2 + vec2(0.0, uTime * 0.014), uTime * 0.45);
  col = mix(col, uColB, ca * 0.22);
  float silk = vnoise(suv * 2.4 + vec2(uTime * 0.018, -uTime * 0.012) + camZ * 0.05);
  col = mix(col, uColB, silk * 0.12);
  float halo = smoothstep(0.46, 0.0, distance(suv * vec2(aspect, 1.0), uPointer * vec2(aspect, 1.0)));
  col = mix(col, uColB, halo * 0.18);
  col = mix(col, uColC, rays(suv, uTime) * (0.16 + uWarp * 0.28));
  vec4 m = moteLayer(suv, camZ, uTime, 5.0, uMotes * 0.65, 0.042);
  col = mix(col, m.rgb, m.a);
  m = moteLayer(suv, camZ, uTime, 11.5, uMotes * 0.85, 0.055);
  col = mix(col, m.rgb, m.a);
  vec4 gp = glyphLayer(suv, camZ, uTime, 7.0, uMotes * 0.55, 0.50);
  col = mix(col, gp.rgb, gp.a);
  gp = glyphLayer(suv, camZ, uTime, 14.0, uMotes * 0.45, 0.72);
  col = mix(col, gp.rgb, gp.a);
  float wd = distance(suv * vec2(aspect, 1.0), uWarpOrigin * vec2(aspect, 1.0));
  float ring = exp(-abs(wd - uWarp * 1.35) * 13.0) * uWarp;
  col = mix(col, uColC, clamp(ring * 0.56, 0.0, 1.0));
  col = mix(col, uColC, clamp(uWarp * 0.06, 0.0, 1.0));
  col += (hash(mod(suv * uRes, 128.0) + mod(uTime, 64.0)) - 0.5) * 0.018;
  col = clamp(col, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function initWorldShader(canvas: HTMLCanvasElement | null): WorldController {
  const noop: WorldController = { setMode() {}, setScrollProgress() {}, warp() {} };
  if (!canvas) return noop;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palCur = new Float32Array(9);
  const palTgt = new Float32Array(9);
  let camZ = 0;
  let camTarget = 0;
  let ptrX = 0.5;
  let ptrY = 0.5;
  let ptrTgtX = 0.5;
  let ptrTgtY = 0.5;
  let warpStart = -10000;
  let warpStrength = 1.0;
  let warpOx = 0.5;
  let warpOy = 0.5;
  let timeAcc = 0;
  let lastNow = performance.now();

  function setMode(mode: "dark" | "light", instant = false) {
    const p = PALETTES[mode] || PALETTES.dark;
    palTgt[0] = p.a[0]; palTgt[1] = p.a[1]; palTgt[2] = p.a[2];
    palTgt[3] = p.b[0]; palTgt[4] = p.b[1]; palTgt[5] = p.b[2];
    palTgt[6] = p.c[0]; palTgt[7] = p.c[1]; palTgt[8] = p.c[2];
    if (instant) {
      for (let i = 0; i < 9; i++) palCur[i] = palTgt[i];
    }
  }

  const initialMode = document.documentElement.dataset.mode === "light" ? "light" : "dark";
  setMode(initialMode, true);

  function buildAtlas(): HTMLCanvasElement | null {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d");
    if (!g) return null;
    g.clearRect(0, 0, 256, 256);
    g.fillStyle = "#ffffff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "500 38px 'Noto Sans Bengali', 'Nirmala UI', ui-monospace, sans-serif";
    for (let i = 0; i < 16; i++) {
      g.fillText(GLYPH_CHARS[i], (i % 4) * 64 + 32, Math.floor(i / 4) * 64 + 34);
    }
    return c;
  }

  const gl =
    (canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }) as WebGLRenderingContext | null) ||
    (canvas.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: true }) as WebGLRenderingContext | null);

  let program: WebGLProgram | null = null;
  let locs: Record<string, WebGLUniformLocation | null> = {};

  if (gl) {
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (vs && fs) {
      program = gl.createProgram();
      if (program) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          const posBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const posLoc = gl.getAttribLocation(program, "position");
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const uvBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 2, 0, 0, 2]), gl.STATIC_DRAW);
          const uvLoc = gl.getAttribLocation(program, "uv");
          gl.enableVertexAttribArray(uvLoc);
          gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0);

          const tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          const atlas = buildAtlas();
          if (atlas) {
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
          }

          ["uRes", "uTime", "uCamZ", "uPointer", "uWarp", "uWarpOrigin", "uMotes", "uColA", "uColB", "uColC", "uGlyphAtlas"].forEach((name) => {
            locs[name] = gl.getUniformLocation(program!, name);
          });
        } else {
          program = null;
        }
      }
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.1 : 1.5);
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas!.width !== w || canvas!.height !== h) {
      canvas!.width = w;
      canvas!.height = h;
    }
    if (gl && program) gl.viewport(0, 0, w, h);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      ptrTgtX = e.clientX / Math.max(1, window.innerWidth);
      ptrTgtY = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    },
    { passive: true }
  );

  function frame(now: number) {
    const dt = Math.min(50, Math.max(0, now - lastNow));
    lastNow = now;

    if (!reducedMotion.matches) {
      timeAcc += dt * 0.001;
    }

    for (let i = 0; i < 9; i++) {
      palCur[i] += (palTgt[i] - palCur[i]) * 0.06;
    }
    camZ += (camTarget - camZ) * 0.08;
    ptrX += (ptrTgtX - ptrX) * 0.08;
    ptrY += (ptrTgtY - ptrY) * 0.08;

    const elapsedWarp = (now - warpStart) / 1100;
    const warpVal = elapsedWarp >= 0 && elapsedWarp < 1 ? (1 - elapsedWarp) * (1 - elapsedWarp) * warpStrength : 0;

    if (gl && program) {
      gl.uniform2f(locs.uRes, canvas!.width, canvas!.height);
      gl.uniform1f(locs.uTime, timeAcc);
      gl.uniform1f(locs.uCamZ, camZ);
      gl.uniform2f(locs.uPointer, ptrX, ptrY);
      gl.uniform1f(locs.uWarp, warpVal);
      gl.uniform2f(locs.uWarpOrigin, warpOx, warpOy);
      gl.uniform1f(locs.uMotes, window.innerWidth < 768 ? 0.62 : 0.9);
      gl.uniform3f(locs.uColA, palCur[0], palCur[1], palCur[2]);
      gl.uniform3f(locs.uColB, palCur[3], palCur[4], palCur[5]);
      gl.uniform3f(locs.uColC, palCur[6], palCur[7], palCur[8]);
      gl.uniform1i(locs.uGlyphAtlas, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  return {
    setMode(mode) {
      setMode(mode, false);
    },
    setScrollProgress(p) {
      camTarget = p * 8.5;
    },
    warp(clientX, clientY, strength = 1.0) {
      warpOx = typeof clientX === "number" ? clientX / Math.max(1, window.innerWidth) : 0.5;
      warpOy = typeof clientY === "number" ? 1.0 - clientY / Math.max(1, window.innerHeight) : 0.5;
      warpStrength = strength;
      warpStart = performance.now();
    }
  };
}
