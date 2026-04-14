"use client";

import { useState, useMemo } from "react";

const RACE_DISTANCES = [
  { label: "5K", km: 5 },
  { label: "10K", km: 10 },
  { label: "Half Marathon", km: 21.0975 },
  { label: "Marathon", km: 42.195 },
];

function parseTime(str: string): number | null {
  const parts = str.split(":").map(Number);
  if (parts.some(isNaN)) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 1) return parts[0] * 60;
  return null;
}

function formatTime(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.round(totalSeconds % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatPace(secondsPerUnit: number): string {
  const m = Math.floor(secondsPerUnit / 60);
  const s = Math.round(secondsPerUnit % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function RunningPaceCalculator() {
  const [calcMode, setCalcMode] = useState<"pace" | "time" | "distance">("pace");
  const [distance, setDistance] = useState("");
  const [distanceUnit, setDistanceUnit] = useState<"km" | "mi">("km");
  const [timeStr, setTimeStr] = useState("");
  const [paceStr, setPaceStr] = useState("");

  const results = useMemo(() => {
    if (calcMode === "pace") {
      // Distance + Time -> Pace
      const dist = parseFloat(distance);
      const timeSec = parseTime(timeStr);
      if (!dist || dist <= 0 || !timeSec || timeSec <= 0) return null;

      const distKm = distanceUnit === "km" ? dist : dist * 1.60934;
      const distMi = distanceUnit === "mi" ? dist : dist / 1.60934;

      const pacePerKm = timeSec / distKm;
      const pacePerMi = timeSec / distMi;
      const speedKmh = distKm / (timeSec / 3600);
      const speedMph = distMi / (timeSec / 3600);

      return {
        pacePerKm: formatPace(pacePerKm),
        pacePerMi: formatPace(pacePerMi),
        speedKmh: speedKmh.toFixed(2),
        speedMph: speedMph.toFixed(2),
        totalTime: formatTime(timeSec),
        distanceKm: distKm.toFixed(2),
        distanceMi: distMi.toFixed(2),
      };
    } else if (calcMode === "time") {
      // Distance + Pace -> Time
      const dist = parseFloat(distance);
      const paceSec = parseTime(paceStr);
      if (!dist || dist <= 0 || !paceSec || paceSec <= 0) return null;

      const distKm = distanceUnit === "km" ? dist : dist * 1.60934;
      const distMi = distanceUnit === "mi" ? dist : dist / 1.60934;

      // Pace is entered per unit matching distanceUnit
      const totalSec = distanceUnit === "km" ? paceSec * dist : paceSec * dist;
      const pacePerKm = distanceUnit === "km" ? paceSec : totalSec / distKm;
      const pacePerMi = distanceUnit === "mi" ? paceSec : totalSec / distMi;
      const speedKmh = distKm / (totalSec / 3600);
      const speedMph = distMi / (totalSec / 3600);

      return {
        pacePerKm: formatPace(pacePerKm),
        pacePerMi: formatPace(pacePerMi),
        speedKmh: speedKmh.toFixed(2),
        speedMph: speedMph.toFixed(2),
        totalTime: formatTime(totalSec),
        distanceKm: distKm.toFixed(2),
        distanceMi: distMi.toFixed(2),
      };
    } else {
      // Pace + Time -> Distance
      const paceSec = parseTime(paceStr);
      const timeSec = parseTime(timeStr);
      if (!paceSec || paceSec <= 0 || !timeSec || timeSec <= 0) return null;

      // Pace is per distanceUnit
      const totalUnits = timeSec / paceSec;
      const distKm = distanceUnit === "km" ? totalUnits : totalUnits * 1.60934;
      const distMi = distanceUnit === "mi" ? totalUnits : totalUnits / 1.60934;

      const pacePerKm = timeSec / distKm;
      const pacePerMi = timeSec / distMi;
      const speedKmh = distKm / (timeSec / 3600);
      const speedMph = distMi / (timeSec / 3600);

      return {
        pacePerKm: formatPace(pacePerKm),
        pacePerMi: formatPace(pacePerMi),
        speedKmh: speedKmh.toFixed(2),
        speedMph: speedMph.toFixed(2),
        totalTime: formatTime(timeSec),
        distanceKm: distKm.toFixed(2),
        distanceMi: distMi.toFixed(2),
      };
    }
  }, [calcMode, distance, distanceUnit, timeStr, paceStr]);

  const setRaceDistance = (km: number) => {
    setDistanceUnit("km");
    setDistance(km.toString());
  };

  const reset = () => {
    setCalcMode("pace");
    setDistance("");
    setDistanceUnit("km");
    setTimeStr("");
    setPaceStr("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Pace: ${results.pacePerKm} /km | ${results.pacePerMi} /mi\nSpeed: ${results.speedKmh} km/h | ${results.speedMph} mph\nTime: ${results.totalTime}\nDistance: ${results.distanceKm} km | ${results.distanceMi} mi`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Calc Mode */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Calculate</label>
          <select
            value={calcMode}
            onChange={(e) => setCalcMode(e.target.value as "pace" | "time" | "distance")}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="pace">Pace (from Distance + Time)</option>
            <option value="time">Time (from Distance + Pace)</option>
            <option value="distance">Distance (from Pace + Time)</option>
          </select>
        </div>

        {/* Race Distance Quick Buttons */}
        {calcMode !== "distance" && (
          <div className="mb-4">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Quick Distances</label>
            <div className="flex flex-wrap gap-2">
              {RACE_DISTANCES.map((r) => (
                <button
                  key={r.label}
                  onClick={() => setRaceDistance(r.km)}
                  className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Distance */}
          {calcMode !== "distance" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Distance</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  inputMode="decimal"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                  placeholder="10"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
                <select
                  value={distanceUnit}
                  onChange={(e) => setDistanceUnit(e.target.value as "km" | "mi")}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                >
                  <option value="km">km</option>
                  <option value="mi">mi</option>
                </select>
              </div>
            </div>
          )}

          {/* Time */}
          {calcMode !== "time" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Time (HH:MM:SS)</label>
              <input
                type="text"
                value={timeStr}
                onChange={(e) => setTimeStr(e.target.value)}
                placeholder="0:55:00"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          )}

          {/* Pace */}
          {calcMode !== "pace" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Pace (min:sec per {distanceUnit})
              </label>
              <input
                type="text"
                value={paceStr}
                onChange={(e) => setPaceStr(e.target.value)}
                placeholder="5:30"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          )}

          {/* Distance unit for distance mode */}
          {calcMode === "distance" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Pace Unit</label>
              <select
                value={distanceUnit}
                onChange={(e) => setDistanceUnit(e.target.value as "km" | "mi")}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="km">per km</option>
                <option value="mi">per mile</option>
              </select>
            </div>
          )}
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Pace /km</p>
                <p className="text-xl font-bold text-primary-600 dark:text-primary-400">{results.pacePerKm}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Pace /mi</p>
                <p className="text-xl font-bold text-primary-600 dark:text-primary-400">{results.pacePerMi}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Speed</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.speedKmh} km/h</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Speed</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.speedMph} mph</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Time</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.totalTime}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Distance</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.distanceKm} km / {results.distanceMi} mi</p>
              </div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {results && (
            <button onClick={copyResult} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              Copy Result
            </button>
          )}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Choose what you want to calculate: pace (from distance and time), time (from distance and pace), or distance (from pace and time).</li>
          <li>Use the quick-select buttons for common race distances (5K, 10K, Half Marathon, Marathon) or enter a custom distance.</li>
          <li>Enter time in HH:MM:SS format and pace in min:sec format (e.g., 5:30 for 5 minutes 30 seconds per km).</li>
          <li>View your results including pace per km and per mile, speed in both units, total time, and distance.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Running pace is the time it takes to cover one unit of distance, typically expressed as minutes per kilometer or minutes per mile. Pace = Total Time &divide; Distance. Speed is the inverse: Speed = Distance &divide; Time.
          </p>
          <p>
            The conversion factor between kilometers and miles is 1 mile = 1.60934 km. A pace of 5:00 per km is approximately 8:03 per mile. This calculator automatically converts between both metric and imperial units.
          </p>
          <p>
            Common race distances follow international standards: 5K (5.000 km), 10K (10.000 km), Half Marathon (21.0975 km), and Marathon (42.195 km). Knowing your pace helps plan race strategy and track training progress over time.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good running pace for beginners?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              A typical beginner pace is 6:00-8:00 per km (9:40-12:52 per mile). The most important thing for new runners is to maintain a conversational pace where you can speak in full sentences. Speed will improve naturally with consistent training.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between pace and speed?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Pace is time per distance (e.g., 5:00 per km), while speed is distance per time (e.g., 12 km/h). Runners typically use pace because it directly tells you how long each kilometer or mile takes, making it easier to plan splits for a race.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I calculate splits for a race?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Multiply your target pace by each kilometer or mile marker. For example, at 5:30/km pace in a 10K: 5 km split = 27:30, finish time = 55:00. For even splits, maintain the same pace throughout. For negative splits, run the second half slightly faster.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is my treadmill pace different from outdoor pace?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Treadmill running removes wind resistance and provides a perfectly flat, consistent surface. Studies suggest setting a 1% incline on the treadmill to better simulate outdoor effort. GPS watches may also have slight inaccuracies that affect recorded outdoor pace.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good marathon pace?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Average marathon finish time is about 4:30 (roughly 6:24/km or 10:18/mi). A sub-4-hour marathon requires under 5:41/km (9:09/mi). A sub-3-hour marathon requires under 4:16/km (6:52/mi), which puts you in the top 2-3% of finishers.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator is for training and planning purposes only. Always consult a healthcare professional before starting a new running program, especially if you have cardiovascular conditions, joint problems, or other health concerns. Listen to your body and adjust intensity accordingly.
      </div>
    </div>
  );
}
