"use client";

import { useState, useMemo } from "react";

const VAT_PRESETS = [
  { label: "5%", value: 5 },
  { label: "10%", value: 10 },
  { label: "13%", value: 13 },
  { label: "15%", value: 15 },
  { label: "19%", value: 19 },
  { label: "20%", value: 20 },
  { label: "21%", value: 21 },
  { label: "25%", value: 25 },
];

const COUNTRY_RATES = [
  { country: "United Kingdom", rate: "20%" },
  { country: "Germany", rate: "19%" },
  { country: "France", rate: "20%" },
  { country: "Italy", rate: "22%" },
  { country: "Spain", rate: "21%" },
  { country: "Netherlands", rate: "21%" },
  { country: "Belgium", rate: "21%" },
  { country: "Sweden", rate: "25%" },
  { country: "Denmark", rate: "25%" },
  { country: "Norway", rate: "25%" },
  { country: "Switzerland", rate: "8.1%" },
  { country: "Poland", rate: "23%" },
  { country: "Japan", rate: "10%" },
  { country: "Australia (GST)", rate: "10%" },
  { country: "Canada (GST)", rate: "5%" },
  { country: "India (GST)", rate: "18%" },
  { country: "South Africa", rate: "15%" },
  { country: "Brazil", rate: "17-25%" },
  { country: "Mexico", rate: "16%" },
  { country: "Singapore (GST)", rate: "9%" },
];

export default function VatCalculator() {
  const [mode, setMode] = useState<"addVat" | "removeVat">("addVat");
  const [amount, setAmount] = useState("");
  const [vatRate, setVatRate] = useState("20");
  const [customRate, setCustomRate] = useState(false);

  const results = useMemo(() => {
    const amt = parseFloat(amount);
    const rate = parseFloat(vatRate);
    if (!amt || amt <= 0 || isNaN(rate) || rate < 0) return null;

    if (mode === "addVat") {
      const netAmount = amt;
      const vatAmount = netAmount * (rate / 100);
      const grossAmount = netAmount + vatAmount;
      return { netAmount, vatAmount, grossAmount };
    } else {
      const grossAmount = amt;
      const netAmount = grossAmount / (1 + rate / 100);
      const vatAmount = grossAmount - netAmount;
      return { netAmount, vatAmount, grossAmount };
    }
  }, [mode, amount, vatRate]);

  const reset = () => {
    setAmount("");
    setVatRate("20");
    setCustomRate(false);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Net Amount: $${fmt(results.netAmount)}\nVAT (${vatRate}%): $${fmt(results.vatAmount)}\nGross Amount: $${fmt(results.grossAmount)}`;
    navigator.clipboard.writeText(text);
  };

  const handlePreset = (value: number) => {
    setVatRate(value.toString());
    setCustomRate(false);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button onClick={() => setMode("addVat")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "addVat" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Add VAT</button>
          <button onClick={() => setMode("removeVat")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "removeVat" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Remove VAT</button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="vat-amount" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              {mode === "addVat" ? "Net Amount ($)" : "Gross Amount ($)"}
            </label>
            <input id="vat-amount" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 1000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="vat-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">VAT Rate (%)</label>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {VAT_PRESETS.map((p) => (
                <button key={p.value} onClick={() => handlePreset(p.value)} className={`rounded px-2.5 py-1 text-xs font-medium ${vatRate === p.value.toString() && !customRate ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-800"}`}>{p.label}</button>
              ))}
              <button onClick={() => setCustomRate(true)} className={`rounded px-2.5 py-1 text-xs font-medium ${customRate ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-800"}`}>Custom</button>
            </div>
            {customRate && (
              <input id="vat-rate" type="number" min="0" max="100" step="0.1" value={vatRate} onChange={(e) => setVatRate(e.target.value)} placeholder="e.g. 7.5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            )}
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Net Amount</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.netAmount)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">VAT ({vatRate}%)</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.vatAmount)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Gross Amount</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.grossAmount)}</p>
            </div>
          </div>
        )}
      </div>

      {/* VAT rates by country */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">VAT / GST Rates by Country</h2>
        <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTRY_RATES.map((c) => (
            <div key={c.country} className="flex justify-between border-b border-gray-100 py-1.5 text-sm dark:border-gray-800">
              <span className="text-gray-700 dark:text-gray-300">{c.country}</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{c.rate}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Select whether you want to add VAT to a net amount or remove (extract) VAT from a gross amount.</li>
          <li>Enter the amount -- this is the net price (excluding VAT) or gross price (including VAT) depending on your selection.</li>
          <li>Choose a common VAT rate from the presets or click Custom to enter any rate.</li>
          <li>Review the net amount, VAT amount, and gross amount displayed in the results.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Value Added Tax (VAT) is a consumption tax applied at each stage of production and distribution in over 170 countries worldwide. Unlike US sales tax which is added only at the final point of sale, VAT is collected incrementally. The standard VAT rate in EU member states ranges from 17% (Luxembourg) to 27% (Hungary). When removing VAT from a gross amount, the formula is Net = Gross / (1 + Rate), not Gross x (1 - Rate) -- a common mistake that leads to incorrect calculations. This tool handles both directions accurately.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between VAT and sales tax?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">VAT is collected at every stage of the supply chain, with businesses remitting only the VAT on their value added (output VAT minus input VAT). Sales tax is collected only at the final point of sale to the consumer. The end price to consumers is similar, but VAT provides better compliance tracking for governments.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is removing VAT not just subtracting the percentage?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Because VAT is calculated on the net (pre-tax) amount. If a net amount of $100 plus 20% VAT equals $120, then the VAT portion of $120 is $20, which is 16.67% of $120 -- not 20%. To extract VAT, divide the gross by (1 + rate), do not multiply by (1 - rate).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is GST?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">GST (Goods and Services Tax) is essentially the same concept as VAT but used in countries like Australia (10%), Canada (5% federal), India (18% standard), New Zealand (15%), and Singapore (9%). The calculation works identically to VAT.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do all products have the same VAT rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. Most countries have reduced rates for essential items. For example, the UK charges 0% on most food and children&#39;s clothing, 5% on domestic energy, and 20% on most other goods. The EU requires a minimum standard rate of 15% but allows reduced rates as low as 5% for certain categories.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can businesses reclaim VAT?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes. VAT-registered businesses can reclaim the VAT they pay on business purchases (input VAT) by deducting it from the VAT they collect on sales (output VAT). This means VAT is ultimately borne by the final consumer, not by businesses in the supply chain.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
