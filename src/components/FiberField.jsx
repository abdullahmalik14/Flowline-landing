import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = `
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float d = abs(vUv.y - 0.5) * 2.0;
    float core = smoothstep(1.0, 0.0, d);
    float glow = pow(core, 1.45);
    float along = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
    float alpha = glow * uOpacity * along;
    vec3 col = mix(uColor, vec3(0.96, 1.0, 0.82), pow(core, 5.0) * 0.75);
    gl_FragColor = vec4(col, alpha);
  }
`;

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(255,255,230,0.95)");
  g.addColorStop(0.18, "rgba(220,255,90,0.55)");
  g.addColorStop(0.45, "rgba(140,255,160,0.12)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function FiberField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    camera.position.set(0.2, 0.1, 8.4);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COUNT = 18;
    const SEGMENTS = 80;
    const ribbons = [];

    for (let i = 0; i < COUNT; i++) {
      const positions = new Float32Array((SEGMENTS + 1) * 2 * 3);
      const uvs = new Float32Array((SEGMENTS + 1) * 2 * 2);
      const indices = [];
      for (let s = 0; s < SEGMENTS; s++) {
        const a = s * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 40);

      const cyan = i % 5 === 4;
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color(cyan ? "#8dfff0" : "#d8ff46") },
          uOpacity: { value: 0.34 + (i % 4) * 0.08 },
        },
        vertexShader: VERT,
        fragmentShader: FRAG,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      ribbons.push({
        geo,
        i,
        width: 0.012 + (i % 5) * 0.008,
        phase: i * 0.73,
        spread: (i - (COUNT - 1) / 2) * 0.34,
      });
    }

    const tex = glowTexture();
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sprite.scale.set(3.4, 3.4, 1);
    sprite.material.opacity = 0.62;
    scene.add(sprite);

    const sprite2 = new THREE.Sprite(sprite.material.clone());
    sprite2.material.opacity = 0.2;
    sprite2.scale.set(6.2, 4.4, 1);
    scene.add(sprite2);

    function layout(time) {
      const t = time * 0.22;
      for (const r of ribbons) {
        const pos = r.geo.attributes.position.array;
        const uv = r.geo.attributes.uv.array;
        for (let s = 0; s <= SEGMENTS; s++) {
          const u = s / SEGMENTS;
          const fan = -0.55 + r.spread * 0.22 + u * 0.35;
          const wave =
            Math.sin(u * 6.2 + t + r.phase) * (0.12 + u * 0.72) +
            Math.sin(u * 14.0 - t * 1.35 + r.phase * 1.7) * 0.07 +
            Math.sin(t * 0.35 + r.phase) * 0.08;
          const x = -2.15 + u * 9.4 + Math.sin(fan) * 0.4;
          const y = Math.sin(fan) * (1.2 + u * 3.4) + wave + r.spread * 0.28;
          const z = Math.cos(u * 2.4 + r.phase + t * 0.45) * 0.85 + r.spread * 0.15;

          const u2 = Math.min(1, u + 0.012);
          const fan2 = -0.55 + r.spread * 0.22 + u2 * 0.35;
          const y2 =
            Math.sin(fan2) * (1.2 + u2 * 3.4) +
            Math.sin(u2 * 6.2 + t + r.phase) * (0.12 + u2 * 0.72);
          const dx = 0.12;
          const dy = y2 - y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;
          const w = r.width * (0.35 + Math.pow(u, 0.85) * 2.4);

          const i0 = s * 6;
          pos[i0] = x + nx * w;
          pos[i0 + 1] = y + ny * w;
          pos[i0 + 2] = z;
          pos[i0 + 3] = x - nx * w;
          pos[i0 + 4] = y - ny * w;
          pos[i0 + 5] = z;

          const ui = s * 4;
          uv[ui] = u;
          uv[ui + 1] = 1;
          uv[ui + 2] = u;
          uv[ui + 3] = 0;
        }
        r.geo.attributes.position.needsUpdate = true;
        r.geo.attributes.uv.needsUpdate = true;
      }
      const knotX = 0.35 + Math.sin(t * 0.45) * 0.18;
      const knotY = 0.15 + Math.cos(t * 0.33) * 0.12;
      sprite.position.set(knotX, knotY, 0.4);
      sprite2.position.set(knotX - 0.2, knotY, -0.4);
    }

    function resize() {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const clock = new THREE.Clock();
    const render = () => {
      const time = reduced ? 1.6 : clock.getElapsedTime();
      layout(time);
      if (!reduced) {
        camera.position.x = Math.sin(time * 0.045) * 0.28;
        camera.position.y = Math.cos(time * 0.037) * 0.16;
        camera.lookAt(0.4, 0, 0);
      }
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ribbons.forEach((r) => {
        r.geo.dispose();
      });
      scene.traverse((obj) => {
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      tex.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="fiber-canvas" aria-hidden="true" />;
}
