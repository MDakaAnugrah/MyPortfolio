import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Object abstrak monokrom: icosahedron gelap + wireframe putih.
// `progress` adalah MotionValue 0 -> 1 dari scroll Hero.
function Shape({ progress }) {
  const group = useRef();
  const smooth = useRef(0);
  const { invalidate } = useThree();

  // frameloop="demand": render hanya kalau ada yang berubah.
  // Setiap scroll memicu satu frame, lalu useFrame menyambung sampai nilai "mengejar" target.
  useEffect(() => {
    invalidate();
    return progress.on("change", () => invalidate());
  }, [progress, invalidate]);

  useFrame((_, delta) => {
    const target = progress.get();
    smooth.current = THREE.MathUtils.damp(smooth.current, target, 6, delta);
    const p = smooth.current;

    group.current.rotation.y = 0.6 + p * Math.PI * 2; // 360 derajat sepanjang hero
    group.current.rotation.x = 0.35;
    group.current.scale.setScalar(1 - 0.4 * p); // 1 -> 0.6

    if (Math.abs(target - p) > 0.0005) invalidate();
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial color="#0A0A0A" roughness={0.9} metalness={0} flatShading />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.605, 1]} />
        <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function Hero3D({ progress }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop="demand"
      camera={{ position: [0, 0, 5.5], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#FFFFFF" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#FFFFFF" />
      <pointLight position={[0, 3, -4]} intensity={12} color="#FFFFFF" />
      <Shape progress={progress} />
    </Canvas>
  );
}
