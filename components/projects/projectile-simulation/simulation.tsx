"use client";

import { useCallback, useState } from "react";
import {
  analytic,
  DEFAULT_PARAMS,
  Params,
  Sample,
} from "./lib/physics/projectile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SimCanvas } from "./sim/canvas";
import { Graph } from "./sim/graph";
import { Controls } from "./sim/controls";

export function ProjectileSimulation() {
  // React owns the slow-changing stuff: parameters, run state, throttled graph samples.
  // The 60fps physics state lives in a ref inside SimCanvas.
  const [params, setParams] = useState<Params>(DEFAULT_PARAMS);
  const [running, setRunning] = useState(false);
  const [landed, setLanded] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [samples, setSamples] = useState<Sample[]>([]);

  const reset = useCallback(() => {
    setRunning(false);
    setLanded(false);
    setResetKey((k) => k + 1);
  }, []);

  const handleChange = (patch: Partial<Params>) => {
    setParams((p) => ({ ...p, ...patch }));
    reset(); // changing a setting restarts the shot so the ghost path previews it
  };

  const toggle = () => {
    if (landed) {
      setResetKey((k) => k + 1);
      setLanded(false);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  };

  const handleLanded = useCallback(() => {
    setRunning(false);
    setLanded(true);
  }, []);

  const predicted = analytic(params);
  const now = samples[samples.length - 1];

  const readouts = [
    { label: "Time", value: `${(now?.t ?? 0).toFixed(2)} s` },
    { label: "Speed", value: `${(now?.speed ?? params.speed).toFixed(1)} m/s` },
    { label: "Range (no drag)", value: `${predicted.range.toFixed(1)} m` },
    {
      label: "Max height (no drag)",
      value: `${predicted.maxHeight.toFixed(1)} m`,
    },
    {
      label: "Flight time (no drag)",
      value: `${predicted.flightTime.toFixed(2)} s`,
    },
    { label: "Distance so far", value: `${(now?.x ?? 0).toFixed(1)} m` },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardContent className="p-2">
            <SimCanvas
              params={params}
              running={running}
              resetKey={resetKey}
              onSamples={setSamples}
              onLanded={handleLanded}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <Controls
              params={params}
              running={running}
              onChange={handleChange}
              onToggle={toggle}
              onReset={reset}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Graphs</CardTitle>
          </CardHeader>
          <CardContent>
            <Graph samples={samples} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Stats</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {readouts.map((r) => (
              <div key={r.label}>
                <div className="text-xs text-muted-foreground">{r.label}</div>
                <div className="text-lg font-medium tabular-nums">
                  {r.value}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
