"use client";

import { useState, useMemo } from "react";

const ZONES = [
  { zone: 1, name: "Very Light", min: 50, max: 60, color: "bg-blue-400", desc: "Warm-up, recovery, easy walking" },
  { zone: 2, name: "Light", min: 60, max: 70, color: "bg-green-400", desc: "Fat burning, easy jogging, base endurance" },
  { zone: 3, name: "Moderate", min: 70, max: 80, color: "bg-yellow-400", desc: "Aerobic fitness, moderate running" },
  { zone: 4, name: "Hard", min: 80, max: 90, color: "bg-orange-400", desc: "Speed endurance, tempo runs, threshold" },
  { zone: 5, name: "Maximum", min: 90, max: 100, color: "bg-red-500", desc: "Sprints, intervals, max effort" },
];

export default function HeartRateZoneCalculator() {
  const [inputMode, setInputMode] = useState<"age" | "manual">("age");
  const [age, setAge] = useState("");
  const [maxHrManual, setMaxHrManual] = useState("");
  const [restingHr, setRestingHr] = useState("");

  const results = useMemo(() => {
    let maxHr: number;

    if (inputMode === "age") {
      const a = parseInt(age);
      if (!a || a <= 0 || a > 120) return null;
      maxHr = 220 - a;
    } else {
      const m = parseInt(maxHrManual);
      if (!m || m <= 0 || m > 250) return null;
      maxHr = m;
    }

    const rhr = parseInt(restingHr) || 0;

    const zones = ZONES.map((z) => {
      const bpmMin = Math.round(maxHr * (z.min / 100));
      const bpmMax = Math.round(maxHr * (z.max / 100));

      // Karvonen method (if resting HR provided)
      let karvMin: number | null = null;
      let karvMax: number | null = null;
      if (rhr > 0) {
        const hrReserve = maxHr - rhr;
        karvMin = Math.round(rhr + hrReserve * (z.min / 100));
        karvMax = Math.round(rhr + hrReserve * (z.max / 100));
      }

      return {
        ...z,
        bpmMin,
        bpmMax,
        karvMin,
        karvMax,
      };
    });

    return { maxHr, zones, rhr: rhr > 0 ? rhr : null };
  }, [inputMode, age, maxHrManual, restingHr]);

  const reset = () => {
    setInputMode("age");
    setAge("");
    setMaxHrManual("");
    setRestingHr("");
  };

  const copyResult = () => {
    if (!results) return;
    const lines = results.zones.map(
      (z) =>
        `Zone ${z.zone} (${z.name}): ${z.bpmMin}-${z.bpmMax} bpm (${z.min}-${z.max}%)${z.karvMin !== null ? ` | Karvonen: ${z.karvMin}-${z.karvMax} bpm` : ""}`
    );
    const text = `Max Heart Rate: ${results.maxHr} bpm\n${lines.join("\n")}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Input mode */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Max Heart Rate Source</label>
            <select
              value={inputMode}
              onChange={(e) => setInputMode(e.target.value as "age" | "manual")}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="age">Estimate from age (220 - age)</option>
              <option value="manual">Enter max HR directly</option>
            </select>
          </div>

          {/* Age or Max HR */}
          {inputMode === "age" ? (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
              <input
                type="number"
                inputMode="numeric"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="30"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          ) : (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Max Heart Rate (bpm)</label>
              <input
                type="number"
                inputMode="numeric"
                value={maxHrManual}
                onChange={(e) => setMaxHrManual(e.target.value)}
                placeholder="190"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          )}

          {/* Resting HR (optional) */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Resting Heart Rate (optional, for Karvonen)</label>
            <input
              type="number"
              inputMode="numeric"
              value={restingHr}
              onChange={(e) => setRestingHr(e.target.value)}
              placeholder="60"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Max Heart Rate</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.maxHr} bpm</p>
            </div>

            <div className="space-y-3">
              {results.zones.map((z) => (
                <div key={z.zone} className="rounded-lg bg-white p-3 shadow-sm dark:bg-gray-900">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-bold text-gray-900 dark:text-gray-100">Zone {z.zone}</span>
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{z.name}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {z.bpmMin}&ndash;{z.bpmMax} bpm
                    </span>
                  </div>
                  {/* Color bar */}
                  <div className="w-full h-3 bg-gray-200 rounded-full dark:bg-gray-700 mb-1">
                    <div
                      className={`h-3 rounded-full ${z.color}`}
                      style={{ width: `${z.max}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>{z.min}%&ndash;{z.max}% of max HR</span>
                    <span>{z.desc}</span>
                  </div>
                  {z.karvMin !== null && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Karvonen (HR Reserve): {z.karvMin}&ndash;{z.karvMax} bpm
                    </p>
                  )}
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
          <li>Choose whether to estimate your max heart rate from age or enter a known max HR directly.</li>
          <li>If using age, enter your age and the calculator applies the formula: Max HR = 220 &minus; age.</li>
          <li>Optionally enter your resting heart rate to see Karvonen-method zones based on heart rate reserve.</li>
          <li>View all five training zones with BPM ranges, color-coded intensity bars, and descriptions of each zone&apos;s training purpose.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Heart rate training zones are percentage ranges of your maximum heart rate that correspond to different exercise intensities. The standard model divides effort into five zones: Zone 1 (50-60%), Zone 2 (60-70%), Zone 3 (70-80%), Zone 4 (80-90%), and Zone 5 (90-100%).
          </p>
          <p>
            Maximum heart rate is most commonly estimated using the formula Max HR = 220 &minus; age, originally proposed by Fox et al. in 1971. While this formula has a standard deviation of about 10-12 bpm, it remains the most widely used method for general fitness purposes.
          </p>
          <p>
            The optional Karvonen method uses heart rate reserve (HRR = Max HR &minus; Resting HR) for more personalized zones: Target HR = Resting HR + (HRR &times; intensity%). This method accounts for individual fitness levels, as a lower resting heart rate typically indicates better cardiovascular fitness.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is the 220 minus age formula?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The 220-age formula has a standard deviation of 10-12 bpm, meaning your actual max HR could be 10-12 beats higher or lower than estimated. For more accurate results, consider a graded exercise test with a healthcare provider or use a field test under supervised conditions.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Which zone is best for fat burning?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Zone 2 (60-70%) uses the highest percentage of fat as fuel, but higher-intensity zones burn more total calories per minute. For overall fat loss, total calorie expenditure matters more than the fuel source. A mix of Zone 2 and higher-intensity training is most effective.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the Karvonen method?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The Karvonen method calculates zones using heart rate reserve (Max HR minus Resting HR) rather than Max HR alone. It provides more personalized zones because it accounts for your fitness level. A well-conditioned athlete with a resting HR of 50 will get different zone ranges than someone with a resting HR of 80.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How much time should I spend in each zone?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              A common guideline for endurance athletes is the 80/20 rule: 80% of training time in Zones 1-2 (easy effort) and 20% in Zones 3-5 (moderate to hard). This distribution builds aerobic base while still improving speed and power through targeted high-intensity sessions.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can medications affect my heart rate zones?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. Beta-blockers, for example, lower both resting and maximum heart rate significantly, making standard formulas inaccurate. Caffeine and some stimulants can raise heart rate. If you take medications affecting heart rate, consult your doctor for appropriate training zones.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides estimated heart rate zones based on general formulas. Individual maximum heart rates vary significantly and may not match age-based estimates. Consult a healthcare professional before starting any exercise program, especially if you have cardiovascular conditions, take medications affecting heart rate, or have been sedentary.
      </div>
    </div>
  );
}
