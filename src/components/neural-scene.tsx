"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { memo, useMemo, useRef } from "react";
import * as THREE from "three";

const nodeCount = 52;
const particleCount = 760;

function createSpherePoints(count: number, radius: number) {
  return Array.from({ length: count }, (_, index) => {
    const y = 1 - (index / (count - 1)) * 2;
    const radial = Math.sqrt(1 - y * y);
    const theta = index * Math.PI * (3 - Math.sqrt(5));

    return new THREE.Vector3(
      Math.cos(theta) * radial * radius,
      y * radius,
      Math.sin(theta) * radial * radius,
    );
  });
}

function seededUnit(index: number, salt: number) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function NeuralConstellation() {
  const groupRef = useRef<THREE.Group>(null);
  const points = useMemo(() => createSpherePoints(nodeCount, 2.18), []);

  const nodeGeometry = useMemo(() => new THREE.SphereGeometry(0.035, 12, 12), []);

  const connectionGeometry = useMemo(() => {
    const vertices: number[] = [];

    points.forEach((point, index) => {
      const nearest = points
        .map((candidate, candidateIndex) => ({
          candidate,
          distance: point.distanceTo(candidate),
          candidateIndex,
        }))
        .filter(({ candidateIndex }) => candidateIndex !== index)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3);

      nearest.forEach(({ candidate }) => {
        vertices.push(point.x, point.y, point.z, candidate.x, candidate.y, candidate.z);
      });
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, [points]);

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cyan = new THREE.Color("#67e8f9");
    const violet = new THREE.Color("#a78bfa");
    const silver = new THREE.Color("#d8dee9");

    for (let index = 0; index < particleCount; index += 1) {
      const radius = 1.25 + seededUnit(index, 1) * 3.4;
      const theta = seededUnit(index, 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededUnit(index, 3) - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.cos(phi);
      positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const color = index % 5 === 0 ? violet : index % 3 === 0 ? silver : cyan;
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (!groupRef.current) return;

    groupRef.current.rotation.y = elapsed * 0.08;
    groupRef.current.rotation.x = Math.sin(elapsed * 0.22) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <points geometry={particles}>
        <pointsMaterial
          size={0.018}
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh>
        <sphereGeometry args={[2.16, 64, 64]} />
        <meshBasicMaterial
          color="#67e8f9"
          wireframe
          transparent
          opacity={0.065}
          depthWrite={false}
        />
      </mesh>

      <lineSegments geometry={connectionGeometry}>
        <lineBasicMaterial
          color="#67e8f9"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {points.map((point, index) => (
        <mesh key={index} geometry={nodeGeometry} position={point}>
          <meshStandardMaterial
            color={index % 4 === 0 ? "#c4b5fd" : "#a5f3fc"}
            emissive={index % 4 === 0 ? "#7c3aed" : "#0891b2"}
            emissiveIntensity={1.55}
            roughness={0.28}
            metalness={0.12}
          />
        </mesh>
      ))}

      {[0, 1, 2].map((ring) => (
        <mesh
          key={ring}
          rotation={[
            Math.PI / 2.7 + ring * 0.45,
            ring * 0.72,
            Math.PI / 7 + ring * 0.24,
          ]}
        >
          <torusGeometry args={[2.62 + ring * 0.28, 0.006, 8, 160]} />
          <meshBasicMaterial
            color={ring === 1 ? "#a78bfa" : "#67e8f9"}
            transparent
            opacity={0.38 - ring * 0.07}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const cameraRef = useRef(camera);

  useFrame(() => {
    const nextX = THREE.MathUtils.lerp(cameraRef.current.position.x, pointer.x * 0.65, 0.045);
    const nextY = THREE.MathUtils.lerp(cameraRef.current.position.y, pointer.y * 0.38, 0.045);

    cameraRef.current.position.set(nextX, nextY, cameraRef.current.position.z);
    cameraRef.current.lookAt(0, 0, 0);
  });

  return null;
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.36} />
      <pointLight position={[3.8, 2.8, 4]} color="#67e8f9" intensity={18} distance={9} />
      <pointLight position={[-3, -2, -3.4]} color="#a78bfa" intensity={11} distance={8} />
      <spotLight
        position={[0, 5.5, 3.5]}
        angle={0.44}
        penumbra={0.85}
        color="#f8fafc"
        intensity={18}
        distance={12}
      />
    </>
  );
}

function NeuralScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.1, 6.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      performance={{ min: 0.6 }}
    >
      <fog attach="fog" args={["#03040a", 5.4, 10]} />
      <SceneLighting />
      <NeuralConstellation />
      <CameraRig />
    </Canvas>
  );
}

export default memo(NeuralScene);
