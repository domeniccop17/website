"use client";

import { useState, useMemo } from "react";

type FilingStatus = "single" | "married_jointly" | "married_separately" | "head_of_household";

interface Bracket {
  min: number;
  max: number;
  rate: number;
}

const BRACKETS_2024: Record<FilingStatus, Bracket[]> = {
  single: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],
  married_jointly: [
    { min: 0, max: 23200, rate: 0.10 },
    { min: 23200, max: 94300, rate: 0.12 },
    { min: 94300, max: 201050, rate: 0.22 },
    { min: 201050, max: 383900, rate: 0.24 },
    { min: 383900, max: 487450, rate: 0.32 },
    { min: 487450, max: 731200, rate: 0.35 },
    { min: 731200, max: Infinity, rate: 0.37 },
  ],
  married_separately: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 365600, rate: 0.35 },
    { min: 365600, max: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { min: 0, max: 16550, rate: 0.10 },
    { min: 16550, max: 63100, rate: 0.12 },
    { min: 63100, max: 100500, rate: 0.22 },
    { min: 100500, max: 191950, rate: 0.24 },
    { min: 191950, max: 243700, rate: 0.32 },
    { min: 243700, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],
};

export default function TaxBracketCalculator() {
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [taxableIncome, setTaxableIncome] = useState("");

  const results = useMemo(() => {
    const income = parseFloat(taxableIncome);
    if (!income || income <= 0) return null;

    const brackets = BRACKETS_2024[filingStatus];
    let remaining = income;
    let totalTax = 0;
    let marginalRate = 0;

    const breakdown = brackets.map((bracket) => {
      const bracketWidth = bracket.max === Infinity ? Infinity : bracket.max - bracket.min;
      const taxableInBracket = Math.min(Math.max(remaining, 0), bracketWidth);
      const taxForBracket = taxableInBracket * bracket.rate;
      remaining -= taxableInBracket;
      totalTax += taxForBracket;

      if (taxableInBracket > 0) {
        marginalRate = bracket.rate;
      }

      return {
        min: bracket.min,
        max: bracket.max,
        rate: bracket.rate,
        taxableInBracket,
        taxForBracket,
      };
    });

    const effectiveRate = (totalTax / income) * 100;
    const afterTax = income - totalTax;

    return { breakdown, totalTax, effectiveRate, marginalRate, afterTax };
  }, [filingStatus, taxableIncome]);

  const reset = () => {
    setFilingStatus("single");
    setTaxableIncome("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Filing Status: ${filingStatus.replace("_", " ")}\nTaxable Income: $${fmtNum(parseFloat(taxableIncome))}\nTotal Federal Tax: $${fmtNum(results.totalTax)}\nEffective Tax Rate: ${results.effectiveRate.toFixed(2)}%\nMarginal Tax Rate: ${(results.marginalRate * 100).toFixed(0)}%\nAfter-Tax Income: $${fmtNum(results.afterTax)}`;
    navigator.clipboard.writeText(text);
  };

  const fmtNum = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const fmtBracket = (min: number, max: number) => {
    if (max === Infinity) return `$${min.toLocaleString("en-US")}+`;
    return `$${min.toLocaleString("en-US")} - $${max.toLocaleString("en-US")}`;
  };

  const statusLabels: Record<FilingStatus, string> = {
    single: "Single",
    married_jointly: "Married Filing Jointly",
    married_separately: "Married Filing Separately",
    head_of_household: "Head of Household",
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="filing-status" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Filing Status</label>
            <select id="filing-status" value={filingStatus} onChange={(e) => setFilingStatus(e.target.value as FilingStatus)} aria-label="Filing status" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {Object.entries(statusLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="taxable-income" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Taxable Income ($)</label>
            <input id="taxable-income" type="number" min="0" step="1" value={taxableIncome} onChange={(e) => setTaxableIncome(e.target.value)} placeholder="e.g. 85000" aria-label="Taxable income in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6">
            {/* Summary cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Federal Tax</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmtNum(results.totalTax)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Effective Tax Rate</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.effectiveRate.toFixed(2)}%</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Marginal Tax Rate</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{(results.marginalRate * 100).toFixed(0)}%</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">After-Tax Income</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">${fmtNum(results.afterTax)}</p>
              </div>
            </div>

            {/* Bracket breakdown table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Bracket</th>
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Rate</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-700 dark:text-gray-300">Income in Bracket</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-700 dark:text-gray-300">Tax</th>
                  </tr>
                </thead>
                <tbody>
                  {results.breakdown.map((row, i) => (
                    <tr key={i} className={`border-b border-gray-100 dark:border-gray-800 ${row.taxableInBracket > 0 ? "" : "opacity-40"}`}>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">{fmtBracket(row.min, row.max)}</td>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">{(row.rate * 100).toFixed(0)}%</td>
                      <td className="px-3 py-2 text-right text-gray-900 dark:text-gray-100">${fmtNum(row.taxableInBracket)}</td>
                      <td className="px-3 py-2 text-right text-gray-900 dark:text-gray-100">${fmtNum(row.taxForBracket)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-300 font-semibold dark:border-gray-600">
                    <td className="px-3 py-2 text-gray-900 dark:text-gray-100" colSpan={2}>Total</td>
                    <td className="px-3 py-2 text-right text-gray-900 dark:text-gray-100">${fmtNum(parseFloat(taxableIncome))}</td>
                    <td className="px-3 py-2 text-right text-gray-900 dark:text-gray-100">${fmtNum(results.totalTax)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Select your filing status from the dropdown (Single, Married Filing Jointly, Married Filing Separately, or Head of Household).</li>
          <li>Enter your taxable income -- this is your adjusted gross income (AGI) minus deductions.</li>
          <li>View the tax breakdown by bracket, your total federal tax, effective and marginal tax rates, and after-tax income.</li>
          <li>Use the Copy Result button to copy the summary to your clipboard.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This calculator uses the official 2024 US federal income tax brackets as published by the IRS. The US uses a progressive (marginal) tax system, meaning only the income within each bracket is taxed at that bracket&apos;s rate -- not your entire income. Your effective tax rate (total tax divided by total income) is always lower than your marginal rate (the rate applied to your last dollar of income). This tool estimates federal income tax only and does not include state taxes, FICA (Social Security and Medicare), or the Alternative Minimum Tax.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between marginal and effective tax rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Your marginal tax rate is the rate applied to your last (highest) dollar of income. Your effective tax rate is your total tax divided by your total income, representing the average rate you actually pay across all brackets.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is taxable income?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Taxable income is your adjusted gross income (AGI) minus either the standard deduction or your itemized deductions. For 2024, the standard deduction is $14,600 for single filers and $29,200 for married filing jointly.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this include state income tax?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. This calculator only estimates federal income tax. State income tax varies widely -- some states like Texas and Florida have no income tax, while others like California can add over 13% on top.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these the correct 2024 tax brackets?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes. The brackets used here match the IRS Revenue Procedure 2023-34, which set the 2024 tax year thresholds adjusted for inflation. The seven rates (10%, 12%, 22%, 24%, 32%, 35%, 37%) have remained the same since the Tax Cuts and Jobs Act of 2017.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is my total tax lower than I expected?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Many people confuse the marginal rate with the effective rate. For example, a single filer with $100,000 taxable income is in the 22% bracket, but their effective rate is only about 17.4% because the first portions of income are taxed at 10% and 12%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for tax credits?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. Tax credits (like the Child Tax Credit or Earned Income Tax Credit) reduce your tax liability after it is calculated. This tool shows the tax before any credits are applied.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
