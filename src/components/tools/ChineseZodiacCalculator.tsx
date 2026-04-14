"use client";

import { useState, useCallback } from "react";

const animals = [
  {
    name: "Rat", emoji: "\uD83D\uDC00",
    traits: "Rats are clever, resourceful, and versatile. They are quick-witted and possess strong intuition. Rats are natural leaders who adapt easily to new environments.",
    compatible: ["Dragon", "Monkey", "Ox"],
    luckyNumbers: [2, 3],
    luckyColors: ["Blue", "Gold", "Green"],
  },
  {
    name: "Ox", emoji: "\uD83D\uDC02",
    traits: "Oxen are diligent, dependable, and strong. They value hard work and have a methodical approach to life. Oxen are honest and patient, earning the trust of those around them.",
    compatible: ["Rat", "Snake", "Rooster"],
    luckyNumbers: [1, 4],
    luckyColors: ["White", "Yellow", "Green"],
  },
  {
    name: "Tiger", emoji: "\uD83D\uDC05",
    traits: "Tigers are brave, competitive, and confident. They possess natural authority and are born leaders. Tigers are passionate and adventurous, always seeking new challenges.",
    compatible: ["Dragon", "Horse", "Pig"],
    luckyNumbers: [1, 3, 4],
    luckyColors: ["Blue", "Gray", "Orange"],
  },
  {
    name: "Rabbit", emoji: "\uD83D\uDC07",
    traits: "Rabbits are gentle, elegant, and alert. They have a keen eye for beauty and enjoy a refined lifestyle. Rabbits are compassionate and diplomatic in their dealings.",
    compatible: ["Goat", "Monkey", "Dog", "Pig"],
    luckyNumbers: [3, 4, 6],
    luckyColors: ["Red", "Pink", "Purple", "Blue"],
  },
  {
    name: "Dragon", emoji: "\uD83D\uDC09",
    traits: "Dragons are energetic, fearless, and ambitious. They are natural-born leaders with a magnetic personality. Dragons are intelligent and determined to succeed in whatever they pursue.",
    compatible: ["Rooster", "Rat", "Monkey"],
    luckyNumbers: [1, 6, 7],
    luckyColors: ["Gold", "Silver", "Gray"],
  },
  {
    name: "Snake", emoji: "\uD83D\uDC0D",
    traits: "Snakes are wise, enigmatic, and intuitive. They are deep thinkers who rely on their own judgment. Snakes are graceful and have a natural charm that draws others to them.",
    compatible: ["Dragon", "Rooster"],
    luckyNumbers: [2, 8, 9],
    luckyColors: ["Black", "Red", "Yellow"],
  },
  {
    name: "Horse", emoji: "\uD83D\uDC0E",
    traits: "Horses are animated, active, and energetic. They love being in the spotlight and are extremely productive. Horses are warm-hearted and have a great sense of humor.",
    compatible: ["Tiger", "Goat", "Rabbit"],
    luckyNumbers: [2, 3, 7],
    luckyColors: ["Brown", "Yellow", "Purple"],
  },
  {
    name: "Goat", emoji: "\uD83D\uDC10",
    traits: "Goats are calm, gentle, and sympathetic. They have a strong sense of kindheartedness and justice. Goats are creative and prefer to be in a peaceful environment.",
    compatible: ["Rabbit", "Horse", "Pig"],
    luckyNumbers: [2, 7],
    luckyColors: ["Brown", "Red", "Purple"],
  },
  {
    name: "Monkey", emoji: "\uD83D\uDC12",
    traits: "Monkeys are witty, intelligent, and have a magnetic personality. They are fast learners and opportunistic. Monkeys are masters of practical jokes and love having fun.",
    compatible: ["Ox", "Rabbit"],
    luckyNumbers: [4, 9],
    luckyColors: ["White", "Blue", "Gold"],
  },
  {
    name: "Rooster", emoji: "\uD83D\uDC13",
    traits: "Roosters are observant, hardworking, and courageous. They are very confident in themselves and are excellent at managing money. Roosters are honest and straightforward communicators.",
    compatible: ["Ox", "Snake"],
    luckyNumbers: [5, 7, 8],
    luckyColors: ["Gold", "Brown", "Yellow"],
  },
  {
    name: "Dog", emoji: "\uD83D\uDC15",
    traits: "Dogs are loyal, honest, and amiable. They are the most faithful of the zodiac signs. Dogs have a strong sense of justice and will do everything to protect their loved ones.",
    compatible: ["Rabbit"],
    luckyNumbers: [3, 4, 9],
    luckyColors: ["Red", "Green", "Purple"],
  },
  {
    name: "Pig", emoji: "\uD83D\uDC16",
    traits: "Pigs are compassionate, generous, and diligent. They have great concentration and determination. Pigs are warm and caring, always willing to help others in need.",
    compatible: ["Tiger", "Rabbit", "Goat"],
    luckyNumbers: [2, 5, 8],
    luckyColors: ["Yellow", "Gray", "Brown"],
  },
];

