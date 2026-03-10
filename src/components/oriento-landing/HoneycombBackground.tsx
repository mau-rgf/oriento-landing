import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ============================================================
   COLMEIA 3D - Rede Neural sobre malha hexagonal

   ~9500 hexagonos com:
   - Wireframe ondulando (lencol ao vento)
   - 7 neuronios fixos distribuidos pelo grid
   - Conexoes em linha reta entre neuronios
   - Pulsos gaussianos viajando pelas conexoes
   ============================================================ */

const HEX_R = 0.2;
const GRID_COLS = 115;
const GRID_ROWS = 140;

/** Centros de todos os hexagonos */
function getHexCenters(): [number, number][] {
  const w = HEX_R * 1.5;
  const h = HEX_R * Math.sqrt(3);
  const ox = (GRID_COLS * w) / 2;
  const oy = (GRID_ROWS * h) / 2;
  const out: [number, number][] = [];
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      out.push([col * w - ox, row * h + (col % 2 === 1 ? h / 2 : 0) - oy]);
    }
  }
  return out;
}

/** Wireframe: 6 edges por hexagono como LineSegments */
function buildWireframe(centers: [number, number][]) {
  const p: number[] = [];
  for (const [cx, cy] of centers) {
    for (let i = 0; i < 6; i++) {
      const a1 = (Math.PI / 3) * i;
      const a2 = (Math.PI / 3) * (i + 1);
      p.push(
        cx + HEX_R * Math.cos(a1),
        cy + HEX_R * Math.sin(a1),
        0,
        cx + HEX_R * Math.cos(a2),
        cy + HEX_R * Math.sin(a2),
        0,
      );
    }
  }
  return new Float32Array(p);
}

/* Shader wireframe */
const WIRE_VS = `
  attribute vec3 color;
  varying float vAlpha;
  varying float vIntensity;
  void main() {
    vAlpha = color.r;
    vIntensity = color.g;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const WIRE_FS = `
  varying float vAlpha;
  varying float vIntensity;
  void main() {
    if (vAlpha < 0.01) discard;
    vec3 baseColor = vec3(0.545, 0.361, 0.965);
    vec3 indigo = vec3(0.431, 0.443, 0.988);
    vec3 lilac = vec3(0.612, 0.404, 0.949);
    vec3 purple = vec3(0.467, 0.314, 0.875);
    vec3 pulseColor = mix(mix(indigo, lilac, vIntensity), purple, vIntensity * 0.5);
    vec3 finalColor = mix(baseColor, pulseColor, smoothstep(0.0, 0.3, vIntensity));
    gl_FragColor = vec4(finalColor, vAlpha);
  }
