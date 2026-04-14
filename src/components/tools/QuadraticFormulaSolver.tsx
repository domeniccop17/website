"use client";

import { useState, useMemo } from "react";

export default function QuadraticFormulaSolver() {
  const [coeffA, setCoeffA] = useState("");
  const [coeffB, setCoeffB] = useState("");
  const [coeffC, setCoeffC] = useState("");

  const result = useMemo(() => {
    const a = parseFloat(coeffA);
    const b = parseFloat(coeffB);
    const c = parseFloat(coeffC);
    if (isNaN(a) || isNaN(b) || isNaN(c)) return null;
    if (a === 0) return null;

    const discriminant = b * b - 4 * a * c;
    const steps: string[] = [];
    steps.push(`Equation: ${a}x\u00B2 + ${b}x + ${c} = 0`);
    steps.push(`Discriminant: b\u00B2 \u2212 4ac = (${b})\u00B2 \u2212 4(${a})(${c}) = ${discriminant}`);

    const vertexX = -b / (2 * a);
    const vertexY = a * vertexX * vertexX + b * vertexX + c;

    if (discriminant > 0) {
      const sqrtD = Math.sqrt(discriminant);
      const x1 = (-b + sqrtD) / (2 * a);
      const x2 = (-b - sqrtD) / (2 * a);
      steps.push(`\u221A(discriminant) = \u221A(${discriminant}) = ${sqrtD.toFixed(6)}`);
      steps.push(`x\u2081 = (\u2212b + \u221A\u0394) / 2a = (${-b} + ${sqrtD.toFixed(6)}) / ${2 * a} = ${x1.toFixed(6)}`);
      steps.push(`x\u2082 = (\u2212b \u2212 \u221A\u0394) / 2a = (${-b} \u2212 ${sqrtD.toFixed(6)}) / ${2 * a} = ${x2.toFixed(6)}`);
      return {
        nature: "Two distinct real roots",
        discriminant,
        x1: x1.toFixed(6),
        x2: x2.toFixed(6),
        isComplex: false,
        steps,
        vertexX: vertexX.toFixed(4),
        vertexY: vertexY.toFixed(4),
      };
    }

    if (discriminant === 0) {
      const x = -b / (2 * a);
      steps.push(`Discriminant is zero, so there is one repeated real root.`);
      steps.push(`x = \u2212b / 2a = ${-b} / ${2 * a} = ${x.toFixed(6)}`);
      return {
        nature: "One repeated real root",
        discriminant,
        x1: x.toFixed(6),
        x2: x.toFixed(6),
        isComplex: false,
        steps,
        vertexX: vertexX.toFixed(4),
        vertexY: vertexY.toFixed(4),
      };
    }

    const realPart = -b / (2 * a);
    const imagPart = Math.sqrt(-discriminant) / (2 * a);
    steps.push(`Discriminant is negative, so roots are complex.`);
    steps.push(`Real part: \u2212b / 2a = ${-b} / ${2 * a} = ${realPart.toFixed(6)}`);
    steps.push(`Imaginary part: \u221A(|${discriminant}|) / 2a = ${Math.sqrt(-discriminant).toFixed(6)} / ${2 * a} = ${Math.abs(imagPart).toFixed(6)}`);
    const sign = imagPart >= 0 ? "+" : "\u2212";
    steps.push(`x\u2081 = ${realPart.toFixed(6)} ${sign} ${Math.abs(imagPart).toFixed(6)}i`);
    steps.push(`x\u2082 = ${realPart.toFixed(6)} ${imagPart >= 0 ? "\u2212" : "+"} ${Math.abs(imagPart).toFixed(6)}i`);
    return {
      nature: "Two complex conjugate roots",
      discriminant,
      x1: `${realPart.toFixed(6)} ${sign} ${Math.abs(imagPart).toFixed(6)}i`,
      x2: `${realPart.toFixed(6)} ${imagPart >= 0 ? "\u2212" : "+"} ${Math.abs(imagPart).toFixed(6)}i`,
      isComplex: true,
      steps,
      vertexX: vertexX.toFixed(4),
      vertexY: vertexY.toFixed(4),
    };
  }, [coeffA, coeffB, coeffC]);

  const reset = () => {
    setCoeffA("");
    setCoeffB("");
    setCoeffC("");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(`x\u2081 = ${result.x1}, x\u2082 = ${result.x2}`);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">Solve ax&sup2; + bx + c = 0</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">a (coefficient of x&sup2;)</label>
            <input type="number" value={coeffA} onChange={(e) => setCoeffA(e.target.value)} placeholder="1" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">b (coefficient of x)</label>
            <input type="number" value={coeffB} onChange={(e) => setCoeffB(e.target.value)} placeholder="-5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">c (constant term)</label>
            <input type="number" value={coeffC} onChange={(e) => setCoeffC(e.target.value)} placeholder="6" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4">
            <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Nature of Roots</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.nature}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">x&#x2081;</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.x1}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">x&#x2082;</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.x2}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Discriminant (&Delta;)</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.discriminant}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Vertex of Parabola</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">({result.vertexX}, {result.vertexY})</p>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Step-by-Step Solution</h3>
            <ol className="list-inside list-decimal space-y-1 text-sm text-gray-600 dark:text-gray-400">
              {result.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the three coefficients a, b, and c of your quadratic equation ax&sup2; + bx + c = 0.</li>
            <li>The coefficient &ldquo;a&rdquo; must be non-zero (otherwise it is not a quadratic equation).</li>
            <li>Results appear instantly, showing both roots, the discriminant, and the vertex.</li>
            <li>Review the step-by-step solution to follow the quadratic formula derivation.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy the solutions to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>The quadratic formula x = (&minus;b &plusmn; &radic;(b&sup2; &minus; 4ac)) / 2a solves any quadratic equation of the form ax&sup2; + bx + c = 0. It was known to Babylonian mathematicians around 2000 BCE, though not in its modern algebraic form.</p>
          <p>The discriminant &Delta; = b&sup2; &minus; 4ac determines the nature of the roots: when &Delta; &gt; 0, there are two distinct real roots; when &Delta; = 0, there is one repeated root; when &Delta; &lt; 0, the roots are complex conjugates of the form a + bi.</p>
          <p>The vertex of the parabola y = ax&sup2; + bx + c is located at (&minus;b/2a, f(&minus;b/2a)), which represents the maximum or minimum point of the curve depending on the sign of a.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens when a = 0?</h3>
            <p className="text-gray-700 dark:text-gray-300">When a = 0, the equation becomes linear (bx + c = 0), not quadratic. The quadratic formula does not apply. This calculator requires a non-zero value for a.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are complex roots?</h3>
            <p className="text-gray-700 dark:text-gray-300">Complex roots occur when the discriminant is negative. They come in conjugate pairs like 3 + 2i and 3 &minus; 2i, where i = &radic;(&minus;1). These roots have no position on the real number line.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does the discriminant tell us?</h3>
            <p className="text-gray-700 dark:text-gray-300">The discriminant &Delta; = b&sup2; &minus; 4ac indicates how many times the parabola crosses the x-axis: twice (&Delta; &gt; 0), once (&Delta; = 0, tangent), or never (&Delta; &lt; 0).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the vertex form of a quadratic?</h3>
            <p className="text-gray-700 dark:text-gray-300">The vertex form is y = a(x &minus; h)&sup2; + k, where (h, k) is the vertex. Converting from standard form: h = &minus;b/(2a) and k = c &minus; b&sup2;/(4a).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for higher-degree polynomials?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. The quadratic formula only applies to second-degree polynomials. Cubic and quartic equations have their own formulas, and degree 5+ polynomials have no general algebraic solution (Abel-Ruffini theorem).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
