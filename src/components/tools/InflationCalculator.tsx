"use client";

import { useState, useMemo } from "react";

interface DecadeRow {
  year: number;
  value: number;
}

export default function InflationCalculator() {
  const [amount, setAmount] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("2026");
  const [customRate, setCustomRate] = useState("3.2");


  const results = useMemo(() => {
    const a = parseFloat(amount);
    const sy = parseInt(startYear);
    const ey = parseInt(endYear);
    const rate = parseFloat(customRate);

    if (!a || a <= 0 || isNaN(sy) || isNaN(ey) || isNaN(rate) || rate < 0) return null;
    if (sy === ey) return null;
    if (sy < 1900 || sy > 2100 || ey < 1900 || ey > 2100) return null;

    const yearDiff = ey - sy;
    const isForward = yearDiff > 0;
    const absYears = Math.abs(yearDiff);
    const annualRate = rate / 100;

    // Forward: how much would you need in endYear to match startYear purchasing power
    // Backward: what was the equivalent in earlier year
    let equivalentAmount: number;
    if (isForward) {
      equivalentAmount = a * Math.pow(1 + annualRate, absYears);
    } else {
      equivalentAmount = a / Math.pow(1 + annualRate, absYears);
    }

    const totalInflation = ((equivalentAmount - a) / a) * 100;
    const purchasingPowerChange = isForward
      ? ((a / equivalentAmount - 1) * 100)
      : ((equivalentAmount / a - 1) * 100);

    // Build decade table
    const decadeData: DecadeRow[] = [];
    const minYear = Math.min(sy, ey);
    const maxYear = Math.max(sy, ey);

    // Start with minYear, then every decade, then maxYear
    const baseValue = isForward ? a : equivalentAmount;
    const baseYear = minYear;

    decadeData.push({ year: minYear, value: baseValue });

    const decadeStart = Math.ceil(minYear / 10) * 10;
    for (let yr = decadeStart; yr <= maxYear; yr += 10) {
      if (yr === minYear || yr > maxYear) continue;
      const diff = yr - baseYear;
      const val = baseValue * Math.pow(1 + annualRate, diff);
      decadeData.push({ year: yr, value: val });
    }

    if (decadeData[decadeData.length - 1].year !== maxYear) {
      const diff = maxYear - baseYear;
      const val = baseValue * Math.pow(1 + annualRate, diff);
      decadeData.push({ year: maxYear, value: val });
    }

    return {
      equivalentAmount,
      totalInflation: Math.abs(totalInflation),
      purchasingPowerChange,
      isForward,
      yearDiff: absYears,
      decadeData,
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amount, startYear, endYear, customRate]);

  const handleReset = () => {
    setAmount("");
    setStartYear("");
    setEndYear("2026");
    setCustomRate("3.2");

  };

  const handleCopy = () => {
    if (!results) return;
    const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const text = `Inflation Calculator\n$${fmt(parseFloat(amount))} in ${startYear} = $${fmt(results.equivalentAmount)} in ${endYear}\nTotal Inflation: ${results.totalInflation.toFixed(1)}%\nInflation Rate Used: ${customRate}%`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="inf-amount" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Amount ($)</label>
            <input id="inf-amount" type="number" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1000" aria-label="Dollar amount" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="inf-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Annual Inflation Rate (%)</label>
            <input id="inf-rate" type="number" min="0" step="any" value={customRate} onChange={(e) => setCustomRate(e.target.value)} placeholder="3.2" aria-label="Annual inflation rate as a percentage" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Average US inflation is ~3.2% (1913-2024)</p>
          </div>
          <div>
            <label htmlFor="inf-start" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Start Year</label>
            <input id="inf-start" type="number" min="1900" max="2100" step="1" value={startYear} onChange={(e) => setStartYear(e.target.value)} placeholder="2000" aria-label="Start year" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="inf-end" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">End Year</label>
            <input id="inf-end" type="number" min="1900" max="2100" step="1" value={endYear} onChange={(e) => setEndYear(e.target.value)} placeholder="2026" aria-label="End year" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {results && (
          <div className="mt-6">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                ${fmt(parseFloat(amount))} in {startYear} is equivalent to
              </div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                ${fmt(results.equivalentAmount)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">in {endYear}</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Total Inflation</div>
                  <div className="text-lg font-semibold text-red-600 dark:text-red-400">{results.totalInflation.toFixed(1)}%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Purchasing Power Change</div>
                  <div className={`text-lg font-semibold ${results.purchasingPowerChange >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                    {results.purchasingPowerChange >= 0 ? "+" : ""}{results.purchasingPowerChange.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Over</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{results.yearDiff} years</div>
                </div>
              </div>
            </div>

            {/* Decade Table */}
            {results.decadeData.length > 1 && (
              <div className="mt-4">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">Value Over Time</h3>
                <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800">
                        <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-400">Year</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Equivalent Value</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Cumulative Inflation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {results.decadeData.map((row, idx) => {
                        const baseVal = results.decadeData[0].value;
                        const cumInflation = baseVal > 0 ? ((row.value - baseVal) / baseVal) * 100 : 0;
                        return (
                          <tr key={row.year} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td className="px-4 py-2 text-gray-700 dark:text-gray-300">{row.year}</td>
                            <td className="px-4 py-2 text-right font-medium text-gray-900 dark:text-gray-100">${fmt(row.value)}</td>
                            <td className="px-4 py-2 text-right text-red-600 dark:text-red-400">
                              {idx === 0 ? "0.0%" : `+${cumInflation.toFixed(1)}%`}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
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
          <li>Enter the dollar amount you want to convert.</li>
          <li>Adjust the annual inflation rate or keep the 3.2% US historical average.</li>
          <li>Set the start year (when the amount was current).</li>
          <li>Set the end year (defaults to 2026, or enter any year).</li>
          <li>View the equivalent purchasing power and the decade-by-decade breakdown.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Inflation Calculator uses the compound inflation formula: Adjusted Value = Original Value x (1 + r)^n, where r is the annual inflation rate and n is the number of years. The US Consumer Price Index (CPI), maintained by the Bureau of Labor Statistics, has shown an average annual inflation rate of approximately 3.2% since 1913. Inflation erodes purchasing power, meaning the same dollar buys fewer goods over time. Notable periods include the double-digit inflation of the late 1970s (peaking at 13.5% in 1980) and the post-pandemic surge reaching 9.1% in June 2022.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why use 3.2% as the default inflation rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The 3.2% figure represents the historical average annual CPI inflation in the US from 1913 to 2024. It provides a reasonable baseline, though actual inflation varies significantly year to year.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is this accurate for specific years?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator uses a constant rate assumption, which provides a reasonable estimate. For precise year-specific calculations, you would need actual CPI data for each year. Actual inflation varied from -10.5% (1921) to +19.7% (1917).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How does inflation affect investments?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">To calculate real (inflation-adjusted) investment returns, subtract the inflation rate from your nominal return. A 10% stock market return with 3% inflation yields approximately 7% real return.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What causes inflation?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Inflation is driven by factors including monetary policy (money supply growth), demand-pull (excess demand), cost-push (rising production costs), and supply chain disruptions. The Federal Reserve targets a 2% annual inflation rate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for future projections?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, set the end year to a future date. For planning purposes, many financial advisors use 2-3% for future inflation projections, which aligns with the Federal Reserve&apos;s target rate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does inflation affect everyone equally?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. CPI measures average price changes across a basket of goods. Individuals experience different rates depending on spending patterns. Housing, healthcare, and education have often inflated faster than the overall CPI.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
