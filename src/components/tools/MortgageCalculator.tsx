"use client";

import { useState, useMemo } from "react";

interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [loanTerm, setLoanTerm] = useState("30");
  const [annualRate, setAnnualRate] = useState("");
  const [showAll, setShowAll] = useState(false);

  const results = useMemo(() => {
    const price = parseFloat(homePrice);
    const down = parseFloat(downPayment) || 0;
    const years = parseFloat(loanTerm);
    const rate = parseFloat(annualRate);
    if (!price || price <= 0 || !rate || rate <= 0 || !years || years <= 0) return null;
    if (down >= price) return null;

    const P = price - down;
    const r = rate / 100 / 12;
    const n = years * 12;
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthly * n;
    const totalInterest = totalPayment - P;

    const schedule: AmortizationRow[] = [];
    let balance = P;
    for (let i = 1; i <= n; i++) {
      const interestPart = balance * r;
      const principalPart = monthly - interestPart;
      balance -= principalPart;
      schedule.push({
        month: i,
        payment: monthly,
        principal: principalPart,
        interest: interestPart,
        balance: Math.max(balance, 0),
      });
    }

    return { monthly, totalPayment, totalInterest, loanAmount: P, schedule };
  }, [homePrice, downPayment, loanTerm, annualRate]);

  const reset = () => {
    setHomePrice("");
    setDownPayment("");
    setLoanTerm("30");
    setAnnualRate("");
    setShowAll(false);
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Monthly Payment: $${fmt(results.monthly)}\nLoan Amount: $${fmt(results.loanAmount)}\nTotal Payment: $${fmt(results.totalPayment)}\nTotal Interest: $${fmt(results.totalInterest)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const displayRows = results ? (showAll ? results.schedule : results.schedule.slice(0, 12)) : [];

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="home-price" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Home Price ($)</label>
            <input id="home-price" type="number" min="0" aria-label="Home price in dollars" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} placeholder="400000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="down-payment" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Down Payment ($)</label>
            <input id="down-payment" type="number" min="0" aria-label="Down payment in dollars" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} placeholder="80000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="loan-term" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Loan Term (Years)</label>
            <select id="loan-term" aria-label="Loan term in years" value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              <option value="15">15 Years</option>
              <option value="20">20 Years</option>
              <option value="30">30 Years</option>
            </select>
          </div>
          <div>
            <label htmlFor="mortgage-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Interest Rate (%)</label>
            <input id="mortgage-rate" type="number" min="0" step="0.01" aria-label="Annual interest rate percentage" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} placeholder="6.5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>

        {results && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Payment</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.monthly)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Cost</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalPayment)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Interest</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalInterest)}</p>
              </div>
            </div>

            {/* Amortization Table */}
            <div className="mt-6 overflow-x-auto">
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">Amortization Schedule</h3>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Month</th>
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Payment</th>
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Principal</th>
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Interest</th>
                    <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {displayRows.map((row) => (
                    <tr key={row.month} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">{row.month}</td>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">${fmt(row.payment)}</td>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">${fmt(row.principal)}</td>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">${fmt(row.interest)}</td>
                      <td className="px-3 py-2 text-gray-900 dark:text-gray-100">${fmt(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!showAll && results.schedule.length > 12 && (
                <button onClick={() => setShowAll(true)} className="mt-3 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                  Show All {results.schedule.length} Months
                </button>
              )}
              {showAll && results.schedule.length > 12 && (
                <button onClick={() => setShowAll(false)} className="mt-3 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                  Show First 12 Months Only
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the home purchase price and your planned down payment amount.</li>
          <li>Select your preferred loan term: 15, 20, or 30 years.</li>
          <li>Enter the annual interest rate offered by your lender.</li>
          <li>Review your monthly payment, total cost, and total interest at a glance.</li>
          <li>Scroll down to view the amortization schedule showing how each payment is split between principal and interest.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This mortgage calculator uses the standard fixed-rate mortgage formula: M = P[r(1+r)^n] / [(1+r)^n - 1]. The amortization table shows how each payment is divided between interest and principal reduction. In the early years of a mortgage, a larger portion of each payment goes toward interest; as the loan matures, more goes toward principal. This calculator does not include property taxes, homeowner&apos;s insurance, or private mortgage insurance (PMI), which are typically added to the monthly payment by your lender as part of an escrow account.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How much should I put down on a house?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A traditional down payment is 20% of the home price, which avoids private mortgage insurance (PMI). However, many loan programs allow 3-5% down. A larger down payment reduces your monthly payment and total interest paid.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is a 15-year or 30-year mortgage better?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A 15-year mortgage has higher monthly payments but significantly lower total interest. A 30-year mortgage offers lower monthly payments but costs more in interest over the life of the loan. The best choice depends on your budget and financial goals.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is an amortization schedule?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">An amortization schedule is a table showing every monthly payment broken down into principal and interest portions, along with the remaining loan balance. It illustrates how the debt is gradually paid off over the loan term.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does most of my early payment go to interest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Interest is calculated on the remaining balance. Since the balance is highest at the start, interest charges are also highest. As you pay down the principal, a larger share of each payment goes toward reducing the balance.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this calculator include closing costs?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. Closing costs (typically 2-5% of the loan amount) are paid separately at the time of purchase. This calculator focuses on the recurring monthly mortgage payment for principal and interest only.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
