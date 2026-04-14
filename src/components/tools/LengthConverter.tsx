"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "mm", label: "Millimeters (mm)", factor: 0.001 },
  { key: "cm", label: "Centimeters (cm)", factor: 0.01 },
  { key: "m", label: "Meters (m)", factor: 1 },
  { key: "km", label: "Kilometers (km)", factor: 1000 },
  { key: "in", label: "Inches (in)", factor: 0.0254 },
  { key: "ft", label: "Feet (ft)", factor: 0.3048 },
  { key: "yd", label: "Yards (yd)", factor: 0.9144 },
  { key: "mi", label: "Miles (mi)", factor: 1609.344 },
];

export default function LengthConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");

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
    setFromUnit("m");
    setToUnit("ft");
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
      {/* Converter Card */}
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
                <option key={u.key} value={u.key}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={swap}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              title="Swap units"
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
                <option key={u.key} value={u.key}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="mt-6 text-center">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Result</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
            {resultText}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-center gap-3">
          <button
            onClick={reset}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Reset
          </button>
          <button
            onClick={() => {
              if (result !== null) navigator.clipboard.writeText(formatNumber(result));
            }}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            Copy Result
          </button>
        </div>
      </div>

      {/* Reference Table */}
      {allConversions && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
            All Conversions
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">
                    Unit
                  </th>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {allConversions.map((c) => (
                  <tr key={c.label}>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
                      {c.label}
                    </td>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
                      {formatNumber(c.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
          How to Use
        </h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the numeric value you want to convert in the input field.</li>
            <li>Select the unit you are converting from using the &quot;From&quot; dropdown.</li>
            <li>Select the unit you want to convert to using the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to quickly reverse the conversion direction.</li>
            <li>View the result instantly and check the reference table for all unit equivalents.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
          About This Tool
        </h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>
            This length converter supports 8 common units of measurement spanning both the metric and
            imperial systems. The meter is the base unit of length in the International System of Units
            (SI), defined since 1983 as the distance light travels in a vacuum in 1/299,792,458 of a
            second.
          </p>
          <p>
            One mile equals exactly 1,609.344 meters, and one inch is defined as exactly 25.4
            millimeters. These precise relationships were standardized internationally in 1959 through
            the International Yard and Pound Agreement.
          </p>
          <p>
            All conversions are performed client-side in your browser with no data sent to any server.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
          Frequently Asked Questions
        </h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              How many feet are in a mile?
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              There are exactly 5,280 feet in one mile. This has been the standard since the statute
              mile was defined by English Parliament in 1592.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              What is the difference between metric and imperial?
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              The metric system uses powers of 10 (mm, cm, m, km), while the imperial system uses
              historical units like inches, feet, yards, and miles. Most countries use metric; the US,
              Liberia, and Myanmar still primarily use imperial.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              How accurate are these conversions?
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              The conversion factors used are exact or accurate to at least 6 significant figures,
              matching international standards. Results are displayed with up to 10 significant digits.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              How do I convert centimeters to inches?
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Divide the centimeter value by 2.54. For example, 10 cm equals approximately 3.937
              inches. Select &quot;cm&quot; as the From unit and &quot;in&quot; as the To unit for instant conversion.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              Is a nautical mile different from a regular mile?
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Yes. A nautical mile equals 1,852 meters (about 1.151 statute miles). It is based on
              one minute of arc of latitude and is used primarily in aviation and maritime navigation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
