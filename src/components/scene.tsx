"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Sculpture() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.09;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.12, 0.025);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.1, 0.025);
  });
  return (
    <group ref={group}>
      <Float speed={0.55} rotationIntensity={0.08} floatIntensity={0.12}>
        <mesh rotation={[0.3, 0.2, 0.15]}>
          <torusGeometry args={[1.15, 0.075, 24, 160]} />
          <meshStandardMaterial color="#b69a68" metalness={0.88} roughness={0.24} />
        </mesh>
        <mesh rotation={[1.05, -0.45, 0.35]}>
          <torusGeometry args={[0.83, 0.045, 20, 140]} />
          <meshStandardMaterial color="#e4d6b8" metalness={0.82} roughness={0.3} />
        </mesh>
        <mesh rotation={[-0.6, 0.5, 0.2]}>
          <torusGeometry args={[0.55, 0.035, 18, 120]} />
          <meshStandardMaterial color="#7d8d91" metalness={0.8} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#d9c49a" metalness={0.9} roughness={0.18} />
        </mesh>
      </Float>
    </group>
  );
}

export function Scene() {
  return (
    <div className="scene-shell" aria-label="Abstract interactive metallic sculpture">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 38 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#f3dfbd" />
        <pointLight position={[-3, -2, 1]} intensity={1.1} color="#6d8791" />
        <Suspense fallback={null}>
          <Sculpture />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
