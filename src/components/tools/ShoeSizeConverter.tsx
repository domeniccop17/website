"use client";

import { useState, useMemo } from "react";

type Gender = "men" | "women" | "kids";

interface SizeRow {
  us: number;
  uk: number;
  eu: number;
  cm: number;
}

const menSizes: SizeRow[] = [
  { us: 5, uk: 4, eu: 37.5, cm: 23 },
  { us: 5.5, uk: 4.5, eu: 38, cm: 23.5 },
  { us: 6, uk: 5, eu: 38.5, cm: 24 },
  { us: 6.5, uk: 5.5, eu: 39, cm: 24.5 },
  { us: 7, uk: 6, eu: 40, cm: 25 },
  { us: 7.5, uk: 6.5, eu: 40.5, cm: 25.5 },
  { us: 8, uk: 7, eu: 41, cm: 26 },
  { us: 8.5, uk: 7.5, eu: 42, cm: 26.5 },
  { us: 9, uk: 8, eu: 42.5, cm: 27 },
  { us: 9.5, uk: 8.5, eu: 43, cm: 27.5 },
  { us: 10, uk: 9, eu: 44, cm: 28 },
  { us: 10.5, uk: 9.5, eu: 44.5, cm: 28.5 },
  { us: 11, uk: 10, eu: 45, cm: 29 },
  { us: 11.5, uk: 10.5, eu: 45.5, cm: 29.5 },
  { us: 12, uk: 11, eu: 46, cm: 30 },
  { us: 12.5, uk: 11.5, eu: 47, cm: 30.5 },
  { us: 13, uk: 12, eu: 47.5, cm: 31 },
  { us: 14, uk: 13, eu: 48.5, cm: 32 },
  { us: 15, uk: 14, eu: 49.5, cm: 33 },
];

const womenSizes: SizeRow[] = [
  { us: 5, uk: 3, eu: 35.5, cm: 22 },
  { us: 5.5, uk: 3.5, eu: 36, cm: 22.5 },
  { us: 6, uk: 4, eu: 36.5, cm: 23 },
  { us: 6.5, uk: 4.5, eu: 37, cm: 23.5 },
  { us: 7, uk: 5, eu: 37.5, cm: 24 },
  { us: 7.5, uk: 5.5, eu: 38, cm: 24.5 },
  { us: 8, uk: 6, eu: 39, cm: 25 },
  { us: 8.5, uk: 6.5, eu: 39.5, cm: 25.5 },
  { us: 9, uk: 7, eu: 40, cm: 26 },
  { us: 9.5, uk: 7.5, eu: 41, cm: 26.5 },
  { us: 10, uk: 8, eu: 41.5, cm: 27 },
  { us: 10.5, uk: 8.5, eu: 42, cm: 27.5 },
  { us: 11, uk: 9, eu: 42.5, cm: 28 },
  { us: 11.5, uk: 9.5, eu: 43, cm: 28.5 },
  { us: 12, uk: 10, eu: 44, cm: 29 },
];

const kidsSizes: SizeRow[] = [
  { us: 1, uk: 13, eu: 32, cm: 20 },
  { us: 1.5, uk: 13.5, eu: 32.5, cm: 20.5 },
  { us: 2, uk: 1, eu: 33, cm: 21 },
  { us: 2.5, uk: 1.5, eu: 33.5, cm: 21.5 },
  { us: 3, uk: 2, eu: 34, cm: 22 },
  { us: 3.5, uk: 2.5, eu: 35, cm: 22.5 },
  { us: 4, uk: 3, eu: 35.5, cm: 23 },
  { us: 4.5, uk: 3.5, eu: 36, cm: 23.5 },
  { us: 5, uk: 4, eu: 37, cm: 24 },
  { us: 5.5, uk: 4.5, eu: 37.5, cm: 24.5 },
  { us: 6, uk: 5, eu: 38, cm: 25 },
  { us: 6.5, uk: 5.5, eu: 38.5, cm: 25.5 },
  { us: 7, uk: 6, eu: 39, cm: 26 },
];

