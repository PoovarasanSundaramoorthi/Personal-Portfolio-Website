"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { pipelineNodes, PipelineNode } from "@/data/portfolio";
import { useIsCompactViewport, useReducedMotion } from "@/hooks/useSceneCapabilities";

interface HeroSceneProps {
  selectedId: string;
  onSelect: (node: PipelineNode) => void;
}

function getNodePosition(index: number, isCompact: boolean): [number, number, number] {
  if (isCompact) {
    // 3 columns x 2 rows on mobile so nothing clips at the edges
    const col = index % 3;
    const row = Math.floor(index / 3);
    return [(col - 1) * 2.25, row === 0 ? 0.95 : -0.85, 0];
  }
  const x = -4.0 + index * 1.6;
  const y = index % 2 === 0 ? 0.24 : -0.2;
  return [x, y, 0];
}

function FloatingGeometry({ reducedMotion }: { reducedMotion: boolean }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(t * 0.25) * 0.2 + 0.65;
      ringRef.current.rotation.y = t * 0.12;
    }
    if (octaRef.current) {
      octaRef.current.rotation.y = -t * 0.28;
      octaRef.current.position.y = 1.6 + Math.sin(t * 0.8) * 0.1;
    }
    if (icoRef.current) {
      icoRef.current.rotation.z = t * 0.2;
      icoRef.current.position.y = -1.45 + Math.cos(t * 0.7) * 0.1;
    }
  });

  return (
    <group>
      <mesh ref={ringRef} position={[0, 0, -1.55]}>
        <torusGeometry args={[3.5, 0.016, 12, 72]} />
        <meshStandardMaterial color="#4CC9F0" transparent opacity={0.2} emissive="#4CC9F0" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={octaRef} position={[-3.3, 1.6, -1.1]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#FF6B4A" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={icoRef} position={[3.4, -1.45, -1.0]}>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#7B6CF6" wireframe transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function DataPulse({ reducedMotion, isCompact }: { reducedMotion: boolean; isCompact: boolean }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        pipelineNodes.map((_, index) => {
          const [x, y] = getNodePosition(index, isCompact);
          return new THREE.Vector3(x, y, 0.12);
        })
      ),
    [isCompact]
  );

  useFrame(({ clock }) => {
    if (!pulseRef.current || reducedMotion) return;
    const progress = (clock.getElapsedTime() * 0.075) % 1;
    pulseRef.current.position.copy(curve.getPoint(progress));
  });

  const [startX, startY] = getNodePosition(0, isCompact);

  return (
    <mesh ref={pulseRef} position={[startX, startY, 0.12]}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshStandardMaterial color="#EEF2FF" emissive="#4CC9F0" emissiveIntensity={1.6} />
    </mesh>
  );
}

function NodeConnection({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const midX = (start[0] + end[0]) / 2;
  const midY = (start[1] + end[1]) / 2;
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.max(0.2, Math.hypot(dx, dy) - 0.85);
  const angle = Math.atan2(dy, dx);

  return (
    <mesh position={[midX, midY, -0.06]} rotation={[0, 0, angle]}>
      <boxGeometry args={[length, 0.028, 0.028]} />
      <meshStandardMaterial color="#EEF2FF" transparent opacity={0.26} />
    </mesh>
  );
}

function PipelineNodeBlock({
  node,
  index,
  selected,
  onSelect,
  reducedMotion,
  isCompact,
}: {
  node: PipelineNode;
  index: number;
  selected: boolean;
  onSelect: (node: PipelineNode) => void;
  reducedMotion: boolean;
  isCompact: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const position = getNodePosition(index, isCompact);

  useFrame(() => {
    if (!meshRef.current) return;
    const targetScale = selected ? 1.14 : hovered ? 1.07 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
  });

  return (
    <group position={position}>
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.12}
      >
        <mesh
          ref={meshRef}
          castShadow
          receiveShadow
          onClick={(event) => {
            event.stopPropagation();
            onSelect(node);
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
        >
          <boxGeometry args={[0.92, 0.68, 0.26]} />
          <meshStandardMaterial
            color={node.color}
            roughness={0.34}
            metalness={0.14}
            emissive={selected || hovered ? node.color : "#000000"}
            emissiveIntensity={selected ? 0.34 : hovered ? 0.18 : 0}
          />
        </mesh>
      </Float>
      <Html position={[0, -0.58, 0]} center zIndexRange={[10, 0]}>
        <button
          type="button"
          className={`scene-pill ${selected ? "selected" : ""}`}
          onClick={() => onSelect(node)}
          aria-label={`${node.label}: ${node.detail}`}
        >
          {node.label}
        </button>
      </Html>
    </group>
  );
}

function InteractivePipelineRig({
  selectedId,
  onSelect,
  reducedMotion,
  isCompact,
}: HeroSceneProps & { reducedMotion: boolean; isCompact: boolean }) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (!rigRef.current || reducedMotion) return;
    const targetRotY = pointer.x * 0.12;
    const targetRotX = -pointer.y * 0.07;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.06);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.06);
  });

  return (
    <group ref={rigRef}>
      <FloatingGeometry reducedMotion={reducedMotion} />
      {pipelineNodes.map((node, index) => (
        <PipelineNodeBlock
          key={node.id}
          node={node}
          index={index}
          selected={selectedId === node.id}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
          isCompact={isCompact}
        />
      ))}
      {pipelineNodes.slice(0, -1).map((_, index) => (
        <NodeConnection
          key={index}
          start={getNodePosition(index, isCompact)}
          end={getNodePosition(index + 1, isCompact)}
        />
      ))}
      <DataPulse reducedMotion={reducedMotion} isCompact={isCompact} />
    </group>
  );
}

export default function HeroScene({ selectedId, onSelect }: HeroSceneProps) {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompactViewport(720);

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, isCompact ? 8.2 : 8.4], fov: 38 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#101A3D"]} />
        <ambientLight intensity={1.15} />
        <directionalLight
          position={[5, 7, 8]}
          intensity={2.4}
          color="#EEF2FF"
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <pointLight position={[-4, -2, 4]} intensity={14} distance={12} color="#4CC9F0" />
        <pointLight position={[4, 2, 3]} intensity={8} distance={10} color="#FF6B4A" />

        <InteractivePipelineRig
          selectedId={selectedId}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
          isCompact={isCompact}
        />

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2} position={[0, 5, 3]} scale={[8, 2, 1]} color="#EEF2FF" />
          <Lightformer form="circle" intensity={1.5} position={[-5, 0, 2]} scale={3} color="#4CC9F0" />
          <Lightformer form="circle" intensity={1.2} position={[5, -2, 2]} scale={3} color="#FF6B4A" />
        </Environment>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.25}
          maxPolarAngle={Math.PI / 1.75}
          rotateSpeed={0.35}
        />
      </Suspense>
    </Canvas>
  );
}
