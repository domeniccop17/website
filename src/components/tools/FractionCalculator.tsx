"use client";

import { useState, useMemo } from "react";

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function simplify(n: number, d: number): [number, number] {
  if (d === 0) return [n, d];
  const sign = d < 0 ? -1 : 1;
  const g = gcd(Math.abs(n), Math.abs(d));
  return [(n * sign) / g, (d * sign) / g];
}

function toImproper(whole: number, num: number, den: number): [number, number] {
  const sign = whole < 0 ? -1 : 1;
  return [sign * (Math.abs(whole) * den + num), den];
}

export default function FractionCalculator() {
  const [useMixed, setUseMixed] = useState(false);
  const [w1, setW1] = useState("");
  const [n1, setN1] = useState("");
  const [d1, setD1] = useState("");
  const [op, setOp] = useState("+");
  const [w2, setW2] = useState("");
  const [n2, setN2] = useState("");
  const [d2, setD2] = useState("");

  const result = useMemo(() => {
    const num1 = parseInt(n1);
    const den1 = parseInt(d1);
    const num2 = parseInt(n2);
    const den2 = parseInt(d2);
    if (isNaN(num1) || isNaN(den1) || isNaN(num2) || isNaN(den2)) return null;
    if (den1 === 0 || den2 === 0) return null;

    const whole1 = useMixed ? (parseInt(w1) || 0) : 0;
    const whole2 = useMixed ? (parseInt(w2) || 0) : 0;

    const [a, b] = toImproper(whole1, Math.abs(num1), Math.abs(den1));
    const [c, d] = toImproper(whole2, Math.abs(num2), Math.abs(den2));
    const actualN1 = num1 < 0 ? -Math.abs(a) : a;
    const actualN2 = num2 < 0 ? -Math.abs(c) : c;

    const steps: string[] = [];
    let rn: number;
    let rd: number;

    if (useMixed) {
      steps.push(`Convert to improper fractions: ${actualN1}/${b} ${op} ${actualN2}/${d}`);
    }

    if (op === "+" || op === "−") {
      const lcm = (b * d) / gcd(b, d);
      const newA = actualN1 * (lcm / b);
      const newC = actualN2 * (lcm / d);
      steps.push(`Find common denominator: LCD = ${lcm}`);
      steps.push(`Convert: ${newA}/${lcm} ${op} ${newC}/${lcm}`);
      rn = op === "+" ? newA + newC : newA - newC;
      rd = lcm;
      steps.push(`${op === "+" ? "Add" : "Subtract"} numerators: ${rn}/${rd}`);
    } else if (op === "×") {
      rn = actualN1 * actualN2;
      rd = b * d;
      steps.push(`Multiply numerators: ${actualN1} × ${actualN2} = ${rn}`);
      steps.push(`Multiply denominators: ${b} × ${d} = ${rd}`);
      steps.push(`Result: ${rn}/${rd}`);
    } else {
      if (actualN2 === 0) return null;
      rn = actualN1 * d;
      rd = b * actualN2;
      steps.push(`Flip the second fraction: ${d}/${actualN2}`);
      steps.push(`Multiply: ${actualN1}/${b} × ${d}/${actualN2} = ${rn}/${rd}`);
    }

    const [sn, sd] = simplify(rn, rd);
    if (sn !== rn || sd !== rd) {
      steps.push(`Simplify using GCD(${Math.abs(rn)}, ${Math.abs(rd)}) = ${gcd(Math.abs(rn), Math.abs(rd))}: ${sn}/${sd}`);
    }

    const decimal = sd !== 0 ? sn / sd : 0;
    const mixedWhole = sd !== 0 ? Math.trunc(sn / sd) : 0;
    const mixedNum = sd !== 0 ? Math.abs(sn) % Math.abs(sd) : 0;

    return {
      numerator: sn,
      denominator: sd,
      decimal: decimal.toFixed(6).replace(/0+$/, "").replace(/\.$/, ""),
      mixedWhole,
      mixedNum,
      mixedDen: Math.abs(sd),
      steps,
    };
  }, [useMixed, w1, n1, d1, op, w2, n2, d2]);

  const reset = () => {
    setW1(""); setN1(""); setD1("");
    setW2(""); setN2(""); setD2("");
    setOp("+");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(`${result.numerator}/${result.denominator} = ${result.decimal}`);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <input type="checkbox" checked={useMixed} onChange={(e) => setUseMixed(e.target.checked)} className="rounded" />
            Use mixed numbers
          </label>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          {/* Fraction 1 */}
          {useMixed && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Whole</label>
              <input type="number" value={w1} onChange={(e) => setW1(e.target.value)} placeholder="0" className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          )}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Num 1</label>
            <input type="number" value={n1} onChange={(e) => setN1(e.target.value)} placeholder="1" className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <span className="pb-2 text-xl text-gray-500">/</span>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Den 1</label>
            <input type="number" value={d1} onChange={(e) => setD1(e.target.value)} placeholder="2" className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>

          {/* Operation */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Op</label>
            <select value={op} onChange={(e) => setOp(e.target.value)} className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              <option value="+">+</option>
              <option value="−">&minus;</option>
              <option value="×">&times;</option>
              <option value="÷">&divide;</option>
            </select>
          </div>

          {/* Fraction 2 */}
          {useMixed && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Whole</label>
              <input type="number" value={w2} onChange={(e) => setW2(e.target.value)} placeholder="0" className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          )}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Num 2</label>
            <input type="number" value={n2} onChange={(e) => setN2(e.target.value)} placeholder="1" className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <span className="pb-2 text-xl text-gray-500">/</span>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Den 2</label>
            <input type="number" value={d2} onChange={(e) => setD2(e.target.value)} placeholder="3" className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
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
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Result</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
            {result.numerator}/{result.denominator}
          </p>
          {result.mixedNum > 0 && (
            <p className="mt-1 text-lg text-gray-700 dark:text-gray-300">
              Mixed: {result.mixedWhole !== 0 ? `${result.mixedWhole} ` : ""}{result.mixedNum}/{result.mixedDen}
            </p>
          )}
          <p className="mt-1 text-lg text-gray-700 dark:text-gray-300">Decimal: {result.decimal}</p>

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
            <li>Enter the numerator and denominator of each fraction.</li>
            <li>Optionally enable mixed numbers to include a whole number part.</li>
            <li>Select the operation: addition, subtraction, multiplication, or division.</li>
            <li>The result appears instantly as a simplified fraction and decimal.</li>
            <li>Review the step-by-step solution to understand the process.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>Fractions represent parts of a whole and are fundamental to arithmetic. This calculator performs the four basic operations and automatically simplifies results using the Euclidean algorithm to find the Greatest Common Divisor (GCD).</p>
          <p>The Euclidean algorithm, dating back to around 300 BCE, efficiently finds the GCD by repeatedly replacing the larger number with the remainder of dividing the two numbers until the remainder is zero.</p>
          <p>For addition and subtraction, fractions must share a common denominator. This calculator finds the Least Common Denominator (LCD) to minimize the size of intermediate values before simplifying the final result.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do you add fractions with different denominators?</h3>
            <p className="text-gray-700 dark:text-gray-300">Find the least common denominator, convert both fractions, then add the numerators. For example: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a mixed number?</h3>
            <p className="text-gray-700 dark:text-gray-300">A mixed number combines a whole number and a proper fraction, like 2 3/4. It equals the improper fraction (2 &times; 4 + 3)/4 = 11/4.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do you divide fractions?</h3>
            <p className="text-gray-700 dark:text-gray-300">Multiply the first fraction by the reciprocal (flipped version) of the second. For example: (2/3) &divide; (4/5) = (2/3) &times; (5/4) = 10/12 = 5/6.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can the denominator be zero?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. Division by zero is undefined in mathematics, so a denominator of zero is not valid. The calculator will not produce a result if either denominator is zero.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does it mean to simplify a fraction?</h3>
            <p className="text-gray-700 dark:text-gray-300">Simplifying means dividing both the numerator and denominator by their greatest common divisor so the fraction is in its lowest terms. For example, 6/8 simplifies to 3/4.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
