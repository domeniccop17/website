"use client";

import { useState, useMemo } from "react";

export default function LoanPaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [loanTermYears, setLoanTermYears] = useState("");

  const results = useMemo(() => {
    const P = parseFloat(loanAmount);
    const annual = parseFloat(annualRate);
    const years = parseFloat(loanTermYears);
    if (!P || P <= 0 || !annual || annual <= 0 || !years || years <= 0) return null;

    const r = annual / 100 / 12;
    const n = years * 12;
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthly * n;
    const totalInterest = totalPayment - P;

    return {
      monthly: monthly.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    };
  }, [loanAmount, annualRate, loanTermYears]);

  const reset = () => {
    setLoanAmount("");
    setAnnualRate("");
    setLoanTermYears("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Monthly Payment: $${results.monthly}\nTotal Payment: $${results.totalPayment}\nTotal Interest: $${results.totalInterest}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: string) =>
    parseFloat(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="loan-amount" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Loan Amount ($)
            </label>
            <input
              id="loan-amount"
              type="number"
              min="0"
              aria-label="Loan amount in dollars"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="250000"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="annual-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Annual Interest Rate (%)
            </label>
            <input
              id="annual-rate"
              type="number"
              min="0"
              step="0.01"
              aria-label="Annual interest rate percentage"
              value={annualRate}
              onChange={(e) => setAnnualRate(e.target.value)}
              placeholder="6.5"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="loan-term" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Loan Term (Years)
            </label>
            <input
              id="loan-term"
              type="number"
              min="1"
              aria-label="Loan term in years"
              value={loanTermYears}
              onChange={(e) => setLoanTermYears(e.target.value)}
              placeholder="30"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
              Copy Result
            </button>
          )}
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Payment</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.monthly)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Payment</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalPayment)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Interest</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalInterest)}</p>
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the total loan amount you wish to borrow in dollars.</li>
          <li>Enter the annual interest rate as a percentage (e.g., 6.5 for 6.5%).</li>
          <li>Enter the loan term in years (e.g., 30 for a 30-year loan).</li>
          <li>View your monthly payment, total payment, and total interest instantly.</li>
          <li>Use the Copy Result button to save your results or Reset to start over.</li>
        </ol>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This loan payment calculator uses the standard amortization formula: M = P[r(1+r)^n] / [(1+r)^n - 1], where P is the principal loan amount, r is the monthly interest rate (annual rate divided by 12), and n is the total number of monthly payments. This formula assumes a fixed-rate loan with equal monthly payments over the entire loan term. The total interest paid is simply the total of all payments minus the original principal. This calculator works for auto loans, personal loans, student loans, and any other fixed-rate installment loan.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between interest rate and APR?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The interest rate is the cost of borrowing the principal, while the APR (Annual Percentage Rate) includes the interest rate plus other fees and costs. This calculator uses the nominal interest rate; your actual APR may be slightly higher.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this calculator include taxes and insurance?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No, this calculator computes only the principal and interest portion of your payment. Property taxes, homeowner&apos;s insurance, PMI, and other fees are not included.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How does loan term affect total interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A longer loan term lowers your monthly payment but increases the total interest paid over the life of the loan. For example, a 30-year loan will cost significantly more in interest than a 15-year loan at the same rate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for variable-rate loans?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator assumes a fixed interest rate. For variable-rate loans, the payment amount changes when the rate adjusts, so this tool gives an estimate based on the current rate only.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens if I make extra payments?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Extra payments reduce your principal faster, which decreases the total interest paid and can shorten the loan term. This calculator does not account for extra payments; it shows the standard amortization schedule.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