const sizeCharts: Record<Gender, SizeRow[]> = {
  men: menSizes,
  women: womenSizes,
  kids: kidsSizes,
};

const systems = [
  { key: "us", label: "US" },
  { key: "uk", label: "UK" },
  { key: "eu", label: "EU" },
  { key: "cm", label: "CM" },
];

export default function ShoeSizeConverter() {
  const [gender, setGender] = useState<Gender>("men");
  const [value, setValue] = useState("");
  const [fromSystem, setFromSystem] = useState("us");

  const chart = sizeCharts[gender];

  const matchedRow = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v)) return null;
    const key = fromSystem as keyof SizeRow;
    // Find closest match
    let best: SizeRow | null = null;
    let bestDiff = Infinity;
    for (const row of chart) {
      const diff = Math.abs(row[key] - v);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = row;
      }
    }
    return best;
  }, [value, fromSystem, chart]);

  const reset = () => {
    setValue("");
    setGender("men");
    setFromSystem("us");
  };

  const resultText = matchedRow
    ? `US ${matchedRow.us} | UK ${matchedRow.uk} | EU ${matchedRow.eu} | ${matchedRow.cm} cm`
    : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
            <div className="flex gap-2">
              {(["men", "women", "kids"] as Gender[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={gender === g
                    ? "rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
                    : "rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                  }
                >
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Size Value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter size" step="0.5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Size System</label>
            <select value={fromSystem} onChange={(e) => setFromSystem(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {systems.map((s) => (<option key={s.key} value={s.key}>{s.label}</option>))}
            </select>
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Equivalent Sizes</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{resultText}</p>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={() => { if (matchedRow) navigator.clipboard.writeText(resultText); }} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
        </div>
      </div>

      {/* Full Size Chart */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
          {gender.charAt(0).toUpperCase() + gender.slice(1)}&apos;s Size Chart
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">US</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">UK</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">EU</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">CM</th>
              </tr>
            </thead>
            <tbody>
              {chart.map((row, i) => (
                <tr key={i} className={matchedRow === row ? "bg-primary-50 dark:bg-primary-900/20" : ""}>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.us}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.uk}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.eu}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.cm}</td>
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
            <li>Select the gender category (Men, Women, or Kids).</li>
            <li>Enter your shoe size in the input field.</li>
            <li>Choose the sizing system your size is in (US, UK, EU, or CM).</li>
            <li>View the equivalent sizes in all four systems instantly.</li>
            <li>Scroll through the full reference chart to explore all available sizes.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This shoe size converter maps between US, UK, EU (European), and centimeter sizing systems for men, women, and kids. Shoe sizing is not mathematically uniform, so this tool uses standard industry conversion charts rather than formulas.</p>
          <p>European sizes use the Paris point system where each size increment equals 6.67mm. US and UK sizes use barleycorn increments of approximately 8.47mm. The centimeter measurement refers to foot length and is the most objective sizing method.</p>
          <p>Sizes can vary between manufacturers, so these conversions serve as a general guide. Always try shoes on when possible, especially when converting between systems.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are US and UK shoe sizes the same?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. For men, US sizes are typically 1 size larger than UK sizes (US 10 = UK 9). For women, the difference is about 2 sizes (US 8 = UK 6).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I measure my foot in centimeters?</h3>
            <p className="text-gray-700 dark:text-gray-300">Stand on a piece of paper, mark the heel and longest toe, then measure the distance. This gives your foot length in cm, which you can use directly with this converter.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do shoe sizes vary between brands?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, significantly. Nike tends to run small, while New Balance runs true to size. These charts provide standard conversions, but you may need to go up or down half a size depending on the brand.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does EU 42 mean?</h3>
            <p className="text-gray-700 dark:text-gray-300">EU 42 is a European shoe size roughly equivalent to US 8.5 (men) or US 10.5 (women). The EU system is used throughout continental Europe and does not distinguish between men and women for the same foot length.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
