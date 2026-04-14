"use client";

import { useState, useMemo } from "react";

export default function EmployeeCostCalculator() {
  const [baseSalary, setBaseSalary] = useState("");
  const [payrollTax, setPayrollTax] = useState("7.65");
  const [healthInsurance, setHealthInsurance] = useState("");
  const [retirementMatch, setRetirementMatch] = useState("");
  const [otherBenefits, setOtherBenefits] = useState("");
  const [equipment, setEquipment] = useState("");
  const [officeSpace, setOfficeSpace] = useState("");

  const results = useMemo(() => {
    const salary = parseFloat(baseSalary);
    if (!salary || salary <= 0) return null;

    const payrollTaxAmt = salary * ((parseFloat(payrollTax) || 0) / 100);
    const healthAnnual = (parseFloat(healthInsurance) || 0) * 12;
    const retirementAmt = salary * ((parseFloat(retirementMatch) || 0) / 100);
    const otherAmt = parseFloat(otherBenefits) || 0;
    const equipAmt = parseFloat(equipment) || 0;
    const officeAnnual = (parseFloat(officeSpace) || 0) * 12;

    const totalAnnual = salary + payrollTaxAmt + healthAnnual + retirementAmt + otherAmt + equipAmt + officeAnnual;
    const totalMonthly = totalAnnual / 12;
    const effectiveHourly = totalAnnual / 2080;
    const overheadMultiplier = totalAnnual / salary;

    return {
      totalAnnual,
      totalMonthly,
      effectiveHourly,
      overheadMultiplier,
      breakdown: {
        salary,
        payrollTax: payrollTaxAmt,
        health: healthAnnual,
        retirement: retirementAmt,
        other: otherAmt,
        equipment: equipAmt,
        office: officeAnnual,
      },
    };
  }, [baseSalary, payrollTax, healthInsurance, retirementMatch, otherBenefits, equipment, officeSpace]);

  const reset = () => {
    setBaseSalary("");
    setPayrollTax("7.65");
    setHealthInsurance("");
    setRetirementMatch("");
    setOtherBenefits("");
    setEquipment("");
    setOfficeSpace("");
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Total Annual Cost: $${fmt(results.totalAnnual)}\nTotal Monthly Cost: $${fmt(results.totalMonthly)}\nEffective Hourly Cost: $${fmt(results.effectiveHourly)}\nOverhead Multiplier: ${results.overheadMultiplier.toFixed(2)}x`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="ec-salary" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Base Annual Salary ($)</label>
            <input id="ec-salary" type="number" min="0" step="1000" value={baseSalary} onChange={(e) => setBaseSalary(e.target.value)} placeholder="e.g. 75000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ec-payroll" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Employer Payroll Tax (%)</label>
            <input id="ec-payroll" type="number" min="0" max="50" step="0.01" value={payrollTax} onChange={(e) => setPayrollTax(e.target.value)} placeholder="e.g. 7.65" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ec-health" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Health Insurance ($/month)</label>
            <input id="ec-health" type="number" min="0" step="10" value={healthInsurance} onChange={(e) => setHealthInsurance(e.target.value)} placeholder="e.g. 600" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ec-retirement" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Retirement Match (%)</label>
            <input id="ec-retirement" type="number" min="0" max="100" step="0.5" value={retirementMatch} onChange={(e) => setRetirementMatch(e.target.value)} placeholder="e.g. 4" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ec-other" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Other Benefits ($/year)</label>
            <input id="ec-other" type="number" min="0" step="100" value={otherBenefits} onChange={(e) => setOtherBenefits(e.target.value)} placeholder="e.g. 2000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ec-equip" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Equipment / Software ($/year)</label>
            <input id="ec-equip" type="number" min="0" step="100" value={equipment} onChange={(e) => setEquipment(e.target.value)} placeholder="e.g. 3000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ec-office" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Office Space Cost ($/month) <span className="text-gray-400">(optional)</span></label>
            <input id="ec-office" type="number" min="0" step="50" value={officeSpace} onChange={(e) => setOfficeSpace(e.target.value)} placeholder="e.g. 500" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Annual Cost</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.totalAnnual)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Monthly Cost</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.totalMonthly)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Effective Hourly Cost</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.effectiveHourly)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Overhead Multiplier</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.overheadMultiplier.toFixed(2)}x</p>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2 pr-4 font-medium text-gray-700 dark:text-gray-300">Cost Category</th>
                    <th className="py-2 pr-4 text-right font-medium text-gray-700 dark:text-gray-300">Annual</th>
                    <th className="py-2 text-right font-medium text-gray-700 dark:text-gray-300">% of Total</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 dark:text-gray-300">
                  {[
                    { label: "Base Salary", value: results.breakdown.salary },
                    { label: "Payroll Taxes", value: results.breakdown.payrollTax },
                    { label: "Health Insurance", value: results.breakdown.health },
                    { label: "Retirement Match", value: results.breakdown.retirement },
                    { label: "Other Benefits", value: results.breakdown.other },
                    { label: "Equipment / Software", value: results.breakdown.equipment },
                    { label: "Office Space", value: results.breakdown.office },
                  ]
                    .filter((item) => item.value > 0)
                    .map((item) => (
                      <tr key={item.label} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 pr-4">{item.label}</td>
                        <td className="py-2 pr-4 text-right">${fmt(item.value)}</td>
                        <td className="py-2 text-right">{((item.value / results.totalAnnual) * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                  <tr className="font-semibold">
                    <td className="py-2 pr-4">Total</td>
                    <td className="py-2 pr-4 text-right">${fmt(results.totalAnnual)}</td>
                    <td className="py-2 text-right">100%</td>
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
          <li>Enter the employee&#39;s base annual salary (gross pay before deductions).</li>
          <li>Set the employer payroll tax rate (7.65% is the US default for FICA: 6.2% Social Security + 1.45% Medicare).</li>
          <li>Enter the monthly cost of employer-sponsored health insurance.</li>
          <li>Add retirement contribution match percentage, other annual benefits, and equipment/software costs.</li>
          <li>Review the total cost, effective hourly rate (based on 2,080 work hours/year), and overhead multiplier.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The true cost of an employee extends well beyond their salary. According to the US Bureau of Labor Statistics, benefits account for approximately 31% of total employee compensation costs, meaning an employee earning $75,000 may actually cost $95,000-$110,000 per year. The overhead multiplier (total cost divided by base salary) typically ranges from 1.25x to 1.4x for most US businesses, and can exceed 1.5x for companies with generous benefits packages. The 2,080 hours figure used for hourly cost calculation comes from 40 hours per week times 52 weeks per year.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is included in the 7.65% employer payroll tax?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">In the US, employers pay 6.2% for Social Security (on earnings up to $168,600 in 2024) and 1.45% for Medicare (no cap), totaling 7.65%. This matches the employee&#39;s contribution. Employers also pay federal (FUTA) and state unemployment taxes, typically 0.6-6% on the first $7,000-$40,000 of wages.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How much does employer health insurance typically cost?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">According to the Kaiser Family Foundation 2024 survey, the average annual premium for employer-sponsored health insurance is about $8,951 for single coverage and $25,572 for family coverage. Employers pay roughly 83% of single and 73% of family premiums on average.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a typical retirement match?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The most common 401(k) match in the US is 50 cents per dollar up to 6% of salary (effectively 3% of salary), or dollar-for-dollar up to 3-6% of salary. Some companies offer no match, while top employers may match up to 8-10%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does this matter for hiring decisions?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Understanding the true cost helps compare hiring an employee versus using a contractor (who typically charges 1.5-2x the equivalent employee hourly rate but requires no benefits). It also helps budget accurately for headcount expansion and evaluate the ROI of each hire.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What other hidden costs am I missing?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">This calculator covers the main categories, but other costs include: workers&#39; compensation insurance, paid time off (a $75K employee taking 15 days PTO costs about $4,327 in non-productive wages), training and onboarding (average $1,252 per employee per year), recruiting costs, and HR administration time.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
