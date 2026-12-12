"use client";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { Info } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function ModelExplanation() {
  const isMobile = useIsMobile();

  return (
    <div>
      <Drawer
        showSwipeHandle={isMobile}
        swipeDirection={isMobile ? "down" : "right"}
      >
        <DrawerTrigger
          render={
            <Button
              variant={"ghost"}
              className="flex justify-center items-center gap-1 absolute sm:-bottom-10 -bottom-20 right-0 text-muted z-20"
            >
              <Info size={14} />
              Why and How
            </Button>
          }
        />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>The Raspberry Pi 5 Model</DrawerTitle>
            <DrawerDescription>The Why and the How</DrawerDescription>
          </DrawerHeader>
          <div className="flex-1 scroll-fade overflow-y-auto p-4 space-y-2 text-[15px] leading-7 text-muted-foreground">
            <p>I decided to add a custom made Raspberry for two reasons:</p>
            <p>
              <span className="font-medium text-foreground">
                1. One of my hobbies:
              </span>{" "}
              This was how my Home Server hobby started. My first Docker
              services were deployed on a Raspberry. It taught me networking,
              containerization, storage allocation...
            </p>
            <p>
              <span className="font-medium text-foreground">
                2. The 3D challenge (and because it looked cool):
              </span>{" "}
              I wanted to learn how to render interactive 3D assets on the web
              using{" "}
              <span className="font-medium text-foreground">Three.js</span>. I
              never had the chance to do so, so it felt like a great
              opportunity. Instead of downloading an asset from the internet, I{" "}
              <span className="font-medium text-foreground">
                modeled the board from scratch
              </span>{" "}
              with Blender, using the official Pi 5{" "}
              <Link
                href={"/model/raspberry-pi-mechanical-drawing.pdf"}
                target="_blank"
                className="border-b border-foreground font-medium pb-0.5 transition-colors hover:text-muted-foreground! hover:border-muted-foreground  text-foreground!"
              >
                mechanical drawing
              </Link>{" "}
              as a reference. I then exported it as a .glb to finally display it
              here.
            </p>
            <Image
              src={"/model/blender.png"}
              alt="Raspberry Pi 5 3D mesh and viewport in Blender"
              width={800}
              height={500}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="default">Close</Button>} />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
