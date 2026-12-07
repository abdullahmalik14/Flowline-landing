import * as THREE from "three";

/*
  Scroll-linked fiber field.
  Every bundle lives in PAGE space (pixels from the top of the document), so the
  glowing strands travel with the scroll exactly like the original. On top of
  that, scroll position and scroll velocity drive the light pulses that run
  along the strands, the weave of the strands and a slight bend/stretch, while
  time keeps an idle flowing motion.
*/

const VERT = /* glsl */ `
  attribute float aT;
  attribute float aSide;
  attribute vec4 aStrand;   // x: base offset, y: phase, z: twist freq, w: brightness
  attribute vec3 aColor;
  uniform sampler2D uPath;
  uniform float uN;
  uniform float uScroll;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uWidth;
  uniform float uVel;
  uniform float uGrow;
  uniform float uLen;
  uniform float uSmooth;
  varying float vSide;
  varying float vBright;
  varying vec3 vColor;
  varying float vT;
  varying float vPhase;

  vec4 samp(float t) {
    float f = clamp(t, 0.0, 1.0) * (uN - 1.0);
    float i = floor(f);
    float fr = f - i;
    vec4 a = texture2D(uPath, vec2((i + 0.5) / uN, 0.5));
    vec4 b = texture2D(uPath, vec2((min(i + 1.0, uN - 1.0) + 0.5) / uN, 0.5));
    return mix(a, b, fr);
  }

  vec2 strandPos(float t) {
    vec4 p = samp(t);
    vec4 q = samp(t + 0.0015);
    vec4 r = samp(t - 0.0015);
    vec2 tg = normalize(q.xy - r.xy + vec2(1e-4, 0.0));
    vec2 nrm = vec2(-tg.y, tg.x);
    float ph = aStrand.y;
    float scrollPhase = uScroll * 0.00045;
    // weave: strands cross each other along the rope, drifting with time and scroll
    float off = aStrand.x * 0.55
      + 0.45 * sin(ph + t * aStrand.z + uTime * (0.18 + 0.12 * fract(ph)) + scrollPhase * (1.0 + fract(ph * 3.1)));
    off += 0.05 * sin(t * uLen * 0.004 + ph * 5.0 + uTime * 0.7);
    off = mix(off, aStrand.x + 0.15 * sin(uTime * 0.3 + ph + scrollPhase * 2.0), uSmooth);
    float spread = p.z * (1.0 + (1.0 - uGrow) * 1.6);
    vec2 pp = p.xy + nrm * off * spread;
    // scroll velocity bends / stretches the field
    pp += nrm * uVel * (0.4 + 0.6 * fract(ph)) * sin(t * 9.0 + ph) * 26.0;
    pp.y += uVel * 18.0 * (0.5 + 0.5 * sin(t * 4.0 + ph));
    return pp - vec2(0.0, uScroll);
  }

  void main() {
    float dt = 1.0 / max(uLen / 10.0, 200.0);
    vec2 a = strandPos(aT);
    vec2 b = strandPos(aT + dt);
    vec2 c = strandPos(aT - dt);
    vec2 tg = normalize(b - c + vec2(1e-4, 0.0));
    vec2 nrm = vec2(-tg.y, tg.x);
    vec2 s = a + nrm * aSide * uWidth * 0.5;
    vec2 clip = vec2(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0);
    gl_Position = vec4(clip, 0.0, 1.0);
    vSide = aSide;
    vBright = aStrand.w;
    vColor = aColor;
    vT = aT;
    vPhase = aStrand.y;
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform float uAlpha;
  uniform float uMode;      // 0 sharp, 1 blurred (only inside the frosted zone)
  uniform vec2 uZone;       // frosted zone, css px from viewport top
  uniform float uDpr;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uScroll;
  uniform float uLen;
  uniform float uPow;
  uniform float uGrow;
  varying float vSide;
  varying float vBright;
  varying vec3 vColor;
  varying float vT;
  varying float vPhase;
  void main() {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    bool inZone = y > uZone.x && y < uZone.y;
    if (uMode < 0.5 && inZone) discard;
    if (uMode > 0.5 && !inZone) discard;
    float d = abs(vSide);
    float core = uPow < 0.0 ? exp(-d * d * 5.0) * (1.0 - d) : pow(max(1.0 - d, 0.0), uPow);
    // light that travels along the strands, driven by time and by scroll
    float f = fract(vT * uLen / 1100.0 - uTime * 0.22 - uScroll / 900.0 + vPhase * 0.37);
    float pulse = 0.55 + 0.45 * sin(vT * uLen / 260.0 + vPhase * 2.0 - uTime * 0.9 - uScroll / 300.0);
    pulse += smoothstep(0.93, 1.0, f) * 2.2;
    float ends = smoothstep(0.0, 0.03, vT) * smoothstep(1.0, 0.97, vT);
    float a = core * vBright * uAlpha * pulse * ends * uGrow;
    gl_FragColor = vec4(vColor * a, a);
  }
`;

