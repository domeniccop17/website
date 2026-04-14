"use client";

import { useState, useMemo } from "react";

export default function MarkupCalculator() {
  const [mode, setMode] = useState<"costMarkup" | "costPrice">("costMarkup");
  const [cost, setCost] = useState("");
  const [markupPercent, setMarkupPercent] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");

  const results = useMemo(() => {
    const c = parseFloat(cost);
    if (!c || c <= 0) return null;

    if (mode === "costMarkup") {
      const m = parseFloat(markupPercent);
      if (isNaN(m)) return null;
      const price = c * (1 + m / 100);
      const profit = price - c;
      const margin = (profit / price) * 100;
      return { sellingPrice: price, markupPercent: m, profit, margin };
    } else {
      const p = parseFloat(sellingPrice);
      if (!p || p <= 0) return null;
      const profit = p - c;
      const markup = ((p - c) / c) * 100;
      const margin = (profit / p) * 100;
      return { sellingPrice: p, markupPercent: markup, profit, margin };
    }
  }, [mode, cost, markupPercent, sellingPrice]);

  const reset = () => {
    setCost("");
    setMarkupPercent("");
    setSellingPrice("");
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Cost: $${fmt(parseFloat(cost))}\nSelling Price: $${fmt(results.sellingPrice)}\nMarkup: ${results.markupPercent.toFixed(2)}%\nProfit: $${fmt(results.profit)}\nProfit Margin: ${results.margin.toFixed(2)}%`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button onClick={() => setMode("costMarkup")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "costMarkup" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Cost + Markup %</button>
          <button onClick={() => setMode("costPrice")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "costPrice" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Cost + Selling Price</button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="mc-cost" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Cost ($)</label>
            <input id="mc-cost" type="number" min="0" step="0.01" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="e.g. 50" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          {mode === "costMarkup" ? (
            <div>
              <label htmlFor="mc-markup" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Markup (%)</label>
              <input id="mc-markup" type="number" step="0.1" value={markupPercent} onChange={(e) => setMarkupPercent(e.target.value)} placeholder="e.g. 50" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          ) : (
            <div>
              <label htmlFor="mc-price" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Selling Price ($)</label>
              <input id="mc-price" type="number" min="0" step="0.01" value={sellingPrice} onChange={(e) => setSellingPrice(e.target.value)} placeholder="e.g. 75" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          )}
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Selling Price</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.sellingPrice)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Markup</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.markupPercent.toFixed(2)}%</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Profit Amount</p>
              <p className={`text-3xl font-bold ${results.profit >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>${fmt(results.profit)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Profit Margin</p>
              <p className={`text-3xl font-bold ${results.margin >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{results.margin.toFixed(2)}%</p>
            </div>
          </div>
        )}

        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
          <h3 className="font-medium text-blue-900 dark:text-blue-200">Markup vs. Margin: What is the difference?</h3>
          <p className="mt-1 text-sm text-blue-800 dark:text-blue-300">
            <strong>Markup</strong> is calculated on <em>cost</em>: (Price - Cost) / Cost x 100. <strong>Margin</strong> is calculated on <em>selling price</em>: (Price - Cost) / Price x 100. For example, if you buy for $50 and sell for $100: the markup is 100% but the margin is 50%. They are related by the formula: Margin = Markup / (1 + Markup). A common mistake is to use them interchangeably, which leads to underpricing.
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Choose your calculation mode: enter Cost + Markup % to find the selling price, or Cost + Selling Price to find the markup %.</li>
          <li>Enter the cost of your product or service.</li>
          <li>Enter either the markup percentage or the final selling price, depending on the mode.</li>
          <li>Review the profit amount, markup percentage, and profit margin -- note that margin and markup are different numbers.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Markup Calculator converts between cost, markup percentage, and selling price while also showing the profit margin. Confusing markup with margin is one of the most common pricing errors in business -- a 50% markup only yields a 33.3% margin, not 50%. Retail businesses typically use markups of 50-100% (called &ldquo;keystone&rdquo; pricing), while wholesale operates at 10-25%. This tool helps businesses price products correctly by clearly distinguishing between these two related but different metrics.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does margin matter more than markup in some industries?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Margin shows what percentage of each dollar of revenue is profit, making it easier to compare profitability across products and businesses. Financial analysts and investors typically evaluate businesses by margin, not markup.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is keystone pricing?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Keystone pricing is a retail strategy where the selling price is set at exactly double the wholesale cost, a 100% markup yielding a 50% margin. It is common in fashion, jewelry, and home goods retail.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can markup be negative?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, a negative markup means selling below cost, often called a &ldquo;loss leader&rdquo; strategy. Grocery stores frequently use loss leaders on staple items like milk or bread to attract customers who then buy higher-margin products.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I convert between markup and margin?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Margin = Markup / (1 + Markup) and Markup = Margin / (1 - Margin), where both are expressed as decimals. For example, a 25% markup (0.25) equals a 20% margin (0.25/1.25 = 0.20). A 25% margin equals a 33.3% markup (0.25/0.75 = 0.333).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What markup should I use for my business?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">It depends on your industry and operating costs. Restaurants typically mark up food 200-300%, clothing retail uses 50-100%, electronics uses 5-20%, and professional services use 25-50%. Your markup must be high enough to cover all overhead after COGS.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
