"use client";

import { useState, useMemo } from "react";

function calcPayoff(balance: number, annualRate: number, monthlyPayment: number) {
  const monthlyRate = annualRate / 100 / 12;
  let remaining = balance;
  let totalInterest = 0;
  let months = 0;
  const maxMonths = 1200;

  if (monthlyPayment <= remaining * monthlyRate && monthlyRate > 0) {
    return null; // payment too low, never pays off
  }

  while (remaining > 0.01 && months < maxMonths) {
    const interest = remaining * monthlyRate;
    totalInterest += interest;
    remaining = remaining + interest - monthlyPayment;
    if (remaining < 0) remaining = 0;
    months++;
  }

  if (months >= maxMonths) return null;
  return { months, totalInterest, totalPaid: balance + totalInterest };
}

export default function DebtPayoffCalculator() {
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [minPayment, setMinPayment] = useState("");
  const [extraPayment, setExtraPayment] = useState("");

  const results = useMemo(() => {
    const b = parseFloat(balance);
    const r = parseFloat(rate);
    const mp = parseFloat(minPayment);
    const ep = parseFloat(extraPayment) || 0;

    if (!b || b <= 0 || isNaN(r) || r < 0 || !mp || mp <= 0) return null;

    const minOnly = calcPayoff(b, r, mp);
    const withExtra = calcPayoff(b, r, mp + ep);

    if (!minOnly) return null;

    return {
      minOnly,
      withExtra: withExtra || minOnly,
      timeSaved: withExtra ? minOnly.months - withExtra.months : 0,
      moneySaved: withExtra ? minOnly.totalInterest - withExtra.totalInterest : 0,
    };
  }, [balance, rate, minPayment, extraPayment]);

  const handleReset = () => {
    setBalance("");
    setRate("");
    setMinPayment("");
    setExtraPayment("");
  };

  const handleCopy = () => {
    if (!results) return;
    const text = `Debt Balance: $${parseFloat(balance).toLocaleString()}\nMinimum Payment Only: ${results.minOnly.months} months, $${results.minOnly.totalInterest.toFixed(2)} interest\nWith Extra Payment: ${results.withExtra.months} months, $${results.withExtra.totalInterest.toFixed(2)} interest\nTime Saved: ${results.timeSaved} months\nMoney Saved: $${results.moneySaved.toFixed(2)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dp-balance" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Debt Balance ($)</label>
            <input id="dp-balance" type="number" min="0" step="any" value={balance} onChange={(e) => setBalance(e.target.value)} placeholder="15000" aria-label="Total debt balance in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="dp-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Interest Rate (%)</label>
            <input id="dp-rate" type="number" min="0" step="any" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="18" aria-label="Annual interest rate as a percentage" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="dp-min" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Minimum Payment ($)</label>
            <input id="dp-min" type="number" min="0" step="any" value={minPayment} onChange={(e) => setMinPayment(e.target.value)} placeholder="300" aria-label="Minimum monthly payment in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="dp-extra" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Extra Monthly Payment ($)</label>
            <input id="dp-extra" type="number" min="0" step="any" value={extraPayment} onChange={(e) => setExtraPayment(e.target.value)} placeholder="200" aria-label="Extra monthly payment in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">Minimum Payment Only</div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.minOnly.months} months</div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Total Interest: <span className="font-medium text-red-600 dark:text-red-400">${fmt(results.minOnly.totalInterest)}</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Total Paid: ${fmt(results.minOnly.totalPaid)}
              </div>
            </div>
            <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
              <div className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">With Extra Payment</div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">{results.withExtra.months} months</div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Total Interest: <span className="font-medium text-green-600 dark:text-green-400">${fmt(results.withExtra.totalInterest)}</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Total Paid: ${fmt(results.withExtra.totalPaid)}
              </div>
            </div>
            {results.timeSaved > 0 && (
              <div className="sm:col-span-2 rounded-lg border border-primary-200 bg-primary-50 p-4 dark:border-primary-800 dark:bg-primary-900/20">
                <div className="grid gap-4 sm:grid-cols-2 text-center">
                  <div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Time Saved</div>
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">{results.timeSaved} months</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Money Saved</div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">${fmt(results.moneySaved)}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-4 flex gap-3">
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={handleCopy} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
          )}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your current total debt balance.</li>
          <li>Input the annual interest rate on the debt.</li>
          <li>Enter the minimum monthly payment required by your lender.</li>
          <li>Optionally add an extra monthly payment amount to see the accelerated payoff.</li>
          <li>Compare the two scenarios side by side to see time and money saved.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Debt Payoff Calculator uses an iterative amortization approach where each month&apos;s interest is calculated as (remaining balance x monthly rate), and the payment reduces the principal by (payment - interest). Making only minimum payments on a $15,000 debt at 18% APR can cost over $12,000 in interest alone. Even small extra payments can dramatically reduce payoff time because more of each payment goes toward principal. The average American household carries approximately $7,951 in credit card debt as of 2024.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does paying a little extra save so much?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Extra payments go entirely toward principal, reducing the balance that accrues interest. This creates a compounding effect where each subsequent month has less interest, so even more of your payment reduces principal.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if my minimum payment doesn&apos;t cover the interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">If the minimum payment is less than the monthly interest charge, the debt will grow over time (negative amortization). The calculator will indicate this by not showing results, as the debt can never be paid off at that payment level.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I pay off high-interest or low-balance debt first?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Mathematically, paying the highest interest rate first (avalanche method) saves the most money. However, paying the smallest balance first (snowball method) provides psychological wins that help some people stay motivated.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this work for mortgages and student loans?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, this calculator works for any fixed-rate debt where you make regular monthly payments. For variable-rate loans, the results are estimates based on the current rate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are there penalties for paying extra?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Some loans have prepayment penalties, especially mortgages and certain personal loans. Check your loan agreement before making extra payments. Credit cards never have prepayment penalties.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
