"use client";

import { useState, useMemo } from "react";

const GOALS = [
  { label: "Sedentary (minimal activity)", value: "sedentary", min: 0.8, max: 0.8 },
  { label: "Maintain Muscle (moderate activity)", value: "maintain", min: 1.0, max: 1.2 },
  { label: "Build Muscle (strength training)", value: "build", min: 1.6, max: 2.2 },
  { label: "Lose Fat / Keep Muscle (caloric deficit)", value: "losefat", min: 1.6, max: 2.0 },
  { label: "Athlete / Intense Training", value: "athlete", min: 1.8, max: 2.5 },
];

const PROTEIN_SOURCES = [
  { name: "Chicken breast (100g)", grams: 31 },
  { name: "Eggs (1 large)", grams: 6 },
  { name: "Greek yogurt (100g)", grams: 10 },
  { name: "Salmon (100g)", grams: 25 },
  { name: "Tofu, firm (100g)", grams: 17 },
  { name: "Whey protein scoop (~30g)", grams: 25 },
  { name: "Lentils, cooked (100g)", grams: 9 },
  { name: "Beef, lean (100g)", grams: 26 },
];

export default function ProteinIntakeCalculator() {
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [goal, setGoal] = useState("maintain");
  const [bodyFat, setBodyFat] = useState("");

  const results = useMemo(() => {
    const w = parseFloat(weight);
    if (!w || w <= 0) return null;

    const weightKg = weightUnit === "kg" ? w : w * 0.453592;

    const goalObj = GOALS.find((g) => g.value === goal);
    if (!goalObj) return null;

    // Use lean mass if body fat provided
    const bf = parseFloat(bodyFat);
    let effectiveWeight = weightKg;
    let usingLeanMass = false;
    if (bf > 0 && bf < 100) {
      effectiveWeight = weightKg * (1 - bf / 100);
      usingLeanMass = true;
    }

    const minProtein = effectiveWeight * goalObj.min;
    const maxProtein = effectiveWeight * goalObj.max;
    const avgProtein = (minProtein + maxProtein) / 2;

    // Per meal (3-4 meals)
    const perMeal3 = avgProtein / 3;
    const perMeal4 = avgProtein / 4;

    // Food equivalents (based on average target)
    const foodEquiv = PROTEIN_SOURCES.map((s) => ({
      ...s,
      servings: (avgProtein / s.grams).toFixed(1),
    }));

    return {
      minProtein: Math.round(minProtein),
      maxProtein: Math.round(maxProtein),
      avgProtein: Math.round(avgProtein),
      perMeal3: Math.round(perMeal3),
      perMeal4: Math.round(perMeal4),
      effectiveWeight: effectiveWeight.toFixed(1),
      usingLeanMass,
      multiplierMin: goalObj.min,
      multiplierMax: goalObj.max,
      foodEquiv,
    };
  }, [weight, weightUnit, goal, bodyFat]);

  const reset = () => {
    setWeight("");
    setWeightUnit("kg");
    setGoal("maintain");
    setBodyFat("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Daily Protein Target: ${results.minProtein}–${results.maxProtein}g\nAverage: ${results.avgProtein}g/day\nPer meal (3 meals): ${results.perMeal3}g\nPer meal (4 meals): ${results.perMeal4}g\nMultiplier: ${results.multiplierMin}–${results.multiplierMax} g/kg${results.usingLeanMass ? " (lean mass)" : ""}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Weight */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Body Weight</label>
            <div className="flex gap-2">
              <input
                type="number"
                inputMode="decimal"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={weightUnit === "kg" ? "70" : "154"}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <select
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value as "kg" | "lbs")}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>

          {/* Goal */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Goal</label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {GOALS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label} ({g.min}–{g.max} g/kg)
                </option>
              ))}
            </select>
          </div>

          {/* Body Fat % (optional) */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Body Fat % (optional)</label>
            <input
              type="number"
              inputMode="decimal"
              value={bodyFat}
              onChange={(e) => setBodyFat(e.target.value)}
              placeholder="e.g., 20"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">If provided, protein is calculated based on lean body mass</p>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Daily Protein Target{results.usingLeanMass ? " (based on lean mass)" : ""}
              </p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                {results.minProtein}&ndash;{results.maxProtein}g
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                ({results.multiplierMin}&ndash;{results.multiplierMax} g/kg &times; {results.effectiveWeight} kg{results.usingLeanMass ? " lean mass" : ""})
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Average</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.avgProtein}g/day</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Per Meal (3)</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.perMeal3}g</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Per Meal (4)</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.perMeal4}g</p>
              </div>
            </div>

            {/* Protein sources comparison */}
            <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
              Servings Needed to Hit {results.avgProtein}g (average target)
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {results.foodEquiv.map((f) => (
                <div key={f.name} className="rounded-lg bg-white p-2 text-center shadow-sm dark:bg-gray-900">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{f.name}</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{f.servings}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{f.grams}g protein each</p>
                </div>
              ))}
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
          <li>Enter your body weight in kilograms or pounds.</li>
          <li>Select your fitness goal: sedentary, maintain muscle, build muscle, lose fat, or athlete-level training.</li>
          <li>Optionally enter your body fat percentage to calculate protein needs based on lean body mass instead of total weight.</li>
          <li>View your recommended daily protein range, per-meal targets, and a comparison showing how many servings of common protein sources you would need.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Daily protein needs are calculated by multiplying body weight (in kg) by a goal-specific multiplier. The RDA minimum for sedentary adults is 0.8 g/kg, while muscle-building goals require 1.6-2.2 g/kg according to research published in the Journal of the International Society of Sports Nutrition.
          </p>
          <p>
            When body fat percentage is provided, the calculator uses lean body mass (total weight &times; (1 &minus; body fat %)) instead of total weight. This approach is more accurate for individuals with higher body fat percentages, as fat tissue has lower protein requirements than muscle tissue.
          </p>
          <p>
            Distributing protein across 3-4 meals optimizes muscle protein synthesis. Research suggests that 20-40 grams of protein per meal is the ideal range for maximizing the anabolic response, with the optimal amount depending on body size and the protein source consumed.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I eat too much protein?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For healthy individuals, protein intakes up to 2.5 g/kg per day appear safe based on current research. Very high intakes (above 3.0 g/kg) have not shown adverse effects in short-term studies of healthy adults, but there is limited long-term data. People with kidney disease should limit protein under medical supervision.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use total weight or lean mass?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For most people, total body weight works fine. However, if your body fat percentage is above 30%, using lean body mass provides a more practical target. Otherwise, the protein recommendation based on total weight could be unnecessarily high.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does protein timing matter?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Distributing protein across 3-5 meals appears to be slightly better for muscle protein synthesis than eating it all in one sitting. The &quot;anabolic window&quot; post-workout is wider than previously thought (up to several hours), but having protein within 2 hours of training is a reasonable practice.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are plant proteins as effective as animal proteins?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Plant proteins generally have lower digestibility and may lack certain essential amino acids. However, eating a variety of plant proteins (legumes, grains, soy, nuts) throughout the day ensures complete amino acid coverage. Plant-based athletes may benefit from slightly higher total protein intake (add ~10%) to compensate.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why increase protein when losing fat?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              During a caloric deficit, the body may break down muscle for energy. Higher protein intake (1.6-2.0 g/kg) helps preserve lean mass while losing fat. Multiple studies show that higher protein during dieting results in more fat loss and less muscle loss compared to lower protein intakes.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> These protein recommendations are general guidelines based on published research. Individual needs vary based on age, health status, kidney function, and other factors. People with kidney disease or other conditions affecting protein metabolism should consult a healthcare provider before making dietary changes.
      </div>
    </div>
  );
}
