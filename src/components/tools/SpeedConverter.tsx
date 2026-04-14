"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "ms", label: "Meters per second (m/s)", factor: 1 },
  { key: "kmh", label: "Kilometers per hour (km/h)", factor: 0.277778 },
  { key: "mph", label: "Miles per hour (mph)", factor: 0.44704 },
  { key: "knots", label: "Knots (kn)", factor: 0.514444 },
  { key: "mach", label: "Mach", factor: 343 },
];

export default function SpeedConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("kmh");
  const [toUnit, setToUnit] = useState("mph");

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
  const reset = () => { setValue(""); setFromUnit("kmh"); setToUnit("mph"); };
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
            <li>Enter the speed value you want to convert.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown.</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to quickly reverse the conversion.</li>
            <li>Check the reference table below for all unit equivalents at once.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This speed converter supports 5 commonly used velocity units including Mach number. The meter per second is the SI unit of speed, while km/h and mph are the most common units for road vehicle speeds worldwide.</p>
          <p>Mach 1 represents the speed of sound, approximately 343 m/s (1,235 km/h) at sea level and 20°C. The knot, equal to one nautical mile per hour, is the standard speed unit in aviation and maritime navigation.</p>
          <p>The fastest manned aircraft, the SR-71 Blackbird, reached Mach 3.3 (about 3,529 km/h). All conversions are performed instantly in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert km/h to mph?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the km/h value by 0.621371 to get mph. For example, 100 km/h equals approximately 62.14 mph.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a knot?</h3>
            <p className="text-gray-700 dark:text-gray-300">A knot is one nautical mile per hour, approximately 1.852 km/h or 1.151 mph. It is the standard speed unit used in aviation and at sea.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does the speed of sound change with altitude?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes. The speed of sound depends on temperature and air density. At cruising altitude (about 11 km), Mach 1 is approximately 295 m/s rather than the sea-level 343 m/s. This converter uses the sea-level value.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the speed of light in these units?</h3>
            <p className="text-gray-700 dark:text-gray-300">The speed of light is approximately 299,792,458 m/s, or about 1,079,252,849 km/h, or Mach 874,030. It is the universal speed limit.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