const elements = ["Wood", "Fire", "Earth", "Metal", "Water"];

function getElement(year: number): string {
  return elements[Math.floor((year - 4) % 10 / 2)];
}

function getAnimalIndex(year: number): number {
  return ((year - 4) % 12 + 12) % 12;
}

export default function ChineseZodiacCalculator() {
  const [yearInput, setYearInput] = useState("");
  const [result, setResult] = useState<{
    animal: typeof animals[0];
    element: string;
    year: number;
  } | null>(null);

  const calculate = useCallback(() => {
    const year = parseInt(yearInput, 10);
    if (isNaN(year) || year < 1) return;
    const index = getAnimalIndex(year);
    setResult({
      animal: animals[index],
      element: getElement(year),
      year,
    });
  }, [yearInput]);

  const reset = () => {
    setYearInput("");
    setResult(null);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Enter your birth year
          </label>
          <input
            type="number"
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value)}
            placeholder="e.g. 1996"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={calculate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Find My Zodiac
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4 text-center">
            <p className="text-8xl">{result.animal.emoji}</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {result.element} {result.animal.name}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Born in {result.year}</p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="mb-1 text-sm font-medium text-gray-500 dark:text-gray-400">Personality Traits</p>
              <p className="text-gray-900 dark:text-gray-100">{result.animal.traits}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="mb-1 text-sm font-medium text-gray-500 dark:text-gray-400">Compatible Signs</p>
                <p className="text-gray-900 dark:text-gray-100">{result.animal.compatible.join(", ")}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="mb-1 text-sm font-medium text-gray-500 dark:text-gray-400">Lucky Numbers</p>
                <p className="text-gray-900 dark:text-gray-100">{result.animal.luckyNumbers.join(", ")}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="mb-1 text-sm font-medium text-gray-500 dark:text-gray-400">Lucky Colors</p>
                <p className="text-gray-900 dark:text-gray-100">{result.animal.luckyColors.join(", ")}</p>
              </div>
            </div>

            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="mb-1 text-sm font-medium text-gray-500 dark:text-gray-400">Element</p>
              <p className="text-gray-900 dark:text-gray-100">
                <span className="font-semibold">{result.element}</span> &mdash; The element is determined by the last digit of your birth year. It cycles through Wood, Fire, Earth, Metal, and Water every two years.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your birth year in the input field.</li>
          <li>Click &ldquo;Find My Zodiac&rdquo; to reveal your Chinese zodiac animal.</li>
          <li>View your animal sign, element, personality traits, and compatibility.</li>
          <li>Check your lucky numbers and colors for guidance.</li>
          <li>Click &ldquo;Reset&rdquo; to try another year.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Chinese Zodiac Calculator determines your zodiac animal based on the Chinese lunar calendar cycle. Each 12-year cycle
          assigns one of twelve animals to each year, along with one of five elements. The tool reveals your personality traits,
          compatible signs, and lucky numbers and colors according to traditional Chinese astrology. This system has been used
          for thousands of years in Chinese culture for matchmaking and fortune telling.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is the Chinese zodiac animal determined?</h3>
            <p className="text-gray-700 dark:text-gray-300">The animal is based on a 12-year cycle. The formula (year - 4) mod 12 maps to one of the twelve animals, starting with Rat.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are the five elements?</h3>
            <p className="text-gray-700 dark:text-gray-300">The five elements are Wood, Fire, Earth, Metal, and Water. Each element covers two consecutive years in the cycle.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does the Chinese New Year affect my sign?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, if you were born in January or February, your sign may actually be the previous year&apos;s animal since Chinese New Year falls between late January and mid-February.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are compatibility readings accurate?</h3>
            <p className="text-gray-700 dark:text-gray-300">Compatibility is based on traditional Chinese astrological beliefs and is meant for entertainment purposes. Real relationships depend on many factors beyond zodiac signs.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does my element mean?</h3>
            <p className="text-gray-700 dark:text-gray-300">Each element adds characteristics to your animal sign. Wood represents growth and creativity, Fire represents passion and energy, Earth represents stability, Metal represents strength, and Water represents wisdom and flexibility.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
