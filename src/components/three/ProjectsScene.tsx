"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { projects, ProjectItem } from "@/data/portfolio";
import { useIsCompactViewport, useReducedMotion } from "@/hooks/useSceneCapabilities";

interface ProjectsSceneProps {
  activeProjectId: string;
  onSelectProject: (project: ProjectItem) => void;
}

const spacing = 2.85;

function CameraTransition({
  activeIndex,
  reducedMotion,
  isCompact,
}: {
  activeIndex: number;
  reducedMotion: boolean;
  isCompact: boolean;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.3, 6.0));
  const lookX = useRef(0);

  useFrame(() => {
    // Keep all 3 sculptures framed on desktop while smoothly shifting focus
    const panFactor = isCompact ? 1.0 : 0.45;
    const xTarget = (activeIndex - 1) * spacing * panFactor;
    const zTarget = isCompact ? 5.6 : 5.9;
    targetPos.current.set(xTarget, 0.3, zTarget);

    if (reducedMotion) {
      camera.position.copy(targetPos.current);
      camera.lookAt(xTarget, -0.08, 0);
      return;
    }

    camera.position.lerp(targetPos.current, 0.08);
    lookX.current = THREE.MathUtils.lerp(lookX.current, xTarget, 0.08);
    camera.lookAt(lookX.current, -0.08, 0);
  });

  return null;
}

function ProjectConstruct({
  project,
  index,
  selected,
  onSelect,
  reducedMotion,
}: {
  project: ProjectItem;
  index: number;
  selected: boolean;
  onSelect: (project: ProjectItem) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const xPos = (index - 1) * spacing;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y = clock.getElapsedTime() * (selected ? 0.42 : 0.18) + index;
    }
    const targetScale = selected ? 1.12 : hovered ? 1.04 : 0.88;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
  });

  const renderSculpture = () => {
    if (index === 0) {
      return (
        <>
          <mesh castShadow>
            <icosahedronGeometry args={[0.56, 0]} />
            <meshStandardMaterial
              color={project.accent}
              roughness={0.3}
              metalness={0.25}
              emissive={selected || hovered ? project.accent : "#000000"}
              emissiveIntensity={selected ? 0.32 : 0.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0.4, 0]}>
            <torusGeometry args={[0.88, 0.025, 12, 48]} />
            <meshStandardMaterial color="#EEF2FF" transparent opacity={0.5} />
          </mesh>
          <mesh position={[0.86, 0.28, 0]}>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color="#4CC9F0" roughness={0.35} />
          </mesh>
          <mesh position={[-0.82, -0.26, 0.2]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color="#7B6CF6" roughness={0.35} />
          </mesh>
        </>
      );
    }
    if (index === 1) {
      return (
        <>
          <mesh castShadow>
            <sphereGeometry args={[0.45, 24, 24]} />
            <meshStandardMaterial
              color={project.accent}
              roughness={0.25}
              metalness={0.2}
              emissive={selected || hovered ? project.accent : "#000000"}
              emissiveIntensity={selected ? 0.35 : 0.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[0.74, 0.028, 14, 56]} />
            <meshStandardMaterial color="#EEF2FF" transparent opacity={0.55} />
          </mesh>
          <mesh rotation={[-Math.PI / 2.6, 0.4, 0]}>
            <torusGeometry args={[0.98, 0.02, 14, 56]} />
            <meshStandardMaterial color="#FF6B4A" transparent opacity={0.48} />
          </mesh>
        </>
      );
    }
    return (
      <>
        <mesh position={[-0.4, -0.1, 0]} castShadow>
          <boxGeometry args={[0.24, 0.78, 0.24]} />
          <meshStandardMaterial color="#4CC9F0" roughness={0.32} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.24, 1.18, 0.24]} />
          <meshStandardMaterial
            color={project.accent}
            roughness={0.3}
            metalness={0.2}
            emissive={selected || hovered ? project.accent : "#000000"}
            emissiveIntensity={selected ? 0.35 : 0.15}
          />
        </mesh>
        <mesh position={[0.4, -0.2, 0]} castShadow>
          <boxGeometry args={[0.24, 0.56, 0.24]} />
          <meshStandardMaterial color="#FF6B4A" roughness={0.32} metalness={0.18} />
        </mesh>
      </>
    );
  };

  return (
    <group position={[xPos, 0.12, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.05}
        floatIntensity={reducedMotion ? 0 : 0.12}
        rotationIntensity={0}
      >
        <group
          ref={groupRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project);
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
          {renderSculpture()}
        </group>
      </Float>

      <Html position={[0, -1.18, 0]} center zIndexRange={[10, 0]}>
        <button
          type="button"
          className={`scene-pill ${selected ? "selected" : ""}`}
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.title}`}
        >
          {project.index} · {project.type}
        </button>
      </Html>
    </group>
  );
}

export default function ProjectsScene({
  activeProjectId,
  onSelectProject,
}: ProjectsSceneProps) {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompactViewport(720);
  const activeIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === activeProjectId)
  );

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.3, 5.9], fov: 40 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#0c1430"]} />
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 6]} intensity={2.3} color="#EEF2FF" castShadow />
        <pointLight position={[-4, 2, 4]} intensity={10} distance={14} color="#4CC9F0" />

        <CameraTransition
          activeIndex={activeIndex}
          reducedMotion={reducedMotion}
          isCompact={isCompact}
        />

        {projects.map((project, index) => (
          <ProjectConstruct
            key={project.id}
            project={project}
            index={index}
            selected={project.id === activeProjectId}
            onSelect={onSelectProject}
            reducedMotion={reducedMotion}
          />
        ))}

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={1.8} position={[0, 5, 3]} scale={[8, 2, 1]} color="#EEF2FF" />
          <Lightformer form="circle" intensity={1.3} position={[4, -1, 3]} scale={3} color="#7B6CF6" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