const PVERT = /* glsl */ `
  attribute float aT;
  attribute vec4 aP; // x offset, y phase, z size, w brightness
  uniform sampler2D uPath;
  uniform float uN;
  uniform float uScroll;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uDpr;
  uniform float uGrow;
  varying float vB;
  vec4 samp(float t) {
    float f = clamp(t, 0.0, 1.0) * (uN - 1.0);
    float i = floor(f);
    float fr = f - i;
    vec4 a = texture2D(uPath, vec2((i + 0.5) / uN, 0.5));
    vec4 b = texture2D(uPath, vec2((min(i + 1.0, uN - 1.0) + 0.5) / uN, 0.5));
    return mix(a, b, fr);
  }
  void main() {
    float t = fract(aT + uTime * 0.004 * (0.5 + fract(aP.y)) + uScroll * 0.000012);
    vec4 p = samp(t);
    vec4 q = samp(t + 0.002);
    vec2 tg = normalize(q.xy - p.xy + vec2(1e-4, 0.0));
    vec2 nrm = vec2(-tg.y, tg.x);
    vec2 pp = p.xy + nrm * aP.x * (p.z * 1.8 + 30.0);
    pp += vec2(sin(uTime * 0.3 + aP.y * 6.0), cos(uTime * 0.25 + aP.y * 4.0)) * 14.0;
    pp.y -= uScroll;
    gl_Position = vec4(pp.x / uRes.x * 2.0 - 1.0, 1.0 - pp.y / uRes.y * 2.0, 0.0, 1.0);
    gl_PointSize = aP.z * uDpr;
    vB = aP.w * (0.6 + 0.4 * sin(uTime * 1.3 + aP.y * 9.0)) * uGrow * smoothstep(0.0, 0.03, t) * smoothstep(1.0, 0.97, t);
  }
`;

const PFRAG = /* glsl */ `
  precision highp float;
  uniform vec2 uZone;
  uniform float uDpr;
  uniform vec2 uRes;
  varying float vB;
  void main() {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    float dim = (y > uZone.x && y < uZone.y) ? 0.25 : 1.0;
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.0, d);
    a = a * a * vB * dim;
    gl_FragColor = vec4(vec3(0.8, 1.0, 0.55) * a, a);
  }
`;

