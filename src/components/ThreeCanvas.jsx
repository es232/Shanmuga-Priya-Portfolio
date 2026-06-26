import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import './ThreeCanvas.css';

const AbstractShape = () => {
  const meshRef = useRef();
  
  // Cinematic abstract knot
  const geometry = useMemo(() => new THREE.TorusKnotGeometry(2, 0.6, 128, 64), []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial 
          color="#8B6B23" /* Dark gold */
          emissive="#1a1408"
          roughness={0.2}
          metalness={0.9}
          wireframe={true}
          transparent={true}
          opacity={0.4}
        />
      </mesh>
    </Float>
  );
};

const ThreeCanvas = () => {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 10], fov: 40 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
        <AbstractShape />
        <Sparkles count={150} scale={12} size={1.5} speed={0.2} opacity={0.3} color="#d4af37" />
      </Canvas>
    </div>
  );
};

export default ThreeCanvas;
