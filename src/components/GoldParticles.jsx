import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Particles = ({ count = 400 }) => {
  const mesh = useRef();
  
  // Create an array of particle positions and speeds
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = THREE.MathUtils.randFloatSpread(15);
      const y = THREE.MathUtils.randFloatSpread(15);
      const z = THREE.MathUtils.randFloatSpread(15);
      const factor = THREE.MathUtils.randFloat(0.2, 1);
      const speed = THREE.MathUtils.randFloat(0.01, 0.015);
      const xSpeed = THREE.MathUtils.randFloatSpread(0.005);
      const ySpeed = THREE.MathUtils.randFloat(0.005, 0.02);
      const zSpeed = THREE.MathUtils.randFloatSpread(0.005);
      temp.push({ t: Math.random() * 100, factor, speed, x, y, z, xSpeed, ySpeed, zSpeed });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { t, factor, speed, x, y, z, xSpeed, ySpeed, zSpeed } = particle;
      t = particle.t += speed / 2;
      
      // Drift upwards and slightly horizontally
      particle.y += ySpeed;
      particle.x += xSpeed;
      particle.z += zSpeed;

      // Wrap around if they go out of bounds
      if (particle.y > 7.5) particle.y = -7.5;
      if (particle.x > 7.5 || particle.x < -7.5) particle.x *= -0.99;
      if (particle.z > 7.5 || particle.z < -7.5) particle.z *= -0.99;

      // Gentle wobble
      const wobbleX = Math.cos(t) * factor;
      const wobbleY = Math.sin(t) * factor;
      const wobbleZ = Math.cos(t) * factor;

      dummy.position.set(particle.x + wobbleX, particle.y + wobbleY, particle.z + wobbleZ);
      
      // Calculate scale based on depth to mimic focus/blur slightly (further away = smaller)
      const scale = Math.max(0.01, 0.05 + particle.z * 0.01);
      dummy.scale.set(scale, scale, scale);
      
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.2, 8, 8]} />
      <meshBasicMaterial color="#e8b84b" transparent opacity={0.6} />
    </instancedMesh>
  );
};

const GoldParticles = () => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Particles count={500} />
      </Canvas>
    </div>
  );
};

export default GoldParticles;
