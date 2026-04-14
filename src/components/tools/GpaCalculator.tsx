"use client";

import { useState, useMemo } from "react";

const GRADE_MAP: Record<string, number> = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0, "D-": 0.7,
  "F": 0.0,
};

const GRADE_OPTIONS = Object.keys(GRADE_MAP);

interface CourseRow {
  id: number;
  name: string;
  grade: string;
  credits: string;
}

export default function GpaCalculator() {
  const [courses, setCourses] = useState<CourseRow[]>([
    { id: 1, name: "", grade: "A", credits: "3" },
    { id: 2, name: "", grade: "A", credits: "3" },
    { id: 3, name: "", grade: "A", credits: "3" },
  ]);
  const [nextId, setNextId] = useState(4);

  const addCourse = () => {
    setCourses([...courses, { id: nextId, name: "", grade: "A", credits: "3" }]);
    setNextId(nextId + 1);
  };

  const removeCourse = (id: number) => {
    if (courses.length <= 1) return;
    setCourses(courses.filter((c) => c.id !== id));
  };

  const updateCourse = (id: number, field: keyof CourseRow, value: string) => {
    setCourses(courses.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const result = useMemo(() => {
    const validCourses = courses.filter((c) => {
      const cr = parseFloat(c.credits);
      return !isNaN(cr) && cr > 0 && c.grade in GRADE_MAP;
    });
    if (validCourses.length === 0) return null;

    const totalQualityPoints = validCourses.reduce((sum, c) => sum + GRADE_MAP[c.grade] * parseFloat(c.credits), 0);
    const totalCredits = validCourses.reduce((sum, c) => sum + parseFloat(c.credits), 0);
    const gpa = totalCredits > 0 ? totalQualityPoints / totalCredits : 0;

    const honors = gpa >= 3.9 ? "Summa Cum Laude" : gpa >= 3.7 ? "Magna Cum Laude" : gpa >= 3.5 ? "Cum Laude" : null;

    return { gpa, totalCredits, totalQualityPoints, honors, validCourses };
  }, [courses]);

  const reset = () => {
    setCourses([
      { id: 1, name: "", grade: "A", credits: "3" },
      { id: 2, name: "", grade: "A", credits: "3" },
      { id: 3, name: "", grade: "A", credits: "3" },
    ]);
    setNextId(4);
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(`GPA: ${result.gpa.toFixed(2)} | Credits: ${result.totalCredits}${result.honors ? ` | ${result.honors}` : ""}`);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="space-y-3">
          {courses.map((c) => (
            <div key={c.id} className="flex flex-wrap items-end gap-2">
              <div className="flex-1 min-w-[120px]">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Course Name</label>
                <input type="text" value={c.name} onChange={(e) => updateCourse(c.id, "name", e.target.value)} placeholder="e.g. Math 101" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
              </div>
              <div className="w-24">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Grade</label>
                <select value={c.grade} onChange={(e) => updateCourse(c.id, "grade", e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>{g} ({GRADE_MAP[g].toFixed(1)})</option>
                  ))}
                </select>
              </div>
              <div className="w-24">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Credits</label>
                <input type="number" min="0.5" step="0.5" value={c.credits} onChange={(e) => updateCourse(c.id, "credits", e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
              </div>
              <button onClick={() => removeCourse(c.id)} className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-gray-600 dark:text-red-400 dark:hover:bg-gray-800" aria-label="Remove course">&times;</button>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={addCourse} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Add Course</button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Your GPA</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.gpa.toFixed(2)}</p>
          {result.honors && (
            <p className="mt-1 text-lg font-semibold text-yellow-600 dark:text-yellow-400">{result.honors}</p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 dark:text-gray-400">Total Credits</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.totalCredits}</p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Quality Points</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.totalQualityPoints.toFixed(1)}</p>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Course</th>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Grade</th>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Credits</th>
                  <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Points</th>
                </tr>
              </thead>
              <tbody>
                {result.validCourses.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.name || "Unnamed"}</td>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.grade}</td>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.credits}</td>
                    <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{(GRADE_MAP[c.grade] * parseFloat(c.credits)).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter each course name (optional), select the letter grade, and enter the credit hours.</li>
            <li>Click &ldquo;Add Course&rdquo; to add more rows as needed.</li>
            <li>Your GPA is calculated in real time as you fill in the fields.</li>
            <li>Check for Latin honors designation below the GPA result.</li>
            <li>Use the &ldquo;Copy Result&rdquo; button to copy your GPA summary.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>Grade Point Average (GPA) is calculated by dividing the total quality points by the total credit hours. The formula is: GPA = &Sigma;(grade points &times; credit hours) / &Sigma;(credit hours).</p>
          <p>Most American universities use a 4.0 scale where A = 4.0 and F = 0.0. Plus and minus modifiers typically add or subtract 0.3 points, except that A+ remains 4.0 at most institutions.</p>
          <p>Latin honors distinctions vary by institution. Common thresholds are Summa Cum Laude (&ge; 3.9), Magna Cum Laude (&ge; 3.7), and Cum Laude (&ge; 3.5), though some schools use different cutoffs.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between GPA and CGPA?</h3>
            <p className="text-gray-700 dark:text-gray-300">GPA typically refers to a single semester, while CGPA (Cumulative GPA) covers all semesters combined. The calculation method is the same: total quality points divided by total credits.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is an A+ worth more than an A?</h3>
            <p className="text-gray-700 dark:text-gray-300">At most institutions, both A+ and A earn 4.0 grade points. Some schools may award 4.3 for an A+, but this calculator uses the standard 4.0 scale.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do credit hours affect GPA?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes. GPA is a weighted average, so a 4-credit course has more impact than a 1-credit course. This is why the formula multiplies grade points by credit hours before averaging.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What GPA is needed for the Dean&rsquo;s List?</h3>
            <p className="text-gray-700 dark:text-gray-300">Requirements vary by institution, but typically a semester GPA of 3.5 or higher qualifies. Some schools require 3.7 or above.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I calculate GPA for a weighted scale?</h3>
            <p className="text-gray-700 dark:text-gray-300">This calculator uses the standard unweighted 4.0 scale. Weighted scales that give extra points for honors or AP courses are not supported here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
