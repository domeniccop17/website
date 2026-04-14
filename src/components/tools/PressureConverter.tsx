"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "Pa", label: "Pascals (Pa)", factor: 1 },
  { key: "kPa", label: "Kilopascals (kPa)", factor: 1000 },
  { key: "bar", label: "Bar", factor: 100000 },
  { key: "psi", label: "PSI (psi)", factor: 6894.76 },
  { key: "atm", label: "Atmospheres (atm)", factor: 101325 },
  { key: "mmHg", label: "mmHg (Torr)", factor: 133.322 },
];

export default function PressureConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("psi");
  const [toUnit, setToUnit] = useState("bar");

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
  const reset = () => { setValue(""); setFromUnit("psi"); setToUnit("bar"); };
  const formatNumber = (n: number) => {
    if (Math.abs(n) < 0.000001 && n !== 0) return n.toExponential(6);
    if (Math.abs(n) >= 1e12) return n.toExponential(6);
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
            <li>Enter the pressure value you want to convert.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown.</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to reverse the conversion direction.</li>
            <li>View the result and check the reference table for all equivalent pressures.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This pressure converter supports 6 widely used pressure units. The pascal (Pa) is the SI unit of pressure, equal to one newton per square meter. Standard atmospheric pressure at sea level is defined as exactly 101,325 Pa (1 atm).</p>
          <p>PSI (pounds per square inch) is common in the US for tire pressure, hydraulics, and HVAC. One atmosphere equals approximately 14.696 psi or 760 mmHg, which is why 120/80 mmHg is a normal blood pressure reading.</p>
          <p>The bar is widely used in meteorology and industry in Europe, where standard atmospheric pressure is approximately 1.01325 bar. All calculations happen in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is standard atmospheric pressure?</h3>
            <p className="text-gray-700 dark:text-gray-300">Standard atmospheric pressure is defined as 101,325 Pa, or exactly 1 atm. This equals approximately 14.696 psi, 1.01325 bar, or 760 mmHg at sea level and 15°C.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What PSI should my car tires be?</h3>
            <p className="text-gray-700 dark:text-gray-300">Most passenger cars recommend 30-35 psi (207-241 kPa). Check your vehicle&apos;s door jamb sticker or owner&apos;s manual for the exact specification. The number on the tire itself is the maximum, not the recommended pressure.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is mmHg and why is it used for blood pressure?</h3>
            <p className="text-gray-700 dark:text-gray-300">mmHg stands for millimeters of mercury, originating from mercury manometers used in early blood pressure measurement. Normal blood pressure is about 120/80 mmHg (16/10.7 kPa). The unit persists due to medical convention.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert bar to PSI?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply bar by 14.5038 to get PSI. For example, 2 bar = 29.01 psi. Conversely, divide PSI by 14.5038 to get bar.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
