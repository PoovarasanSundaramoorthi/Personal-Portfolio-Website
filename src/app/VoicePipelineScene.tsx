"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type PipelineNode = {
  id: string;
  label: string;
  detail: string;
  color: string;
};

const nodes: PipelineNode[] = [
  { id: "voice", label: "Voice", detail: "LiveKit · WebRTC · Twilio", color: "#FF6B4A" },
  { id: "stt", label: "Speech-to-text", detail: "Deepgram · Multi-language STT", color: "#4CC9F0" },
  { id: "rag", label: "RAG", detail: "Qdrant · Dataset retrieval", color: "#7B6CF6" },
  { id: "llm", label: "LLM", detail: "OpenAI · Gemini · Bedrock", color: "#FF6B4A" },
  { id: "tts", label: "Text-to-speech", detail: "ElevenLabs · Cartesia", color: "#4CC9F0" },
  { id: "reply", label: "Reply", detail: "SSE · Socket.IO · LiveKit", color: "#7B6CF6" },
];

function Pulse({ reducedMotion }: { reducedMotion: boolean }) {
  const pulse = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.25, 0, 0),
    new THREE.Vector3(-2.55, 0.15, 0),
    new THREE.Vector3(-0.85, -0.1, 0),
    new THREE.Vector3(0.85, 0.1, 0),
    new THREE.Vector3(2.55, -0.15, 0),
    new THREE.Vector3(4.25, 0, 0),
  ]), []);

  useFrame(({ clock }) => {
    if (!pulse.current || reducedMotion) return;
    pulse.current.position.copy(curve.getPoint((clock.getElapsedTime() * 0.055) % 1));
  });

  return <mesh ref={pulse} position={[-4.25, 0, 0.05]}><sphereGeometry args={[0.065, 16, 16]} /><meshStandardMaterial color="#EEF2FF" emissive="#4CC9F0" emissiveIntensity={1.4} /></mesh>;
}

function Connection({ start, end }: { start: number; end: number }) {
  const midpoint = (start + end) / 2;
  const length = end - start;
  return (
    <mesh position={[midpoint, 0, -0.05]}>
      <boxGeometry args={[length - 0.72, 0.035, 0.035]} />
      <meshStandardMaterial color="#EEF2FF" transparent opacity={0.28} />
    </mesh>
  );
}

function PipelineNodeBlock({ node, index, selected, onSelect, reducedMotion }: {
  node: PipelineNode;
  index: number;
  selected: boolean;
  onSelect: (node: PipelineNode) => void;
  reducedMotion: boolean;
}) {
  const x = -4.25 + index * 1.7;
  const y = index % 2 === 0 ? 0.15 : -0.15;
  return (
    <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={reducedMotion ? 0 : 0.08} floatIntensity={reducedMotion ? 0 : 0.18}>
      <group position={[x, y, 0]}>
        <mesh
          castShadow
          receiveShadow
          onClick={(event) => { event.stopPropagation(); onSelect(node); }}
          scale={selected ? 1.12 : 1}
        >
          <boxGeometry args={[1.05, 0.78, 0.28]} />
          <meshStandardMaterial color={node.color} roughness={0.42} metalness={0.05} />
        </mesh>
        <Html position={[0, -0.56, 0]} center distanceFactor={9} transform>
          <button
            className={`scene-label ${selected ? "selected" : ""}`}
            onClick={() => onSelect(node)}
            aria-label={`${node.label}: ${node.detail}`}
          >
            <strong>{node.label}</strong>
            <span>{node.detail}</span>
          </button>
        </Html>
      </group>
    </Float>
  );
}

function Scene({ selectedId, onSelect, reducedMotion }: {
  selectedId: string;
  onSelect: (node: PipelineNode) => void;
  reducedMotion: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#101A3D"]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 7, 8]} intensity={2.5} color="#EEF2FF" castShadow />
      <pointLight position={[-4, -2, 4]} intensity={18} distance={12} color="#4CC9F0" />
      {nodes.map((node, index) => (
        <PipelineNodeBlock
          key={node.id}
          node={node}
          index={index}
          selected={selectedId === node.id}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
        />
      ))}
      {nodes.slice(0, -1).map((_, index) => (
        <Connection key={index} start={-4.25 + index * 1.7} end={-4.25 + (index + 1) * 1.7} />
      ))}
      <Pulse reducedMotion={reducedMotion} />
      <Environment preset="city" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 2.25}
        maxPolarAngle={Math.PI / 1.75}
        rotateSpeed={0.35}
      />
    </>
  );
}

export default function VoicePipelineScene({ onSelect }: { onSelect: (node: PipelineNode) => void }) {
  const [selectedId, setSelectedId] = useState("llm");
  const [reducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const handleSelect = (node: PipelineNode) => { setSelectedId(node.id); onSelect(node); };

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 7.2], fov: 38 }}
      gl={{ antialias: true, alpha: false }}
    >
      <Suspense fallback={null}>
        <Scene selectedId={selectedId} onSelect={handleSelect} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
