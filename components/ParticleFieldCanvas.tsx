"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 400;

function Particles() {
  const points = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  /* eslint-disable react-hooks/purity -- gerado 1x, componente client-only
     (dynamic import ssr:false); cena não depende de pureza entre renders,
     só do loop de animação em useFrame */
  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);
  /* eslint-enable react-hooks/purity */

  useFrame(() => {
    if (!points.current) return;
    // parallax leve reagindo ao mouse (passo 4)
    points.current.rotation.y +=
      (mouse.current.x * 0.05 - points.current.rotation.y) * 0.02;
    points.current.rotation.x +=
      (mouse.current.y * 0.05 - points.current.rotation.x) * 0.02;
    points.current.rotation.z += 0.0002;
  });

  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#5b8c51"
        size={0.045}
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

export default function ParticleFieldCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.5]}
    >
      <Particles />
    </Canvas>
  );
}