const GVERT = /* glsl */ `
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;
const GFRAG = /* glsl */ `
  precision highp float;
  uniform vec2 uCenter;   // page px
  uniform float uScroll;
  uniform vec2 uRes;
  uniform float uDpr;
  uniform vec2 uZone;
  uniform float uGrow;
  uniform float uTime;
  uniform float uScale;
  uniform vec2 uHaze;
  void main() {
    vec2 p = vec2(gl_FragCoord.x / uDpr, uRes.y - gl_FragCoord.y / uDpr);
    if (p.y > uZone.x && p.y < uZone.y) discard;
    vec2 c = uCenter - vec2(0.0, uScroll);
    vec2 d = (p - c) / uScale;
    d.x *= 0.8;
    float r2 = dot(d, d);
    float breathe = 0.9 + 0.1 * sin(uTime * 1.1);
    float wide = 0.3 * exp(-r2 / (2.0 * 190.0 * 190.0));
    float mid = 0.45 * exp(-r2 / (2.0 * 55.0 * 55.0));
    float core = 0.55 * exp(-r2 / (2.0 * 16.0 * 16.0));
    vec3 col = vec3(0.62, 0.86, 0.2) * wide + vec3(0.85, 1.0, 0.45) * mid + vec3(1.0, 1.0, 0.9) * core;
    vec2 h = (p - (uCenter + uHaze - vec2(0.0, uScroll))) / uScale;
    float haze = 0.16 * exp(-dot(h, h) / (2.0 * 260.0 * 260.0));
    col += vec3(0.5, 0.75, 0.15) * haze;
    float a = (wide + mid + core + haze) * breathe * uGrow;
    gl_FragColor = vec4(col * breathe * uGrow, a);
  }
`;

// The wide frosted-glass haze is drawn into a small offscreen target and then
// stretched over the screen: it is a very soft blur, so a quarter of the
// resolution looks identical but costs ~16x less fill.
const CVERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;
const CFRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uZone;
  uniform float uDpr;
  uniform vec2 uRes;
  varying vec2 vUv;
  void main() {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    if (y < uZone.x || y > uZone.y) discard;
    vec4 c = texture2D(uTex, vUv);
    // tiny noise breaks up 8-bit banding in the soft haze
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    c.rgb += n * (1.5 / 255.0) * step(0.0005, c.a);
    gl_FragColor = c;
  }
`;

const LIME = [0.75, 0.96, 0.27];
const PALETTE = [
  [0.75, 0.96, 0.27],
  [0.66, 0.92, 0.22],
  [0.86, 1.0, 0.45],
  [0.55, 0.82, 0.2],
  [0.95, 1.0, 0.75],
];
const BLUE = [0.38, 0.66, 1.0];

function rand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function strandGeometry(count, segs, seed, blueShare, t0 = 0, t1 = 1) {
  const r = rand(seed);
  const verts = (segs + 1) * 2;
  const aT = new Float32Array(count * verts);
  const aSide = new Float32Array(count * verts);
  const aStrand = new Float32Array(count * verts * 4);
  const aColor = new Float32Array(count * verts * 3);
  const index = new Uint32Array(count * segs * 6);
  let vi = 0;
  let ii = 0;
  for (let s = 0; s < count; s++) {
    const off = r() * 2 - 1;
    const ph = r() * 40;
    const tw = 3 + r() * 9;
    const br = 0.25 + Math.pow(r(), 2.2) * 0.85;
    const col = r() < blueShare ? BLUE : PALETTE[Math.floor(r() * PALETTE.length)];
    const base = vi;
    for (let k = 0; k <= segs; k++) {
      for (let side = -1; side <= 1; side += 2) {
        aT[vi] = t0 + (k / segs) * (t1 - t0);
        aSide[vi] = side;
        aStrand.set([off, ph, tw, br], vi * 4);
        aColor.set(col, vi * 3);
        vi++;
      }
      if (k < segs) {
        const a = base + k * 2;
        index.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], ii);
        ii += 6;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * verts * 3), 3));
  g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
  g.setAttribute("aSide", new THREE.BufferAttribute(aSide, 1));
  g.setAttribute("aStrand", new THREE.BufferAttribute(aStrand, 4));
  g.setAttribute("aColor", new THREE.BufferAttribute(aColor, 3));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
  return g;
}

