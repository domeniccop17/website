"use client";

import { useState, useMemo } from "react";

export default function DaysBetweenDates() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const swapDates = () => {
    setStartDate(endDate);
    setEndDate(startDate);
  };

  const results = useMemo(() => {
    if (!startDate || !endDate) return null;
    let start = new Date(startDate + "T00:00:00");
    let end = new Date(endDate + "T00:00:00");

    const isSwapped = start > end;
    if (isSwapped) {
      [start, end] = [end, start];
    }

    // Total days
    const totalDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    // Weeks + remaining days
    const weeks = Math.floor(totalDays / 7);
    const remainingDaysFromWeeks = totalDays % 7;

    // Months + remaining days (calendar-based)
    let yearsDiff = end.getFullYear() - start.getFullYear();
    let monthsDiff = end.getMonth() - start.getMonth();
    let daysDiff = end.getDate() - start.getDate();

    if (daysDiff < 0) {
      monthsDiff--;
      const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
      daysDiff += prevMonth.getDate();
    }
    if (monthsDiff < 0) {
      yearsDiff--;
      monthsDiff += 12;
    }

    const totalMonths = yearsDiff * 12 + monthsDiff;

    // Business days (exclude Sat=6, Sun=0)
    let businessDays = 0;
    const current = new Date(start);
    while (current < end) {
      const day = current.getDay();
      if (day !== 0 && day !== 6) {
        businessDays++;
      }
      current.setDate(current.getDate() + 1);
    }

    return {
      totalDays,
      weeks,
      remainingDaysFromWeeks,
      years: yearsDiff,
      months: monthsDiff,
      days: daysDiff,
      totalMonths,
      businessDays,
      isSwapped,
    };
  }, [startDate, endDate]);

  const reset = () => {
    setStartDate("");
    setEndDate("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Total days: ${results.totalDays}\nWeeks: ${results.weeks} weeks, ${results.remainingDaysFromWeeks} days\nMonths: ${results.totalMonths} months, ${results.days} days\nYears: ${results.years} years, ${results.months} months, ${results.days} days\nBusiness days: ${results.businessDays}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Calculator Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dbd-start" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Start Date</label>
            <input
              id="dbd-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="dbd-end" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
            <input
              id="dbd-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={swapDates} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Swap Dates</button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Results</h2>
          {results.isSwapped && (
            <p className="mb-3 text-sm text-amber-600 dark:text-amber-400">Note: Start date is after end date. Results show the absolute difference.</p>
          )}
          <div className="mb-4 text-center">
            <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.totalDays.toLocaleString()} days</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Weeks + Days</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.weeks}w {results.remainingDaysFromWeeks}d</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Months + Days</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.totalMonths}m {results.days}d</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Years + Months + Days</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.years}y {results.months}m {results.days}d</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Business Days</p>
              <p className="text-xl font-bold text-primary-600 dark:text-primary-400">{results.businessDays.toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select a start date using the first date picker.</li>
            <li>Select an end date using the second date picker.</li>
            <li>The calculator instantly shows total days, weeks, months, and years between the two dates.</li>
            <li>Business days (excluding weekends) are also calculated automatically.</li>
            <li>Use the Swap Dates button to reverse the start and end dates.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The days between dates calculator provides multiple representations of the duration between any two dates. Business day calculations exclude Saturdays and Sundays, which is the standard used in most countries for work-week counting. The calendar-based month and year breakdowns handle varying month lengths (28-31 days) correctly, unlike simple division-based approaches. This tool is commonly used for project planning, contract duration calculations, and determining deadlines.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Does the business days count exclude holidays?</h3>
              <p className="text-gray-700 dark:text-gray-300">No, the business day calculation only excludes Saturdays and Sundays. Public holidays vary by country and region, so they are not excluded. For precise business day counts with holidays, subtract your applicable holidays manually.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens if I enter the end date before the start date?</h3>
              <p className="text-gray-700 dark:text-gray-300">The calculator will show the absolute difference and display a note indicating the dates were reversed. You can also use the Swap Dates button to switch them.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How are months counted?</h3>
              <p className="text-gray-700 dark:text-gray-300">Months are counted using calendar months, not a fixed 30-day period. For example, January 15 to February 15 is exactly 1 month regardless of whether February has 28 or 29 days.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the start date or end date included in the count?</h3>
              <p className="text-gray-700 dark:text-gray-300">The calculator counts the number of days between the two dates, excluding the start date and including the end date. For example, January 1 to January 2 is 1 day.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I calculate very long durations?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes, the calculator works for any range supported by JavaScript Date objects, which covers dates from approximately 271,821 BCE to 275,760 CE.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
