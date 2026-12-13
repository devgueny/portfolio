"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Code, Maximize2, Play, Square } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

function UnitySimulation({ onStop }: { onStop: () => void }) {
  const buildUrl = `/game/Build/`;
  const {
    unityProvider,
    loadingProgression,
    isLoaded,
    requestFullscreen,
    unload,
  } = useUnityContext({
    loaderUrl: buildUrl + "Box Algorithm.loader.js",
    dataUrl: buildUrl + "Box Algorithm.data",
    frameworkUrl: buildUrl + "Box Algorithm.framework.js",
    codeUrl: buildUrl + "Box Algorithm.wasm",
    webglContextAttributes: {
      preserveDrawingBuffer: true,
    },
  });

  const [isStopping, setIsStopping] = useState(false);
  const [devicePixelRatio, setDevicePixelRatio] = useState(
    typeof window !== "undefined" ? window.devicePixelRatio : undefined,
  );

  useEffect(() => {
    if (!isLoaded) return;

    const updateDevicePixelRatio = () => {
      if (typeof window !== "undefined") {
        setDevicePixelRatio(window.devicePixelRatio);
      }
    };

    const mediaMatcher = window.matchMedia(
      `screen and (resolution: ${devicePixelRatio}dppx)`,
    );
    mediaMatcher.addEventListener("change", updateDevicePixelRatio);
    return () => {
      mediaMatcher.removeEventListener("change", updateDevicePixelRatio);
    };
  }, [devicePixelRatio, isLoaded]);

  const handleStop = async () => {
    if (isStopping) return;
    setIsStopping(true);
    try {
      await unload();
    } finally {
      onStop();
    }
  };

  return (
    <>
      {!isLoaded && (
        <div className="flex flex-col justify-center gap-4 items-center w-full aspect-video mb-10">
          <Spinner className="size-12" />
          Starting simulation... {Math.round(loadingProgression * 100)}%
        </div>
      )}

      <div className="flex justify-center w-full gap-10">
        <div className={isLoaded ? "w-full" : "h-0 w-0"}>
          <Unity
            unityProvider={unityProvider}
            style={{
              visibility: isLoaded ? "visible" : "hidden",
            }}
            devicePixelRatio={devicePixelRatio}
            className="w-full rounded-3xl aspect-video"
          />
          {isLoaded && (
            <div className="flex w-full items-center gap-1 mt-2">
              <Button
                variant="ghost"
                onClick={() => requestFullscreen(true)}
                disabled={isStopping}
              >
                <Maximize2 className="text-2xl" />
                Fullscreen
              </Button>
              <Button
                variant="ghost"
                onClick={handleStop}
                disabled={isStopping}
              >
                <Square className="text-2xl" />
                {isStopping ? "Stopping..." : "Stop Simulation"}
              </Button>
              <Link
                href="https://github.com/devgueny/box-algorithm-unity"
                target="_blank"
              >
                <Button variant="ghost">
                  <Code className="text-2xl" />
                  Source Code
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function TowerOfHanoi() {
  const [hasLaunched, setHasLaunched] = useState(false);

  return (
    <div>
      {!hasLaunched ? (
        <div
          className="relative flex flex-col justify-center items-center gap-4 w-full aspect-video rounded-3xl border bg-cover bg-center bg-no-repeat overflow-hidden mb-10"
          style={{
            backgroundImage: `url('/projects/images/tower-of-hanoi.png')`,
          }}
        >
          {/* Dark overlay so text and button stay legible */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-md" />

          <div className="relative z-10 flex flex-col items-center gap-4 px-4 text-center">
            <p className="text-sm text-black font-medium">
              Try out my project by clicking the button below!
            </p>
            <Button onClick={() => setHasLaunched(true)} size="lg">
              <Play className="mr-2 size-4" />
              Launch Simulation
            </Button>
          </div>
        </div>
      ) : (
        <UnitySimulation onStop={() => setHasLaunched(false)} />
      )}

      <p className="text-[15px] leading-8 text-muted mt-4">
        You can change the number of boxes by clicking on the number on top of
        boîtes and entering a value between 2 and 10.
      </p>
    </div>
  );
}
