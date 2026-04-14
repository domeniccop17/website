"use client";

import { useState, useMemo } from "react";

export default function ProfitMarginCalculator() {
  const [revenue, setRevenue] = useState("");
  const [cogs, setCogs] = useState("");
  const [expenses, setExpenses] = useState("");

  const results = useMemo(() => {
    const rev = parseFloat(revenue);
    const cost = parseFloat(cogs);
    const exp = parseFloat(expenses) || 0;

    if (!rev || rev <= 0 || isNaN(cost) || cost < 0) return null;

    const grossProfit = rev - cost;
    const grossMargin = (grossProfit / rev) * 100;
    const netProfit = rev - cost - exp;
    const netMargin = (netProfit / rev) * 100;
    const markup = cost > 0 ? (grossProfit / cost) * 100 : 0;

    return { grossProfit, grossMargin, netProfit, netMargin, markup };
  }, [revenue, cogs, expenses]);

  const reset = () => {
    setRevenue("");
    setCogs("");
    setExpenses("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Gross Profit: $${fmt(results.grossProfit)}\nGross Margin: ${results.grossMargin.toFixed(2)}%\nNet Profit: $${fmt(results.netProfit)}\nNet Margin: ${results.netMargin.toFixed(2)}%\nMarkup: ${results.markup.toFixed(2)}%`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="pm-revenue" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Revenue ($)</label>
            <input id="pm-revenue" type="number" min="0" step="0.01" value={revenue} onChange={(e) => setRevenue(e.target.value)} placeholder="e.g. 100000" aria-label="Revenue in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="pm-cogs" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Cost of Goods Sold ($)</label>
            <input id="pm-cogs" type="number" min="0" step="0.01" value={cogs} onChange={(e) => setCogs(e.target.value)} placeholder="e.g. 60000" aria-label="Cost of goods sold in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="pm-expenses" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Operating Expenses ($) <span className="text-gray-400">(optional)</span></label>
            <input id="pm-expenses" type="number" min="0" step="0.01" value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="e.g. 15000" aria-label="Operating expenses in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Gross Profit</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.grossProfit)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Gross Margin</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.grossMargin.toFixed(2)}%</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Net Profit</p>
              <p className={`text-3xl font-bold ${results.netProfit >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>${fmt(results.netProfit)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Net Margin</p>
              <p className={`text-3xl font-bold ${results.netMargin >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{results.netMargin.toFixed(2)}%</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Markup</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.markup.toFixed(2)}%</p>
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your total revenue (sales income).</li>
          <li>Enter the cost of goods sold (COGS), which includes direct costs like materials and labor to produce goods.</li>
          <li>Optionally enter operating expenses (rent, utilities, salaries, marketing, etc.) to calculate net margin.</li>
          <li>Review the gross profit, gross margin, net profit, net margin, and markup percentage.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Profit margin measures what percentage of revenue remains as profit after costs. Gross Margin = (Revenue - COGS) / Revenue x 100 shows profitability before operating expenses. Net Margin = (Revenue - COGS - Operating Expenses) / Revenue x 100 reflects overall profitability. Markup = (Revenue - COGS) / COGS x 100 is closely related but expressed as a percentage of cost rather than revenue. For example, a 50% gross margin corresponds to a 100% markup. These metrics are fundamental to pricing strategy and financial analysis.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between margin and markup?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Margin is profit as a percentage of revenue (selling price), while markup is profit as a percentage of cost. A product bought for $50 and sold for $100 has a 50% margin but a 100% markup.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good profit margin?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This varies by industry. Grocery stores typically operate at 1-3% net margin, while software companies can achieve 20-40%+. The average net profit margin across all industries is roughly 7-10%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What counts as cost of goods sold (COGS)?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">COGS includes direct costs tied to producing your product or service: raw materials, direct labor, manufacturing overhead, and shipping to warehouse. It does not include indirect costs like rent, marketing, or administrative salaries.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are operating expenses?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Operating expenses (OPEX) are the indirect costs of running a business: rent, utilities, salaries for non-production staff, marketing, insurance, and office supplies. They are subtracted from gross profit to determine operating (net) profit.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can profit margin be negative?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes. A negative margin means costs exceed revenue, resulting in a loss. This can happen when COGS or operating expenses are higher than sales, which is common for startups in growth phases or during economic downturns.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
