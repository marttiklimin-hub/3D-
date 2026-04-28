import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Float, 
  MeshDistortMaterial, 
  MeshWobbleMaterial,
  Text,
  Html
} from '@react-three/drei';
import * as THREE from 'three';

function Organelle({ position, color, size, label, speed = 1 }: { position: [number, number, number], color: string, size: number, label: string, speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.015 * speed;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.002;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 32, 32]} />
        <MeshWobbleMaterial color={color} factor={0.4} speed={speed} />
      </mesh>
      <Html distanceFactor={10}>
        <div className="bg-black/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 pointer-events-none select-none">
          <p className="text-[10px] font-black uppercase text-green-400 whitespace-nowrap">{label}</p>
        </div>
      </Html>
    </group>
  );
}

function CellCore() {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += 0.005;
      coreRef.current.rotation.z += 0.002;
    }
  });

  return (
    <group>
      {/* Main Membrane */}
      <mesh>
        <sphereGeometry args={[3, 64, 64]} />
        <MeshDistortMaterial 
          color="#22c55e" 
          speed={2} 
          distort={0.3} 
          transparent 
          opacity={0.15} 
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Nucleus */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={coreRef}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial 
            color="#10b981" 
            emissive="#064e3b" 
            emissiveIntensity={2}
            roughness={0.2}
          />
        </mesh>
        <Html distanceFactor={8} position={[0, 1.2, 0]}>
          <div className="bg-green-500 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">Ядро</div>
        </Html>
      </Float>

      {/* Mitochondria */}
      <Organelle position={[1.5, 1, 1]} color="#fbbf24" size={0.3} label="Митохондрия" speed={1.5} />
      <Organelle position={[-1.2, -1.5, 0.5]} color="#fbbf24" size={0.25} label="Митохондрия" speed={1.2} />
      
      {/* Golgi Apparatus (stylized as rings/toruses) */}
      <group position={[-1.5, 0.5, -1]}>
        {[0, 0.2, 0.4].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.5 - i * 0.1, 0.05, 16, 32]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#4c1d95" emissiveIntensity={0.5} />
          </mesh>
        ))}
        <Html distanceFactor={8} position={[0, 0.8, 0]}>
          <div className="bg-purple-500 text-white px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-tighter">Аппарат Гольджи</div>
        </Html>
      </group>

      {/* Random Cytoskeleton/Particles */}
      {useMemo(() => [...Array(20)].map((_, i) => (
        <mesh 
          key={i} 
          position={[
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
        </mesh>
      )), [])}
    </group>
  );
}

export default function CellViewer() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing relative group">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          maxDistance={15} 
          minDistance={4}
          autoRotate
          autoRotateSpeed={0.5}
        />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#22c55e" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#10b981" />
        <spotLight position={[0, 5, 10]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" castShadow />

        <CellCore />
        
        <fog attach="fog" args={[0x050a05, 5, 20]} />
      </Canvas>
      
      {/* Controls Overlay */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-3 rounded-2xl flex flex-col items-end">
          <p className="text-[10px] font-black uppercase text-green-500 mb-1">Навигация</p>
          <p className="text-[8px] text-white/40 uppercase">ЛКМ - Вращение</p>
          <p className="text-[8px] text-white/40 uppercase">Sroll - Масштаб</p>
        </div>
      </div>
    </div>
  );
}
