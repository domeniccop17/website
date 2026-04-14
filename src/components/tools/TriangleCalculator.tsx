"use client";

import { useState, useMemo } from "react";

export default function TriangleCalculator() {
  const [sideA, setSideA] = useState("");
  const [sideB, setSideB] = useState("");
  const [sideC, setSideC] = useState("");

  const result = useMemo(() => {
    const a = parseFloat(sideA);
    const b = parseFloat(sideB);
    const c = parseFloat(sideC);
    if (isNaN(a) || isNaN(b) || isNaN(c)) return null;
    if (a <= 0 || b <= 0 || c <= 0) return null;

    // Triangle inequality
    if (a + b <= c || a + c <= b || b + c <= a) {
      return { error: "These sides do not form a valid triangle. The sum of any two sides must be greater than the third side." };
    }

    const perimeter = a + b + c;
    const s = perimeter / 2;
    const areaSquared = s * (s - a) * (s - b) * (s - c);
    const area = Math.sqrt(areaSquared);

    // Angles using law of cosines
    const angleA = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * (180 / Math.PI);
    const angleB = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * (180 / Math.PI);
    const angleC = 180 - angleA - angleB;

    // Triangle type by sides
    const sideTolerance = 0.0001;
    const sideType =
      Math.abs(a - b) < sideTolerance && Math.abs(b - c) < sideTolerance
        ? "Equilateral"
        : Math.abs(a - b) < sideTolerance || Math.abs(b - c) < sideTolerance || Math.abs(a - c) < sideTolerance
        ? "Isosceles"
        : "Scalene";

    // Triangle type by angles
    const maxAngle = Math.max(angleA, angleB, angleC);
    const angleType =
      Math.abs(maxAngle - 90) < 0.01 ? "Right" : maxAngle > 90 ? "Obtuse" : "Acute";

    return {
      perimeter: perimeter.toFixed(4),
      semiPerimeter: s.toFixed(4),
      area: area.toFixed(4),
      angleA: angleA.toFixed(4),
      angleB: angleB.toFixed(4),
      angleC: angleC.toFixed(4),
      sideType,
      angleType,
    };
  }, [sideA, sideB, sideC]);

  const reset = () => {
    setSideA("");
    setSideB("");
    setSideC("");
  };

  const copyResult = () => {
    if (!result || "error" in result) return;
    navigator.clipboard.writeText(
      `Perimeter: ${result.perimeter}\nArea: ${result.area}\nAngles: ${result.angleA}\u00B0, ${result.angleB}\u00B0, ${result.angleC}\u00B0\nType: ${result.sideType}, ${result.angleType}`
    );
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Side a</label>
            <input type="number" min="0" step="any" value={sideA} onChange={(e) => setSideA(e.target.value)} placeholder="3" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Side b</label>
            <input type="number" min="0" step="any" value={sideB} onChange={(e) => setSideB(e.target.value)} placeholder="4" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Side c</label>
            <input type="number" min="0" step="any" value={sideC} onChange={(e) => setSideC(e.target.value)} placeholder="5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && "error" in result && (
        <div className="mb-8 rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
          <p className="text-red-600 dark:text-red-400">{result.error}</p>
        </div>
      )}

      {result && !("error" in result) && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Area</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.area}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Perimeter</p>
              <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{result.perimeter}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Semi-perimeter</p>
              <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{result.semiPerimeter}</p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Angle A (opposite side a)</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.angleA}&deg;</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Angle B (opposite side b)</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.angleB}&deg;</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Angle C (opposite side c)</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.angleC}&deg;</p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Type by Sides</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.sideType}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Type by Angles</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.angleType}</p>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the lengths of all three sides of your triangle.</li>
            <li>The calculator validates the triangle inequality automatically.</li>
            <li>View the computed area, perimeter, angles, and triangle classification.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy all properties to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This calculator uses Heron&rsquo;s formula to compute the area: A = &radic;(s(s&minus;a)(s&minus;b)(s&minus;c)), where s = (a+b+c)/2 is the semi-perimeter. This formula is attributed to Hero of Alexandria (circa 60 CE).</p>
          <p>Angles are calculated using the law of cosines: cos(A) = (b&sup2; + c&sup2; &minus; a&sup2;) / (2bc). This generalizes the Pythagorean theorem to non-right triangles.</p>
          <p>A triangle is classified by sides (equilateral: all equal, isosceles: two equal, scalene: all different) and by angles (acute: all &lt; 90&deg;, right: one = 90&deg;, obtuse: one &gt; 90&deg;).</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the triangle inequality theorem?</h3>
            <p className="text-gray-700 dark:text-gray-300">It states that the sum of any two sides of a triangle must be greater than the third side. If this condition is not met, no triangle can be formed with those side lengths.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is Heron&rsquo;s formula?</h3>
            <p className="text-gray-700 dark:text-gray-300">Heron&rsquo;s formula calculates a triangle&rsquo;s area from its three side lengths without needing to know any angles. It uses the semi-perimeter s = (a+b+c)/2 and computes A = &radic;(s(s&minus;a)(s&minus;b)(s&minus;c)).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can a triangle have two right angles?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. The sum of angles in a triangle is always 180&deg;. Two right angles would already sum to 180&deg;, leaving no degrees for the third angle.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a degenerate triangle?</h3>
            <p className="text-gray-700 dark:text-gray-300">A degenerate triangle occurs when the three vertices are collinear (lie on a straight line). This happens when one side equals the sum of the other two, resulting in zero area.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate are the angle calculations?</h3>
            <p className="text-gray-700 dark:text-gray-300">The angles are computed using floating-point arithmetic and the inverse cosine function, so they are accurate to about 10 decimal places. Results are displayed rounded to 4 decimal places.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
