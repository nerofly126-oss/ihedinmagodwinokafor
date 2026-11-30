import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { CatmullRomCurve3, Vector3 } from "three";

const INK = "#030405";
const EYE = "#f7fbff";

function InkRibbon({ points, radius = 0.045 }: { points: [number, number, number][]; radius?: number }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map(([x, y, z]) => new Vector3(x, y, z))), [points]);
  return (
    <mesh>
      <tubeGeometry args={[curve, 64, radius, 7, false]} />
      <meshBasicMaterial color={INK} />
    </mesh>
  );
}

function Wraith({ position, scale }: { position: [number, number, number]; scale: number }) {
  const figure = useRef<Group>(null);
  const leftEye = useRef<Mesh>(null);
  const rightEye = useRef<Mesh>(null);
  useFrame((state) => {
    if (figure.current) {
      figure.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.07;
      figure.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.42) * 0.06;
    }
    const pulse = 0.82 + Math.sin(state.clock.elapsedTime * 1.6) * 0.12;
    if (leftEye.current) leftEye.current.scale.set(0.13 * pulse, 0.2 * pulse, 0.055);
    if (rightEye.current) rightEye.current.scale.set(0.13 * pulse, 0.2 * pulse, 0.055);
  });

  const ribbons: { points: [number, number, number][]; radius: number }[] = [
    { points: [[-0.05, 0.65, 0.02], [-0.65, 1.18, -0.03], [-1.18, 1.08, -0.08], [-1.4, 0.32, 0.02], [-1.05, -0.06, 0.05], [-1.45, -0.84, 0.02], [-0.7, -1.28, 0.06]], radius: 0.075 },
    { points: [[0.05, 0.68, 0.02], [0.68, 1.2, -0.03], [1.28, 1.08, -0.04], [1.42, 0.38, 0.02], [1.04, -0.02, 0.08], [1.52, -0.72, 0.02], [0.72, -1.25, 0.02]], radius: 0.07 },
    { points: [[-0.28, 0.22, 0.12], [-0.85, 0.58, 0.08], [-1.7, 0.2, -0.04], [-1.3, -0.58, 0.02], [-0.45, -0.22, 0.12], [0.1, -1.4, 0.04], [0.72, -1.04, -0.02]], radius: 0.045 },
    { points: [[0.28, 0.2, 0.11], [0.95, 0.55, 0.05], [1.72, 0.12, -0.04], [1.32, -0.58, 0.02], [0.48, -0.18, 0.12], [-0.1, -1.45, 0.04], [-0.74, -1.02, -0.02]], radius: 0.042 },
    { points: [[-0.5, -0.55, 0.1], [-0.15, -1.0, 0.12], [0.06, -1.76, 0.1], [0.55, -1.15, 0.02], [0.2, -0.72, 0.1]], radius: 0.085 },
    { points: [[-1.25, 1.15, -0.2], [-0.65, 1.56, -0.18], [0.15, 1.48, -0.18], [0.78, 1.73, -0.16], [1.32, 1.1, -0.2]], radius: 0.055 },
  ];

  return (
    <group ref={figure} position={position} scale={scale}>
      {/* Soft charcoal halo behind the ink silhouette. */}
      <mesh position={[0, 0.08, -0.42]} scale={[2.45, 2.32, 0.15]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshBasicMaterial color="#a7a7aa" transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.08, -0.3]} rotation={[0, 0, 0.16]}>
        <torusGeometry args={[1.82, 0.025, 8, 128]} />
        <meshBasicMaterial color="#c0c0c2" transparent opacity={0.24} />
      </mesh>
      <mesh position={[0, 0.08, -0.28]} rotation={[0, 0, -0.24]}>
        <torusGeometry args={[2.06, 0.018, 8, 128]} />
        <meshBasicMaterial color="#929296" transparent opacity={0.2} />
      </mesh>
      {/* Shadow head and tapered body. */}
      <mesh position={[0, 0.5, 0.1]} scale={[0.48, 0.55, 0.28]}>
        <sphereGeometry args={[1, 24, 20]} />
        <meshBasicMaterial color="#020203" />
      </mesh>
      <mesh position={[0, -0.62, 0.02]} rotation={[Math.PI, 0, 0]} scale={[0.62, 1.05, 0.42]}>
        <coneGeometry args={[1, 1.75, 8]} />
        <meshBasicMaterial color="#010102" />
      </mesh>
      {ribbons.map((ribbon, index) => <InkRibbon key={index} {...ribbon} />)}
      <mesh ref={leftEye} position={[-0.19, 0.53, 0.37]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshBasicMaterial color={EYE} toneMapped={false} />
      </mesh>
      <mesh ref={rightEye} position={[0.19, 0.53, 0.37]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshBasicMaterial color={EYE} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0.52, 0.7]} color="#d8e7f4" intensity={1.2} distance={3.2} />
    </group>
  );
}

function AshParticle({ position, scale, phase }: { position: [number, number, number]; scale: number; phase: number }) {
  const particle = useRef<Mesh>(null);
  useFrame((state) => {
    if (!particle.current) return;
    particle.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.35 + phase) * 0.14;
    particle.current.rotation.z += 0.002;
  });
  return (
    <mesh ref={particle} position={position} scale={scale}>
      <planeGeometry args={[0.12, 0.035]} />
      <meshBasicMaterial color="#d9d9dc" transparent opacity={0.35} />
    </mesh>
  );
}

function ParallaxGroup({ children }: { children: React.ReactNode }) {
  const group = useRef<Group>(null);
  const { pointer, viewport } = useThree();
  const fit = Math.min(1, viewport.width / 11);
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += (pointer.x * 0.08 - group.current.rotation.y) * 0.018;
    group.current.rotation.x += (-pointer.y * 0.06 - group.current.rotation.x) * 0.018;
  });
  return <group ref={group} scale={fit}>{children}</group>;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMobile;
}

export default function Scene3D() {
  const isMobile = useIsMobile();
  const particles = useMemo(() => [
    { position: [-4.7, 1.5, -0.5] as [number, number, number], scale: 0.8, phase: 1 },
    { position: [-3.4, -1.8, 0] as [number, number, number], scale: 0.55, phase: 3 },
    { position: [4.5, -1.2, -0.4] as [number, number, number], scale: 0.75, phase: 5 },
    { position: [3.9, 2.1, -0.6] as [number, number, number], scale: 0.5, phase: 2 },
    { position: [0.7, 2.9, -1] as [number, number, number], scale: 0.65, phase: 4 },
  ], []);
  const dpr: [number, number] = isMobile ? [1, 1.1] : [1, 1.4];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#fff4c4]">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={dpr} gl={{ antialias: !isMobile, alpha: true }}>
        <fog attach="fog" args={["#fff4c4", 8, 18]} />
        <ambientLight intensity={0.82} />
        <directionalLight position={[3, 5, 6]} intensity={0.65} color="#d9d9dc" />
        <Suspense fallback={null}>
          <ParallaxGroup>
            <Wraith position={isMobile ? [0.8, -0.1, -2.4] : [2.7, -0.05, -2.2]} scale={isMobile ? 0.8 : 1.08} />
            {(isMobile ? particles.slice(0, 3) : particles).map((particle, index) => (
              <AshParticle key={index} {...particle} />
            ))}
          </ParallaxGroup>
        </Suspense>
      </Canvas>
    </div>
  );
}
