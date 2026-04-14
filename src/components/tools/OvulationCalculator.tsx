"use client";

import { useState, useMemo } from "react";

export default function OvulationCalculator() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState("28");

  const results = useMemo(() => {
    if (!lastPeriod) return null;

    const lmp = new Date(lastPeriod + "T00:00:00");
    if (isNaN(lmp.getTime())) return null;

    const cycle = parseInt(cycleLength);
    if (!cycle || cycle < 21 || cycle > 45) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dayMs = 24 * 60 * 60 * 1000;

    // Ovulation = LMP + (cycle length - 14) days
    const ovulationDay = cycle - 14;
    const ovulationDate = new Date(lmp.getTime() + ovulationDay * dayMs);

    // Fertile window = 5 days before ovulation + ovulation day (6 days total)
    const fertileStart = new Date(ovulationDate.getTime() - 5 * dayMs);
    const fertileEnd = new Date(ovulationDate.getTime());

    // Next period date
    const nextPeriod = new Date(lmp.getTime() + cycle * dayMs);

    // Cycle day today
    const diffDays = Math.floor((today.getTime() - lmp.getTime()) / dayMs);
    const cycleDay = diffDays >= 0 && diffDays < cycle ? diffDays + 1 : null;

    // Is today in fertile window?
    const isFertile = today >= fertileStart && today <= fertileEnd;

    // Days until ovulation
    const daysUntilOvulation = Math.ceil((ovulationDate.getTime() - today.getTime()) / dayMs);

    // Days until next period
    const daysUntilPeriod = Math.ceil((nextPeriod.getTime() - today.getTime()) / dayMs);

    const formatDate = (d: Date) =>
      d.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

    // Next 3 cycles
    const futureCycles = Array.from({ length: 3 }, (_, i) => {
      const cycleLmp = new Date(lmp.getTime() + (i + 1) * cycle * dayMs);
      const cycleOvulation = new Date(cycleLmp.getTime() + ovulationDay * dayMs);
      const cycleFertileStart = new Date(cycleOvulation.getTime() - 5 * dayMs);
      return {
        period: formatDate(cycleLmp),
        ovulation: formatDate(cycleOvulation),
        fertileStart: formatDate(cycleFertileStart),
        fertileEnd: formatDate(cycleOvulation),
      };
    });

    return {
      ovulationDate: formatDate(ovulationDate),
      fertileStart: formatDate(fertileStart),
      fertileEnd: formatDate(fertileEnd),
      nextPeriod: formatDate(nextPeriod),
      cycleDay,
      isFertile,
      daysUntilOvulation,
      daysUntilPeriod,
      ovulationDay,
      futureCycles,
    };
  }, [lastPeriod, cycleLength]);

  const reset = () => {
    setLastPeriod("");
    setCycleLength("28");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Ovulation Estimate: ${results.ovulationDate}\nFertile Window: ${results.fertileStart} – ${results.fertileEnd}\nNext Period: ${results.nextPeriod}\nCycle Day: ${results.cycleDay ?? "N/A"}\nDays Until Ovulation: ${results.daysUntilOvulation}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Last Period */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">First Day of Last Period</label>
            <input
              type="date"
              value={lastPeriod}
              onChange={(e) => setLastPeriod(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Cycle Length */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Average Cycle Length (days)</label>
            <input
              type="number"
              inputMode="numeric"
              min="21"
              max="45"
              value={cycleLength}
              onChange={(e) => setCycleLength(e.target.value)}
              placeholder="28"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Typical range: 21-45 days (default: 28)</p>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Ovulation Date</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.ovulationDate}</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Day {results.ovulationDay} of your cycle
              </p>
            </div>

            {results.isFertile && (
              <div className="mb-4 rounded-lg border border-green-300 bg-green-50 p-3 text-center dark:border-green-800 dark:bg-green-950">
                <p className="text-sm font-medium text-green-700 dark:text-green-300">
                  You are currently in your estimated fertile window
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Fertile Window</p>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                  {results.fertileStart} &ndash; {results.fertileEnd}
                </p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Next Period</p>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{results.nextPeriod}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Cycle Day Today</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.cycleDay ?? "—"}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Days Until Ovulation</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.daysUntilOvulation}</p>
              </div>
            </div>

            {/* Future cycles */}
            <div className="mt-4">
              <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">Next 3 Cycles</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="py-2 text-left text-gray-600 dark:text-gray-400">Period Start</th>
                      <th className="py-2 text-left text-gray-600 dark:text-gray-400">Fertile Window</th>
                      <th className="py-2 text-left text-gray-600 dark:text-gray-400">Ovulation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.futureCycles.map((c, i) => (
                      <tr key={i} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 text-gray-700 dark:text-gray-300">{c.period}</td>
                        <td className="py-2 text-gray-700 dark:text-gray-300">{c.fertileStart} &ndash; {c.fertileEnd}</td>
                        <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{c.ovulation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
          <li>Enter the first day of your most recent menstrual period using the date picker.</li>
          <li>Enter your average cycle length in days (the number of days from the start of one period to the start of the next). The default is 28 days.</li>
          <li>View your estimated ovulation date, fertile window, next expected period, and current cycle day.</li>
          <li>Check the future cycles table for projected dates over the next three months.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator estimates ovulation by subtracting 14 days from the expected next period date: Ovulation Day = Cycle Length &minus; 14. This is based on the fact that the luteal phase (from ovulation to the next period) is relatively consistent at approximately 14 days for most women.
          </p>
          <p>
            The fertile window spans approximately 6 days: the 5 days before ovulation plus the day of ovulation itself. Sperm can survive in the reproductive tract for up to 5 days, while the egg is viable for about 12-24 hours after release. The highest probability of conception is on the day before and the day of ovulation.
          </p>
          <p>
            This method assumes regular cycles and a consistent 14-day luteal phase. Actual ovulation timing can vary between cycles and between individuals. Factors like stress, illness, travel, and hormonal changes can shift ovulation significantly within any given cycle.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is this ovulation estimate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Calendar-based ovulation estimation is approximate. Studies show that ovulation can occur several days earlier or later than predicted, even in women with regular cycles. For more accurate tracking, consider combining this with basal body temperature monitoring, cervical mucus observation, or ovulation predictor kits (OPKs).
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this calculator for birth control?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              This calculator should not be used as a sole method of contraception. Calendar-based methods have a typical-use failure rate of about 12-24% per year. Ovulation can shift unpredictably due to stress, illness, and other factors. Reliable contraception requires more precise methods.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if my cycles are irregular?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              If your cycle length varies by more than 7 days from month to month, calendar-based predictions become less reliable. Irregular cycles may indicate conditions like PCOS or thyroid disorders. Consult a healthcare provider for evaluation and consider using ovulation predictor kits for more accurate timing.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is the luteal phase assumed to be 14 days?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The luteal phase (from ovulation to the next period) is the most consistent part of the menstrual cycle, typically lasting 12-16 days with an average of 14. Unlike the follicular phase, which varies with cycle length, the luteal phase length is relatively stable for each individual. However, it can differ between women.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">When is the best time to conceive?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The highest probability of conception occurs with intercourse on the day before ovulation and the day of ovulation itself. The fertile window begins about 5 days before ovulation because sperm can survive that long in the reproductive tract. Having intercourse every 1-2 days during the fertile window maximizes chances.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides estimates based on average cycle patterns and should not be used as a method of contraception or as a substitute for medical fertility advice. Ovulation timing varies between individuals and cycles. Consult a healthcare provider for fertility planning, contraception, or if you have concerns about your menstrual cycle.
      </div>
    </div>
  );
}
