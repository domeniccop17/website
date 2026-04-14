"use client";

import { useState, useMemo } from "react";

const unitKeys = ["mpgUS", "mpgUK", "kmL", "L100km"] as const;
type FuelUnit = (typeof unitKeys)[number];

const unitLabels: Record<FuelUnit, string> = {
  mpgUS: "MPG (US)",
  mpgUK: "MPG (UK)",
  kmL: "km/L",
  L100km: "L/100km",
};

function convertFuel(value: number, from: FuelUnit, to: FuelUnit): number | null {
  if (from === to) return value;
  if (value <= 0) return null;

  // First convert everything to MPG(US) as the intermediate
  let mpgUS: number;
  switch (from) {
    case "mpgUS": mpgUS = value; break;
    case "mpgUK": mpgUS = value / 1.20095; break;
    case "kmL": mpgUS = value / 0.425144; break;
    case "L100km": mpgUS = 235.215 / value; break;
  }

  if (mpgUS <= 0) return null;

  switch (to) {
    case "mpgUS": return mpgUS;
    case "mpgUK": return mpgUS * 1.20095;
    case "kmL": return mpgUS * 0.425144;
    case "L100km": return 235.215 / mpgUS;
  }
}

export default function FuelEfficiencyConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState<FuelUnit>("mpgUS");
  const [toUnit, setToUnit] = useState<FuelUnit>("L100km");

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v) || v <= 0) return null;
    return convertFuel(v, fromUnit, toUnit);
  }, [value, fromUnit, toUnit]);

  const allConversions = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v) || v <= 0) return null;
    return unitKeys.map((key) => ({
      label: unitLabels[key],
      value: convertFuel(v, fromUnit, key),
    }));
  }, [value, fromUnit]);

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };
  const reset = () => { setValue(""); setFromUnit("mpgUS"); setToUnit("L100km"); };
  const formatNumber = (n: number) => parseFloat(n.toPrecision(8)).toString();

  const resultText = result !== null ? `${formatNumber(result)} ${unitLabels[toUnit]}` : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter value" min="0" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value as FuelUnit)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {unitKeys.map((k) => (<option key={k} value={k}>{unitLabels[k]}</option>))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={swap} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">&#8646; Swap</button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value as FuelUnit)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {unitKeys.map((k) => (<option key={k} value={k}>{unitLabels[k]}</option>))}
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
              <tbody>{allConversions.map((c) => (<tr key={c.label}><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.label}</td><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.value !== null ? formatNumber(c.value) : "—"}</td></tr>))}</tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the fuel efficiency value you want to convert.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown (MPG US, MPG UK, km/L, or L/100km).</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to quickly reverse the conversion direction.</li>
            <li>Review all equivalent values in the reference table below.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This fuel efficiency converter handles the four major systems used worldwide: MPG (US), MPG (UK), km/L, and L/100km. The key challenge is that L/100km has an inverse relationship — lower numbers mean better efficiency, opposite to MPG and km/L.</p>
          <p>The US gallon (3.785 L) is smaller than the UK imperial gallon (4.546 L), so UK MPG figures are about 20% higher than US MPG for the same vehicle. A car rated 30 MPG (US) would be rated 36 MPG (UK).</p>
          <p>Europe, Australia, and most of Asia use L/100km, where a typical efficient car achieves 5-7 L/100km (33-47 MPG US). All calculations are performed locally in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert MPG to L/100km?</h3>
            <p className="text-gray-700 dark:text-gray-300">Divide 235.215 by the US MPG value. For example, 30 MPG (US) = 235.215 / 30 = 7.84 L/100km. The relationship is inverse: higher MPG means lower L/100km.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why are UK MPG numbers higher than US MPG?</h3>
            <p className="text-gray-700 dark:text-gray-300">The UK imperial gallon is about 20% larger than the US gallon (4.546 L vs 3.785 L), so a vehicle travels more miles per UK gallon. Multiply US MPG by 1.201 to get UK MPG.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is good fuel efficiency?</h3>
            <p className="text-gray-700 dark:text-gray-300">For gasoline cars, 30+ MPG (US) or under 8 L/100km is considered good. Hybrids achieve 50+ MPG (US) or under 5 L/100km. Electric vehicles are measured differently, in kWh/100km or MPGe.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does L/100km work inversely?</h3>
            <p className="text-gray-700 dark:text-gray-300">MPG measures distance per fuel (higher = better), while L/100km measures fuel per distance (lower = better). They are reciprocal measures, so the conversion involves division rather than multiplication.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I enter zero or negative values?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. Fuel efficiency must be a positive number. Zero or negative values are physically meaningless and would cause division-by-zero errors in the inverse conversions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
