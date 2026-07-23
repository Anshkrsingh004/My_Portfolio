import { useRef, useMemo, Suspense, memo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

/* Neon distorted-wireframe blob at the centre of the hero. */
function Blob() {
  const outer = useRef();
  const inner = useRef();
  const { viewport } = useThree();
  // On wide screens, push the blob to the right so the headline stays clear.
  const offsetX = viewport.width > 8 ? viewport.width * 0.2 : 0;
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y = t * 0.14;
      outer.current.rotation.z = t * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.1;
      inner.current.rotation.x = t * 0.08;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      <group position={[offsetX, 0, 0]} scale={1.5}>
        <mesh ref={outer}>
          <icosahedronGeometry args={[1, 5]} />
          <MeshDistortMaterial
            color="#0a1420"
            emissive="#22d3ee"
            emissiveIntensity={0.55}
            roughness={0.15}
            metalness={0.9}
            distort={0.38}
            speed={1.8}
            wireframe
          />
        </mesh>
        <mesh ref={inner} scale={0.72}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

/* Additive-blended particle shell. */
function Particles({ count = 1800 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      ref.current.rotation.x += delta * 0.012;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#7dd3fc"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* Parallax rig — the whole scene leans toward the pointer. */
function Rig({ children }) {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const x = state.pointer.x * 0.35;
    const y = state.pointer.y * 0.35;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y, 0.04);
  });
  return <group ref={group}>{children}</group>;
}

function HeroScene({ active = true }) {
  return (
    <Canvas
      // Pause the render loop entirely when the hero is scrolled out of view —
      // frees the GPU so the rest of the page scrolls smoothly.
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#22d3ee" />
      <pointLight position={[-5, -3, 2]} intensity={30} color="#a855f7" />
      <Suspense fallback={null}>
        <Rig>
          <Blob />
          <Particles />
        </Rig>
        <EffectComposer>
          <Bloom
            intensity={1.15}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            mipmapBlur
            radius={0.75}
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}

// Memoized so the scene doesn't reconcile when the hero's headline word changes.
export default memo(HeroScene);