function particleGeometry(count, seed) {
  const r = rand(seed);
  const aT = new Float32Array(count);
  const aP = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    aT[i] = r();
    const big = r() < 0.12;
    aP.set([(r() * 2 - 1) * (big ? 1.6 : 1), r() * 30, big ? 8 + r() * 18 : 1.5 + r() * 3, big ? 0.05 + r() * 0.12 : 0.25 + r() * 0.6], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
  g.setAttribute("aP", new THREE.BufferAttribute(aP, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
  return g;
}

// control points: [x px, y px, spread px] -> evenly spaced samples (arc length)
function samplePath(points, n) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2] * 0.25)),
    false,
    "centripetal"
  );
  const pts = curve.getSpacedPoints(n - 1);
  const data = new Float32Array(n * 4);
  pts.forEach((p, i) => data.set([p.x, p.y, p.z * 4, 0], i * 4));
  const tex = new THREE.DataTexture(data, n, 1, THREE.RGBAFormat, THREE.FloatType);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return { tex, len: curve.getLength(), data };
}

function pageTop(sel) {
  const el = document.querySelector(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY, height: r.height };
}

function buildLayout(canvas) {
  // use the canvas' own css size: on phones the url bar slides in and out and
  // changes innerHeight, but the (100vh) canvas keeps its size
  const W = (canvas && canvas.clientWidth) || window.innerWidth;
  const H = (canvas && canvas.clientHeight) || window.innerHeight;
  const mobile = W < 760;
  const hero = pageTop("#top") || { top: 0, height: H };
  const zone = pageTop("#frost");
  const pricing = pageTop("#pricing");
  const vh = Math.max(H, 600);
  const X = (f) => f * W;
  const bundles = [];

  // Hero bundle: from the top right, a tight bright bend on the left of the
  // hero, a fan towards the bottom right, then it keeps winding down the page
  // (behind the frosted sections).
  const hp = mobile
    ? [
        [1.35, -0.3, 0.3], [1.05, 0.0, 0.26], [0.7, 0.22, 0.16], [0.35, 0.42, 0.08], [0.12, 0.56, 0.03],
        [0.2, 0.66, 0.08], [0.55, 0.78, 0.16], [0.82, 0.95, 0.18], [0.9, 1.2, 0.16], [0.8, 1.5, 0.15],
      ]
    : [
        [1.3, -0.5, 0.24], [1.02, -0.12, 0.2], [0.74, 0.2, 0.13], [0.48, 0.46, 0.06], [0.352, 0.665, 0.007],
        [0.405, 0.775, 0.035], [0.53, 0.9, 0.1], [0.67, 1.04, 0.09], [0.72, 1.25, 0.07], [0.7, 1.5, 0.065],
      ];
  const heroPts = hp.map(([x, y, s]) => [X(x), hero.top + y * vh, s * W]);
  const glow = [heroPts[4][0] + (mobile ? 6 : 10), heroPts[4][1]];
  if (zone) {
    const span = zone.bottom - zone.top;
    const steps = Math.max(4, Math.round(span / (vh * 0.75)));
    for (let i = 1; i <= steps; i++) {
      const f = i / steps;
      const SEQ = [0.32, 0.18, 0.13, 0.3, 0.55, 0.82, 0.88, 0.7, 0.35, 0.14, 0.2, 0.45];
      const x = SEQ[(i - 1) % SEQ.length];
      heroPts.push([X(x), zone.top + f * span, (mobile ? 0.26 : 0.18) * W]);
    }
    heroPts.push([X(0.5), zone.bottom + vh * 0.6, 0.08 * W]);
  }
  bundles.push({ key: "hero", pts: heroPts, strands: mobile ? 110 : 240, blur: true, particles: mobile ? 260 : 520, seed: 7, glow });

  if (pricing) {
    const P = (x, y, s) => [X(x), pricing.top + y * vh, s * vh];
    const w1 = mobile
      ? [P(-0.3, 2.4, 0.1), P(0.2, 2.2, 0.1), P(0.6, 1.9, 0.14), P(0.9, 1.2, 0.16), P(1.1, 0.4, 0.18), P(1.4, -0.1, 0.2)]
      : [P(-0.25, 1.32, 0.11), P(0.15, 1.13, 0.12), P(0.48, 1.06, 0.1), P(0.75, 0.72, 0.14), P(0.95, 0.28, 0.17), P(1.25, -0.12, 0.2)];
    bundles.push({ key: "wave1", pts: w1, strands: mobile ? 90 : 150, blur: false, particles: mobile ? 160 : 320, seed: 21 });
    const w2 = mobile
      ? [P(-0.3, 0.3, 0.05), P(0.4, 0.05, 0.06), P(1.3, -0.15, 0.06)]
      : [P(-0.2, 0.12, 0.04), P(0.3, -0.02, 0.05), P(0.66, 0.06, 0.06), P(0.98, 0.3, 0.08), P(1.3, 0.5, 0.09)];
    bundles.push({ key: "wave2", pts: w2, strands: mobile ? 40 : 70, blur: false, particles: 0, seed: 33 });
  }
  return { bundles, zone, W, H, pricingTop: pricing ? pricing.top : 0 };
}

