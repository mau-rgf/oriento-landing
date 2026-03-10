import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

/* ============================================================
   CONSTANTES
   ============================================================ */

const NUM_PONTOS = 1000;
const RAIO_ESFERA = 2.5;
const DISTANCIA_MAX_LINHA = 1.2;
const MAX_LINHAS = 180;
const NUM_ARCOS = 12;
const NUM_VIAJANTES = 6;
const VELOCIDADE_ROTACAO_Y = 0.06;
const VELOCIDADE_ROTACAO_X = 0.012;

/* ============================================================
   CORES - distribuicao: 50% roxo, 30% azul, 20% ciano
   ============================================================ */

const COR_ROXA_HEX = '#7c5cfc';
const COR_AZUL_HEX = '#38bdf8';
const COR_CIANO_HEX = '#22d3ee';

const COR_ROXA = new THREE.Color(COR_ROXA_HEX);
const COR_AZUL = new THREE.Color(COR_AZUL_HEX);
const COR_CIANO = new THREE.Color(COR_CIANO_HEX);

// Indices de corte para distribuicao de cores
const CORTE_ROXO = Math.floor(NUM_PONTOS * 0.5);
const CORTE_AZUL = Math.floor(NUM_PONTOS * 0.8);

function escolherCor(indice: number): THREE.Color {
  if (indice < CORTE_ROXO) return COR_ROXA;
  if (indice < CORTE_AZUL) return COR_AZUL;
  return COR_CIANO;
}

/* ============================================================
   FIBONACCI SPHERE - distribuicao uniforme de pontos na esfera
   ============================================================ */

interface PontosGerados {
  posicoes: Float32Array;
  cores: Float32Array;
  tamanhos: Float32Array;
}

function gerarPontosEsfera(n: number, raio: number): PontosGerados {
  const posicoes = new Float32Array(n * 3);
  const cores = new Float32Array(n * 3);
  const tamanhos = new Float32Array(n);
  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < n; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / n);
    const phi = (2 * Math.PI * i) / goldenRatio;

    const x = raio * Math.sin(theta) * Math.cos(phi);
    const y = raio * Math.sin(theta) * Math.sin(phi);
    const z = raio * Math.cos(theta);

    posicoes[i * 3] = x;
    posicoes[i * 3 + 1] = y;
    posicoes[i * 3 + 2] = z;

    // Tamanho variavel entre 0.012 e 0.045 para dar profundidade
    tamanhos[i] = 0.012 + Math.random() * 0.033;

    // Cor do ponto
    const cor = escolherCor(i);
    cores[i * 3] = cor.r;
    cores[i * 3 + 1] = cor.g;
    cores[i * 3 + 2] = cor.b;
  }

  return { posicoes, cores, tamanhos };
}

/* ============================================================
   CALCULO DE LINHAS DE CONEXAO (com BufferGeometry)
   ============================================================ */

interface LinhasBuffer {
  posicoes: Float32Array;
  cores: Float32Array;
  count: number;
}

function calcularLinhas(positions: Float32Array, distMax: number, maxLinhas: number): LinhasBuffer {
  const numPontos = positions.length / 3;
  const linhasPosicoes: number[] = [];
  const linhasCores: number[] = [];
  let count = 0;

  for (let i = 0; i < numPontos && count < maxLinhas; i += 2) {
    const ax = positions[i * 3];
    const ay = positions[i * 3 + 1];
    const az = positions[i * 3 + 2];

    for (let j = i + 1; j < numPontos && count < maxLinhas; j += 2) {
      const bx = positions[j * 3];
      const by = positions[j * 3 + 1];
      const bz = positions[j * 3 + 2];

      const dx = ax - bx;
      const dy = ay - by;
      const dz = az - bz;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < distMax) {
        linhasPosicoes.push(ax, ay, az, bx, by, bz);

        // Opacidade baseada na distancia: mais perto = mais visivel
        const opacidadeNormalizada = 1 - dist / distMax;
        const alpha = 0.06 + opacidadeNormalizada * 0.14;

        const corA = escolherCor(i);
        const corB = escolherCor(j);

        linhasCores.push(
          corA.r * alpha,
          corA.g * alpha,
          corA.b * alpha,
          alpha,
          corB.r * alpha,
          corB.g * alpha,
          corB.b * alpha,
          alpha,
        );

        count++;
      }
    }
  }

  return {
    posicoes: new Float32Array(linhasPosicoes),
    cores: new Float32Array(linhasCores),
    count,
  };
}

/* ============================================================
   ARCOS (great circle arcs) - curvas entre pontos distantes
   ============================================================ */

interface ArcoData {
  pontos: Float32Array; // Pontos da curva (numSegmentos * 3)
  cor: THREE.Color;
  opacidade: number;
}

