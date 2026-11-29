"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Code, Maximize2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

export default function TowerOfHanoi() {
  // Unity
  const buildUrl = `/game/Build/`;
  const { unityProvider, loadingProgression, isLoaded, requestFullscreen } =
    useUnityContext({
      loaderUrl: buildUrl + "Box Algorithm.loader.js",
      dataUrl: buildUrl + "Box Algorithm.data",
      frameworkUrl: buildUrl + "Box Algorithm.framework.js",
      codeUrl: buildUrl + "Box Algorithm.wasm",
      webglContextAttributes: {
        preserveDrawingBuffer: true,
      },
    });

  // We'll use a state to store the device pixel ratio.
  const [devicePixelRatio, setDevicePixelRatio] = useState(
    typeof window !== "undefined" ? window.devicePixelRatio : undefined,
  );

  useEffect(() => {
    if (isLoaded) {
      // A function which will update the device pixel ratio of the Unity
      // Application to match the device pixel ratio of the browser.
      const updateDevicePixelRatio = function () {
        if (typeof window !== "undefined") {
          setDevicePixelRatio(window.devicePixelRatio);
        }
      };
      // A media matcher which watches for changes in the device pixel ratio.
      const mediaMatcher = window.matchMedia(
        `screen and (resolution: ${devicePixelRatio}dppx)`,
      );
      // Adding an event listener to the media matcher which will update the
      // device pixel ratio of the Unity Application when the device pixel
      // ratio changes.
      mediaMatcher.addEventListener("change", updateDevicePixelRatio);
      return function () {
        // Removing the event listener when the component unmounts.
        mediaMatcher.removeEventListener("change", updateDevicePixelRatio);
      };
    }
  }, [devicePixelRatio, isLoaded]);

  return (
    <div>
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
            className=" w-full rounded-3xl aspect-video"
          />
          {isLoaded && (
            <>
              <div className=" flex w-full items-center mt-2">
                <Button
                  variant={"ghost"}
                  onClick={() => requestFullscreen(true)}
                >
                  <Maximize2 className="text-2xl" />
                  Fullscreen
                </Button>
                <Link
                  href={"https://github.com/devgueny/box-algorithm-unity"}
                  target="_blank"
                >
                  <Button variant={"ghost"}>
                    <Code className="text-2xl" />
                    Source Code
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <p className="text-[15px] leading-8 text-muted mt-4">
        You can change the number of boxes by clicking on the number on top of
        boîtes and entering a value between 2 and 10.
      </p>
    </div>
  );
}
