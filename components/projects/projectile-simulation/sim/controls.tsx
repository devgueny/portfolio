"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Params } from "../lib/physics/projectile";
import { Slider } from "@/components/ui/slider";

interface Props {
  params: Params;
  running: boolean;
  onChange: (patch: Partial<Params>) => void;
  onToggle: () => void;
  onReset: () => void;
}

const FIELDS: {
  key: keyof Params;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
}[] = [
  {
    key: "speed",
    label: "Launch speed",
    unit: "m/s",
    min: 1,
    max: 50,
    step: 0.5,
  },
  { key: "angle", label: "Launch angle", unit: "°", min: 1, max: 89, step: 1 },
  {
    key: "height",
    label: "Launch height",
    unit: "m",
    min: 0,
    max: 30,
    step: 0.5,
  },
  {
    key: "gravity",
    label: "Gravity",
    unit: "m/s²",
    min: 1,
    max: 25,
    step: 0.1,
  },
  {
    key: "drag",
    label: "Air resistance",
    unit: "k",
    min: 0,
    max: 0.05,
    step: 0.001,
  },
];

export function Controls({
  params,
  running,
  onChange,
  onToggle,
  onReset,
}: Props) {
  return (
    <div className="space-y-5">
      <div className="flex gap-2">
        <Button className="flex-1" onClick={onToggle}>
          {running ? (
            <Pause className="mr-2 h-4 w-4" />
          ) : (
            <Play className="mr-2 h-4 w-4" />
          )}
          {running ? "Pause" : "Launch"}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          aria-label="Reset"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {FIELDS.map((f) => (
        <div key={f.key} className="space-y-2">
          <div className="flex items-baseline justify-between">
            <Label htmlFor={f.key}>{f.label}</Label>
            <span className="text-sm tabular-nums text-muted-foreground">
              {params[f.key].toFixed(f.step < 0.01 ? 3 : f.step < 1 ? 1 : 0)}{" "}
              {f.unit}
            </span>
          </div>
          <Slider
            id={f.key}
            min={f.min}
            max={f.max}
            step={f.step}
            value={[params[f.key]]}
            onValueChange={(values) =>
              onChange({
                [f.key]: Array.isArray(values) ? values[0] : values,
              })
            }
          />
        </div>
      ))}
    </div>
  );
}
