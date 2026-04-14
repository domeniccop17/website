"use client";

import { useState, useMemo } from "react";

export default function SavingsGoalCalculator() {
  const [goal, setGoal] = useState("");
  const [current, setCurrent] = useState("");
  const [monthly, setMonthly] = useState("");
  const [rate, setRate] = useState("");

  const results = useMemo(() => {
    const g = parseFloat(goal);
    const c = parseFloat(current);
    const m = parseFloat(monthly);
    const r = parseFloat(rate);

    if (!g || g <= 0 || isNaN(c) || c < 0 || !m || m <= 0) return null;
    if (c >= g) return { months: 0, years: 0, remainderMonths: 0, totalContributed: 0, interestEarned: 0 };

    const monthlyRate = (r && r > 0) ? r / 100 / 12 : 0;
    let months = 0;
    let balance = c;
    const maxMonths = 1200;

    if (monthlyRate > 0) {
      // Logarithmic formula: n = ln((g * r/12 + m) / (c * r/12 + m)) / ln(1 + r/12)
      const numerator = Math.log((g * monthlyRate + m) / (c * monthlyRate + m));
      const denominator = Math.log(1 + monthlyRate);
      const calculated = numerator / denominator;
      if (calculated > 0 && isFinite(calculated)) {
        months = Math.ceil(calculated);
      } else {
        // Fallback to iterative
        while (balance < g && months < maxMonths) {
          balance = balance * (1 + monthlyRate) + m;
          months++;
        }
      }
    } else {
      months = Math.ceil((g - c) / m);
    }

    if (months >= maxMonths) return null;

    const totalContributed = months * m;
    // Recalculate final balance iteratively for accuracy
    let finalBalance = c;
    for (let i = 0; i < months; i++) {
      finalBalance = finalBalance * (1 + monthlyRate) + m;
    }
    const interestEarned = finalBalance - c - totalContributed;

    return {
      months,
      years: Math.floor(months / 12),
      remainderMonths: months % 12,
      totalContributed,
      interestEarned: Math.max(0, interestEarned),
    };
  }, [goal, current, monthly, rate]);

  const handleReset = () => {
    setGoal("");
    setCurrent("");
    setMonthly("");
    setRate("");
  };

  const handleCopy = () => {
    if (!results) return;
    const text = `Savings Goal: $${parseFloat(goal).toLocaleString()}\nTime to Goal: ${results.years > 0 ? `${results.years} year(s) and ` : ""}${results.remainderMonths} month(s) (${results.months} months total)\nTotal Contributed: $${results.totalContributed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nInterest Earned: $${results.interestEarned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sg-goal" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Savings Goal ($)
            </label>
            <input
              id="sg-goal"
              type="number"
              min="0"
              step="any"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="50000"
              aria-label="Savings goal amount in dollars"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="sg-current" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Current Savings ($)
            </label>
            <input
              id="sg-current"
              type="number"
              min="0"
              step="any"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              placeholder="5000"
              aria-label="Current savings amount in dollars"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="sg-monthly" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Monthly Contribution ($)
            </label>
            <input
              id="sg-monthly"
              type="number"
              min="0"
              step="any"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              placeholder="500"
              aria-label="Monthly contribution in dollars"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="sg-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Annual Interest Rate (%)
            </label>
            <input
              id="sg-rate"
              type="number"
              min="0"
              step="any"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="5"
              aria-label="Annual interest rate as a percentage"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        {results && (
          <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">Time to Reach Goal</div>
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {results.months === 0
                ? "Already reached!"
                : results.years > 0
                ? `${results.years}y ${results.remainderMonths}m`
                : `${results.months} month${results.months !== 1 ? "s" : ""}`}
            </div>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {results.months} month{results.months !== 1 ? "s" : ""} total
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Total Contributed</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  ${results.totalContributed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Interest Earned</div>
                <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                  ${results.interestEarned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 flex gap-3">
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {results && (
            <button onClick={handleCopy} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              Copy Result
            </button>
          )}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your target savings goal amount in dollars.</li>
          <li>Input how much you currently have saved.</li>
          <li>Set your planned monthly contribution amount.</li>
          <li>Enter the expected annual interest or return rate (e.g., 5 for a high-yield savings account).</li>
          <li>Results update in real time showing time to goal, total contributions, and interest earned.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Savings Goal Calculator uses the future value of an annuity formula combined with compound interest to determine how long it takes to reach a financial target. When interest is applied, the formula n = ln((G&middot;r + M) / (C&middot;r + M)) / ln(1 + r) is used, where G is the goal, C is current savings, M is the monthly contribution, and r is the monthly interest rate. High-yield savings accounts in the US currently offer between 4% and 5% APY, while long-term stock market returns have historically averaged around 10% annually before inflation. Compounding accelerates growth significantly over longer time horizons, which is why starting early makes such a large difference.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What interest rate should I use?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">For a high-yield savings account, use 4-5%. For a diversified stock portfolio, historical averages suggest 7-10% before inflation. Use a conservative estimate for planning.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for taxes on interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No, this calculator shows pre-tax results. Interest earned in taxable accounts is subject to income tax, which may reduce your effective return rate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How does compounding frequency affect results?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator assumes monthly compounding, which is standard for most savings accounts. Daily compounding would yield slightly higher returns, but the difference is typically minimal.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if I can increase my contributions over time?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator uses a fixed monthly contribution. If you plan to increase contributions annually, re-run the calculation periodically with updated amounts to track your progress.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for retirement planning?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, you can set your retirement savings target as the goal. For long-term planning, consider using a return rate adjusted for inflation (typically 5-7% for stocks) to get results in today&apos;s dollars.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
