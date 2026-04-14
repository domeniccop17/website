"use client";

import { useState, useMemo } from "react";

const unitOptions = [
  { key: "C", label: "Celsius (°C)" },
  { key: "F", label: "Fahrenheit (°F)" },
  { key: "K", label: "Kelvin (K)" },
];

function convertTemp(value: number, from: string, to: string): number {
  if (from === to) return value;
  let celsius: number;
  if (from === "C") celsius = value;
  else if (from === "F") celsius = (value - 32) * 5 / 9;
  else celsius = value - 273.15;

  if (to === "C") return celsius;
  if (to === "F") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

const commonTemps = [
  { name: "Absolute zero", C: -273.15 },
  { name: "Freezing point of water", C: 0 },
  { name: "Room temperature", C: 20 },
  { name: "Human body temperature", C: 37 },
  { name: "Boiling point of water", C: 100 },
  { name: "Oven baking (moderate)", C: 180 },
];

export default function TemperatureConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("C");
  const [toUnit, setToUnit] = useState("F");

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    return convertTemp(v, fromUnit, toUnit);
  }, [value, fromUnit, toUnit]);

  const allConversions = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    return unitOptions.map((u) => ({
      label: u.label,
      value: convertTemp(v, fromUnit, u.key),
    }));
  }, [value, fromUnit]);

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const reset = () => {
    setValue("");
    setFromUnit("C");
    setToUnit("F");
  };

  const formatNumber = (n: number) => parseFloat(n.toPrecision(10)).toString();

  const resultText =
    result !== null
      ? `${formatNumber(result)} ${unitOptions.find((u) => u.key === toUnit)!.label}`
      : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Value</label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter temperature"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {unitOptions.map((u) => (
                <option key={u.key} value={u.key}>{u.label}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={swap} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
              &#8646; Swap
            </button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {unitOptions.map((u) => (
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
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={() => { if (result !== null) navigator.clipboard.writeText(formatNumber(result)); }} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
        </div>
      </div>

      {/* All conversions */}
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

      {/* Common Temperatures Reference */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Common Temperature Reference</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Description</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">°C</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">°F</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">K</th>
              </tr>
            </thead>
            <tbody>
              {commonTemps.map((t) => (
                <tr key={t.name}>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{t.name}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{t.C}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(convertTemp(t.C, "C", "F"))}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(convertTemp(t.C, "C", "K"))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter a temperature value in the input field.</li>
            <li>Select the scale you are converting from (Celsius, Fahrenheit, or Kelvin).</li>
            <li>Select the target scale from the &quot;To&quot; dropdown.</li>
            <li>View the converted result instantly, along with all three scale equivalents.</li>
            <li>Use the common temperature reference table to verify everyday values.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This temperature converter handles Celsius, Fahrenheit, and Kelvin — the three most widely used temperature scales. Unlike most unit conversions, temperature conversions involve offsets rather than simple multiplication, making them non-trivial.</p>
          <p>The Fahrenheit and Celsius scales intersect at -40 degrees, the only point where both scales show the same number. Absolute zero (0 K, -273.15°C, -459.67°F) is the lowest possible temperature, where all molecular motion ceases.</p>
          <p>Water freezes at 0°C (32°F) and boils at 100°C (212°F) at standard atmospheric pressure. The Kelvin scale is used in scientific contexts because it starts at absolute zero.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the formula for Celsius to Fahrenheit?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the Celsius value by 9/5 (or 1.8) and add 32. For example, 25°C = 25 × 1.8 + 32 = 77°F.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is normal body temperature?</h3>
            <p className="text-gray-700 dark:text-gray-300">Normal human body temperature is approximately 37°C (98.6°F or 310.15 K), though it varies slightly between individuals and throughout the day.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is Kelvin used for?</h3>
            <p className="text-gray-700 dark:text-gray-300">Kelvin is the SI unit of temperature used primarily in science and engineering. It starts at absolute zero and uses the same degree increment as Celsius, so 1 K change equals 1°C change.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can temperature be negative in Kelvin?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. The Kelvin scale starts at 0 (absolute zero), the lowest possible temperature. Negative Kelvin values do not exist in classical thermodynamics.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do Celsius and Fahrenheit use different zero points?</h3>
            <p className="text-gray-700 dark:text-gray-300">Celsius sets 0° at the freezing point of water and 100° at boiling. Fahrenheit originally set 0° at the freezing point of a brine solution and 96° at body temperature, leading to the familiar 32°F/212°F water reference points.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
