"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "mm2", label: "Square Millimeters (mm²)", factor: 0.000001 },
  { key: "cm2", label: "Square Centimeters (cm²)", factor: 0.0001 },
  { key: "m2", label: "Square Meters (m²)", factor: 1 },
  { key: "km2", label: "Square Kilometers (km²)", factor: 1000000 },
  { key: "in2", label: "Square Inches (in²)", factor: 0.00064516 },
  { key: "ft2", label: "Square Feet (ft²)", factor: 0.092903 },
  { key: "yd2", label: "Square Yards (yd²)", factor: 0.836127 },
  { key: "acre", label: "Acres", factor: 4046.86 },
  { key: "hectare", label: "Hectares (ha)", factor: 10000 },
];

export default function AreaConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("m2");
  const [toUnit, setToUnit] = useState("ft2");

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
    return units.map((u) => ({ label: u.label, value: baseValue / u.factor }));
  }, [value, fromUnit]);

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };
  const reset = () => { setValue(""); setFromUnit("m2"); setToUnit("ft2"); };
  const formatNumber = (n: number) => {
    if (Math.abs(n) < 0.000001 && n !== 0) return n.toExponential(6);
    return parseFloat(n.toPrecision(10)).toString();
  };

  const resultText = result !== null ? `${formatNumber(result)} ${units.find((u) => u.key === toUnit)!.label}` : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter value" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {units.map((u) => (<option key={u.key} value={u.key}>{u.label}</option>))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={swap} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">&#8646; Swap</button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {units.map((u) => (<option key={u.key} value={u.key}>{u.label}</option>))}
            </select>
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Result</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{resultText}</p>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={() => { if (result !== null) navigator.clipboard.writeText(formatNumber(result)); }} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
        </div>
      </div>

      {allConversions && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">All Conversions</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr><th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Unit</th><th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Value</th></tr></thead>
              <tbody>{allConversions.map((c) => (<tr key={c.label}><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.label}</td><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(c.value)}</td></tr>))}</tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the area measurement you want to convert.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown.</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to reverse from and to units.</li>
            <li>Check the reference table to see your value in all area units simultaneously.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This area converter handles 9 common units spanning metric, imperial, and land measurement systems. The square meter is the SI unit of area, while acres and hectares are the primary units used for measuring land.</p>
          <p>One acre equals 43,560 square feet and was historically defined as the area a yoke of oxen could plow in one day. A hectare is exactly 10,000 square meters or about 2.471 acres, widely used in agriculture and forestry worldwide.</p>
          <p>A football field is approximately 0.53 hectares (1.32 acres), providing a useful real-world reference. All calculations are performed locally in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many square feet are in an acre?</h3>
            <p className="text-gray-700 dark:text-gray-300">One acre contains exactly 43,560 square feet. This equals approximately 4,047 square meters or about 0.4047 hectares.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between an acre and a hectare?</h3>
            <p className="text-gray-700 dark:text-gray-300">A hectare is about 2.471 times larger than an acre. Hectares are used in most of the world, while acres are common in the US and UK for real estate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert square meters to square feet?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the square meter value by 10.7639. For example, 100 m² equals approximately 1,076.39 ft².</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why can&apos;t I just square the linear conversion factor?</h3>
            <p className="text-gray-700 dark:text-gray-300">You can! Since 1 foot = 0.3048 meters, 1 square foot = 0.3048² = 0.092903 square meters. Area conversion factors are the square of their linear counterparts.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
