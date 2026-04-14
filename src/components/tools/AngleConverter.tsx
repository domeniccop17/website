"use client";

import { useState, useMemo } from "react";

// Using exact formulas rather than approximate factors
// degrees is the base: rad = deg * PI/180, grad = deg * 400/360

const unitKeys = ["deg", "rad", "grad"] as const;
type AngleUnit = (typeof unitKeys)[number];

const unitLabels: Record<AngleUnit, string> = {
  deg: "Degrees (°)",
  rad: "Radians (rad)",
  grad: "Gradians (grad)",
};

function toDegrees(value: number, from: AngleUnit): number {
  switch (from) {
    case "deg": return value;
    case "rad": return value * (180 / Math.PI);
    case "grad": return value * (360 / 400);
  }
}

function fromDegrees(deg: number, to: AngleUnit): number {
  switch (to) {
    case "deg": return deg;
    case "rad": return deg * (Math.PI / 180);
    case "grad": return deg * (400 / 360);
  }
}

export default function AngleConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState<AngleUnit>("deg");
  const [toUnit, setToUnit] = useState<AngleUnit>("rad");

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    const deg = toDegrees(v, fromUnit);
    return fromDegrees(deg, toUnit);
  }, [value, fromUnit, toUnit]);

  const allConversions = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    const deg = toDegrees(v, fromUnit);
    return unitKeys.map((key) => ({
      label: unitLabels[key],
      value: fromDegrees(deg, key),
    }));
  }, [value, fromUnit]);

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };
  const reset = () => { setValue(""); setFromUnit("deg"); setToUnit("rad"); };
  const formatNumber = (n: number) => parseFloat(n.toPrecision(10)).toString();

  const resultText = result !== null ? `${formatNumber(result)} ${unitLabels[toUnit]}` : "—";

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
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value as AngleUnit)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {unitKeys.map((k) => (<option key={k} value={k}>{unitLabels[k]}</option>))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={swap} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">&#8646; Swap</button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value as AngleUnit)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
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
              <tbody>{allConversions.map((c) => (<tr key={c.label}><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.label}</td><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(c.value)}</td></tr>))}</tbody>
            </table>
          </div>
        </div>
      )}

      {/* Common Angles Reference */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Common Angle Reference</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Degrees</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Radians</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Gradians</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                { deg: 0, desc: "Zero" },
                { deg: 30, desc: "One-twelfth turn" },
                { deg: 45, desc: "One-eighth turn" },
                { deg: 60, desc: "One-sixth turn" },
                { deg: 90, desc: "Right angle (quarter turn)" },
                { deg: 180, desc: "Straight angle (half turn)" },
                { deg: 270, desc: "Three-quarter turn" },
                { deg: 360, desc: "Full rotation" },
              ].map((r) => (
                <tr key={r.deg}>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{r.deg}°</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(r.deg * Math.PI / 180)}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(r.deg * 400 / 360)}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{r.desc}</td>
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
            <li>Enter the angle value you want to convert.</li>
            <li>Select the source unit (Degrees, Radians, or Gradians).</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to quickly reverse the conversion direction.</li>
            <li>View all equivalent values and consult the common angles reference table.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This angle converter handles three angular measurement systems: degrees, radians, and gradians. Degrees divide a full circle into 360 parts, radians use the ratio of arc length to radius (a full circle = 2 pi radians), and gradians divide a circle into 400 parts.</p>
          <p>Radians are the natural unit of angular measurement in mathematics and physics. One radian equals approximately 57.296 degrees. The constant pi radians equals exactly 180 degrees, making pi the bridge between these two systems.</p>
          <p>Gradians (also called gons) are used primarily in surveying and some European countries. A right angle is exactly 100 gradians, making calculations with perpendicular and parallel lines simpler. All computations use JavaScript&apos;s Math.PI for maximum precision.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert degrees to radians?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the degree value by pi/180. For example, 90° = 90 x pi/180 = pi/2 radians, which is approximately 1.5708 radians.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do mathematicians prefer radians?</h3>
            <p className="text-gray-700 dark:text-gray-300">Radians simplify many formulas in calculus and physics. For instance, the derivative of sin(x) is cos(x) only when x is in radians. Using degrees would require an extra conversion factor in every trigonometric derivative.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are gradians used for?</h3>
            <p className="text-gray-700 dark:text-gray-300">Gradians are popular in land surveying, civil engineering, and geodesy, especially in France and other European countries. A right angle equals exactly 100 gradians, making it easy to work with perpendicular measurements.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many radians are in a full circle?</h3>
            <p className="text-gray-700 dark:text-gray-300">A full circle is 2 pi radians (approximately 6.2832 radians), which equals 360 degrees or 400 gradians.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is a circle 360 degrees?</h3>
            <p className="text-gray-700 dark:text-gray-300">The 360-degree system likely originated with the ancient Babylonians, who used base-60 mathematics. 360 is also highly composite — divisible by 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, and 180 — making it practical for geometric division.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
