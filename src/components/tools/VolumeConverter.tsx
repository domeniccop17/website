"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "ml", label: "Milliliters (mL)", factor: 1 },
  { key: "L", label: "Liters (L)", factor: 1000 },
  { key: "tsp", label: "Teaspoons (tsp)", factor: 4.92892 },
  { key: "tbsp", label: "Tablespoons (tbsp)", factor: 14.7868 },
  { key: "floz", label: "Fluid Ounces (fl oz)", factor: 29.5735 },
  { key: "cup", label: "Cups (cup)", factor: 236.588 },
  { key: "pint", label: "Pints (pt)", factor: 473.176 },
  { key: "quart", label: "Quarts (qt)", factor: 946.353 },
  { key: "gallon", label: "Gallons (gal)", factor: 3785.41 },
];

export default function VolumeConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("L");
  const [toUnit, setToUnit] = useState("gallon");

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
  const reset = () => { setValue(""); setFromUnit("L"); setToUnit("gallon"); };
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
            <li>Enter the volume you want to convert in the input field.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown (e.g., Liters).</li>
            <li>Select the target unit from the &quot;To&quot; dropdown (e.g., Gallons).</li>
            <li>Use the Swap button to reverse the direction of conversion.</li>
            <li>View the result and use the reference table for all equivalent volumes.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This volume converter supports 9 units across both metric and US customary systems. The liter is the most widely used metric volume unit, equal to exactly 1,000 milliliters or 1 cubic decimeter.</p>
          <p>A US gallon equals 3,785.41 mL, which is different from the imperial (UK) gallon at 4,546.09 mL. This converter uses US customary units for cups, pints, quarts, gallons, and fluid ounces.</p>
          <p>One US cup equals 236.588 mL, and there are exactly 16 tablespoons or 48 teaspoons in a cup. All conversions run locally in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many cups are in a gallon?</h3>
            <p className="text-gray-700 dark:text-gray-300">There are 16 cups in a US gallon. Each cup is 8 fluid ounces, a pint is 2 cups, a quart is 4 cups, and a gallon is 4 quarts.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between US and UK fluid ounces?</h3>
            <p className="text-gray-700 dark:text-gray-300">A US fluid ounce is 29.5735 mL, while a UK (imperial) fluid ounce is 28.4131 mL. This converter uses US fluid ounces.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many tablespoons are in a cup?</h3>
            <p className="text-gray-700 dark:text-gray-300">There are exactly 16 tablespoons in one US cup, or 48 teaspoons. One tablespoon equals 3 teaspoons.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert liters to gallons?</h3>
            <p className="text-gray-700 dark:text-gray-300">Divide the liter value by 3.78541 to get US gallons. For example, 5 liters equals approximately 1.32 gallons.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is a metric cup the same as a US cup?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. A metric cup used in Australia and some other countries is exactly 250 mL, while a US cup is approximately 236.588 mL. This converter uses the US cup.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
