"use client";

import { useState, useMemo } from "react";

const MODES = ["What is X% of Y?", "X is what % of Y?", "% change from X to Y"] as const;

export default function PercentageCalculator() {
  const [mode, setMode] = useState<number>(0);
  const [valueX, setValueX] = useState("");
  const [valueY, setValueY] = useState("");

  const result = useMemo(() => {
    const x = parseFloat(valueX);
    const y = parseFloat(valueY);
    if (isNaN(x) || isNaN(y)) return null;

    if (mode === 0) {
      const r = y * (x / 100);
      return {
        value: r,
        display: r.toLocaleString("en-US", { maximumFractionDigits: 6 }),
        steps: [
          `Convert ${x}% to decimal: ${x} / 100 = ${x / 100}`,
          `Multiply by ${y}: ${x / 100} × ${y} = ${r}`,
        ],
        label: `${x}% of ${y} is`,
      };
    }
    if (mode === 1) {
      if (y === 0) return null;
      const r = (x / y) * 100;
      return {
        value: r,
        display: r.toLocaleString("en-US", { maximumFractionDigits: 6 }) + "%",
        steps: [
          `Divide ${x} by ${y}: ${x} / ${y} = ${(x / y).toFixed(6)}`,
          `Multiply by 100: ${(x / y).toFixed(6)} × 100 = ${r.toFixed(4)}%`,
        ],
        label: `${x} is what % of ${y}?`,
      };
    }
    if (x === 0) return null;
    const r = ((y - x) / x) * 100;
    const direction = r >= 0 ? "increase" : "decrease";
    return {
      value: r,
      display: Math.abs(r).toLocaleString("en-US", { maximumFractionDigits: 4 }) + "% " + direction,
      steps: [
        `Difference: ${y} − ${x} = ${y - x}`,
        `Divide by original: ${y - x} / ${x} = ${((y - x) / x).toFixed(6)}`,
        `Multiply by 100: ${(((y - x) / x) * 100).toFixed(4)}%`,
        `This is a ${Math.abs(r).toFixed(4)}% ${direction}`,
      ],
      label: `% change from ${x} to ${y}`,
    };
  }, [mode, valueX, valueY]);

  const reset = () => {
    setValueX("");
    setValueY("");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.display);
  };

  const labelX = mode === 0 ? "Percentage (X%)" : mode === 1 ? "Value (X)" : "Original Value (X)";
  const labelY = mode === 0 ? "Number (Y)" : mode === 1 ? "Total (Y)" : "New Value (Y)";

  return (
    <div>
      {/* Mode Tabs */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex flex-wrap gap-2">
          {MODES.map((m, i) => (
            <button
              key={i}
              onClick={() => { setMode(i); reset(); }}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === i ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{labelX}</label>
            <input type="number" value={valueX} onChange={(e) => setValueX(e.target.value)} placeholder="Enter value" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{labelY}</label>
            <input type="number" value={valueY} onChange={(e) => setValueY(e.target.value)} placeholder="Enter value" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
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
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.display}</p>
          <div className="mt-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Calculation Steps</h3>
            <ol className="list-inside list-decimal space-y-1 text-sm text-gray-600 dark:text-gray-400">
              {result.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select the calculation mode using the tabs at the top.</li>
            <li>Enter the required values in the input fields.</li>
            <li>The result updates automatically as you type.</li>
            <li>Review the step-by-step breakdown below the result.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy the answer to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>Percentages are ratios expressed as a fraction of 100, derived from the Latin &ldquo;per centum&rdquo; meaning &ldquo;by the hundred.&rdquo; The three fundamental percentage operations covered here are finding a percentage of a number (Y &times; X/100), finding what percentage one number is of another ((X/Y) &times; 100), and calculating percent change (((Y &minus; X)/X) &times; 100).</p>
          <p>Percent change is widely used in finance, economics, and science to measure growth or decline relative to an original value. A positive result indicates an increase, while a negative result indicates a decrease.</p>
          <p>The formula for percentage change is symmetric only when considering absolute values; a 50% increase followed by a 50% decrease does not return to the original value, which is a common mathematical misconception.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the formula for finding a percentage of a number?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the number by the percentage divided by 100. For example, 25% of 200 = 200 &times; 0.25 = 50.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can percent change be more than 100%?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes. If a value doubles, that is a 100% increase. If it triples, it is a 200% increase. There is no upper limit to percentage increase.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does a 50% increase then 50% decrease not return to the original?</h3>
            <p className="text-gray-700 dark:text-gray-300">Because the decrease is applied to the larger number. For example, 100 + 50% = 150, then 150 &minus; 50% = 75, not 100.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens if the original value is zero in percent change?</h3>
            <p className="text-gray-700 dark:text-gray-300">Percent change is undefined when the original value is zero because division by zero is not possible. The calculator will not show a result in this case.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert a decimal to a percentage?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the decimal by 100. For example, 0.75 &times; 100 = 75%.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
