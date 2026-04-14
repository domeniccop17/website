"use client";

import { useState, useMemo } from "react";

interface ScheduleRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remaining: number;
}

export default function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState("");
  const [apr, setApr] = useState("");
  const [minPayment, setMinPayment] = useState("");
  const [extraPayment, setExtraPayment] = useState("");
  const [showFullSchedule, setShowFullSchedule] = useState(false);

  const results = useMemo(() => {
    const b = parseFloat(balance);
    const r = parseFloat(apr);
    const mp = parseFloat(minPayment);
    const ep = parseFloat(extraPayment) || 0;

    if (!b || b <= 0 || isNaN(r) || r < 0 || !mp || mp <= 0) return null;

    const monthlyRate = r / 100 / 12;
    const totalPayment = mp + ep;
    let remaining = b;
    let totalInterest = 0;
    const schedule: ScheduleRow[] = [];
    const maxMonths = 1200;

    if (monthlyRate > 0 && totalPayment <= remaining * monthlyRate) return null;

    while (remaining > 0.01 && schedule.length < maxMonths) {
      const interest = remaining * monthlyRate;
      const payment = Math.min(totalPayment, remaining + interest);
      const principal = payment - interest;
      remaining = Math.max(0, remaining - principal);
      totalInterest += interest;
      schedule.push({
        month: schedule.length + 1,
        payment: Math.round(payment * 100) / 100,
        principal: Math.round(principal * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remaining: Math.round(remaining * 100) / 100,
      });
    }

    if (schedule.length >= maxMonths) return null;

    return {
      months: schedule.length,
      totalInterest,
      totalPaid: b + totalInterest,
      schedule,
    };
  }, [balance, apr, minPayment, extraPayment]);

  const handleReset = () => {
    setBalance("");
    setApr("");
    setMinPayment("");
    setExtraPayment("");
    setShowFullSchedule(false);
  };

  const handleCopy = () => {
    if (!results) return;
    const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const text = `Credit Card Payoff\nBalance: $${fmt(parseFloat(balance))}\nAPR: ${apr}%\nMonths to Pay Off: ${results.months}\nTotal Interest Paid: $${fmt(results.totalInterest)}\nTotal Amount Paid: $${fmt(results.totalPaid)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const displaySchedule = results
    ? showFullSchedule
      ? results.schedule
      : results.schedule.slice(0, 12)
    : [];

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cc-balance" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Credit Card Balance ($)</label>
            <input id="cc-balance" type="number" min="0" step="any" value={balance} onChange={(e) => setBalance(e.target.value)} placeholder="5000" aria-label="Credit card balance in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="cc-apr" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">APR (%)</label>
            <input id="cc-apr" type="number" min="0" step="any" value={apr} onChange={(e) => setApr(e.target.value)} placeholder="22.99" aria-label="Annual percentage rate" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="cc-min" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Monthly Payment ($)</label>
            <input id="cc-min" type="number" min="0" step="any" value={minPayment} onChange={(e) => setMinPayment(e.target.value)} placeholder="150" aria-label="Monthly payment in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="cc-extra" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Extra Monthly Payment ($)</label>
            <input id="cc-extra" type="number" min="0" step="any" value={extraPayment} onChange={(e) => setExtraPayment(e.target.value)} placeholder="50" aria-label="Extra monthly payment in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {results && (
          <div className="mt-6">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Months to Pay Off</div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.months}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {Math.floor(results.months / 12) > 0 && `${Math.floor(results.months / 12)}y ${results.months % 12}m`}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Total Interest Paid</div>
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">${fmt(results.totalInterest)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Total Amount Paid</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalPaid)}</div>
                </div>
              </div>
            </div>

            {/* Payoff Schedule Table */}
            <div className="mt-4">
              <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">Payoff Schedule</h3>
              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                      <th className="px-3 py-2 text-left font-medium text-gray-600 dark:text-gray-400">Month</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Payment</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Principal</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Interest</th>
                      <th className="px-3 py-2 text-right font-medium text-gray-600 dark:text-gray-400">Remaining</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {displaySchedule.map((row) => (
                      <tr key={row.month} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="px-3 py-2 text-gray-700 dark:text-gray-300">{row.month}</td>
                        <td className="px-3 py-2 text-right text-gray-700 dark:text-gray-300">${fmt(row.payment)}</td>
                        <td className="px-3 py-2 text-right text-green-600 dark:text-green-400">${fmt(row.principal)}</td>
                        <td className="px-3 py-2 text-right text-red-600 dark:text-red-400">${fmt(row.interest)}</td>
                        <td className="px-3 py-2 text-right font-medium text-gray-900 dark:text-gray-100">${fmt(row.remaining)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {results.schedule.length > 12 && (
                <button
                  onClick={() => setShowFullSchedule(!showFullSchedule)}
                  className="mt-2 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  {showFullSchedule ? "Show Less" : `Show All ${results.schedule.length} Months`}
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
          <li>Enter your current credit card balance.</li>
          <li>Input the card&apos;s APR (annual percentage rate), found on your statement or card agreement.</li>
          <li>Enter your planned monthly payment amount.</li>
          <li>Optionally add an extra payment amount to see accelerated payoff results.</li>
          <li>Review the summary and scroll through the month-by-month payoff schedule.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Credit card interest is calculated using the daily periodic rate (APR / 365) applied to the average daily balance, though this calculator simplifies to monthly compounding for planning purposes. The average credit card APR in the US is approximately 22-25% as of 2024, making credit card debt one of the most expensive forms of consumer debt. Paying only the minimum (typically 1-3% of balance) can result in paying 2-3 times the original balance over the life of the debt. The payoff schedule shows exactly how each payment splits between principal reduction and interest charges.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What APR should I enter?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Use the purchase APR listed on your credit card statement. Most cards have different APRs for purchases, cash advances, and balance transfers. If you have a promotional 0% APR, enter 0 for the promotional period.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is so much of my payment going to interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">At high APRs (20%+), a large portion of each payment covers the monthly interest charge. As the balance decreases, more of each payment goes to principal. This is why the early months show high interest and later months show more principal reduction.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use a balance transfer card?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Balance transfer cards with 0% introductory APR can save significant interest. However, they typically charge a 3-5% transfer fee and the promotional rate expires after 12-21 months. Calculate whether the fee savings outweigh the transfer cost.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if I keep charging to the card?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator assumes no new charges. If you continue using the card, payoff will take longer. For the most effective debt payoff, stop using the card and switch to cash or debit for new purchases.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is it better to pay more frequently?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Making bi-weekly payments or paying more than once per month can reduce interest slightly because the average daily balance is lower. However, the biggest factor is the total amount paid each month, not the payment frequency.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens if my payment doesn&apos;t cover the interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">If your payment is less than the monthly interest charge, your balance will grow each month. By law, credit card companies must set minimum payments high enough to eventually pay off the balance, but some older accounts may have very low minimums.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