function gerarArcos(positions: Float32Array, numArcos: number, raio: number): ArcoData[] {
  const arcos: ArcoData[] = [];
  const numPontos = positions.length / 3;
  const segmentos = 32; // Segmentos da curva

  for (let a = 0; a < numArcos; a++) {
    // Escolher 2 pontos distantes (separacao minima de raio * 1.5)
    let tentativas = 0;
    let iA = 0;
    let iB = 0;

    while (tentativas < 100) {
      iA = Math.floor(Math.random() * numPontos);
      iB = Math.floor(Math.random() * numPontos);

      if (iA === iB) {
        tentativas++;
        continue;
      }

      const dx = positions[iA * 3] - positions[iB * 3];
      const dy = positions[iA * 3 + 1] - positions[iB * 3 + 1];
      const dz = positions[iA * 3 + 2] - positions[iB * 3 + 2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      // Distancia entre 2.5 e 4.5 (pontos bem separados no globo)
      if (dist > raio * 1.0 && dist < raio * 1.8) break;
      tentativas++;
    }

    const pA = new THREE.Vector3(positions[iA * 3], positions[iA * 3 + 1], positions[iA * 3 + 2]);
    const pB = new THREE.Vector3(positions[iB * 3], positions[iB * 3 + 1], positions[iB * 3 + 2]);

    // Ponto de controle: ponto medio elevado acima da superficie
    const meio = pA.clone().add(pB).multiplyScalar(0.5);
    const elevacao = raio * (0.3 + Math.random() * 0.4); // Elevacao variavel
    meio.normalize().multiplyScalar(raio + elevacao);

    // Gerar curva quadratica de Bezier
    const curva = new THREE.QuadraticBezierCurve3(pA, meio, pB);
    const pontosArco = curva.getPoints(segmentos);

    const pontosFlat = new Float32Array(pontosArco.length * 3);
    for (let p = 0; p < pontosArco.length; p++) {
      pontosFlat[p * 3] = pontosArco[p].x;
      pontosFlat[p * 3 + 1] = pontosArco[p].y;
      pontosFlat[p * 3 + 2] = pontosArco[p].z;
    }

    // Cor do arco: gradiente roxo -> ciano
    const t = a / numArcos;
    const cor = new THREE.Color().copy(COR_ROXA).lerp(COR_CIANO, t);

    arcos.push({
      pontos: pontosFlat,
      cor,
      opacidade: 0.25 + Math.random() * 0.3,
    });
  }

  return arcos;
}

/* ============================================================
   PARTICULAS VIAJANTES - pontos que percorrem os arcos
   ============================================================ */

interface ViajanteData {
  arcoIndex: number;
  velocidade: number; // 0-1 progress por segundo
  offset: number; // offset inicial
  cor: THREE.Color;
  tamanho: number;
}

function gerarViajantes(numArcos: number, numViajantes: number): ViajanteData[] {
  const viajantes: ViajanteData[] = [];

  for (let i = 0; i < numViajantes; i++) {
    const t = i / numViajantes;
    viajantes.push({
      arcoIndex: Math.floor(Math.random() * numArcos),
      velocidade: 0.15 + Math.random() * 0.25,
      offset: Math.random(),
      cor: new THREE.Color().copy(COR_ROXA).lerp(COR_CIANO, t),
      tamanho: 0.035 + Math.random() * 0.025,
    });
  }

  return viajantes;
}

/* ============================================================
   SHADER: Pontos com tamanhos variados via atributo
   ============================================================ */

const pontosVertexShader = `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;

    // Alpha baseado na profundidade (pontos atras ficam mais transparentes)
    float depth = clamp(-mvPosition.z / 8.0, 0.0, 1.0);
    vAlpha = mix(0.4, 1.0, 1.0 - depth);
  }
`;

const pontosFragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Circulo suave com borda glow
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.15, dist) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

/* ============================================================
   COMPONENTE: Atmosfera (glow sutil ao redor do globo)
   ============================================================ */

const atmosferaVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosferaFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    float intensity = pow(0.5 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 5.0);
    // Gradiente roxo muito sutil apenas na borda extrema
    vec3 corBase = vec3(0.486, 0.361, 0.988);
    gl_FragColor = vec4(corBase, intensity * 0.06);
  }
