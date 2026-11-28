"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Clone, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type ModelProps = {
  url: string;
  mouse: React.RefObject<THREE.Vector2>;
};

function Model({ url, mouse }: ModelProps) {
  const { scene } = useGLTF(url);

  const cursorRef = useRef<THREE.Group>(null);
  const rotationRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!cursorRef.current || !rotationRef.current) return;

    const x = mouse.current.x;
    const y = mouse.current.y;

    const targetX = -y * 0.12;
    const targetY = x * 0.18;

    const smoothness = 1 - Math.exp(-4 * delta);

    cursorRef.current.rotation.x = THREE.MathUtils.lerp(
      cursorRef.current.rotation.x,
      targetX,
      smoothness,
    );

    cursorRef.current.rotation.y = THREE.MathUtils.lerp(
      cursorRef.current.rotation.y,
      targetY,
      smoothness,
    );

    rotationRef.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={cursorRef}>
      <group ref={rotationRef}>
        <Clone object={scene} />
      </group>
    </group>
  );
}

type ModelSceneProps = {
  url: string;
  mouse: React.RefObject<THREE.Vector2>;
};

export default function ModelScene({ url, mouse }: ModelSceneProps) {
  return (
    <Canvas
      camera={{ position: [-20, 20, 10], fov: 35 }}
      dpr={[1, 1.5]}
      frameloop="always"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      <Suspense fallback={null}>
        <Model url={url} mouse={mouse} />
      </Suspense>
    </Canvas>
  );
}

// "use client";

// import { Suspense } from "react";
// import { Canvas } from "@react-three/fiber";
// import { Clone, OrbitControls, useGLTF } from "@react-three/drei";

// type ModelProps = {
//   url: string;
// };

// function Model({ url }: ModelProps) {
//   const { scene } = useGLTF(url);

//   return <Clone object={scene} />;
// }

// export default function ModelScene({ url }: ModelProps) {
//   return (
//     <Canvas
//       camera={{ position: [-20, 20, 10], fov: 35 }}
//       dpr={[1, 1.5]}
//       frameloop="demand"
//       gl={{ antialias: true, alpha: true }}
//     >
//       <ambientLight intensity={1.2} />
//       <directionalLight position={[5, 5, 5]} intensity={2} />

//       <Suspense fallback={null}>
//         <Model url={url} />
//       </Suspense>

//       <OrbitControls
//         enablePan={false}
//         autoRotate={true}
//         autoRotateSpeed={0.1}
//         enableZoom={false}
//         enableDamping
//       />
//     </Canvas>
//   );
// }
