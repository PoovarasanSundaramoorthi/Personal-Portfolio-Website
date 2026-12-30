"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, OrbitControls } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { skillGroups, SkillGroup } from "@/data/portfolio";
import { useIsCompactViewport, useReducedMotion } from "@/hooks/useSceneCapabilities";

interface SkillsSceneProps {
  activeGroupId: string;
  onSelectGroup: (group: SkillGroup) => void;
}

const positions: [number, number, number][] = [
  [-2.05, 0.95, 0],
  [2.05, 0.95, 0],
  [-2.05, -0.9, 0],
  [2.05, -0.9, 0],
];

function SkillClusterNode({
  group,
  index,
  selected,
  onSelect,
  reducedMotion,
}: {
  group: SkillGroup;
  index: number;
  selected: boolean;
  onSelect: (group: SkillGroup) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      if (!reducedMotion) {
        meshRef.current.rotation.y = clock.getElapsedTime() * (selected ? 0.55 : 0.25) + index;
        meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.4 + index) * 0.2;
      }
      const targetScale = selected ? 1.2 : hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
    }
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = -clock.getElapsedTime() * 0.35;
    }
  });

  const renderGeometry = () => {
    switch (index % 4) {
      case 0:
        return <icosahedronGeometry args={[0.5, 0]} />;
      case 1:
        return <octahedronGeometry args={[0.52, 0]} />;
      case 2:
        return <dodecahedronGeometry args={[0.48, 0]} />;
      default:
        return <torusKnotGeometry args={[0.34, 0.11, 64, 12]} />;
    }
  };

  return (
    <group position={positions[index]}>
      <Float
        speed={reducedMotion ? 0 : 1.1}
        floatIntensity={reducedMotion ? 0 : 0.14}
        rotationIntensity={0}
      >
        <mesh
          ref={meshRef}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onSelect(group);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
        >
          {renderGeometry()}
          <meshStandardMaterial
            color={group.color}
            roughness={0.32}
            metalness={0.22}
            emissive={selected || hovered ? group.color : "#000000"}
            emissiveIntensity={selected ? 0.35 : hovered ? 0.2 : 0}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[0.74, 0.015, 12, 48]} />
          <meshStandardMaterial
            color={group.color}
            transparent
            opacity={selected ? 0.75 : hovered ? 0.45 : 0.16}
            emissive={group.color}
            emissiveIntensity={selected ? 0.6 : 0.2}
          />
        </mesh>
      </Float>

      <Html position={[0, -0.82, 0]} center zIndexRange={[10, 0]}>
        <button
          type="button"
          className={`scene-pill ${selected ? "selected" : ""}`}
          onClick={() => onSelect(group)}
          aria-label={`${group.title}: ${group.summary}`}
        >
          {group.title}
        </button>
      </Html>
    </group>
  );
}

export default function SkillsScene({ activeGroupId, onSelectGroup }: SkillsSceneProps) {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompactViewport(720);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.1, isCompact ? 7.6 : 6.6], fov: 40 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#101A3D"]} />
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} color="#EEF2FF" />
        <pointLight position={[-4, -2, 4]} intensity={10} distance={12} color="#4CC9F0" />

        <group scale={isCompact ? 0.85 : 1}>
          {skillGroups.map((group, index) => (
            <SkillClusterNode
              key={group.id}
              group={group}
              index={index}
              selected={activeGroupId === group.id}
              onSelect={onSelectGroup}
              reducedMotion={reducedMotion}
            />
          ))}
        </group>

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={1.8} position={[0, 4, 3]} scale={[6, 2, 1]} color="#EEF2FF" />
          <Lightformer form="circle" intensity={1.4} position={[-4, 0, 2]} scale={3} color="#4CC9F0" />
        </Environment>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.65}
          rotateSpeed={0.35}
        />
      </Suspense>
    </Canvas>
  );
}