`;

/* ============================================================
   COMPONENTE INTERNO: Linhas de conexao (BufferGeometry unico)
   ============================================================ */

function LinhasConexao({ dados }: { dados: LinhasBuffer }) {
  const geometryRef = useRef<THREE.BufferGeometry>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(dados.posicoes, 3));
    return geo;
  }, [dados.posicoes]);

  return (
    <lineSegments ref={geometryRef as never} geometry={geometry}>
      <lineBasicMaterial
        color="#7c5cfc"
        transparent
        opacity={0.15}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </lineSegments>
  );
}

/* ============================================================
   COMPONENTE INTERNO: Arcos curvos (great circle arcs)
   ============================================================ */

function ArcosGlobe({ arcos }: { arcos: ArcoData[] }) {
  // Criar objetos THREE.Line via useMemo para evitar recreacao a cada render
  const lineObjects = useMemo(() => {
    return arcos.map((arco) => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(arco.pontos, 3));

      const material = new THREE.LineBasicMaterial({
        color: arco.cor,
        transparent: true,
        opacity: arco.opacidade,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      return new THREE.Line(geometry, material);
    });
  }, [arcos]);

  return (
    <group>
      {lineObjects.map((lineObj, i) => (
        <primitive key={i} object={lineObj} />
      ))}
    </group>
  );
}

/* ============================================================
   COMPONENTE INTERNO: Particulas viajantes ao longo dos arcos
   ============================================================ */

function ParticulasViajantes({ viajantes, arcos }: { viajantes: ViajanteData[]; arcos: ArcoData[] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Atualiza posicoes a cada frame
  useFrame((state) => {
    if (!meshRef.current) return;
    const tempo = state.clock.getElapsedTime();

    for (let i = 0; i < viajantes.length; i++) {
      const v = viajantes[i];
      const arco = arcos[v.arcoIndex];
      if (!arco) continue;

      const numPontosArco = arco.pontos.length / 3;

      // Progress ao longo do arco (vai e volta)
      const progressRaw = (tempo * v.velocidade + v.offset) % 2;
      const progress = progressRaw > 1 ? 2 - progressRaw : progressRaw;

      // Index no array de pontos do arco
      const idx = Math.min(Math.floor(progress * (numPontosArco - 1)), numPontosArco - 1);

      dummy.position.set(arco.pontos[idx * 3], arco.pontos[idx * 3 + 1], arco.pontos[idx * 3 + 2]);
      dummy.scale.setScalar(v.tamanho * 15);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);

      // Cor da particula viajante
      meshRef.current.setColorAt(i, v.cor);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, viajantes.length]}>
      <sphereGeometry args={[0.03, 4, 4]} />
      <meshBasicMaterial transparent opacity={0.9} depthWrite={false} blending={THREE.NormalBlending} />
    </instancedMesh>
  );
}

/* ============================================================
   COMPONENTE INTERNO: GLOBO (renderizado dentro do Canvas)
   ============================================================ */

function GloboInterno() {
  const grupoRef = useRef<THREE.Group>(null);

  // Gerar toda a geometria uma unica vez
  const { pontos, linhas, arcos, viajantes } = useMemo(() => {
    const pts = gerarPontosEsfera(NUM_PONTOS, RAIO_ESFERA);
    const lns = calcularLinhas(pts.posicoes, DISTANCIA_MAX_LINHA, MAX_LINHAS);
    const arcs = gerarArcos(pts.posicoes, NUM_ARCOS, RAIO_ESFERA);
    const vjs = gerarViajantes(arcs.length, NUM_VIAJANTES);
    return { pontos: pts, linhas: lns, arcos: arcs, viajantes: vjs };
  }, []);

  // Geometria dos pontos com tamanhos variados
  const pontosGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pontos.posicoes, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(pontos.tamanhos, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(pontos.cores, 3));
    return geo;
  }, [pontos]);

  // Material customizado para pontos com tamanho variavel
  const pontosMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: pontosVertexShader,
      fragmentShader: pontosFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
  }, []);

  // Rotacao continua
  useFrame((state, delta) => {
    if (grupoRef.current) {
      grupoRef.current.rotation.y += delta * VELOCIDADE_ROTACAO_Y;
      grupoRef.current.rotation.x += delta * VELOCIDADE_ROTACAO_X;

      // Efeito de respiro: scale oscila entre 1.0 e 1.02
      const tempo = state.clock.getElapsedTime();
      const escala = 1.0 + 0.01 * (1 + Math.sin((tempo / 5) * Math.PI * 2));
      grupoRef.current.scale.setScalar(escala);
    }
  });

  return (
    <group ref={grupoRef} rotation={[0.15, 0, 0.08]}>
      {/* Atmosfera (glow sutil) */}
      <mesh>
        <sphereGeometry args={[RAIO_ESFERA * 1.08, 24, 24]} />
        <shaderMaterial
          vertexShader={atmosferaVertexShader}
          fragmentShader={atmosferaFragmentShader}
          transparent
          depthWrite={false}
          side={THREE.BackSide}
          blending={THREE.NormalBlending}
        />
      </mesh>

      {/* Pontos com tamanhos e cores variados */}
      <points geometry={pontosGeometry} material={pontosMaterial} />

      {/* Linhas de conexao (BufferGeometry unico para performance) */}
      <LinhasConexao dados={linhas} />

      {/* Arcos curvos (great circle arcs) */}
      <ArcosGlobe arcos={arcos} />

      {/* Particulas viajantes ao longo dos arcos */}
      <ParticulasViajantes viajantes={viajantes} arcos={arcos} />
    </group>
  );
}

/* ============================================================
   COMPONENTE PRINCIPAL: DataGlobe
   ============================================================ */

export default function DataGlobe({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1]}
        style={{ background: 'transparent' }}
      >
        <GloboInterno />
      </Canvas>
    </div>
  );
}