`;

/* --- Rede Neural --- */

function pickNeurons(centers: [number, number][], count: number): number[] {
  const neurons: number[] = [];
  const total = centers.length;
  const phi = (1 + Math.sqrt(5)) / 2;
  const used = new Set<number>();
  let seed = 0.3;
  for (let i = 0; i < count * 5 && neurons.length < count; i++) {
    seed = (seed + 1 / phi) % 1;
    const idx = Math.floor(seed * total);
    if (used.has(idx)) continue;
    const col = idx % GRID_COLS,
      row = Math.floor(idx / GRID_COLS);
    if (col < GRID_COLS * 0.12 || col > GRID_COLS * 0.88) continue;
    if (row < GRID_ROWS * 0.12 || row > GRID_ROWS * 0.88) continue;
    let tooClose = false;
    for (const n of neurons) {
      const dx = centers[idx][0] - centers[n][0];
      const dy = centers[idx][1] - centers[n][1];
      if (dx * dx + dy * dy < 4) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;
    neurons.push(idx);
    used.add(idx);
  }
  return neurons;
}

function hexesAlongLine(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  centers: [number, number][],
  threshold: number,
): { idx: number; t: number }[] {
  const dx = bx - ax,
    dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 0.001) return [];
  const result: { idx: number; t: number }[] = [];

  for (let i = 0; i < centers.length; i++) {
    const px = centers[i][0] - ax,
      py = centers[i][1] - ay;
    const t = (px * dx + py * dy) / lenSq;
    if (t < -0.02 || t > 1.02) continue;
    const projX = t * dx,
      projY = t * dy;
    const distSq = (px - projX) ** 2 + (py - projY) ** 2;
    if (distSq <= threshold * threshold) {
      result.push({ idx: i, t: Math.max(0, Math.min(1, t)) });
    }
  }
  return result;
}

type NeuralPulse = { pos: number; dir: 1 | -1 };

type NeuralConnection = {
  hexes: { idx: number; t: number }[];
  pulses: NeuralPulse[];
  speed: number;
  nextSpawn: number;
  spawnInterval: number;
};

function buildNeuralNetwork(neurons: number[], centers: [number, number][]): NeuralConnection[] {
  const lineThreshold = HEX_R * 0.6;

  const candidates: { i: number; j: number; dist: number }[] = [];
  for (let i = 0; i < neurons.length; i++) {
    for (let j = i + 1; j < neurons.length; j++) {
      const dx = centers[neurons[i]][0] - centers[neurons[j]][0];
      const dy = centers[neurons[i]][1] - centers[neurons[j]][1];
      candidates.push({ i, j, dist: Math.sqrt(dx * dx + dy * dy) });
    }
  }
  candidates.sort((a, b) => a.dist - b.dist);

  const connections: NeuralConnection[] = [];
  for (const { i, j } of candidates) {
    if (connections.length >= 80) break;
    const [ax, ay] = centers[neurons[i]];
    const [bx, by] = centers[neurons[j]];
    const hexes = hexesAlongLine(ax, ay, bx, by, centers, lineThreshold);
    if (hexes.length < 7 || hexes.length > 21) continue;

    connections.push({
      hexes,
      pulses: [],
      speed: 0.25 + Math.random() * 0.35,
      nextSpawn: Math.random() * 5,
      spawnInterval: 3 + Math.random() * 5,
    });
  }
  return connections;
}

const PULSE_WIDTH = 0.08;

type MouseConnection = {
  hexes: { idx: number; t: number }[];
  neuronIdx: number;
  pulsePos: number;
};

function findNearestHex(x: number, y: number, centers: [number, number][]): number {
  let best = 0,
    bestD = Infinity;
  for (let i = 0; i < centers.length; i++) {
    const d = (centers[i][0] - x) ** 2 + (centers[i][1] - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

const MOUSE_CONN_COUNT = 4;
const MOUSE_PULSE_SPEED = 0.6;

function HoneycombWave({ mouseWorldRef }: { mouseWorldRef: React.RefObject<[number, number] | null> }) {
  const linesRef = useRef<THREE.LineSegments>(null!);

  const centers = useMemo(() => getHexCenters(), []);
  const baseWire = useMemo(() => buildWireframe(centers), [centers]);

  const neurons = useMemo(() => pickNeurons(centers, 35), [centers]);
  const neuronSet = useMemo(() => new Set(neurons), [neurons]);
  const connectionsRef = useRef<NeuralConnection[]>(null!);
  if (!connectionsRef.current) {
    connectionsRef.current = buildNeuralNetwork(neurons, centers);
  }

  const mouseConnsRef = useRef<MouseConnection[]>([]);
  const lastMouseHex = useRef(-1);

  const wireGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(baseWire.slice(), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(baseWire.length), 3));
    return g;
  }, [baseWire]);

  const wireMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: WIRE_VS,
        fragmentShader: WIRE_FS,
      }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const connections = connectionsRef.current;

    for (const conn of connections) {
      if (t >= conn.nextSpawn) {
        const dir = Math.random() > 0.5 ? 1 : -1;
        conn.pulses.push({ pos: dir === 1 ? 0 : 1, dir } as NeuralPulse);
        conn.nextSpawn = t + conn.spawnInterval;
      }
      for (let i = conn.pulses.length - 1; i >= 0; i--) {
        conn.pulses[i].pos += conn.speed * 0.016 * conn.pulses[i].dir;
        const p = conn.pulses[i].pos;
        if (p > 1 + PULSE_WIDTH * 3 || p < -PULSE_WIDTH * 3) {
          conn.pulses.splice(i, 1);
        }
      }
    }

    const mw = mouseWorldRef.current;
    if (mw) {
      const [mx, my] = mw;
      const mouseHex = findNearestHex(mx, my, centers);

      if (mouseHex !== lastMouseHex.current) {
        lastMouseHex.current = mouseHex;
        const dists = neurons.map((n, i) => ({
          i,
          dist: Math.sqrt((centers[n][0] - mx) ** 2 + (centers[n][1] - my) ** 2),
        }));
        dists.sort((a, b) => a.dist - b.dist);
        const lineThreshold = HEX_R * 0.6;
        const newConns: MouseConnection[] = [];
        for (let k = 0; k < Math.min(MOUSE_CONN_COUNT, dists.length); k++) {
          const ni = dists[k].i;
          const [nx, ny] = centers[neurons[ni]];
          const hexes = hexesAlongLine(mx, my, nx, ny, centers, lineThreshold);
          if (hexes.length >= 3 && hexes.length <= 30) {
            newConns.push({ hexes, neuronIdx: ni, pulsePos: 0 });
          }
        }
        mouseConnsRef.current = newConns;
      }

      for (const mc of mouseConnsRef.current) {
        mc.pulsePos += MOUSE_PULSE_SPEED * 0.016;
        if (mc.pulsePos > 1.3) mc.pulsePos = 0;
      }
    } else {
      lastMouseHex.current = -1;
      mouseConnsRef.current = [];
    }

    const glowMap = new Float32Array(centers.length);

    for (const n of neurons) {
      glowMap[n] = Math.max(glowMap[n], 0.18 + Math.sin(t * 0.6 + n * 0.3) * 0.07);
    }

    for (const conn of connections) {
      for (const pulse of conn.pulses) {
        for (const { idx, t: hexT } of conn.hexes) {
          const dist = Math.abs(hexT - pulse.pos);
          const brightness = Math.exp(-(dist * dist) / (2 * PULSE_WIDTH * PULSE_WIDTH));
          if (brightness > 0.01) {
            glowMap[idx] = Math.max(glowMap[idx], brightness);
          }
        }
      }
    }

    if (mw && lastMouseHex.current >= 0) {
      glowMap[lastMouseHex.current] = Math.max(glowMap[lastMouseHex.current], 0.6);
      for (const mc of mouseConnsRef.current) {
        for (const { idx, t: hexT } of mc.hexes) {
          const dist = Math.abs(hexT - mc.pulsePos);
          const brightness = Math.exp(-(dist * dist) / (2 * PULSE_WIDTH * PULSE_WIDTH));
          if (brightness > 0.01) {
            glowMap[idx] = Math.max(glowMap[idx], brightness);
          }
        }
      }
    }

    const waveZ = (x: number, y: number) =>
      Math.sin(x * 0.18 + t * 0.4) * 0.5 +
      Math.cos(y * 0.14 + t * 0.28) * 0.38 +
      Math.sin((x + y) * 0.09 + t * 0.15) * 0.25;

    const wp = linesRef.current.geometry.attributes.position.array as Float32Array;
    const wc = linesRef.current.geometry.attributes.color.array as Float32Array;
    const VPH = 12;
    const BASE_A = 0.055;

    for (let h = 0; h < centers.length; h++) {
      const g = glowMap[h];
      const isNeuron = neuronSet.has(h);
      const neuronBoost = isNeuron ? 0.08 : 0;
      const a = g > 0.01 ? BASE_A + neuronBoost + g * 0.55 : BASE_A + neuronBoost;
      const intensity = g > 0.05 ? Math.min(g, 1) : 0;
      const bi = h * VPH * 3;
      for (let v = 0; v < VPH; v++) {
        const pi = bi + v * 3;
        wp[pi + 2] = waveZ(baseWire[pi], baseWire[pi + 1]);
        wc[pi] = a;
        wc[pi + 1] = intensity;
        wc[pi + 2] = 0;
      }
    }

    linesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.attributes.color.needsUpdate = true;
  });

  return <lineSegments ref={linesRef} geometry={wireGeo} material={wireMat} />;
}

function ndcToWorld(ndcX: number, ndcY: number, camera: THREE.Camera): [number, number] {
  const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
  const dir = vec.sub(camera.position).normalize();
  const dist = -camera.position.z / dir.z;
  return [camera.position.x + dir.x * dist, camera.position.y + dir.y * dist];
}

function MouseProjector({ mouseWorldRef }: { mouseWorldRef: React.RefObject<[number, number] | null> }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    if (pointer.x !== 0 || pointer.y !== 0) {
      (mouseWorldRef as React.MutableRefObject<[number, number] | null>).current = ndcToWorld(
        pointer.x,
        pointer.y,
        camera,
      );
    }
  });
  return null;
}

const HoneycombBackground = ({ mouseWorldRef }: { mouseWorldRef: React.RefObject<[number, number] | null> }) => (
  <div
    className="absolute inset-0 overflow-hidden"
    style={{
      opacity: 0,
      animation: 'hcIn 2s ease-out 0.5s forwards',
      maskImage: 'radial-gradient(ellipse 110% 90% at 50% 35%, black 30%, transparent 95%)',
      WebkitMaskImage: 'radial-gradient(ellipse 110% 90% at 50% 35%, black 30%, transparent 95%)',
    }}
  >
    <style>{`@keyframes hcIn { to { opacity: 1; } }`}</style>
    <Canvas
      camera={{ position: [0, -5, 22], fov: 70 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <MouseProjector mouseWorldRef={mouseWorldRef} />
      <HoneycombWave mouseWorldRef={mouseWorldRef} />
    </Canvas>
  </div>
);

export default HoneycombBackground;
