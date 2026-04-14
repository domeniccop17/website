"use client";

import { useState, useMemo } from "react";

const PERCENTAGE_TABLE = [
  { pct: 100, reps: "1 rep (1RM)" },
  { pct: 95, reps: "~2 reps" },
  { pct: 90, reps: "~4 reps" },
  { pct: 85, reps: "~6 reps" },
  { pct: 80, reps: "~8 reps" },
  { pct: 75, reps: "~10 reps" },
  { pct: 70, reps: "~12 reps" },
  { pct: 65, reps: "~15 reps" },
  { pct: 60, reps: "~20 reps" },
];

export default function OneRepMaxCalculator() {
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [reps, setReps] = useState("");

  const results = useMemo(() => {
    const w = parseFloat(weight);
    const r = parseInt(reps);
    if (!w || w <= 0 || !r || r < 1 || r > 30) return null;

    if (r === 1) {
      // Weight IS the 1RM
      const oneRm = w;
      const table = PERCENTAGE_TABLE.map((row) => ({
        ...row,
        weight: (oneRm * row.pct) / 100,
      }));
      return {
        brzycki: oneRm.toFixed(1),
        epley: oneRm.toFixed(1),
        average: oneRm.toFixed(1),
        table,
      };
    }

    // Brzycki: weight × (36 / (37 - reps))
    const brzycki = w * (36 / (37 - r));

    // Epley: weight × (1 + 0.0333 × reps)
    const epley = w * (1 + 0.0333 * r);

    const avg = (brzycki + epley) / 2;

    const table = PERCENTAGE_TABLE.map((row) => ({
      ...row,
      weight: (avg * row.pct) / 100,
    }));

    return {
      brzycki: brzycki.toFixed(1),
      epley: epley.toFixed(1),
      average: avg.toFixed(1),
      table,
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weight, reps]);

  const otherUnit = (val: string) => {
    const v = parseFloat(val);
    if (!v) return "0.0";
    return weightUnit === "kg" ? (v * 2.20462).toFixed(1) : (v / 2.20462).toFixed(1);
  };

  const reset = () => {
    setWeight("");
    setWeightUnit("kg");
    setReps("");
  };

  const copyResult = () => {
    if (!results) return;
    const unit = weightUnit;
    const text = `Estimated 1RM\nBrzycki: ${results.brzycki} ${unit}\nEpley: ${results.epley} ${unit}\nAverage: ${results.average} ${unit}\n\nPercentage Table:\n${results.table.map((r) => `${r.pct}% = ${r.weight.toFixed(1)} ${unit} (${r.reps})`).join("\n")}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          {/* Weight */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weight Lifted</label>
            <div className="flex gap-2">
              <input
                type="number"
                inputMode="decimal"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="100"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <select
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value as "kg" | "lbs")}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>

          {/* Reps */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Reps Performed (1-30)</label>
            <input
              type="number"
              inputMode="numeric"
              min="1"
              max="30"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              placeholder="5"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated One-Rep Max (Average)</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                {results.average} {weightUnit}
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {otherUnit(results.average)} {weightUnit === "kg" ? "lbs" : "kg"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Brzycki Formula</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.brzycki} {weightUnit}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Epley Formula</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.epley} {weightUnit}</p>
              </div>
            </div>

            {/* Percentage table */}
            <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">Training Load Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2 text-left text-gray-600 dark:text-gray-400">% of 1RM</th>
                    <th className="py-2 text-left text-gray-600 dark:text-gray-400">Weight</th>
                    <th className="py-2 text-left text-gray-600 dark:text-gray-400">Est. Reps</th>
                  </tr>
                </thead>
                <tbody>
                  {results.table.map((row) => (
                    <tr key={row.pct} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{row.pct}%</td>
                      <td className="py-2 text-gray-700 dark:text-gray-300">
                        {row.weight.toFixed(1)} {weightUnit}
                      </td>
                      <td className="py-2 text-gray-600 dark:text-gray-400">{row.reps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
          <li>Enter the weight you lifted in kilograms or pounds.</li>
          <li>Enter the number of repetitions you completed (between 1 and 30).</li>
          <li>View your estimated one-rep max from both the Brzycki and Epley formulas, plus the average.</li>
          <li>Use the training load table below the result to find the right weight for any rep range in your program.</li>
          <li>Click Copy Result to save the 1RM estimate and full percentage table to your clipboard.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            The one-rep max (1RM) is the maximum weight you can lift for a single repetition with proper form. It serves as a benchmark for setting training loads and tracking strength progress. Testing a true 1RM carries injury risk, so estimation formulas are commonly used instead.
          </p>
          <p>
            The Brzycki formula calculates 1RM = weight &times; (36 &divide; (37 &minus; reps)). The Epley formula uses 1RM = weight &times; (1 + 0.0333 &times; reps). Both formulas are most accurate for rep ranges of 1-10 and become less reliable above 10 repetitions.
          </p>
          <p>
            The training load table shows what percentage of your 1RM to use for different rep ranges. For example, 85% of 1RM corresponds to approximately 6 reps, which is common for strength training. Using 70% for 12 reps is typical for hypertrophy (muscle growth) training.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Which formula is more accurate, Brzycki or Epley?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Both formulas are similar in accuracy for sets of 1-10 reps. Brzycki tends to be slightly more conservative, while Epley can overestimate at higher rep ranges. The average of both provides the most reliable estimate. Neither is accurate above 15-20 reps.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How should I test my reps for this calculator?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Use a weight you can lift for 3-10 reps with proper form. Warm up thoroughly first. Perform the set to technical failure (the last rep you can complete with good form). The fewer reps used, the more accurate the 1RM estimate will be.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is 1RM the same for every exercise?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              No. You have a different 1RM for each exercise. Your bench press 1RM will differ from your squat or deadlift 1RM. Calculate 1RM separately for each lift you want to program percentages for.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How often should I recalculate my 1RM?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Recalculate every 4-8 weeks or at the start of a new training cycle. As you get stronger, your 1RM increases, and training loads should be adjusted accordingly to continue making progress.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does the calculator limit reps to 30?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              1RM estimation formulas become highly inaccurate beyond about 10-15 reps, and essentially unreliable past 20. At very high rep ranges, muscular endurance becomes the limiting factor rather than maximal strength, making 1RM extrapolation meaningless.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides estimates only. Actual one-rep max attempts should be performed with proper supervision, warm-up, and technique. Lifting maximal loads carries inherent injury risk. Consult a qualified strength coach or healthcare professional before attempting heavy lifts, especially if you are new to resistance training or have musculoskeletal conditions.
      </div>
    </div>
  );
}
