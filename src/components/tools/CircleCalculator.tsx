"use client";

import { useState, useMemo } from "react";

const INPUT_MODES = ["radius", "diameter", "circumference", "area"] as const;
type InputMode = typeof INPUT_MODES[number];

export default function CircleCalculator() {
  const [mode, setMode] = useState<InputMode>("radius");
  const [value, setValue] = useState("");

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (isNaN(v) || v <= 0) return null;

    let radius: number;
    if (mode === "radius") radius = v;
    else if (mode === "diameter") radius = v / 2;
    else if (mode === "circumference") radius = v / (2 * Math.PI);
    else radius = Math.sqrt(v / Math.PI);

    const diameter = 2 * radius;
    const circumference = 2 * Math.PI * radius;
    const area = Math.PI * radius * radius;

    return {
      radius: radius.toFixed(6),
      diameter: diameter.toFixed(6),
      circumference: circumference.toFixed(6),
      area: area.toFixed(6),
    };
  }, [mode, value]);

  const reset = () => {
    setValue("");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Radius: ${result.radius}\nDiameter: ${result.diameter}\nCircumference: ${result.circumference}\nArea: ${result.area}`
    );
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Calculate from</label>
          <div className="flex flex-wrap gap-2">
            {INPUT_MODES.map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setValue(""); }}
                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${mode === m ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">{mode}</label>
          <input type="number" min="0" step="any" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter value" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Radius (r)</p>
              <p className={`text-xl font-semibold ${mode === "radius" ? "text-primary-600 dark:text-primary-400" : "text-gray-900 dark:text-gray-100"}`}>{result.radius}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Diameter (d = 2r)</p>
              <p className={`text-xl font-semibold ${mode === "diameter" ? "text-primary-600 dark:text-primary-400" : "text-gray-900 dark:text-gray-100"}`}>{result.diameter}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Circumference (C = 2&pi;r)</p>
              <p className={`text-xl font-semibold ${mode === "circumference" ? "text-primary-600 dark:text-primary-400" : "text-gray-900 dark:text-gray-100"}`}>{result.circumference}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Area (A = &pi;r&sup2;)</p>
              <p className={`text-xl font-semibold ${mode === "area" ? "text-primary-600 dark:text-primary-400" : "text-gray-900 dark:text-gray-100"}`}>{result.area}</p>
            </div>
          </div>

          {/* SVG Circle Diagram */}
          <div className="mt-6 flex justify-center">
            <svg viewBox="0 0 200 200" className="h-48 w-48" aria-label="Circle diagram">
              <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary-500" />
              {/* Radius line */}
              <line x1="100" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4" className="text-gray-500 dark:text-gray-400" />
              <text x="140" y="94" textAnchor="middle" className="fill-gray-600 dark:fill-gray-300 text-[10px]">r</text>
              {/* Diameter line */}
              <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1" className="text-gray-400 dark:text-gray-500" />
              <text x="100" y="114" textAnchor="middle" className="fill-gray-600 dark:fill-gray-300 text-[10px]">d</text>
              {/* Center dot */}
              <circle cx="100" cy="100" r="3" className="fill-primary-600 dark:fill-primary-400" />
            </svg>
          </div>

          {/* Formulas */}
          <div className="mt-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Formulas Used</h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>Diameter: d = 2r</li>
              <li>Circumference: C = 2&pi;r = &pi;d</li>
              <li>Area: A = &pi;r&sup2;</li>
              <li>Radius from area: r = &radic;(A/&pi;)</li>
              <li>Radius from circumference: r = C/(2&pi;)</li>
            </ul>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select which measurement you know: radius, diameter, circumference, or area.</li>
            <li>Enter the known value in the input field.</li>
            <li>All other circle properties are calculated instantly.</li>
            <li>The visual diagram shows the circle with labeled radius and diameter.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy all values to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>A circle is a set of all points equidistant from a center point. The constant ratio of a circle&rsquo;s circumference to its diameter is &pi; (pi), approximately 3.14159265358979, an irrational number proven transcendental by Ferdinand von Lindemann in 1882.</p>
          <p>The area formula A = &pi;r&sup2; was first rigorously proven by Archimedes using the method of exhaustion around 250 BCE. He also established that &pi; lies between 223/71 and 22/7.</p>
          <p>All circle properties are interrelated through the radius: knowing any single measurement (radius, diameter, circumference, or area) is sufficient to calculate all others.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the value of pi (&pi;)?</h3>
            <p className="text-gray-700 dark:text-gray-300">Pi is approximately 3.14159265358979. It is an irrational and transcendental number, meaning it cannot be expressed as a fraction and is not the root of any polynomial with rational coefficients.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between circumference and perimeter?</h3>
            <p className="text-gray-700 dark:text-gray-300">For circles, circumference and perimeter mean the same thing: the total distance around the circle. The term &ldquo;circumference&rdquo; is specifically used for circles and other curved shapes.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is the area formula &pi;r&sup2; and not &pi;d&sup2;?</h3>
            <p className="text-gray-700 dark:text-gray-300">The radius is the fundamental measurement of a circle. You can express area as &pi;d&sup2;/4, but &pi;r&sup2; is the standard form. Both are mathematically equivalent since d = 2r.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I find the radius if I only know the area?</h3>
            <p className="text-gray-700 dark:text-gray-300">Rearrange the area formula: r = &radic;(A/&pi;). For example, if A = 50, then r = &radic;(50/3.14159) &asymp; 3.989.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
