"use client";

import { useState, useMemo } from "react";

type SolveFor = "speed" | "distance" | "time";

const SPEED_UNITS = ["km/h", "mph", "m/s"] as const;
const DISTANCE_UNITS = ["km", "mi", "m"] as const;

const SPEED_TO_MS: Record<string, number> = { "km/h": 1 / 3.6, "mph": 0.44704, "m/s": 1 };
const DIST_TO_M: Record<string, number> = { km: 1000, mi: 1609.344, m: 1 };

export default function SpeedDistanceTime() {
  const [solveFor, setSolveFor] = useState<SolveFor>("speed");
  const [speedVal, setSpeedVal] = useState("");
  const [speedUnit, setSpeedUnit] = useState("km/h");
  const [distVal, setDistVal] = useState("");
  const [distUnit, setDistUnit] = useState("km");
  const [timeHours, setTimeHours] = useState("");
  const [timeMinutes, setTimeMinutes] = useState("");

  const result = useMemo(() => {
    const hours = (parseFloat(timeHours) || 0) + (parseFloat(timeMinutes) || 0) / 60;

    if (solveFor === "speed") {
      const dist = parseFloat(distVal);
      if (isNaN(dist) || dist <= 0 || hours <= 0) return null;
      const distMeters = dist * DIST_TO_M[distUnit];
      const speedMs = distMeters / (hours * 3600);
      return {
        label: "Speed",
        primary: `${(speedMs / SPEED_TO_MS["km/h"]).toFixed(4)} km/h`,
        conversions: [
          `${(speedMs / SPEED_TO_MS["km/h"]).toFixed(4)} km/h`,
          `${(speedMs / SPEED_TO_MS["mph"]).toFixed(4)} mph`,
          `${speedMs.toFixed(4)} m/s`,
        ],
      };
    }

    if (solveFor === "distance") {
      const spd = parseFloat(speedVal);
      if (isNaN(spd) || spd <= 0 || hours <= 0) return null;
      const speedMs = spd * SPEED_TO_MS[speedUnit];
      const distMeters = speedMs * hours * 3600;
      return {
        label: "Distance",
        primary: `${(distMeters / DIST_TO_M["km"]).toFixed(4)} km`,
        conversions: [
          `${(distMeters / DIST_TO_M["km"]).toFixed(4)} km`,
          `${(distMeters / DIST_TO_M["mi"]).toFixed(4)} mi`,
          `${distMeters.toFixed(2)} m`,
        ],
      };
    }

    // solve for time
    const spd = parseFloat(speedVal);
    const dist = parseFloat(distVal);
    if (isNaN(spd) || spd <= 0 || isNaN(dist) || dist <= 0) return null;
    const speedMs = spd * SPEED_TO_MS[speedUnit];
    const distMeters = dist * DIST_TO_M[distUnit];
    const timeSeconds = distMeters / speedMs;
    const h = Math.floor(timeSeconds / 3600);
    const m = Math.floor((timeSeconds % 3600) / 60);
    const s = Math.floor(timeSeconds % 60);
    return {
      label: "Time",
      primary: `${h}h ${m}m ${s}s`,
      conversions: [
        `${(timeSeconds / 3600).toFixed(4)} hours`,
        `${(timeSeconds / 60).toFixed(2)} minutes`,
        `${timeSeconds.toFixed(2)} seconds`,
      ],
    };
  }, [solveFor, speedVal, speedUnit, distVal, distUnit, timeHours, timeMinutes]);

  const reset = () => {
    setSpeedVal(""); setDistVal(""); setTimeHours(""); setTimeMinutes("");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.conversions.join("\n"));
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Solve for */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Solve for</label>
          <div className="flex flex-wrap gap-3">
            {(["speed", "distance", "time"] as SolveFor[]).map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 capitalize">
                <input type="radio" name="solveFor" checked={solveFor === s} onChange={() => setSolveFor(s)} className="text-primary-600" />
                {s}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Speed */}
          {solveFor !== "speed" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Speed</label>
              <div className="flex gap-2">
                <input type="number" min="0" step="any" value={speedVal} onChange={(e) => setSpeedVal(e.target.value)} placeholder="60" className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                <select value={speedUnit} onChange={(e) => setSpeedUnit(e.target.value)} className="w-24 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                  {SPEED_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* Distance */}
          {solveFor !== "distance" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Distance</label>
              <div className="flex gap-2">
                <input type="number" min="0" step="any" value={distVal} onChange={(e) => setDistVal(e.target.value)} placeholder="100" className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                <select value={distUnit} onChange={(e) => setDistUnit(e.target.value)} className="w-24 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                  {DISTANCE_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* Time */}
          {solveFor !== "time" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Time</label>
              <div className="flex gap-2">
                <input type="number" min="0" step="1" value={timeHours} onChange={(e) => setTimeHours(e.target.value)} placeholder="Hours" className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                <input type="number" min="0" max="59" step="1" value={timeMinutes} onChange={(e) => setTimeMinutes(e.target.value)} placeholder="Min" className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">{result.label}</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.primary}</p>
          <div className="mt-3">
            <h3 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Unit Conversions</h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-gray-600 dark:text-gray-400">
              {result.conversions.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select which value you want to solve for: speed, distance, or time.</li>
            <li>Enter the two known values with their appropriate units.</li>
            <li>For time input, enter hours and minutes separately.</li>
            <li>The result appears instantly with unit conversions.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy all conversions to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>The speed-distance-time relationship is one of the most fundamental in physics: Speed = Distance / Time. This can be rearranged to Distance = Speed &times; Time and Time = Distance / Speed.</p>
          <p>Unit conversions follow standard factors: 1 mile = 1.609344 kilometers, 1 km/h = 1/3.6 m/s, and 1 mph = 0.44704 m/s. These exact conversion factors are based on the international definitions of the mile and the meter.</p>
          <p>This calculator handles average speed (constant velocity). For objects with changing speed, you would need calculus (integration of velocity over time) to determine distance traveled.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert km/h to mph?</h3>
            <p className="text-gray-700 dark:text-gray-300">Divide by 1.609344. For example, 100 km/h = 100 / 1.609344 &asymp; 62.14 mph. Conversely, multiply mph by 1.609344 to get km/h.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between speed and velocity?</h3>
            <p className="text-gray-700 dark:text-gray-300">Speed is a scalar (magnitude only), while velocity is a vector (magnitude and direction). This calculator computes speed. A car driving in a circle at 60 km/h has constant speed but changing velocity.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert m/s to km/h?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply by 3.6. For example, 10 m/s = 36 km/h. This works because there are 3600 seconds in an hour and 1000 meters in a kilometer (3600/1000 = 3.6).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the speed of light in different units?</h3>
            <p className="text-gray-700 dark:text-gray-300">The speed of light in vacuum is exactly 299,792,458 m/s, which equals approximately 1,079,252,849 km/h or 670,616,629 mph.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
