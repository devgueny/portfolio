"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Spinner } from "../ui/spinner";

const ModelScene = dynamic(() => import("./model-scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-neutral-500">
      <Spinner className="size-12" />
    </div>
  ),
});

type ModelViewerProps = {
  model: string;
  className?: string;
};

export default function ModelViewer({ model, className }: ModelViewerProps) {
  const mouse = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;

      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className={className ?? "h-[480px] w-full"}>
      <ModelScene url={model} mouse={mouse} />
    </div>
  );
}

// "use client";

// import dynamic from "next/dynamic";

// const ModelScene = dynamic(() => import("./model-scene"), {
//   ssr: false,
//   loading: () => (
//     <div className="flex h-full items-center justify-center text-sm text-neutral-500">
//       Preparing 3D scene...
//     </div>
//   ),
// });

// type ModelViewerProps = {
//   model: string;
//   className?: string;
// };

// export default function ModelViewer({ model, className }: ModelViewerProps) {
//   return (
//     <div className={className ?? "h-full w-full"}>
//       <ModelScene url={model} />
//     </div>
//   );
// }
