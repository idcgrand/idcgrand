import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const LiquidPlane = ({ imageSrc, hovered }) => {
  const materialRef = useRef();
  const texture = useTexture(imageSrc);

  useFrame(() => {
    if (materialRef.current) {
      // Smoothly interpolate the distortion amount based on hover state
      materialRef.current.distort = THREE.MathUtils.lerp(
        materialRef.current.distort,
        hovered ? 0.3 : 0,
        0.1
      );
    }
  });

  return (
    <mesh>
      {/* High segment count for smooth vertex distortion */}
      <planeGeometry args={[16, 9, 64, 64]} />
      <MeshDistortMaterial
        ref={materialRef}
        map={texture}
        speed={hovered ? 4 : 1}
        distort={0}
        radius={1}
      />
    </mesh>
  );
};

const LiquidImage = ({ src, alt }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="liquid-image-container"
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 75 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <ambientLight intensity={2} />
        <directionalLight position={[0, 0, 5]} intensity={1.5} />
        <React.Suspense fallback={null}>
          <LiquidPlane imageSrc={src} hovered={hovered} />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default LiquidImage;
