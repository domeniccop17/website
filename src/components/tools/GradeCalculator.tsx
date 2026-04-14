"use client";

import { useState, useMemo } from "react";

export default function GradeCalculator() {
  const [currentGrade, setCurrentGrade] = useState("");
  const [completedWeight, setCompletedWeight] = useState("");
  const [targetGrade, setTargetGrade] = useState("");
  const [finalWeight, setFinalWeight] = useState("");

  const result = useMemo(() => {
    const current = parseFloat(currentGrade);
    const cWeight = parseFloat(completedWeight) / 100;
    const target = parseFloat(targetGrade);
    const fWeight = parseFloat(finalWeight) / 100;
    if (isNaN(current) || isNaN(cWeight) || isNaN(target) || isNaN(fWeight)) return null;
    if (fWeight === 0) return null;

    const needed = (target - current * cWeight) / fWeight;

    const whatIf = [60, 70, 80, 90, 100].map((score) => {
      const courseGrade = current * cWeight + score * fWeight;
      return { score, courseGrade: courseGrade.toFixed(2) };
    });

    return {
      needed: needed.toFixed(2),
      achievable: needed <= 100,
      impossible: needed > 100,
      whatIf,
    };
  }, [currentGrade, completedWeight, targetGrade, finalWeight]);

  const reset = () => {
    setCurrentGrade("");
    setCompletedWeight("");
    setTargetGrade("");
    setFinalWeight("");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(`You need ${result.needed}% on your final exam.`);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Current Grade (%)</label>
            <input type="number" min="0" max="100" value={currentGrade} onChange={(e) => setCurrentGrade(e.target.value)} placeholder="85" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weight of Completed Work (%)</label>
            <input type="number" min="0" max="100" value={completedWeight} onChange={(e) => setCompletedWeight(e.target.value)} placeholder="70" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Target Final Grade (%)</label>
            <input type="number" min="0" max="100" value={targetGrade} onChange={(e) => setTargetGrade(e.target.value)} placeholder="90" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weight of Final Exam (%)</label>
            <input type="number" min="0" max="100" value={finalWeight} onChange={(e) => setFinalWeight(e.target.value)} placeholder="30" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Grade Needed on Final Exam</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.needed}%</p>
          {result.impossible && (
            <p className="mt-2 text-sm font-medium text-red-600 dark:text-red-400">
              This is above 100% and not achievable without extra credit.
            </p>
          )}
          {result.achievable && parseFloat(result.needed) <= 0 && (
            <p className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
              You have already achieved your target grade regardless of the final exam score.
            </p>
          )}

          {/* What-if Table */}
          <div className="mt-6">
            <h3 className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">What-If Scenarios</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Final Exam Score</th>
                    <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Course Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {result.whatIf.map((row) => (
                    <tr key={row.score}>
                      <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.score}%</td>
                      <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.courseGrade}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter your current grade as a percentage (e.g., 85%).</li>
            <li>Enter the weight of all completed work (e.g., 70% if the final is worth 30%).</li>
            <li>Enter your target overall course grade (e.g., 90%).</li>
            <li>Enter the weight of the final exam (e.g., 30%).</li>
            <li>The calculator shows what score you need on the final, plus what-if scenarios.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This calculator uses the weighted average formula: Final Course Grade = (Current Grade &times; Completed Weight) + (Final Exam Score &times; Final Weight). Solving for the needed final exam score gives: Needed = (Target &minus; Current &times; Completed Weight) / Final Weight.</p>
          <p>The weights should add up to 100% (or 1.0). For example, if your completed coursework is worth 70% of your grade, the final exam should be worth 30%.</p>
          <p>If the needed score exceeds 100%, it means your target grade is mathematically impossible without extra credit opportunities. The what-if table helps you see possible outcomes for different final exam scores.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if I need more than 100% on the final?</h3>
            <p className="text-gray-700 dark:text-gray-300">This means your target grade is not achievable with a perfect score on the final exam alone. You may need to adjust your target or seek extra credit opportunities.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should the weights add up to 100%?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes. The completed work weight plus the final exam weight should total 100%. For example, 70% completed work + 30% final exam = 100%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I find the weight of my final exam?</h3>
            <p className="text-gray-700 dark:text-gray-300">Check your course syllabus. It typically lists the grading breakdown showing the percentage each component (homework, midterms, final) contributes to your overall grade.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if I have multiple remaining assignments, not just a final?</h3>
            <p className="text-gray-700 dark:text-gray-300">Add up the weights of all remaining assignments for the &ldquo;Weight of Final Exam&rdquo; field. The result will show the average score needed across all remaining work.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
