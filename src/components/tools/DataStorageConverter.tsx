"use client";

import { useState, useMemo } from "react";

const units = [
  { key: "bit", label: "Bits (b)", factor: 0.125 },
  { key: "byte", label: "Bytes (B)", factor: 1 },
  { key: "KB", label: "Kilobytes (KB)", factor: 1024 },
  { key: "MB", label: "Megabytes (MB)", factor: 1048576 },
  { key: "GB", label: "Gigabytes (GB)", factor: 1073741824 },
  { key: "TB", label: "Terabytes (TB)", factor: 1099511627776 },
  { key: "PB", label: "Petabytes (PB)", factor: 1125899906842624 },
];

export default function DataStorageConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("GB");
  const [toUnit, setToUnit] = useState("MB");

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
    return units.map((u) => ({ label: u.label, value: baseValue / u.factor }));
  }, [value, fromUnit]);

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };
  const reset = () => { setValue(""); setFromUnit("GB"); setToUnit("MB"); };
  const formatNumber = (n: number) => {
    if (Math.abs(n) < 0.000001 && n !== 0) return n.toExponential(6);
    if (Math.abs(n) >= 1e15) return n.toExponential(6);
    return parseFloat(n.toPrecision(10)).toString();
  };

  const resultText = result !== null ? `${formatNumber(result)} ${units.find((u) => u.key === toUnit)!.label}` : "—";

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
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {units.map((u) => (<option key={u.key} value={u.key}>{u.label}</option>))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={swap} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">&#8646; Swap</button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {units.map((u) => (<option key={u.key} value={u.key}>{u.label}</option>))}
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

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the data storage value you want to convert.</li>
            <li>Select the source unit from the &quot;From&quot; dropdown.</li>
            <li>Select the target unit from the &quot;To&quot; dropdown.</li>
            <li>Use the Swap button to reverse the conversion direction.</li>
            <li>View the reference table showing equivalent values in all data units.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This data storage converter uses binary (base-2) units where 1 KB = 1,024 bytes, 1 MB = 1,048,576 bytes, and so on. This matches how operating systems and file systems actually report storage capacity.</p>
          <p>Hard drive manufacturers often use decimal (base-10) definitions where 1 KB = 1,000 bytes, which is why a &quot;1 TB&quot; hard drive shows approximately 931 GB in your operating system. The IEC introduced unambiguous prefixes (KiB, MiB, GiB) for binary units in 1998, but the traditional KB/MB/GB notation remains dominant.</p>
          <p>One byte equals 8 bits and can represent 256 different values (0-255), enough for one ASCII character. All calculations happen entirely in your browser.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does my 1 TB drive show less than 1 TB?</h3>
            <p className="text-gray-700 dark:text-gray-300">Drive manufacturers define 1 TB as 1,000,000,000,000 bytes (decimal), but your OS uses binary where 1 TB = 1,099,511,627,776 bytes. So 1 trillion bytes equals about 931 GiB in binary.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between a bit and a byte?</h3>
            <p className="text-gray-700 dark:text-gray-300">A bit is a single binary digit (0 or 1). A byte is 8 bits. Internet speeds are typically measured in bits per second (Mbps), while file sizes use bytes (MB).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many GB are in a TB?</h3>
            <p className="text-gray-700 dark:text-gray-300">In binary, 1 TB = 1,024 GB. In decimal (as used by drive manufacturers), 1 TB = 1,000 GB. This converter uses binary.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a petabyte used for?</h3>
            <p className="text-gray-700 dark:text-gray-300">A petabyte equals 1,024 terabytes or about 1 million gigabytes. Large cloud providers like Google and Amazon process multiple petabytes of data daily.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
