"use client";

import { useState, useMemo } from "react";

const ingredients = [
  { key: "flour", label: "All-Purpose Flour", gPerCup: 120 },
  { key: "sugar", label: "Granulated Sugar", gPerCup: 200 },
  { key: "brownSugar", label: "Brown Sugar (packed)", gPerCup: 220 },
  { key: "butter", label: "Butter", gPerCup: 227 },
  { key: "milk", label: "Milk", gPerCup: 245 },
  { key: "water", label: "Water", gPerCup: 237 },
  { key: "rice", label: "Rice (uncooked)", gPerCup: 185 },
  { key: "oats", label: "Rolled Oats", gPerCup: 90 },
  { key: "honey", label: "Honey", gPerCup: 340 },
  { key: "cocoa", label: "Cocoa Powder", gPerCup: 86 },
];

const volumeUnits = [
  { key: "tsp", label: "Teaspoons (tsp)", cupsRatio: 1 / 48 },
  { key: "tbsp", label: "Tablespoons (tbsp)", cupsRatio: 1 / 16 },
  { key: "cup", label: "Cups", cupsRatio: 1 },
  { key: "g", label: "Grams (g)", cupsRatio: -1 }, // special: depends on ingredient
];

export default function CookingConverter() {
  const [ingredient, setIngredient] = useState("flour");
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("cup");
  const [toUnit, setToUnit] = useState("g");

  const selectedIngredient = ingredients.find((i) => i.key === ingredient)!;

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v) || v < 0) return null;
    const gPerCup = selectedIngredient.gPerCup;

    // Convert input to grams first
    let grams: number;
    if (fromUnit === "g") {
      grams = v;
    } else {
      const fromDef = volumeUnits.find((u) => u.key === fromUnit)!;
      const cups = v * fromDef.cupsRatio;
      grams = cups * gPerCup;
    }

    // Convert grams to target unit
    if (toUnit === "g") return grams;
    const toDef = volumeUnits.find((u) => u.key === toUnit)!;
    const cups = grams / gPerCup;
    return cups / toDef.cupsRatio;
  }, [value, fromUnit, toUnit, selectedIngredient]);

  const allConversions = useMemo(() => {
    const v = parseFloat(value);
    if (!value || isNaN(v) || v < 0) return null;
    const gPerCup = selectedIngredient.gPerCup;

    let grams: number;
    if (fromUnit === "g") {
      grams = v;
    } else {
      const fromDef = volumeUnits.find((u) => u.key === fromUnit)!;
      const cups = v * fromDef.cupsRatio;
      grams = cups * gPerCup;
    }

    const cups = grams / gPerCup;
    return [
      { label: "Teaspoons (tsp)", value: cups * 48 },
      { label: "Tablespoons (tbsp)", value: cups * 16 },
      { label: "Cups", value: cups },
      { label: "Grams (g)", value: grams },
    ];
  }, [value, fromUnit, selectedIngredient]);

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };
  const reset = () => { setValue(""); setIngredient("flour"); setFromUnit("cup"); setToUnit("g"); };
  const formatNumber = (n: number) => parseFloat(n.toPrecision(8)).toString();

  const resultText = result !== null ? `${formatNumber(result)} ${volumeUnits.find((u) => u.key === toUnit)!.label}` : "—";

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Ingredient</label>
            <select value={ingredient} onChange={(e) => setIngredient(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {ingredients.map((i) => (<option key={i.key} value={i.key}>{i.label}</option>))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter value" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {volumeUnits.map((u) => (<option key={u.key} value={u.key}>{u.label}</option>))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={swap} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">&#8646; Swap</button>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {volumeUnits.map((u) => (<option key={u.key} value={u.key}>{u.label}</option>))}
            </select>
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Result</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{resultText}</p>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={() => { if (result !== null) navigator.clipboard.writeText(formatNumber(result)); }} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
        </div>
      </div>

      {allConversions && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">All Conversions for {selectedIngredient.label}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr><th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Unit</th><th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Value</th></tr></thead>
              <tbody>{allConversions.map((c) => (<tr key={c.label}><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{c.label}</td><td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(c.value)}</td></tr>))}</tbody>
            </table>
          </div>
        </div>
      )}

      {/* Ingredient Reference Table */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Grams per Cup Reference</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Ingredient</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Grams / Cup</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Grams / Tbsp</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Grams / Tsp</th>
              </tr>
            </thead>
            <tbody>
              {ingredients.map((i) => (
                <tr key={i.key}>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{i.label}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{i.gPerCup}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(i.gPerCup / 16)}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{formatNumber(i.gPerCup / 48)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select your ingredient from the dropdown menu.</li>
            <li>Enter the amount you want to convert.</li>
            <li>Choose the unit you are converting from (cups, tablespoons, teaspoons, or grams).</li>
            <li>Choose the unit you want to convert to.</li>
            <li>View the result and check the reference table for all ingredient conversions.</li>
          </ol>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>This cooking converter provides ingredient-specific conversions between volume measurements (cups, tablespoons, teaspoons) and weight (grams). Unlike generic volume converters, it accounts for the different densities of common baking ingredients.</p>
          <p>One cup of flour weighs about 120 grams, while one cup of honey weighs 340 grams — nearly three times as much. Professional bakers prefer weighing ingredients in grams for consistency, as volume measurements can vary depending on how tightly an ingredient is packed.</p>
          <p>The gram values used are based on standard US cup measurements (236.588 mL) and widely accepted ingredient densities from reputable culinary sources.</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do different ingredients have different gram-per-cup values?</h3>
            <p className="text-gray-700 dark:text-gray-300">Because ingredients have different densities. A cup measures volume, not weight. Honey is dense and heavy, while flour and oats are light and airy, so the same cup volume results in very different weights.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use volume or weight measurements for baking?</h3>
            <p className="text-gray-700 dark:text-gray-300">Weight (grams) is more accurate and consistent. A cup of flour can vary from 100g to 150g depending on how it is scooped. Using a kitchen scale eliminates this variability and improves baking results.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many tablespoons are in a cup?</h3>
            <p className="text-gray-700 dark:text-gray-300">There are exactly 16 tablespoons in one US cup, and 3 teaspoons in one tablespoon, giving 48 teaspoons per cup.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is packed brown sugar heavier than regular sugar?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes. Packed brown sugar weighs about 220g per cup compared to 200g for granulated sugar. The moisture in brown sugar and the packing method account for the difference.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these measurements for US cups?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes. This converter uses US customary cups (236.588 mL). Australian and metric cups are 250 mL, and UK cups are 284 mL, so adjust accordingly if using those measurements.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
