"use client";

import { useState, useMemo } from "react";

interface YearRow {
  year: number;
  contribution: number;
  interest: number;
  totalContributed: number;
  balance: number;
}

export default function InvestmentReturnCalculator() {
  const [initial, setInitial] = useState("");
  const [returnRate, setReturnRate] = useState("");
  const [years, setYears] = useState("");
  const [annualContrib, setAnnualContrib] = useState("");
  const [showFullTable, setShowFullTable] = useState(false);

  const results = useMemo(() => {
    const init = parseFloat(initial) || 0;
    const rate = parseFloat(returnRate);
    const y = parseInt(years);
    const contrib = parseFloat(annualContrib) || 0;

    if (isNaN(rate) || !y || y <= 0 || y > 100) return null;
    if (init <= 0 && contrib <= 0) return null;

    const r = rate / 100;
    let balance = init;
    let totalContributed = init;
    const yearData: YearRow[] = [];

    for (let i = 1; i <= y; i++) {
      const interest = balance * r;
      balance += interest + contrib;
      totalContributed += contrib;
      yearData.push({
        year: i,
        contribution: contrib,
        interest: Math.round(interest * 100) / 100,
        totalContributed: Math.round(totalContributed * 100) / 100,
        balance: Math.round(balance * 100) / 100,
      });
    }

    const totalReturn = balance - totalContributed;
    const roi = totalContributed > 0 ? (totalReturn / totalContributed) * 100 : 0;
    // Annualized return = (final/initial_effective)^(1/n) - 1
    // Using CAGR on total invested amount
    const annualizedReturn = init > 0 ? (Math.pow(balance / init, 1 / y) - 1) * 100 : rate;

    return {
      finalValue: balance,
      totalInvested: totalContributed,
      totalReturn,
      roi,
      annualizedReturn,
      yearData,
    };
  }, [initial, returnRate, years, annualContrib]);

  const handleReset = () => {
    setInitial("");
    setReturnRate("");
    setYears("");
    setAnnualContrib("");
    setShowFullTable(false);
  };

  const handleCopy = () => {
    if (!results) return;
    const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const text = `Investment Return Summary\nFinal Value: $${fmt(results.finalValue)}\nTotal Invested: $${fmt(results.totalInvested)}\nTotal Return: $${fmt(results.totalReturn)}\nROI: ${results.roi.toFixed(1)}%\nAnnualized Return: ${results.annualizedReturn.toFixed(2)}%`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const displayYears = results
    ? showFullTable
      ? results.yearData
      : results.yearData.slice(0, 10)
    : [];

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ir-initial" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Initial Investment ($)</label>
            <input id="ir-initial" type="number" min="0" step="any" value={initial} onChange={(e) => setInitial(e.target.value)} placeholder="10000" aria-label="Initial investment amount in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ir-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Annual Return Rate (%)</label>
            <input id="ir-rate" type="number" step="any" value={returnRate} onChange={(e) => setReturnRate(e.target.value)} placeholder="8" aria-label="Annual return rate as a percentage" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ir-years" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Investment Period (Years)</label>
            <input id="ir-years" type="number" min="1" max="100" step="1" value={years} onChange={(e) => setYears(e.target.value)} placeholder="20" aria-label="Investment period in years" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ir-contrib" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Annual Contribution ($)</label>
            <input id="ir-contrib" type="number" min="0" step="any" value={annualContrib} onChange={(e) => setAnnualContrib(e.target.value)} placeholder="5000" aria-label="Annual contribution in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {results && (
          <div className="mt-6">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">Final Portfolio Value</div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.finalValue)}</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Total Invested</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">${fmt(results.totalInvested)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Total Return</div>
                  <div className={`text-lg font-semibold ${results.totalReturn >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                    ${fmt(results.totalReturn)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">ROI</div>
                  <div className={`text-lg font-semibold ${results.roi >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                    {results.roi.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Annualized Return</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{results.annualizedReturn.toFixed(2)}%</div>
                </div>
              </div>
            </div>

            {/* Year-by-year table */}
            <div className="mt-4">
              <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">Year-by-Year Growth</h3>
              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                      <th className="px-3 py-2 text-left font-medium text-gray-600 dark:text-gray-400">Year</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Contribution</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Interest</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Total Invested</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {displayYears.map((row) => (
                      <tr key={row.year} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="px-3 py-2 text-gray-700 dark:text-gray-300">{row.year}</td>
                        <td className="px-3 py-2 text-right text-gray-700 dark:text-gray-300">${fmt(row.contribution)}</td>
                        <td className="px-3 py-2 text-right text-green-600 dark:text-green-400">${fmt(row.interest)}</td>
                        <td className="px-3 py-2 text-right text-gray-700 dark:text-gray-300">${fmt(row.totalContributed)}</td>
                        <td className="px-3 py-2 text-right font-medium text-gray-900 dark:text-gray-100">${fmt(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {results.yearData.length > 10 && (
                <button
                  onClick={() => setShowFullTable(!showFullTable)}
                  className="mt-2 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  {showFullTable ? "Show Less" : `Show All ${results.yearData.length} Years`}
                </button>
              )}
            </div>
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
          <li>Enter your initial investment amount (lump sum).</li>
          <li>Set the expected annual return rate (e.g., 8% for historical stock market average).</li>
          <li>Choose your investment time horizon in years.</li>
          <li>Optionally add an annual contribution amount for regular investing.</li>
          <li>Review the summary metrics and year-by-year growth table.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Investment Return Calculator uses the compound growth formula FV = PV(1+r)^n plus the future value of an annuity for annual contributions. The S&amp;P 500 has returned an average of approximately 10.3% annually since 1957 (about 7% after inflation). ROI is calculated as (Total Return / Total Invested) x 100, while annualized return uses CAGR = (FV/PV)^(1/n) - 1. Einstein reportedly called compound interest the &quot;eighth wonder of the world&quot; because small differences in return rate or time horizon produce dramatically different outcomes.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What return rate should I assume?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">For a diversified stock portfolio, 7-10% is historically reasonable. For bonds, 3-5%. For a balanced portfolio, 5-7%. Use lower estimates for conservative planning. These are nominal returns; subtract 2-3% for inflation-adjusted projections.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for fees?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. Investment fees (expense ratios, advisory fees) reduce your effective return. If your fund charges a 0.5% expense ratio, subtract that from your expected return rate. Low-cost index funds typically charge 0.03-0.20%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How does this differ from real-world investing?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This assumes a constant annual return, but real markets fluctuate significantly year to year. The sequence of returns matters, especially near retirement. This tool is for long-term planning estimates, not precise predictions.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What about taxes on investment gains?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This shows pre-tax returns. In taxable accounts, you owe capital gains tax when selling. In tax-advantaged accounts (401k, IRA, Roth IRA), gains grow tax-deferred or tax-free, making the effective return higher.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the Rule of 72?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The Rule of 72 is a quick estimate: divide 72 by the annual return rate to find how many years it takes to double your money. At 8% return, money doubles in approximately 9 years (72/8 = 9).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
