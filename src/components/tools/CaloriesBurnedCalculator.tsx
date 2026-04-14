"use client";

import { useState, useMemo } from "react";

const ACTIVITIES = [
  { label: "Walking (slow, 2 mph)", met: 2.0 },
  { label: "Walking (brisk, 3.5 mph)", met: 3.8 },
  { label: "Running (5 mph / 8 km/h)", met: 8.3 },
  { label: "Running (6 mph / 9.7 km/h)", met: 9.8 },
  { label: "Running (8 mph / 12.9 km/h)", met: 13.8 },
  { label: "Cycling (light, <10 mph)", met: 4.0 },
  { label: "Cycling (vigorous, 14-16 mph)", met: 10.0 },
  { label: "Swimming (moderate laps)", met: 7.0 },
  { label: "Yoga", met: 3.0 },
  { label: "Weight Training (moderate)", met: 5.0 },
  { label: "HIIT / Circuit Training", met: 8.0 },
  { label: "Dancing (general)", met: 5.5 },
  { label: "Tennis (singles)", met: 7.3 },
  { label: "Basketball (game)", met: 6.5 },
  { label: "Soccer (game)", met: 7.0 },
  { label: "Rowing (moderate)", met: 7.0 },
  { label: "Jump Rope (moderate)", met: 12.3 },
  { label: "Hiking (cross-country)", met: 6.0 },
  { label: "Elliptical Trainer", met: 5.0 },
  { label: "Stair Climbing", met: 9.0 },
];

export default function CaloriesBurnedCalculator() {
  const [activity, setActivity] = useState(ACTIVITIES[0].label);
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [duration, setDuration] = useState("");

  const results = useMemo(() => {
    const w = parseFloat(weight);
    const d = parseFloat(duration);
    if (!w || w <= 0 || !d || d <= 0) return null;

    const weightKg = weightUnit === "kg" ? w : w * 0.453592;
    const act = ACTIVITIES.find((a) => a.label === activity);
    if (!act) return null;

    // Calories = MET × weight(kg) × duration(hours)
    const durationHours = d / 60;
    const calories = act.met * weightKg * durationHours;

    // Equivalent walking time (at 3.8 MET brisk walk)
    const walkingMinutes = calories / (3.8 * weightKg / 60);

    // Calories per minute
    const calPerMin = calories / d;

    return {
      calories: Math.round(calories),
      calPerMin: calPerMin.toFixed(1),
      met: act.met,
      walkingMinutes: Math.round(walkingMinutes),
      durationHours: durationHours.toFixed(2),
    };
  }, [activity, weight, weightUnit, duration]);

  const reset = () => {
    setActivity(ACTIVITIES[0].label);
    setWeight("");
    setWeightUnit("kg");
    setDuration("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Activity: ${activity}\nDuration: ${duration} minutes\nCalories Burned: ${results.calories} kcal\nCalories/min: ${results.calPerMin}\nMET value: ${results.met}\nEquivalent brisk walking: ${results.walkingMinutes} min`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Activity */}
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Activity</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {ACTIVITIES.map((a) => (
                <option key={a.label} value={a.label}>
                  {a.label} (MET: {a.met})
                </option>
              ))}
            </select>
          </div>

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

          {/* Duration */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Duration (minutes)</label>
            <input
              type="number"
              inputMode="numeric"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="30"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Calories Burned</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.calories} kcal</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Cal/min</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.calPerMin}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">MET Value</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.met}</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Equiv. Walking</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.walkingMinutes} min</p>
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
          <li>Select your activity from the dropdown list of 20 common exercises, each with its MET value shown.</li>
          <li>Enter your body weight in kilograms or pounds.</li>
          <li>Enter the duration of your activity in minutes.</li>
          <li>View the estimated calories burned, calories per minute, and equivalent brisk walking time.</li>
          <li>Click Copy Result to save all values to your clipboard.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator uses MET (Metabolic Equivalent of Task) values to estimate calories burned during physical activity. The formula is: Calories = MET &times; weight (kg) &times; duration (hours). One MET represents the energy cost of sitting quietly, approximately 1 kcal per kg per hour.
          </p>
          <p>
            MET values are sourced from the Compendium of Physical Activities, a standardized reference developed by researchers at Arizona State University. Higher MET values indicate more intense activities: walking is 2.0-3.8 METs, running is 8.3-13.8 METs, and jump rope is 12.3 METs.
          </p>
          <p>
            Actual calories burned vary based on factors including fitness level, exercise intensity, body composition, and environmental conditions. Heavier individuals burn more calories for the same activity and duration because more energy is required to move greater body mass.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a MET value?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              MET stands for Metabolic Equivalent of Task. It represents the ratio of working metabolic rate to resting metabolic rate. A MET of 1.0 is resting energy expenditure. An activity with a MET of 5.0 burns five times more energy than resting. METs are standardized and do not change with body weight.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is this calorie estimate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              MET-based calculations are estimates with a margin of error of about 15-20%. Actual calorie burn depends on exercise intensity, fitness level, body composition (muscle vs. fat), temperature, altitude, and individual metabolism. Heart rate monitors or VO2 testing provide more accurate measurements.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does a heavier person burn more calories?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Moving a heavier body requires more energy. The MET formula directly multiplies by body weight, so a 90 kg person burns about 29% more calories than a 70 kg person doing the same activity for the same duration. This is why weight loss can slow as you become lighter.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this include calories burned at rest?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. MET values include resting metabolic rate. If you want to calculate only the extra calories burned beyond resting, subtract 1 from the MET value: Net Calories = (MET &minus; 1) &times; weight (kg) &times; hours. However, total MET calories are more commonly reported.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What burns the most calories?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Among common activities, jump rope (12.3 METs), running at 8 mph (13.8 METs), and vigorous cycling (10.0 METs) are among the highest calorie burners. However, the best exercise is one you enjoy and can sustain consistently, as total weekly calorie expenditure matters more than peak intensity.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many calories do I need to burn to lose 1 pound?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The commonly cited figure is approximately 3,500 calories per pound (7,700 per kg) of body fat. However, actual weight loss is more complex due to metabolic adaptation, water retention, and changes in muscle mass. A deficit of 500-1,000 calories per day through diet and exercise typically results in 0.5-1 kg of fat loss per week.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> Calorie estimates are approximations based on standard MET values and may not reflect individual metabolic differences. Do not use these figures as the sole basis for dietary decisions. Consult a healthcare professional or registered dietitian for personalized nutrition and exercise guidance.
      </div>
    </div>
  );
}