export function startFiber(canvas, { getScroll }) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    canvas.style.display = "none";
    return { render() {}, stop() {} };
  }
  const mobileDev = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 760;
  const dprMax = Math.min(window.devicePixelRatio || 1, mobileDev ? 1.25 : 1.5);
  let dpr = dprMax;
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const blurScene = new THREE.Scene();
  const BLUR_SCALE = 0.5;
  const floatOk = renderer.capabilities.isWebGL2 && (renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float"));
  const blurRT = new THREE.WebGLRenderTarget(4, 4, {
    depthBuffer: false,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: floatOk ? THREE.HalfFloatType : THREE.UnsignedByteType,
  });
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const shared = {
    uScroll: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uVel: { value: 0 },
    uZone: { value: new THREE.Vector2(-1, -1) },
    uDpr: { value: dpr },
    uGrow: { value: reduced ? 1 : 0 },
  };

  let objects = [];
  const disposeAll = () => {
    objects.forEach((o) => {
      if (o.parent) o.parent.remove(o);
      o.geometry.dispose();
    });
    objects = [];
  };

  const mat = (vert, frag, extra) =>
    new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: { ...shared, ...extra },
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
    });

  const quadGeo = new THREE.BufferGeometry();
  quadGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const composite = new THREE.Mesh(
    quadGeo,
    new THREE.ShaderMaterial({
      vertexShader: CVERT,
      fragmentShader: CFRAG,
      uniforms: { uTex: { value: blurRT.texture }, uZone: shared.uZone, uDpr: shared.uDpr, uRes: shared.uRes },
      transparent: true, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    })
  );
  composite.frustumCulled = false;
  composite.visible = false;
  scene.add(composite);

  let layout = null;
  let sig = "";
  let chunks = []; // { mesh, minY, maxY, pad }
  const materials = [];
  const textures = [];
  const m2 = (vert, frag, extra) => {
    const m = mat(vert, frag, extra);
    materials.push(m);
    return m;
  };
  const layoutSig = (l) =>
    [l.W, l.H, l.zone ? Math.round(l.zone.top) : 0, l.zone ? Math.round(l.zone.bottom) : 0, l.pricingTop || 0].join("|");

  const build = () => {
    const next = buildLayout(canvas);
    const nextSig = layoutSig(next);
    if (layout && nextSig === sig) return; // nothing moved, keep the GPU buffers
    sig = nextSig;
    disposeAll();
    materials.forEach((m) => m.dispose());
    materials.length = 0;
    textures.forEach((t) => t.dispose());
    textures.length = 0;
    chunks = [];
    layout = next;
    const { W, H } = layout;
    renderer.setSize(W, H, false);
    blurRT.setSize(Math.max(8, Math.round(W * BLUR_SCALE)), Math.max(8, Math.round(H * BLUR_SCALE)));
    shared.uRes.value.set(W, H);
    const mobile = W < 760;
    const vh = Math.max(H, 600);
    const N = 1024;
    layout.bundles.forEach((b) => {
      const { tex, len, data } = samplePath(b.pts, N);
      textures.push(tex);
      const path = { uPath: { value: tex }, uN: { value: N }, uLen: { value: len } };
      const seg = mobile ? 20 : 16; // px of path per segment
      const nChunks = Math.max(1, Math.ceil(len / (vh * 0.8)));
      const hMat = m2(VERT, FRAG, { ...path, uWidth: { value: 30 }, uAlpha: { value: (b.key === "hero" ? 0.036 : 0.03) * 2 }, uMode: { value: 0 }, uPow: { value: 2.0 }, uSmooth: { value: 0 } });
      const cMat = m2(VERT, FRAG, { ...path, uWidth: { value: b.key === "hero" ? 2.6 : 2.8 }, uAlpha: { value: b.key === "hero" ? 0.95 : 0.9 }, uMode: { value: 0 }, uPow: { value: 1.6 }, uSmooth: { value: 0 } });
      const bMat = b.blur && layout.zone
        ? m2(VERT, FRAG, { ...path, uDpr: { value: BLUR_SCALE }, uWidth: { value: mobile ? 200 : 380 }, uAlpha: { value: 0.03 }, uMode: { value: 1 }, uPow: { value: -1 }, uSmooth: { value: 1 } })
        : null;
      const haloStrands = Math.max(8, Math.round(b.strands * 0.5));
      const blurStrands = Math.max(8, Math.round(b.strands / 2));
      for (let k = 0; k < nChunks; k++) {
        const t0 = k / nChunks;
        const t1 = (k + 1) / nChunks;
        // page-space bounds of this stretch of the path (with its spread)
        const i0 = Math.max(0, Math.floor(t0 * (N - 1)) - 2);
        const i1 = Math.min(N - 1, Math.ceil(t1 * (N - 1)) + 2);
        let minY = Infinity, maxY = -Infinity, zmax = 0;
        for (let i = i0; i <= i1; i++) {
          const y = data[i * 4 + 1];
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          if (data[i * 4 + 2] > zmax) zmax = data[i * 4 + 2];
        }
        const segs = Math.max(8, Math.round((len / nChunks) / seg));
        const add = (geo, material, halfW, target = scene) => {
          const mesh = new THREE.Mesh(geo, material);
          mesh.frustumCulled = false;
          mesh.visible = false;
          target.add(mesh);
          objects.push(mesh);
          chunks.push({ mesh, minY, maxY, zmax, pad: 80 + halfW, blur: target === blurScene });
        };
        add(strandGeometry(haloStrands, segs, b.seed, 0.08, t0, t1), hMat, 15);
        add(strandGeometry(b.strands, segs, b.seed, 0.08, t0, t1), cMat, 2);
        if (bMat) add(strandGeometry(blurStrands, segs, b.seed + 1, 0.2, t0, t1), bMat, mobile ? 100 : 190, blurScene);
      }
      if (b.glow) {
        const gg = new THREE.BufferGeometry();
        gg.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
        const gm = m2(GVERT, GFRAG, { uCenter: { value: new THREE.Vector2(b.glow[0], b.glow[1]) }, uScale: { value: mobile ? 0.7 : 1 }, uHaze: { value: new THREE.Vector2(W * 0.5, -H * 0.45) } });
        const mesh = new THREE.Mesh(gg, gm);
        mesh.frustumCulled = false;
        scene.add(mesh);
        objects.push(mesh);
        chunks.push({ mesh, minY: b.glow[1] - 1500, maxY: b.glow[1] + 1500, zmax: 0, pad: 0 });
      }
      if (b.particles) {
        const pg = particleGeometry(b.particles, b.seed + 5);
        const pts = new THREE.Points(pg, m2(PVERT, PFRAG, { ...path }));
        pts.frustumCulled = false;
        scene.add(pts);
        objects.push(pts);
        chunks.push({ mesh: pts, minY: -Infinity, maxY: Infinity, zmax: 0, pad: 0 });
      }
    });
  };

  build();
  let rebuildTimer = 0;
  const scheduleBuild = () => {
    clearTimeout(rebuildTimer);
    rebuildTimer = setTimeout(build, 220);
  };
  // build() ignores the call when the layout did not really change, so it is
  // safe to hook every trigger that might move things
  window.addEventListener("resize", scheduleBuild);
  window.addEventListener("fiber-rebuild", scheduleBuild);
  const ro = new ResizeObserver(scheduleBuild);
  ro.observe(document.body);

  // quality governor: if frames keep taking too long, render at a lower
  // resolution first, then at half frame rate. Lines are soft glow, so this is
  // barely visible but keeps scrolling smooth on weak GPUs / phones.
  let last = performance.now();
  let ema = 16;
  let slow = 0;
  let halfRate = false;
  let skip = false;
  const setDpr = (v) => {
    dpr = v;
    renderer.setPixelRatio(dpr);
    renderer.setSize(layout.W, layout.H, false);
    shared.uDpr.value = dpr;
  };
  let lastScroll = getScroll();
  let vel = 0;
  const start = performance.now();
  let hidden = document.hidden;
  const onVis = () => {
    hidden = document.hidden;
    last = performance.now();
  };
  document.addEventListener("visibilitychange", onVis);

  const render = (now) => {
    if (hidden) return;
    const rawDt = now - last;
    last = now;
    // governor
    if (rawDt < 250 && !window.__noGov) {
      ema += (rawDt - ema) * 0.08;
      if (ema > (halfRate ? 40 : 24)) slow++;
      else slow = Math.max(0, slow - 1);
      if (slow > 40) {
        slow = 0;
        if (dpr > 0.8) setDpr(Math.max(0.75, +(dpr - 0.25).toFixed(2)));
        else if (!halfRate) halfRate = true;
      }
    }
    if (halfRate) {
      skip = !skip;
      if (skip) return;
    }
    const dt = Math.min(rawDt / 1000, 0.05);
    const sc = getScroll();
    const v = (sc - lastScroll) / Math.max(dt, 0.001);
    lastScroll = sc;
    vel += (Math.max(-1, Math.min(1, v / 2500)) - vel) * Math.min(1, dt * 6);
    shared.uScroll.value = sc;
    shared.uTime.value = reduced ? 0 : (now - start) / 1000;
    shared.uVel.value = reduced ? 0 : vel;
    if (!reduced) shared.uGrow.value = Math.min(1, (now - start) / 1600);
    if (layout && layout.zone) shared.uZone.value.set(layout.zone.top - sc, layout.zone.bottom - sc);
    // only draw the stretches of the strands that are on screen
    const k = shared.uGrow.value < 1 ? 2.7 : 1.1; // strands fan out wider while they grow in
    const top = sc - 60;
    const bottom = sc + layout.H + 60;
    let blurOn = false;
    for (let i = 0; i < chunks.length; i++) {
      const c = chunks[i];
      const v = c.maxY + c.pad + c.zmax * k > top && c.minY - c.pad - c.zmax * k < bottom;
      c.mesh.visible = v;
      if (v && c.blur) blurOn = true;
    }
    // the haze only matters while the frosted zone is on screen
    blurOn = blurOn && layout.zone && layout.zone.bottom > top && layout.zone.top < bottom;
    composite.visible = blurOn;
    if (blurOn) {
      renderer.setRenderTarget(blurRT);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.render(blurScene, camera);
      renderer.setRenderTarget(null);
    }
    renderer.render(scene, camera);
  };

  return {
    render,
    stop() {
      clearTimeout(rebuildTimer);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", scheduleBuild);
      window.removeEventListener("fiber-rebuild", scheduleBuild);
      ro.disconnect();
      disposeAll();
      materials.forEach((m) => m.dispose());
      composite.material.dispose();
      quadGeo.dispose();
      blurRT.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
