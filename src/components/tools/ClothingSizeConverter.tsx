"use client";

import { useState, useMemo } from "react";

type Gender = "men" | "women";

interface SizeRow {
  letter: string;
  us: string;
  uk: string;
  eu: string;
}

const menSizes: SizeRow[] = [
  { letter: "XS", us: "30-32", uk: "30-32", eu: "40-42" },
  { letter: "S", us: "34-36", uk: "34-36", eu: "44-46" },
  { letter: "M", us: "38-40", uk: "38-40", eu: "48-50" },
  { letter: "L", us: "42-44", uk: "42-44", eu: "52-54" },
  { letter: "XL", us: "46-48", uk: "46-48", eu: "56-58" },
  { letter: "XXL", us: "50-52", uk: "50-52", eu: "60-62" },
];

const womenSizes: SizeRow[] = [
  { letter: "XS", us: "0-2", uk: "4-6", eu: "32-34" },
  { letter: "S", us: "4-6", uk: "8-10", eu: "36-38" },
  { letter: "M", us: "8-10", uk: "12-14", eu: "40-42" },
  { letter: "L", us: "12-14", uk: "16-18", eu: "44-46" },
  { letter: "XL", us: "16-18", uk: "20-22", eu: "48-50" },
  { letter: "XXL", us: "20-22", uk: "24-26", eu: "52-54" },
];

const charts: Record<Gender, SizeRow[]> = { men: menSizes, women: womenSizes };

const systems = [
  { key: "letter", label: "Letter (XS-XXL)" },
  { key: "us", label: "US Numeric" },
  { key: "uk", label: "UK Numeric" },
  { key: "eu", label: "EU Numeric" },
];

export default function ClothingSizeConverter() {
  const [gender, setGender] = useState<Gender>("women");
  const [fromSystem, setFromSystem] = useState("letter");
  const [selectedValue, setSelectedValue] = useState("");

  const chart = charts[gender];

  const availableValues = useMemo(() => {
    return chart.map((row) => row[fromSystem as keyof SizeRow]);
  }, [chart, fromSystem]);

  const matchedRow = useMemo(() => {
    if (!selectedValue) return null;
    return chart.find((row) => row[fromSystem as keyof SizeRow] === selectedValue) || null;
  }, [selectedValue, fromSystem, chart]);

  const reset = () => {
    setGender("women");
    setFromSystem("letter");
    setSelectedValue("");
  };

  const resultText = matchedRow
    ? `${matchedRow.letter} | US ${matchedRow.us} | UK ${matchedRow.uk} | EU ${matchedRow.eu}`
    : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
            <div className="flex gap-2">
              {(["men", "women"] as Gender[]).map((g) => (
                <button
                  key={g}
                  onClick={() => { setGender(g); setSelectedValue(""); }}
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
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Size System</label>
            <select value={fromSystem} onChange={(e) => { setFromSystem(e.target.value); setSelectedValue(""); }} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {systems.map((s) => (<option key={s.key} value={s.key}>{s.label}</option>))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Size</label>
            <select value={selectedValue} onChange={(e) => setSelectedValue(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              <option value="">Select a size</option>
              {availableValues.map((v) => (<option key={v} value={v}>{v}</option>))}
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

      {/* Full Reference Table */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
          {gender.charAt(0).toUpperCase() + gender.slice(1)}&apos;s Clothing Size Chart
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Letter</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">US</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">UK</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">EU</th>
              </tr>
            </thead>
            <tbody>
              {chart.map((row) => (
                <tr key={row.letter} className={matchedRow === row ? "bg-primary-50 dark:bg-primary-900/20" : ""}>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.letter}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.us}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.uk}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.eu}</td>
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
            <li>Select your gender category (Men or Women).</li>
            <li>Choose the sizing system you know (Letter, US, UK, or EU).</li>
            <li>Select your size from the dropdown.</li>
            <li>View the equivalent sizes in all four systems instantly.</li>
            <li>Refer to the full chart below for a complete overview of all sizes.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This clothing size converter maps between letter sizes (XS through XXL) and numeric sizing systems used in the US, UK, and EU. Women&apos;s sizing differs significantly between countries, with a US size 8 corresponding to a UK 12 and EU 40.</p>
          <p>Clothing sizes are not standardized across brands, and &quot;vanity sizing&quot; has caused sizes to shift over time — a US size 8 today is physically larger than a size 8 from the 1980s. These conversions reflect current industry standards.</p>
          <p>For the best fit, always check the specific brand&apos;s size chart, as variations of 1-2 sizes between brands are common. All lookups happen instantly in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does EU 40 mean in US sizes?</h3>
            <p className="text-gray-700 dark:text-gray-300">For women, EU 40 is approximately US 8-10 (Medium). For men, EU 48-50 corresponds to US 38-40 (Medium). The EU system uses different number ranges for men and women.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why are UK and US women&apos;s sizes different?</h3>
            <p className="text-gray-700 dark:text-gray-300">UK women&apos;s sizes are approximately 4 numbers higher than US sizes. A US 6 is a UK 10. This is a historical difference in how the two countries established their sizing systems.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are men&apos;s US and UK sizes the same?</h3>
            <p className="text-gray-700 dark:text-gray-300">For many categories like suits and dress shirts, US and UK men&apos;s numeric sizes are the same. However, EU sizes use a completely different numbering system about 10 numbers higher.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is vanity sizing?</h3>
            <p className="text-gray-700 dark:text-gray-300">Vanity sizing is the practice of labeling clothing with smaller size numbers than the actual measurements. It has caused size inflation over decades, making it harder to shop consistently across brands.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate are these conversions?</h3>
            <p className="text-gray-700 dark:text-gray-300">These conversions follow standard industry charts and are accurate for general guidance. However, actual fit varies by brand, garment type, and cut style, so always consult brand-specific size charts when possible.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
