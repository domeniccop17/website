"use client";

import { useState, useMemo } from "react";

export default function HourlyToAnnualSalary() {
  const [hourlyRate, setHourlyRate] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  const results = useMemo(() => {
    const rate = parseFloat(hourlyRate);
    const hpw = parseFloat(hoursPerWeek);
    const wpy = parseFloat(weeksPerYear);

    if (!rate || rate <= 0 || !hpw || hpw <= 0 || !wpy || wpy <= 0) return null;

    const annual = rate * hpw * wpy;
    const monthly = annual / 12;
    const semiMonthly = annual / 24;
    const biWeekly = rate * hpw * 2;
    const weekly = rate * hpw;
    const daily = rate * (hpw / 5);

    return { hourly: rate, daily, weekly, biWeekly, semiMonthly, monthly, annual };
  }, [hourlyRate, hoursPerWeek, weeksPerYear]);

  const reset = () => {
    setHourlyRate("");
    setHoursPerWeek("40");
    setWeeksPerYear("52");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Hourly: $${fmt(results.hourly)}\nDaily: $${fmt(results.daily)}\nWeekly: $${fmt(results.weekly)}\nBi-Weekly: $${fmt(results.biWeekly)}\nSemi-Monthly: $${fmt(results.semiMonthly)}\nMonthly: $${fmt(results.monthly)}\nAnnual: $${fmt(results.annual)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="hourly-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Hourly Rate ($)</label>
            <input id="hourly-rate" type="number" min="0" step="0.01" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} placeholder="e.g. 25.00" aria-label="Hourly rate in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="hours-per-week" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Hours per Week</label>
            <input id="hours-per-week" type="number" min="1" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} placeholder="40" aria-label="Hours worked per week" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="weeks-per-year" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weeks per Year</label>
            <input id="weeks-per-year" type="number" min="1" max="52" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} placeholder="52" aria-label="Weeks worked per year" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">Annual Salary</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.annual)}</p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Hourly", value: results.hourly },
                { label: "Daily (8h)", value: results.daily },
                { label: "Weekly", value: results.weekly },
                { label: "Bi-Weekly", value: results.biWeekly },
                { label: "Semi-Monthly", value: results.semiMonthly },
                { label: "Monthly", value: results.monthly },
              ].map((item) => (
                <div key={item.label} className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">${fmt(item.value)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your hourly wage in the Hourly Rate field.</li>
          <li>Adjust the hours per week if you work more or fewer than 40 hours.</li>
          <li>Change weeks per year if you take unpaid time off (e.g., 50 weeks for 2 weeks unpaid vacation).</li>
          <li>View your salary broken down across all common pay periods instantly.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This calculator converts an hourly wage into equivalent salary figures for every common pay period. Annual salary is computed as Hourly Rate times Hours per Week times Weeks per Year. Monthly income divides the annual figure by 12, semi-monthly by 24, bi-weekly multiplies the weekly pay by 2, and daily divides the weekly pay by 5 working days. These are gross figures before taxes and deductions.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between bi-weekly and semi-monthly?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Bi-weekly means every two weeks (26 pay periods per year), while semi-monthly means twice a month on fixed dates such as the 1st and 15th (24 pay periods per year). The semi-monthly paycheck is slightly larger because there are fewer of them.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this include overtime pay?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. This calculator assumes all hours are paid at the regular hourly rate. Use a dedicated overtime pay calculator to factor in time-and-a-half or double-time hours.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why use 52 weeks per year?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A standard year has 52.143 weeks. Using 52 is the convention for salary calculations. If you receive paid vacation, keep it at 52. If you have unpaid time off, reduce the number accordingly.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are taxes deducted from these figures?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. All figures shown are gross (before tax). Your take-home pay will be lower after federal, state, and local income taxes, plus Social Security and Medicare (FICA) withholdings.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is the daily rate calculated?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The daily rate equals your weekly pay divided by 5 working days. For a standard 40-hour week, this means 8 hours multiplied by your hourly rate.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
