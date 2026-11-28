"use client";

import LoadingGame from "@/components/projects/loading/LoadingGame";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Fullscreen } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

const code = `def TowerOfHanoi(n , source, destination, auxiliary):
    if n==1:
        print ("Move disk 1 from source",source,"to destination",destination)
        return
    TowerOfHanoi(n-1, source, auxiliary, destination)
    print ("Move disk",n,"from source",source,"to destination",destination)
    TowerOfHanoi(n-1, auxiliary, destination, source)
        
# Driver code
n = 3
TowerOfHanoi(n,'A','B','C') 
# A, C, B are the name of rods
`;

export default function Home() {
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
    <div className="container-main">
      {!isLoaded && <LoadingGame loadingProgression={loadingProgression} />}

      <div className="flex justify-center w-full gap-10">
        <div className={isLoaded ? "w-full" : "h-0 w-0"}>
          {isLoaded && (
            <>
              <h1 className="text-6xl font-bold mb-4">
                Tower of Hanoi Algorithm
              </h1>
            </>
          )}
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
              <div className="mb-6 flex w-full items-center justify-between p-2">
                <p>Simulation made with Unity</p>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => requestFullscreen(true)}
                    className="button-simple rounded-full p-3"
                  >
                    <Fullscreen className="text-2xl" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="">
        <h2>What is this?</h2>
        <p>
          An interactive 3D simulation in Unity to visualize the solving of the
          Tower of Hanoi problem as part of a Maths en Jeans project.
        </p>
        <p>I adapted this simple Python code to C# in Unity to do so:</p>
        <CodeBlock className="mt-4">
          <CodeBlockHeader>
            <CodeBlockTitle>Python</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>{code}</CodeBlockContent>
        </CodeBlock>
        <code></code>
        <Image
          src={"/projects/tower-of-hanoi/unity-editor.png"}
          alt="Unity Editor"
          width={500}
          height={500}
        />
      </div>
    </div>
  );
}
