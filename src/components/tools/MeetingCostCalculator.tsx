"use client";

import { useState, useMemo } from "react";

interface Attendee {
  id: number;
  name: string;
  salary: string;
}

export default function MeetingCostCalculator() {
  const [mode, setMode] = useState<"average" | "individual">("average");
  const [attendeeCount, setAttendeeCount] = useState("5");
  const [avgSalary, setAvgSalary] = useState("");
  const [duration, setDuration] = useState("60");
  const [attendees, setAttendees] = useState<Attendee[]>([
    { id: 1, name: "Person 1", salary: "" },
  ]);
  const [nextId, setNextId] = useState(2);

  const addAttendee = () => {
    setAttendees((prev) => [...prev, { id: nextId, name: `Person ${nextId}`, salary: "" }]);
    setNextId((n) => n + 1);
  };

  const removeAttendee = (id: number) => {
    setAttendees((prev) => prev.filter((a) => a.id !== id));
  };

  const updateAttendee = (id: number, field: "name" | "salary", value: string) => {
    setAttendees((prev) => prev.map((a) => (a.id === id ? { ...a, [field]: value } : a)));
  };

  const results = useMemo(() => {
    const mins = parseFloat(duration);
    if (!mins || mins <= 0) return null;

    if (mode === "average") {
      const count = parseFloat(attendeeCount);
      const salary = parseFloat(avgSalary);
      if (!count || count <= 0 || !salary || salary <= 0) return null;

      const costPerMinutePerPerson = salary / 2080 / 60;
      const totalCost = costPerMinutePerPerson * mins * count;
      const costPerMinute = totalCost / mins;
      const costPerAttendee = totalCost / count;
      const coffees = Math.round(totalCost / 5);

      return { totalCost, costPerMinute, costPerAttendee, coffees, count };
    } else {
      const validAttendees = attendees.filter((a) => {
        const s = parseFloat(a.salary);
        return s && s > 0;
      });
      if (validAttendees.length === 0) return null;

      let totalCost = 0;
      for (const a of validAttendees) {
        const salary = parseFloat(a.salary);
        const costPerMinute = salary / 2080 / 60;
        totalCost += costPerMinute * mins;
      }
      const costPerMinute = totalCost / mins;
      const costPerAttendee = totalCost / validAttendees.length;
      const coffees = Math.round(totalCost / 5);

      return { totalCost, costPerMinute, costPerAttendee, coffees, count: validAttendees.length };
    }
  }, [mode, attendeeCount, avgSalary, duration, attendees]);

  const reset = () => {
    setMode("average");
    setAttendeeCount("5");
    setAvgSalary("");
    setDuration("60");
    setAttendees([{ id: 1, name: "Person 1", salary: "" }]);
    setNextId(2);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Meeting Cost Summary\n--------------------\nAttendees: ${results.count}\nDuration: ${duration} minutes\nTotal Cost: $${fmt(results.totalCost)}\nCost per Minute: $${fmt(results.costPerMinute)}\nCost per Attendee: $${fmt(results.costPerAttendee)}\nEquivalent to ${results.coffees} cups of coffee`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button onClick={() => setMode("average")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "average" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Average Salary</button>
          <button onClick={() => setMode("individual")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "individual" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Individual Attendees</button>
        </div>

        {mode === "average" ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="mc-count" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Attendees</label>
              <input id="mc-count" type="number" min="1" max="200" step="1" value={attendeeCount} onChange={(e) => setAttendeeCount(e.target.value)} placeholder="e.g. 5" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label htmlFor="mc-salary" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Avg Annual Salary ($)</label>
              <input id="mc-salary" type="number" min="0" step="1000" value={avgSalary} onChange={(e) => setAvgSalary(e.target.value)} placeholder="e.g. 85000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label htmlFor="mc-duration" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Duration (minutes)</label>
              <input id="mc-duration" type="number" min="1" max="600" step="5" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 60" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <label htmlFor="mc-duration2" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Duration (minutes)</label>
              <input id="mc-duration2" type="number" min="1" max="600" step="5" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 60" className="w-full max-w-xs rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div className="space-y-2">
              {attendees.map((a) => (
                <div key={a.id} className="flex gap-2">
                  <input type="text" value={a.name} onChange={(e) => updateAttendee(a.id, "name", e.target.value)} placeholder="Name" className="w-40 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                  <input type="number" min="0" step="1000" value={a.salary} onChange={(e) => updateAttendee(a.id, "salary", e.target.value)} placeholder="Annual salary" className="w-40 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                  {attendees.length > 1 && (
                    <button onClick={() => removeAttendee(a.id)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-500 hover:bg-red-50 hover:text-red-600 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-red-950 dark:hover:text-red-400" aria-label="Remove attendee">Remove</button>
                  )}
                </div>
              ))}
              <button onClick={addAttendee} className="rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:border-primary-400 hover:text-primary-600 dark:border-gray-600 dark:text-gray-400 dark:hover:border-primary-500 dark:hover:text-primary-400">+ Add Attendee</button>
            </div>
          </>
        )}

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Meeting Cost</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.totalCost)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Cost per Minute</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.costPerMinute)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Cost per Attendee</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.costPerAttendee)}</p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
              <p className="text-sm text-amber-800 dark:text-amber-300">
                This {duration}-minute meeting with {results.count} {results.count === 1 ? "person" : "people"} costs about as much as <strong>{results.coffees} cups of coffee</strong> ($5 each).
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Choose between entering an average salary for all attendees or adding each attendee individually with their own salary.</li>
          <li>Enter the number of people attending the meeting (or add them one by one in individual mode).</li>
          <li>Set the average annual salary of attendees. If unsure, $85,000 is a reasonable US professional average.</li>
          <li>Enter the meeting duration in minutes.</li>
          <li>Review the total cost, per-minute cost, and the fun coffee comparison to put the expense in perspective.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Meeting Cost Calculator reveals the hidden expense of meetings by converting attendees&#39; time into dollars. According to a 2023 study by Otter.ai and the University of North Carolina, the average professional spends 18 hours per week in meetings, and organizations waste approximately $25,000 per employee per year on unnecessary meetings. The calculation uses 2,080 annual work hours (40 hours x 52 weeks) as the standard denominator. Harvard Business Review found that a single weekly executive meeting at a large company can cost over $15 million per year when accounting for preparation time across the organization.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why calculate the cost of a meeting?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Visualizing the dollar cost encourages more intentional meeting culture. When a team sees that a 1-hour meeting with 10 people costs $400+, they are more likely to question whether the meeting is necessary, trim the attendee list, or shorten the duration.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this account for the full cost of the meeting?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculates the direct salary cost. The true cost is higher because it does not include: preparation time (typically 30-60 minutes per meeting), context-switching costs (it takes an average of 23 minutes to refocus after an interruption, per UC Irvine research), travel time, or opportunity cost of work not done.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the ideal meeting length?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Research suggests that attention declines significantly after 30-45 minutes. Many productive organizations default to 25-minute or 50-minute meetings instead of 30 or 60, giving attendees buffer time between meetings. Amazon famously caps most meetings at 60 minutes and limits attendance to the &quot;two-pizza rule&quot; (6-8 people).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many people should attend a meeting?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Research by Bain &amp; Company shows that decision-making quality declines with each attendee beyond 7. For every person above 7, decision effectiveness drops by approximately 10%. Consider whether some attendees could just receive meeting notes instead.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Where does the 2,080 hours figure come from?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The standard work year is calculated as 40 hours per week times 52 weeks = 2,080 hours. This is the baseline used by the US Bureau of Labor Statistics and most payroll systems to convert between annual salary and hourly rate, even though actual productive hours are typically lower after holidays, PTO, and breaks.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use base salary or total compensation?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">For a conservative estimate, use base salary. For a more accurate picture of the true cost to the company, use total compensation (salary + benefits + overhead), which is typically 1.25-1.4x the base salary. Use the Employee Cost Calculator to find the true cost.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
