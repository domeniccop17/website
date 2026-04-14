"use client";

import { useState, useMemo } from "react";

export default function ProjectQuoteEstimator() {
  const [estimatedHours, setEstimatedHours] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [overhead, setOverhead] = useState("20");
  const [revisions, setRevisions] = useState("2");
  const [hoursPerRevision, setHoursPerRevision] = useState("");

  const results = useMemo(() => {
    const hours = parseFloat(estimatedHours);
    const rate = parseFloat(hourlyRate);
    const overheadPct = parseFloat(overhead) || 0;
    const revCount = parseFloat(revisions) || 0;
    const revHours = parseFloat(hoursPerRevision) || 0;

    if (!hours || hours <= 0 || !rate || rate <= 0) return null;

    const baseCost = hours * rate;
    const totalRevisionHours = revCount * revHours;
    const revisionCost = totalRevisionHours * rate;
    const subtotal = baseCost + revisionCost;
    const overheadAmount = subtotal * (overheadPct / 100);
    const totalQuote = subtotal + overheadAmount;
    const totalHours = hours + totalRevisionHours;

    return {
      baseCost,
      revisionCost,
      totalRevisionHours,
      overheadAmount,
      totalQuote,
      subtotal,
      totalHours,
    };
  }, [estimatedHours, hourlyRate, overhead, revisions, hoursPerRevision]);

  const reset = () => {
    setEstimatedHours("");
    setHourlyRate("");
    setOverhead("20");
    setRevisions("2");
    setHoursPerRevision("");
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Project Quote Breakdown\n-----------------------\nBase Cost: $${fmt(results.baseCost)}\nRevision Cost: $${fmt(results.revisionCost)}\nOverhead/Markup: $${fmt(results.overheadAmount)}\nTotal Quote: $${fmt(results.totalQuote)}\nTotal Hours: ${results.totalHours}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="pq-hours" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Estimated Hours</label>
            <input id="pq-hours" type="number" min="0" step="0.5" value={estimatedHours} onChange={(e) => setEstimatedHours(e.target.value)} placeholder="e.g. 40" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="pq-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Hourly Rate ($)</label>
            <input id="pq-rate" type="number" min="0" step="1" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} placeholder="e.g. 75" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="pq-overhead" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Overhead / Markup (%)</label>
            <input id="pq-overhead" type="number" min="0" max="200" step="1" value={overhead} onChange={(e) => setOverhead(e.target.value)} placeholder="e.g. 20" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="pq-revisions" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Revisions Included</label>
            <input id="pq-revisions" type="number" min="0" max="20" step="1" value={revisions} onChange={(e) => setRevisions(e.target.value)} placeholder="e.g. 2" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="pq-revhours" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Hours per Revision</label>
            <input id="pq-revhours" type="number" min="0" step="0.5" value={hoursPerRevision} onChange={(e) => setHoursPerRevision(e.target.value)} placeholder="e.g. 4" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Base Cost</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.baseCost)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Revision Cost</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.revisionCost)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Overhead Amount</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.overheadAmount)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Quote</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.totalQuote)}</p>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2 pr-4 font-medium text-gray-700 dark:text-gray-300">Item</th>
                    <th className="py-2 pr-4 text-right font-medium text-gray-700 dark:text-gray-300">Hours</th>
                    <th className="py-2 pr-4 text-right font-medium text-gray-700 dark:text-gray-300">Rate</th>
                    <th className="py-2 text-right font-medium text-gray-700 dark:text-gray-300">Amount</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 dark:text-gray-300">
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 pr-4">Base project work</td>
                    <td className="py-2 pr-4 text-right">{estimatedHours}</td>
                    <td className="py-2 pr-4 text-right">${fmt(parseFloat(hourlyRate))}</td>
                    <td className="py-2 text-right">${fmt(results.baseCost)}</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 pr-4">Revisions ({revisions} x {hoursPerRevision || 0}h)</td>
                    <td className="py-2 pr-4 text-right">{results.totalRevisionHours}</td>
                    <td className="py-2 pr-4 text-right">${fmt(parseFloat(hourlyRate))}</td>
                    <td className="py-2 text-right">${fmt(results.revisionCost)}</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 pr-4">Overhead / Markup ({overhead}%)</td>
                    <td className="py-2 pr-4 text-right">-</td>
                    <td className="py-2 pr-4 text-right">-</td>
                    <td className="py-2 text-right">${fmt(results.overheadAmount)}</td>
                  </tr>
                  <tr className="font-semibold">
                    <td className="py-2 pr-4">Total</td>
                    <td className="py-2 pr-4 text-right">{results.totalHours}</td>
                    <td className="py-2 pr-4 text-right">-</td>
                    <td className="py-2 text-right">${fmt(results.totalQuote)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the estimated number of hours for the core project work.</li>
          <li>Set your hourly rate (use the Freelance Rate Calculator if unsure).</li>
          <li>Adjust the overhead/markup percentage to cover project management, communication, and profit margin (industry standard is 15-25%).</li>
          <li>Specify how many revision rounds are included and how many hours each revision typically takes.</li>
          <li>Review the breakdown table and total quote to present to your client.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Project Quote Estimator helps freelancers and agencies build transparent, professional quotes for client projects. Underestimating project scope is one of the most common freelancing mistakes -- studies show that software projects are underestimated by 30% on average (the &ldquo;planning fallacy&rdquo; documented by Kahneman and Tversky). Including explicit revision rounds and overhead markup ensures you account for the inevitable scope creep and administrative costs. A good rule of thumb is to estimate your hours, then multiply by 1.5 to create a buffer for unexpected complexity.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What should the overhead/markup percentage cover?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Overhead covers project management time, client communication, file organization, invoicing, and your profit margin beyond the hourly rate. Agencies typically use 50-100% markup, while solo freelancers often use 15-30%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many revisions should I include?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Industry standard for design work is 2-3 rounds. For development projects, 1-2 rounds of QA/revision is common. Clearly define what constitutes a &ldquo;revision&rdquo; in your contract to avoid scope creep.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I share this breakdown with the client?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Transparency builds trust. Many clients appreciate seeing the breakdown, though you might combine the overhead into the hourly rate when presenting. Always frame the quote in terms of value delivered, not just hours worked.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I handle projects that go over the estimated hours?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Include a clause in your contract for additional work beyond scope at your standard hourly rate. Track hours carefully and communicate proactively when you are approaching the estimate to avoid surprises.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between a quote and an estimate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A quote is a fixed price you commit to for a defined scope of work. An estimate is an approximation that can change. Fixed quotes carry more risk for the freelancer but give clients budget certainty. Specify which one you are providing in your proposal.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
