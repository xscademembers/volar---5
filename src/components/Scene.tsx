import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, Sphere, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { useScroll } from 'motion/react';

function IndustrialAsset({ position, scale, type }: { position: [number, number, number], scale: [number, number, number], type: 'silo' | 'chimney' | 'tank' | 'pipe' }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.001;
    }
  });

  return (
    <group position={position} scale={scale}>
      {type === 'chimney' && (
        <Cylinder args={[0.5, 0.8, 4, 32]} ref={meshRef}>
          <meshStandardMaterial color="#222" metalness={0.8} roughness={0.2} />
        </Cylinder>
      )}
      {type === 'silo' && (
        <Cylinder args={[1.2, 1.2, 3, 32]} ref={meshRef}>
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </Cylinder>
      )}
      {type === 'tank' && (
        <Sphere args={[1.5, 32, 32]} ref={meshRef}>
          <meshStandardMaterial color="#111" metalness={1} roughness={0.05} />
        </Sphere>
      )}
      {type === 'pipe' && (
        <Box args={[0.2, 0.2, 10]} ref={meshRef}>
          <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
        </Box>
      )}
    </group>
  );
}

function Drone({ position, offset = 0 }: { position: [number, number, number], offset?: number }) {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime + offset;
      ref.current.position.y = position[1] + Math.sin(t * 2) * 0.5;
      ref.current.position.x = position[0] + Math.cos(t * 0.5) * 2;
      ref.current.position.z = position[2] + Math.sin(t * 0.3) * 2;
      ref.current.rotation.y = t;
    }
  });

  return (
    <group ref={ref} position={position}>
      <Box args={[0.4, 0.1, 0.4]}>
        <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2} />
      </Box>
      <pointLight color="#00f5ff" intensity={5} distance={5} />
    </group>
  );
}

function MovingCamera() {
  const { scrollYProgress } = useScroll();
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame((state) => {
    if (cameraRef.current) {
      const scroll = scrollYProgress.get();
      
      // Camera path
      const targetX = 10 - scroll * 20;
      const targetY = 10 - scroll * 5;
      const targetZ = 10 + scroll * 10;
      
      state.camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.1);
      state.camera.lookAt(0, 0, 0);
    }
  });

  return <PerspectiveCamera makeDefault ref={cameraRef} fov={45} />;
}

function NeuralLines() {
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < 30; i++) {
      p.push(new THREE.Vector3(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 30
      ));
    }
    return p;
  }, []);

  return (
    <group>
      {points.map((p, i) => (
        <line key={i}>
          <bufferGeometry attach="geometry" setFromPoints={[p, points[(i + 1) % points.length]]} />
          <lineBasicMaterial attach="material" color="#00f5ff" transparent opacity={0.05} />
        </line>
      ))}
    </group>
  );
}

export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10 bg-brand-dark">
      <Canvas shadows dpr={[1, 2]}>
        <MovingCamera />
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} color="#00f5ff" intensity={1} />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
          <group rotation={[0, -Math.PI / 4, 0]}>
            <IndustrialAsset type="chimney" position={[-4, 2, 0]} scale={[1, 1, 1]} />
            <IndustrialAsset type="silo" position={[0, 1.5, -3]} scale={[1, 1, 1]} />
            <IndustrialAsset type="tank" position={[4, 1.5, 2]} scale={[1, 1, 1]} />
            <IndustrialAsset type="pipe" position={[0, 0, 0]} scale={[1, 1, 1]} />
            <IndustrialAsset type="pipe" position={[0, 4, 0]} scale={[1, 1, 1]} />
            <IndustrialAsset type="chimney" position={[6, 3, -4]} scale={[0.8, 1.5, 0.8]} />
            <IndustrialAsset type="silo" position={[-6, 1, 5]} scale={[1.2, 0.8, 1.2]} />
            
            <Drone position={[2, 5, 2]} />
            <Drone position={[-3, 4, -2]} offset={100} />
            <Drone position={[0, 6, -5]} offset={200} />
            
            <NeuralLines />
          </group>
        </Float>

        <Environment preset="city" />
        <gridHelper args={[100, 50, '#111', '#050505']} position={[0, -0.1, 0]} />
        <fog attach="fog" args={['#050505', 10, 50]} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-transparent to-brand-dark" />
    </div>
  );
}
