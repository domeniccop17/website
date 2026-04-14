"use client";

import { useState, useMemo } from "react";

const FALL_ASLEEP_MINUTES = 14;
const CYCLE_MINUTES = 90;

export default function SleepCycleCalculator() {
  const [mode, setMode] = useState<"wake" | "sleep">("wake");
  const [hours, setHours] = useState("07");
  const [minutes, setMinutes] = useState("00");

  const results = useMemo(() => {
    const h = parseInt(hours) || 0;
    const m = parseInt(minutes) || 0;
    if (h < 0 || h > 23 || m < 0 || m > 59) return null;

    const targetMinutes = h * 60 + m;
    const cycles = [6, 5, 4, 3];

    if (mode === "wake") {
      // Calculate bedtimes: subtract cycles + fall asleep time from wake time
      return cycles.map((numCycles) => {
        const sleepDuration = numCycles * CYCLE_MINUTES;
        const totalMinutes = sleepDuration + FALL_ASLEEP_MINUTES;
        let bedtimeMinutes = targetMinutes - totalMinutes;
        if (bedtimeMinutes < 0) bedtimeMinutes += 24 * 60;
        const bedH = Math.floor(bedtimeMinutes / 60) % 24;
        const bedM = bedtimeMinutes % 60;
        return {
          cycles: numCycles,
          sleepHours: (sleepDuration / 60).toFixed(1),
          time: `${bedH.toString().padStart(2, "0")}:${bedM.toString().padStart(2, "0")}`,
          label: `${numCycles} cycles (${(sleepDuration / 60).toFixed(1)}h sleep)`,
        };
      });
    } else {
      // Calculate wake times: add fall asleep time + cycles to sleep time
      return cycles.map((numCycles) => {
        const sleepDuration = numCycles * CYCLE_MINUTES;
        const totalMinutes = sleepDuration + FALL_ASLEEP_MINUTES;
        const wakeMinutes = (targetMinutes + totalMinutes) % (24 * 60);
        const wakeH = Math.floor(wakeMinutes / 60) % 24;
        const wakeM = wakeMinutes % 60;
        return {
          cycles: numCycles,
          sleepHours: (sleepDuration / 60).toFixed(1),
          time: `${wakeH.toString().padStart(2, "0")}:${wakeM.toString().padStart(2, "0")}`,
          label: `${numCycles} cycles (${(sleepDuration / 60).toFixed(1)}h sleep)`,
        };
      });
    }
  }, [mode, hours, minutes]);

  const getColor = (cycles: number) => {
    if (cycles >= 5) return "border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-950";
    if (cycles === 4) return "border-yellow-300 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950";
    return "border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950";
  };

  const getTextColor = (cycles: number) => {
    if (cycles >= 5) return "text-green-700 dark:text-green-300";
    if (cycles === 4) return "text-yellow-700 dark:text-yellow-300";
    return "text-red-700 dark:text-red-300";
  };

  const getBadge = (cycles: number) => {
    if (cycles >= 5) return "Recommended";
    if (cycles === 4) return "Minimum";
    return "Not Recommended";
  };

  const reset = () => {
    setMode("wake");
    setHours("07");
    setMinutes("00");
  };

  const copyResult = () => {
    if (!results) return;
    const modeLabel = mode === "wake" ? "Wake up at" : "Go to sleep at";
    const lines = results.map(
      (r) => `${r.cycles} cycles (${r.sleepHours}h): ${mode === "wake" ? "Go to bed at" : "Wake up at"} ${r.time}`
    );
    const text = `${modeLabel}: ${hours}:${minutes}\n${lines.join("\n")}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Mode */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as "wake" | "sleep")}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="wake">I want to wake up at...</option>
              <option value="sleep">I want to go to sleep at...</option>
            </select>
          </div>

          {/* Time */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              {mode === "wake" ? "Wake-up Time" : "Bedtime"}
            </label>
            <div className="flex gap-2">
              <select
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <option key={i} value={i.toString().padStart(2, "0")}>
                    {i.toString().padStart(2, "0")}
                  </option>
                ))}
              </select>
              <span className="flex items-center text-xl font-bold text-gray-500 dark:text-gray-400">:</span>
              <select
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={(i * 5).toString().padStart(2, "0")}>
                    {(i * 5).toString().padStart(2, "0")}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 space-y-3">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {mode === "wake"
                ? `To wake up at ${hours}:${minutes}, try going to bed at one of these times:`
                : `If you go to sleep at ${hours}:${minutes}, set your alarm for one of these times:`}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              (Includes ~14 minutes to fall asleep. Each sleep cycle is 90 minutes.)
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {results.map((r) => (
                <div
                  key={r.cycles}
                  className={`rounded-lg border p-4 ${getColor(r.cycles)}`}
                >
                  <div className="flex items-center justify-between">
                    <p className={`text-2xl font-bold ${getTextColor(r.cycles)}`}>{r.time}</p>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${getTextColor(r.cycles)} ${getColor(r.cycles)}`}>
                      {getBadge(r.cycles)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {r.cycles} cycles &middot; {r.sleepHours} hours of sleep
                  </p>
                </div>
              ))}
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
          <li>Choose your mode: &quot;I want to wake up at...&quot; to find the best bedtimes, or &quot;I want to go to sleep at...&quot; to find ideal alarm times.</li>
          <li>Set your desired wake-up time or bedtime using the hour and minute selectors.</li>
          <li>View four options showing 3 to 6 complete sleep cycles, color-coded by recommendation level.</li>
          <li>Green times (5-6 cycles) are recommended for optimal rest; yellow (4 cycles) is the minimum, and red (3 cycles) is not advised for regular use.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Sleep occurs in cycles of approximately 90 minutes each, progressing through light sleep, deep sleep, and REM (rapid eye movement) sleep. Waking up at the end of a complete cycle, rather than in the middle, helps you feel more rested and alert.
          </p>
          <p>
            The calculator accounts for an average of 14 minutes to fall asleep (sleep onset latency), based on research from the National Sleep Foundation. The total time in bed is therefore: (number of cycles &times; 90 minutes) + 14 minutes.
          </p>
          <p>
            Most adults need 5 to 6 complete sleep cycles per night, which equals 7.5 to 9 hours of actual sleep. The National Sleep Foundation recommends 7-9 hours for adults aged 18-64 and 7-8 hours for adults over 65.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is 90 minutes used for each cycle?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Research consistently shows that the average sleep cycle lasts between 80 and 120 minutes, with 90 minutes being the most commonly cited average. The exact duration can vary between individuals and even between cycles within the same night, with later cycles tending to have more REM sleep.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does it take 14 minutes to fall asleep?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The 14-minute estimate is based on average sleep onset latency data from the National Sleep Foundation. Falling asleep much faster (under 5 minutes) can indicate sleep deprivation, while taking more than 30 minutes regularly may suggest insomnia.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Will I feel rested with only 4 sleep cycles?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Four cycles (about 6 hours) is generally the minimum for adequate functioning. While some people adapt well to this amount, most adults need 5-6 cycles for optimal cognitive performance, mood regulation, and physical recovery. Chronic short sleep is associated with health risks.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is it better to sleep 6 hours than 7?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              If 6 hours aligns with completing 4 full cycles and 7 hours would mean waking mid-cycle, you might feel more refreshed with 6 hours. However, 7.5 hours (5 full cycles) is generally better than either. Quality and cycle alignment both matter.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this work for naps?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For naps, different timing is optimal. A 20-minute power nap avoids deep sleep and prevents grogginess. A 90-minute nap completes one full sleep cycle and includes REM sleep, which aids memory and creativity. This calculator is designed primarily for nighttime sleep.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides general estimates based on average sleep cycle durations. Individual sleep needs and cycle lengths vary. If you experience persistent sleep difficulties, excessive daytime sleepiness, or other sleep-related concerns, consult a healthcare professional or sleep specialist.
      </div>
    </div>
  );
}
