"use client";

import { useState, useMemo } from "react";

type Direction = "salary-to-hourly" | "hourly-to-salary";

export default function SalaryToHourly() {
  const [amount, setAmount] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [direction, setDirection] = useState<Direction>("salary-to-hourly");

  const results = useMemo(() => {
    const val = parseFloat(amount);
    const hpw = parseFloat(hoursPerWeek) || 40;
    const wpy = parseFloat(weeksPerYear) || 52;
    if (!val || val <= 0 || hpw <= 0 || wpy <= 0) return null;

    let annual: number;
    if (direction === "salary-to-hourly") {
      annual = val;
    } else {
      annual = val * hpw * wpy;
    }

    const hourly = annual / (hpw * wpy);
    const daily = hourly * (hpw / 5);
    const weekly = hourly * hpw;
    const biweekly = weekly * 2;
    const monthly = annual / 12;

    return {
      hourly: hourly.toFixed(2),
      daily: daily.toFixed(2),
      weekly: weekly.toFixed(2),
      biweekly: biweekly.toFixed(2),
      monthly: monthly.toFixed(2),
      annual: annual.toFixed(2),
    };
  }, [amount, hoursPerWeek, weeksPerYear, direction]);

  const reset = () => {
    setAmount("");
    setHoursPerWeek("40");
    setWeeksPerYear("52");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Hourly: $${fmt(results.hourly)}\nDaily: $${fmt(results.daily)}\nWeekly: $${fmt(results.weekly)}\nBi-Weekly: $${fmt(results.biweekly)}\nMonthly: $${fmt(results.monthly)}\nAnnual: $${fmt(results.annual)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: string) =>
    parseFloat(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Direction Toggle */}
        <div className="mb-4 flex rounded-lg border border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setDirection("salary-to-hourly")}
            className={`flex-1 rounded-l-lg px-4 py-2.5 text-sm font-medium transition-colors ${direction === "salary-to-hourly" ? "bg-primary-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Salary to Hourly
          </button>
          <button
            onClick={() => setDirection("hourly-to-salary")}
            className={`flex-1 rounded-r-lg px-4 py-2.5 text-sm font-medium transition-colors ${direction === "hourly-to-salary" ? "bg-primary-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Hourly to Salary
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sth-amount" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              {direction === "salary-to-hourly" ? "Annual Salary ($)" : "Hourly Rate ($)"}
            </label>
            <input id="sth-amount" type="number" min="0" step="0.01" aria-label={direction === "salary-to-hourly" ? "Annual salary in dollars" : "Hourly rate in dollars"} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={direction === "salary-to-hourly" ? "75000" : "36"} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="sth-hours" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Hours Per Week</label>
            <input id="sth-hours" type="number" min="1" max="168" aria-label="Hours worked per week" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="sth-weeks" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weeks Per Year</label>
            <input id="sth-weeks" type="number" min="1" max="52" aria-label="Weeks worked per year" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Hourly</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.hourly)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Daily</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.daily)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Weekly</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.weekly)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Bi-Weekly</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.biweekly)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Monthly</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.monthly)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Annual</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.annual)}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Choose your conversion direction: Salary to Hourly or Hourly to Salary.</li>
          <li>Enter your annual salary or hourly rate.</li>
          <li>Adjust hours per week (default 40) and weeks per year (default 52) if needed.</li>
          <li>View all equivalent rates instantly: hourly, daily, weekly, bi-weekly, monthly, and annual.</li>
          <li>Use the Copy Result button to save all calculated rates.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This salary converter uses the standard formula: Hourly Rate = Annual Salary / (Hours per Week x Weeks per Year). The default assumes a 40-hour work week and 52 weeks per year (2,080 working hours annually). If you receive paid time off, keep weeks at 52 since you&apos;re still paid for those weeks. If you are a contractor without paid leave, reduce the weeks to reflect your actual working weeks (e.g., 48-50). The daily rate assumes a 5-day work week.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I calculate my hourly rate from salary?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Divide your annual salary by the total number of working hours in a year. For a standard full-time job, that is 2,080 hours (40 hours/week x 52 weeks). For example, a $75,000 salary equals $36.06/hour.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I include vacation weeks?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">If you receive paid vacation, keep weeks per year at 52 because your salary covers those weeks. If you are self-employed or a contractor without paid leave, subtract your vacation weeks (e.g., use 48 or 50 weeks).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for taxes?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No, all figures shown are gross (before tax). Your take-home pay will be lower after federal, state, and local taxes, plus deductions for Social Security, Medicare, health insurance, and retirement contributions.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is bi-weekly pay calculated?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Bi-weekly pay is your weekly rate multiplied by 2. There are 26 bi-weekly pay periods in a year. Note that bi-weekly is different from semi-monthly (which is 24 pay periods per year, paid on specific dates like the 1st and 15th).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if I work overtime?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator uses a flat rate across all hours. Under the Fair Labor Standards Act (FLSA), non-exempt employees must receive 1.5x their regular rate for hours worked over 40 per week. Adjust the hours per week field to see the impact on your effective rate.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
