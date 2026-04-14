"use client";

import { useState, useMemo } from "react";

const SUPERSCRIPTS: Record<string, string> = {
  "0": "\u2070", "1": "\u00B9", "2": "\u00B2", "3": "\u00B3", "4": "\u2074",
  "5": "\u2075", "6": "\u2076", "7": "\u2077", "8": "\u2078", "9": "\u2079",
  "-": "\u207B",
};

function toSuperscript(n: number): string {
  return String(n).split("").map((ch) => SUPERSCRIPTS[ch] || ch).join("");
}

export default function ScientificNotationConverter() {
  const [mode, setMode] = useState<"toScientific" | "toStandard">("toScientific");
  const [standardInput, setStandardInput] = useState("");
  const [coefficient, setCoefficient] = useState("");
  const [exponent, setExponent] = useState("");

  const result = useMemo(() => {
    if (mode === "toScientific") {
      const num = parseFloat(standardInput);
      if (isNaN(num) || standardInput.trim() === "") return null;
      if (num === 0) {
        return {
          coefficient: "0",
          exponent: 0,
          scientific: `0 \u00D7 10${toSuperscript(0)}`,
          standard: "0",
          engineering: `0 \u00D7 10${toSuperscript(0)}`,
          engExponent: 0,
        };
      }

      const exp = Math.floor(Math.log10(Math.abs(num)));
      const coeff = num / Math.pow(10, exp);

      // Engineering notation: exponent divisible by 3
      const engExp = Math.floor(exp / 3) * 3;
      const engCoeff = num / Math.pow(10, engExp);

      return {
        coefficient: coeff.toFixed(10).replace(/0+$/, "").replace(/\.$/, ""),
        exponent: exp,
        scientific: `${coeff.toFixed(10).replace(/0+$/, "").replace(/\.$/, "")} \u00D7 10${toSuperscript(exp)}`,
        standard: num.toLocaleString("en-US", { maximumFractionDigits: 20, useGrouping: false }),
        engineering: `${engCoeff.toFixed(10).replace(/0+$/, "").replace(/\.$/, "")} \u00D7 10${toSuperscript(engExp)}`,
        engExponent: engExp,
      };
    }

    // toStandard
    const coeff = parseFloat(coefficient);
    const exp = parseInt(exponent);
    if (isNaN(coeff) || isNaN(exp)) return null;

    const num = coeff * Math.pow(10, exp);
    const sciExp = Math.floor(Math.log10(Math.abs(num === 0 ? 1 : num)));
    const sciCoeff = num === 0 ? 0 : num / Math.pow(10, sciExp);

    const engExp = Math.floor(sciExp / 3) * 3;
    const engCoeff = num === 0 ? 0 : num / Math.pow(10, engExp);

    // Format the standard number carefully for very large/small
    let standardStr: string;
    if (Math.abs(exp) > 20) {
      standardStr = num.toExponential(10);
    } else {
      standardStr = num.toLocaleString("en-US", { maximumFractionDigits: 20, useGrouping: false });
    }

    return {
      coefficient: sciCoeff.toFixed(10).replace(/0+$/, "").replace(/\.$/, ""),
      exponent: sciExp,
      scientific: `${sciCoeff.toFixed(10).replace(/0+$/, "").replace(/\.$/, "")} \u00D7 10${toSuperscript(sciExp)}`,
      standard: standardStr,
      engineering: `${engCoeff.toFixed(10).replace(/0+$/, "").replace(/\.$/, "")} \u00D7 10${toSuperscript(engExp)}`,
      engExponent: engExp,
    };
  }, [mode, standardInput, coefficient, exponent]);

  const reset = () => {
    setStandardInput("");
    setCoefficient("");
    setExponent("");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(`Scientific: ${result.scientific}\nStandard: ${result.standard}\nEngineering: ${result.engineering}`);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button
            onClick={() => { setMode("toScientific"); reset(); }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "toScientific" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Standard &rarr; Scientific
          </button>
          <button
            onClick={() => { setMode("toStandard"); reset(); }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "toStandard" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Scientific &rarr; Standard
          </button>
        </div>

        {mode === "toScientific" ? (
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Standard Number</label>
            <input type="text" inputMode="decimal" value={standardInput} onChange={(e) => setStandardInput(e.target.value)} placeholder="1500000 or 0.00042" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Coefficient</label>
              <input type="number" step="any" value={coefficient} onChange={(e) => setCoefficient(e.target.value)} placeholder="1.5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Exponent (power of 10)</label>
              <input type="number" step="1" value={exponent} onChange={(e) => setExponent(e.target.value)} placeholder="6" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          </div>
        )}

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
              <p className="text-sm text-gray-500 dark:text-gray-400">Scientific Notation</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.scientific}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Standard Form</p>
              <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 break-all">{result.standard}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Coefficient</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.coefficient}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Exponent</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.exponent}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Engineering Notation (exponent divisible by 3)</p>
              <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{result.engineering}</p>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Choose the conversion direction: Standard to Scientific or Scientific to Standard.</li>
            <li>Enter a standard number (e.g., 1500000) or a coefficient and exponent (e.g., 1.5 and 6).</li>
            <li>The result shows scientific notation, standard form, and engineering notation.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy all formats to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>Scientific notation expresses numbers as a coefficient between 1 and 10 multiplied by a power of 10. For example, 6,022,000,000,000,000,000,000,000 (Avogadro&rsquo;s number) is written as 6.022 &times; 10&sup2;&sup3;.</p>
          <p>Engineering notation is a variant where the exponent is always a multiple of 3, corresponding to SI prefixes like kilo (10&sup3;), mega (10&sup6;), and giga (10&sup9;). This makes it practical for engineering calculations.</p>
          <p>Scientific notation was popularized by scientists who needed to work with extremely large numbers (like the distance to stars in meters) and extremely small numbers (like the mass of an electron in kilograms: 9.109 &times; 10&supmin;&sup3;&sup1; kg).</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the coefficient in scientific notation?</h3>
            <p className="text-gray-700 dark:text-gray-300">The coefficient is the number between 1 (inclusive) and 10 (exclusive) that multiplies the power of 10. In 3.14 &times; 10&sup2;, the coefficient is 3.14.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does a negative exponent mean?</h3>
            <p className="text-gray-700 dark:text-gray-300">A negative exponent means the number is less than 1. For example, 10&supmin;&sup3; = 0.001. So 4.2 &times; 10&supmin;&sup3; = 0.0042.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is engineering notation different from scientific notation?</h3>
            <p className="text-gray-700 dark:text-gray-300">In engineering notation, the exponent is always a multiple of 3 (... &minus;6, &minus;3, 0, 3, 6, 9 ...), so the coefficient can range from 1 to 999.999. This aligns with metric prefixes like milli, kilo, and mega.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do calculators display scientific notation?</h3>
            <p className="text-gray-700 dark:text-gray-300">Most calculators use &ldquo;E&rdquo; notation, where 1.5E6 means 1.5 &times; 10&sup6;. Programming languages often use the same convention: 1.5e6 or 1.5E6.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are significant figures in scientific notation?</h3>
            <p className="text-gray-700 dark:text-gray-300">All digits in the coefficient are significant. For example, 3.20 &times; 10&sup4; has three significant figures (3, 2, and 0), indicating the trailing zero is meaningful.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
