"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "cal", label: "Calories (cal)", factor: 4.184 },
  { key: "kcal", label: "Kilocalories (kcal)", factor: 4184 },
  { key: "J", label: "Joules (J)", factor: 1 },
  { key: "kJ", label: "Kilojoules (kJ)", factor: 1000 },
  { key: "BTU", label: "BTU", factor: 1055.06 },
  { key: "kWh", label: "Kilowatt-hours (kWh)", factor: 3600000 },
];

export default function EnergyConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("kcal");
  const [toUnit, setToUnit] = useState("kJ");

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
  const reset = () => { setValue(""); setFromUnit("kcal"); setToUnit("kJ"); };
  const formatNumber = (n: number) => {
    if (Math.abs(n) < 0.000001 && n !== 0) return n.toExponential(6);
    if (Math.abs(n) >= 1e15) return n.toExponential(6);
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
            <li>Enter the energy value you want to convert.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown.</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to reverse the conversion.</li>
            <li>Check the reference table for equivalent values across all energy units.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This energy converter handles 6 commonly used energy units. The joule is the SI unit of energy, defined as the work done by a force of one newton through a distance of one meter. One kilocalorie (commonly called a &quot;Calorie&quot; on food labels) equals exactly 4,184 joules.</p>
          <p>The BTU (British Thermal Unit) is the energy needed to raise one pound of water by one degree Fahrenheit, approximately 1,055 joules. A kilowatt-hour (kWh) is the standard unit for billing electricity and equals 3.6 million joules.</p>
          <p>The distinction between calories (small c) and Calories (big C/kilocalories) is important: food labels use kilocalories. A 2,000 kcal diet equals 8,368 kilojoules. All calculations run in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between a calorie and a Calorie?</h3>
            <p className="text-gray-700 dark:text-gray-300">A calorie (lowercase, cal) is the energy to heat 1 gram of water by 1°C. A Calorie (uppercase, Cal or kcal) equals 1,000 calories and is what food labels display. When people say &quot;a 100-Calorie snack,&quot; they mean 100 kilocalories.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert food calories to kilojoules?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply food Calories (kcal) by 4.184 to get kilojoules. For example, a 200 kcal meal equals 836.8 kJ. Australian food labels typically use kilojoules.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a BTU?</h3>
            <p className="text-gray-700 dark:text-gray-300">A BTU (British Thermal Unit) is commonly used to rate heating and cooling equipment. An average home air conditioner might be rated at 12,000 BTU/hour. One BTU equals about 1,055 joules.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How much energy is one kWh?</h3>
            <p className="text-gray-700 dark:text-gray-300">One kilowatt-hour is the energy consumed by a 1,000-watt appliance running for one hour. It equals 3,600,000 joules or about 860 kilocalories. The average US household uses about 30 kWh per day.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
