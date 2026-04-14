"use client";

import { useState, useMemo } from "react";

export default function DueDateCalculator() {
  const [lmpDate, setLmpDate] = useState("");

  const results = useMemo(() => {
    if (!lmpDate) return null;

    const lmp = new Date(lmpDate + "T00:00:00");
    if (isNaN(lmp.getTime())) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Naegele's Rule: LMP + 280 days
    const dueDate = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);

    // Conception estimate: LMP + 14 days
    const conceptionDate = new Date(lmp.getTime() + 14 * 24 * 60 * 60 * 1000);

    // Gestational age
    const diffMs = today.getTime() - lmp.getTime();
    const totalDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
    const gestWeeks = Math.floor(totalDays / 7);
    const gestDays = totalDays % 7;

    // Days remaining
    const remainMs = dueDate.getTime() - today.getTime();
    const daysRemaining = Math.ceil(remainMs / (24 * 60 * 60 * 1000));

    // Trimester
    let trimester: string;
    if (totalDays < 0) {
      trimester = "Not yet started";
    } else if (gestWeeks < 13) {
      trimester = "First Trimester (Weeks 1-12)";
    } else if (gestWeeks < 27) {
      trimester = "Second Trimester (Weeks 13-26)";
    } else if (gestWeeks <= 42) {
      trimester = "Third Trimester (Weeks 27-40)";
    } else {
      trimester = "Past due date";
    }

    // Progress percentage
    const progress = Math.min(100, Math.max(0, (totalDays / 280) * 100));

    const formatDate = (d: Date) =>
      d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

    return {
      dueDate: formatDate(dueDate),
      dueDateRaw: dueDate,
      conceptionDate: formatDate(conceptionDate),
      gestWeeks,
      gestDays,
      totalDays,
      daysRemaining,
      trimester,
      progress: progress.toFixed(1),
    };
  }, [lmpDate]);

  const reset = () => {
    setLmpDate("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Estimated Due Date: ${results.dueDate}\nGestational Age: ${results.gestWeeks} weeks, ${results.gestDays} days\nTrimester: ${results.trimester}\nConception Estimate: ${results.conceptionDate}\nDays Remaining: ${results.daysRemaining}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="max-w-sm">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            First Day of Last Menstrual Period (LMP)
          </label>
          <input
            type="date"
            value={lmpDate}
            onChange={(e) => setLmpDate(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Due Date</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.dueDate}</p>
            </div>

            {/* Progress bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                <span>Week 0</span>
                <span>Week 40</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full dark:bg-gray-700">
                <div
                  className="h-3 bg-primary-600 rounded-full transition-all dark:bg-primary-400"
                  style={{ width: `${results.progress}%` }}
                />
              </div>
              <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                {results.progress}% complete
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Gestational Age</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {results.gestWeeks}w {results.gestDays}d
                </p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Days Remaining</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.daysRemaining}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Trimester</p>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{results.trimester}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Conception Estimate</p>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{results.conceptionDate}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Days Pregnant</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.totalDays}</p>
              </div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {results && (
            <button onClick={copyResult} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              Copy Result
            </button>
          )}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the first day of your last menstrual period (LMP) using the date picker.</li>
          <li>Your estimated due date is calculated instantly using Naegele&apos;s Rule.</li>
          <li>View your current gestational age in weeks and days, your trimester, and an estimated conception date.</li>
          <li>The progress bar shows how far along you are in the 40-week pregnancy timeline.</li>
          <li>Click Copy Result to save all the details to your clipboard.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator uses Naegele&apos;s Rule, the standard method used by healthcare providers to estimate a due date. The formula adds 280 days (40 weeks) to the first day of the last menstrual period (LMP): Due Date = LMP + 280 days.
          </p>
          <p>
            Conception is estimated to occur approximately 14 days after the LMP, around the time of ovulation in a typical 28-day cycle. The gestational age is calculated as the number of days from the LMP to today, expressed in weeks and days.
          </p>
          <p>
            Pregnancy is divided into three trimesters: the first trimester spans weeks 1 through 12, the second covers weeks 13 through 26, and the third trimester runs from week 27 until delivery at approximately week 40. Only about 5% of babies are born on their exact due date.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is Naegele&apos;s Rule?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Naegele&apos;s Rule assumes a 28-day menstrual cycle with ovulation on day 14. It provides a reasonable estimate, but only about 5% of babies are born on the exact due date. Most births occur within two weeks before or after the estimated date.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if my cycle is longer or shorter than 28 days?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              If your cycle is consistently longer or shorter than 28 days, the due date may shift accordingly. For example, a 35-day cycle means ovulation likely occurs around day 21 rather than day 14, pushing the due date about one week later. Ultrasound dating in the first trimester is more accurate for irregular cycles.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">When is an ultrasound more accurate than LMP dating?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              A first-trimester ultrasound (weeks 8-13) is the most accurate method for dating a pregnancy, with a margin of error of about 5-7 days. If the ultrasound date differs from the LMP date by more than 7 days, healthcare providers typically adjust the due date.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does &quot;gestational age&quot; mean?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Gestational age is measured from the first day of the last menstrual period, not from the date of conception. This means gestational age is about two weeks ahead of the actual embryonic age. A baby at 40 weeks gestational age has actually been developing for approximately 38 weeks since conception.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is considered full-term pregnancy?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              A pregnancy is considered early term at 37-38 weeks, full term at 39-40 weeks, late term at 41 weeks, and post-term at 42 weeks or beyond. The American College of Obstetricians and Gynecologists recommends against elective delivery before 39 weeks unless medically indicated.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides an estimate based on Naegele&apos;s Rule and is for informational purposes only. Actual due dates may vary based on cycle length, conception timing, and individual factors. Always consult your healthcare provider for accurate pregnancy dating and prenatal care.
      </div>
    </div>
  );
}
