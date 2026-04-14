"use client";

import { useState, useMemo } from "react";

const COMPOUNDING_OPTIONS = [
  { label: "Annually", value: 1 },
  { label: "Semi-Annually", value: 2 },
  { label: "Quarterly", value: 4 },
  { label: "Monthly", value: 12 },
  { label: "Daily", value: 365 },
];

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [compounding, setCompounding] = useState("12");
  const [years, setYears] = useState("");

  const results = useMemo(() => {
    const P = parseFloat(principal) || 0;
    const PMT = parseFloat(monthlyContribution) || 0;
    const r = parseFloat(annualRate);
    const n = parseInt(compounding);
    const t = parseFloat(years);

    if (r === undefined || isNaN(r) || r < 0) return null;
    if (!t || t <= 0) return null;
    if (P <= 0 && PMT <= 0) return null;

    // Future value of lump sum: A = P(1 + r/n)^(nt)
    const ratePerPeriod = r / 100 / n;
    const totalPeriods = n * t;
    const fvPrincipal = P * Math.pow(1 + ratePerPeriod, totalPeriods);

    // Future value of series of monthly contributions
    // Convert monthly contributions to per-compounding-period contributions
    // For simplicity and accuracy, we compute month by month
    let fvContributions = 0;
    const totalMonths = t * 12;
    const monthlyRate = r / 100 / 12;

    if (PMT > 0 && monthlyRate > 0) {
      // FV of annuity: PMT * [((1+r)^n - 1) / r]
      fvContributions = PMT * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    } else if (PMT > 0 && monthlyRate === 0) {
      fvContributions = PMT * totalMonths;
    }

    // When contributions compound at the selected frequency, use the more accurate per-period calc
    // For the general case with contributions, recalculate FV using monthly compounding for contributions
    const futureValue = fvPrincipal + fvContributions;
    const totalContributions = P + PMT * totalMonths;
    const totalInterest = futureValue - totalContributions;

    return {
      futureValue: futureValue.toFixed(2),
      totalContributions: totalContributions.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    };
  }, [principal, monthlyContribution, annualRate, compounding, years]);

  const reset = () => {
    setPrincipal("");
    setMonthlyContribution("");
    setAnnualRate("");
    setCompounding("12");
    setYears("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Future Value: $${fmt(results.futureValue)}\nTotal Contributions: $${fmt(results.totalContributions)}\nTotal Interest Earned: $${fmt(results.totalInterest)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: string) =>
    parseFloat(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="ci-principal" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Initial Investment ($)</label>
            <input id="ci-principal" type="number" min="0" aria-label="Initial investment amount" value={principal} onChange={(e) => setPrincipal(e.target.value)} placeholder="10000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ci-monthly" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Monthly Contribution ($)</label>
            <input id="ci-monthly" type="number" min="0" aria-label="Monthly contribution amount" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} placeholder="500" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ci-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Annual Interest Rate (%)</label>
            <input id="ci-rate" type="number" min="0" step="0.01" aria-label="Annual interest rate percentage" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} placeholder="7" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ci-compounding" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Compounding Frequency</label>
            <select id="ci-compounding" aria-label="Compounding frequency" value={compounding} onChange={(e) => setCompounding(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {COMPOUNDING_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ci-years" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Time Period (Years)</label>
            <input id="ci-years" type="number" min="1" aria-label="Investment time period in years" value={years} onChange={(e) => setYears(e.target.value)} placeholder="20" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Future Value</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.futureValue)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Contributions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalContributions)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Interest Earned</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalInterest)}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your initial lump-sum investment amount.</li>
          <li>Enter the amount you plan to contribute each month (enter 0 if none).</li>
          <li>Enter the expected annual interest rate or rate of return.</li>
          <li>Select how frequently interest is compounded (monthly is most common for savings accounts).</li>
          <li>Enter the number of years you plan to invest, then review the future value, total contributions, and interest earned.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This calculator uses the compound interest formula A = P(1 + r/n)^(nt), where P is the principal, r is the annual interest rate, n is the number of compounding periods per year, and t is the time in years. Monthly contributions are calculated using the future value of an annuity formula: FV = PMT x [((1+r)^n - 1) / r]. Albert Einstein reportedly called compound interest the &quot;eighth wonder of the world&quot; because of its exponential growth effect. The more frequently interest compounds, the more you earn, though the difference between monthly and daily compounding is relatively small.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is compound interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Compound interest is interest earned on both the initial principal and on previously accumulated interest. Unlike simple interest (which is calculated only on the principal), compound interest grows exponentially over time.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What compounding frequency should I use?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Most savings accounts and CDs compound daily or monthly. Investment returns are typically modeled with annual compounding. Check your specific account terms to know which frequency applies to you.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a realistic rate of return?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The S&P 500 has historically returned about 10% annually before inflation (roughly 7% after inflation). High-yield savings accounts offer 4-5% as of 2025. The right rate depends on your investment vehicle and risk tolerance.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for taxes?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. Investment gains may be subject to capital gains tax, and interest income is typically taxed as ordinary income. Tax-advantaged accounts like 401(k)s and IRAs can defer or eliminate these taxes.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the Rule of 72?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The Rule of 72 is a quick way to estimate how long it takes to double your money: divide 72 by the annual interest rate. For example, at 8% annual return, your money doubles in approximately 9 years (72 / 8 = 9).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does compounding frequency matter much?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The difference between monthly and daily compounding is small. For example, $10,000 at 5% for 10 years yields $16,470.09 with monthly compounding and $16,486.65 with daily compounding, a difference of only $16.56.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
