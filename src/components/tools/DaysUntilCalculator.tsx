"use client";

import { useState, useMemo, useEffect } from "react";

const QUICK_DATES = [
  { label: "New Year", month: 0, day: 1 },
  { label: "Valentine's Day", month: 1, day: 14 },
  { label: "July 4th", month: 6, day: 4 },
  { label: "Halloween", month: 9, day: 31 },
  { label: "Christmas", month: 11, day: 25 },
];

export default function DaysUntilCalculator() {
  const [targetDate, setTargetDate] = useState("");
  const [now, setNow] = useState(new Date());

  // Real-time seconds update
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const setQuickDate = (month: number, day: number) => {
    const today = new Date();
    let year = today.getFullYear();
    const target = new Date(year, month, day);
    if (target <= today) {
      year++;
    }
    const d = new Date(year, month, day);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    setTargetDate(`${yyyy}-${mm}-${dd}`);
  };

  const results = useMemo(() => {
    if (!targetDate) return null;
    const target = new Date(targetDate + "T00:00:00");
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (target < today) return null;

    const diffMs = target.getTime() - today.getTime();
    const totalDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;

    // Months + days (calendar)
    let months = (target.getFullYear() - today.getFullYear()) * 12 + (target.getMonth() - today.getMonth());
    let days = target.getDate() - today.getDate();
    if (days < 0) {
      months--;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    // Time remaining
    const targetMidnight = new Date(targetDate + "T00:00:00");
    const totalSecondsLeft = Math.max(0, Math.floor((targetMidnight.getTime() - now.getTime()) / 1000));
    const hours = Math.floor(totalSecondsLeft / 3600);
    const minutes = Math.floor((totalSecondsLeft % 3600) / 60);
    const seconds = totalSecondsLeft % 60;

    // Year progress bar
    const yearStart = new Date(now.getFullYear(), 0, 1);
    const yearEnd = new Date(now.getFullYear() + 1, 0, 1);
    const yearProgress = ((now.getTime() - yearStart.getTime()) / (yearEnd.getTime() - yearStart.getTime())) * 100;

    return { totalDays, weeks, remainingDays, months, days, hours, minutes, seconds, yearProgress };
  }, [targetDate, now]);

  const reset = () => setTargetDate("");

  const copyResult = () => {
    if (!results) return;
    const text = `Days until target: ${results.totalDays}\nWeeks: ${results.weeks} weeks, ${results.remainingDays} days\nMonths: ${results.months} months, ${results.days} days\nTime: ${results.hours}h ${results.minutes}m ${results.seconds}s`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Calculator Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div>
          <label htmlFor="duc-target" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Target Date</label>
          <input
            id="duc-target"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* Quick buttons */}
        <div className="mt-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Quick Select</label>
          <div className="flex flex-wrap gap-2">
            {QUICK_DATES.map((qd) => (
              <button
                key={qd.label}
                onClick={() => setQuickDate(qd.month, qd.day)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                {qd.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Countdown</h2>
          <div className="mb-4 text-center">
            <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.totalDays} days remaining</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Weeks + Days</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.weeks}w {results.remainingDays}d</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Months + Days</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.months}m {results.days}d</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Live Countdown</p>
              <p className="text-xl font-bold tabular-nums text-primary-600 dark:text-primary-400">
                {String(results.hours).padStart(2, "0")}:{String(results.minutes).padStart(2, "0")}:{String(results.seconds).padStart(2, "0")}
              </p>
            </div>
          </div>

          {/* Year Progress Bar */}
          <div className="mt-6">
            <div className="mb-1 flex justify-between text-sm text-gray-500 dark:text-gray-400">
              <span>Year Progress</span>
              <span>{results.yearProgress.toFixed(1)}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className="h-full rounded-full bg-primary-600 transition-all dark:bg-primary-500"
                style={{ width: `${results.yearProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter a future target date using the date picker, or click a quick-select button for popular dates.</li>
            <li>View the countdown in multiple formats: total days, weeks, and months.</li>
            <li>Watch the live countdown timer update every second with hours, minutes, and seconds remaining.</li>
            <li>The year progress bar shows how much of the current year has elapsed.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The days until calculator provides a real-time countdown to any future date, updating every second. It includes quick-select buttons for major holidays observed in the United States, such as New Year&apos;s Day (January 1), Valentine&apos;s Day (February 14), Independence Day (July 4), Halloween (October 31), and Christmas (December 25). The year progress bar gives a visual sense of where you stand in the current calendar year. All calculations are performed locally in your browser.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Does the live countdown account for time zones?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes, the countdown uses your local system clock and time zone. It counts down to midnight (00:00) of the target date in your local time.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens when the quick-select holiday has already passed this year?</h3>
              <p className="text-gray-700 dark:text-gray-300">If the selected holiday has already passed for the current year, the calculator automatically sets the target to the same date next year.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does the year progress bar sometimes show over 100%?</h3>
              <p className="text-gray-700 dark:text-gray-300">It should not. The progress bar represents the percentage of the current year that has elapsed, and is capped between 0% and 100% within the calendar year.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I count down to a past date?</h3>
              <p className="text-gray-700 dark:text-gray-300">No, the calculator is designed for future dates only. For past date calculations, use the Days Between Dates tool instead.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is the seconds countdown?</h3>
              <p className="text-gray-700 dark:text-gray-300">The timer updates every second using your system clock. It is accurate to within one second of your device&apos;s local time. JavaScript setInterval may drift slightly over very long periods but re-syncs with the current time each tick.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
