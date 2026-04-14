"use client";

import { useState, useMemo } from "react";

export default function RoiCalculator() {
  const [initialInvestment, setInitialInvestment] = useState("");
  const [finalValue, setFinalValue] = useState("");
  const [period, setPeriod] = useState("");

  const results = useMemo(() => {
    const initial = parseFloat(initialInvestment);
    const final_ = parseFloat(finalValue);
    if (!initial || initial <= 0 || isNaN(final_)) return null;

    const profitLoss = final_ - initial;
    const roi = ((final_ - initial) / initial) * 100;
    const years = parseFloat(period);
    let annualizedRoi: number | null = null;

    if (years && years > 0 && final_ > 0) {
      annualizedRoi = (Math.pow(final_ / initial, 1 / years) - 1) * 100;
    }

    return { profitLoss, roi, annualizedRoi, isPositive: profitLoss >= 0 };
  }, [initialInvestment, finalValue, period]);

  const reset = () => {
    setInitialInvestment("");
    setFinalValue("");
    setPeriod("");
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    let text = `Initial Investment: $${fmt(parseFloat(initialInvestment))}\nFinal Value: $${fmt(parseFloat(finalValue))}\nProfit/Loss: $${fmt(results.profitLoss)}\nROI: ${results.roi.toFixed(2)}%`;
    if (results.annualizedRoi !== null) {
      text += `\nAnnualized ROI: ${results.annualizedRoi.toFixed(2)}%`;
    }
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="roi-initial" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Initial Investment ($)</label>
            <input id="roi-initial" type="number" min="0" step="100" value={initialInvestment} onChange={(e) => setInitialInvestment(e.target.value)} placeholder="e.g. 10000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="roi-final" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Final Value ($)</label>
            <input id="roi-final" type="number" min="0" step="100" value={finalValue} onChange={(e) => setFinalValue(e.target.value)} placeholder="e.g. 15000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="roi-period" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Investment Period (years) <span className="text-gray-400">(optional)</span></label>
            <input id="roi-period" type="number" min="0.1" step="0.1" value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="e.g. 3" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">ROI</p>
              <p className={`text-3xl font-bold ${results.isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{results.roi.toFixed(2)}%</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">{results.isPositive ? "Profit" : "Loss"}</p>
              <p className={`text-3xl font-bold ${results.isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>${fmt(Math.abs(results.profitLoss))}</p>
            </div>
            {results.annualizedRoi !== null && (
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Annualized ROI</p>
                <p className={`text-3xl font-bold ${results.annualizedRoi >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{results.annualizedRoi.toFixed(2)}%</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the initial amount you invested.</li>
          <li>Enter the current or final value of your investment.</li>
          <li>Optionally enter the investment period in years to calculate the annualized return.</li>
          <li>Review your total ROI percentage, profit or loss amount, and annualized ROI if applicable.</li>
          <li>Green values indicate positive returns; red values indicate losses.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Return on Investment (ROI) is one of the most widely used financial metrics, measuring the efficiency of an investment relative to its cost. The basic formula ROI = (Gain - Cost) / Cost x 100 is simple but can be misleading when comparing investments of different durations. A 50% return over 5 years is very different from 50% over 1 year. The annualized ROI formula ((Final/Initial)^(1/years) - 1) x 100, also called Compound Annual Growth Rate (CAGR), normalizes returns to a per-year basis for fair comparison. The S&P 500 has historically returned about 10% annualized (roughly 7% after inflation).
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good ROI?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">It depends on the asset class and risk level. The stock market averages about 10% annually before inflation. Real estate typically returns 8-12% including appreciation and rental income. A business investment should generally aim for 15-25%+ to justify the risk, while venture capital targets 20-30% annualized.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between ROI and CAGR?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">ROI shows the total percentage return over the entire period. CAGR (Compound Annual Growth Rate) is the annualized equivalent, showing the steady annual rate that would have produced the same total return. This tool calculates both -- the ROI field shows total return, and the annualized ROI is the CAGR.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for inflation?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No, this shows the nominal ROI. To calculate real (inflation-adjusted) ROI, subtract the inflation rate from the annualized return. For example, a 10% nominal return with 3% inflation yields approximately 7% real return. Use the formula: Real Return = ((1 + Nominal) / (1 + Inflation)) - 1.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I account for additional investments over time?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Simple ROI does not handle multiple cash flows well. If you made additional investments over time, you should use Internal Rate of Return (IRR) or Time-Weighted Return for a more accurate picture. This calculator is best for single lump-sum investments.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why can annualized ROI be misleading for short periods?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A 5% return in one month annualizes to about 80%, which is unrealistic to sustain over a full year. Annualized ROI is most meaningful for periods of at least one year. For shorter periods, the raw ROI percentage gives a clearer picture of actual performance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
