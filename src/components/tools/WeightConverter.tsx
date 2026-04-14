"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "mg", label: "Milligrams (mg)", factor: 0.001 },
  { key: "g", label: "Grams (g)", factor: 1 },
  { key: "kg", label: "Kilograms (kg)", factor: 1000 },
  { key: "oz", label: "Ounces (oz)", factor: 28.3495 },
  { key: "lb", label: "Pounds (lb)", factor: 453.592 },
  { key: "stone", label: "Stone (st)", factor: 6350.29 },
  { key: "tonne", label: "Metric Tonnes (t)", factor: 1000000 },
];

export default function WeightConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("kg");
  const [toUnit, setToUnit] = useState("lb");

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    const from = units.find((u) => u.key === fromUnit)!;
    const to = units.find((u) => u.key === toUnit)!;
    return (v * from.factor) / to.factor;
  }, [value, fromUnit, toUnit]);

  const allConversions = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    const from = units.find((u) => u.key === fromUnit)!;
    const baseValue = v * from.factor;
    return units.map((u) => ({
      label: u.label,
      value: baseValue / u.factor,
    }));
  }, [value, fromUnit]);

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const reset = () => {
    setValue("");
    setFromUnit("kg");
    setToUnit("lb");
  };

  const formatNumber = (n: number) => {
    if (Math.abs(n) < 0.000001 && n !== 0) return n.toExponential(6);
    return parseFloat(n.toPrecision(10)).toString();
  };

  const resultText =
    result !== null
      ? `${formatNumber(result)} ${units.find((u) => u.key === toUnit)!.label}`
      : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Value
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter value"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              From
            </label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {units.map((u) => (
                <option key={u.key} value={u.key}>{u.label}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={swap}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              &#8646; Swap
            </button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              To
            </label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {units.map((u) => (
                <option key={u.key} value={u.key}>{u.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Result</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{resultText}</p>
        </div>

        <div className="mt-4 flex justify-center gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          <button
            onClick={() => { if (result !== null) navigator.clipboard.writeText(formatNumber(result)); }}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            Copy Result
          </button>
        </div>
      </div>

      {allConversions && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">All Conversions</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Unit</th>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Value</th>
                </tr>
              </thead>
              <tbody>
                {allConversions.map((c) => (
                  <tr key={c.label}>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.label}</td>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(c.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the weight or mass value you want to convert.</li>
            <li>Choose the source unit from the &quot;From&quot; dropdown.</li>
            <li>Choose the target unit from the &quot;To&quot; dropdown.</li>
            <li>Click the Swap button to reverse the conversion direction instantly.</li>
            <li>View your result and the full reference table showing all equivalent values.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This weight converter handles 7 commonly used mass units across metric and imperial systems. The kilogram is the SI base unit of mass and was redefined in 2019 using the Planck constant, replacing the physical platinum-iridium prototype that had been the standard since 1889.</p>
          <p>One pound is officially defined as exactly 453.59237 grams. The stone, still commonly used in the UK and Ireland for body weight, equals exactly 14 pounds or approximately 6.35 kilograms.</p>
          <p>All calculations happen entirely in your browser — no data is transmitted to any external server.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many ounces are in a pound?</h3>
            <p className="text-gray-700 dark:text-gray-300">There are exactly 16 ounces in one pound. This is the avoirdupois ounce used for everyday weighing, not the troy ounce used for precious metals.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between mass and weight?</h3>
            <p className="text-gray-700 dark:text-gray-300">Mass measures the amount of matter in an object (kilograms), while weight is the force of gravity on that mass (newtons). In everyday use, the terms are used interchangeably at Earth&apos;s surface.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a metric tonne?</h3>
            <p className="text-gray-700 dark:text-gray-300">A metric tonne (or megagram) equals exactly 1,000 kilograms or about 2,204.62 pounds. It is slightly larger than a US short ton (2,000 lbs) and slightly smaller than a UK long ton (2,240 lbs).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert stones to kilograms?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the stone value by 6.35029 to get kilograms. For example, 10 stone equals approximately 63.5 kg. Simply select &quot;Stone&quot; as the From unit and &quot;Kilograms&quot; as the To unit.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
