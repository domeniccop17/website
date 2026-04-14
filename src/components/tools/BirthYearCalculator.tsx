"use client";

import { useState, useCallback } from "react";

const generationData: { name: string; start: number; end: number }[] = [
  { name: "Gen Alpha", start: 2013, end: 2026 },
  { name: "Gen Z", start: 1997, end: 2012 },
  { name: "Millennial", start: 1981, end: 1996 },
  { name: "Gen X", start: 1965, end: 1980 },
  { name: "Baby Boomer", start: 1946, end: 1964 },
  { name: "Silent Generation", start: 1928, end: 1945 },
  { name: "Greatest Generation", start: 1901, end: 1927 },
];

const funFacts: Record<number, string> = {
  1950: "The first credit card (Diners Club) was introduced.",
  1951: "Color TV was introduced in the US.",
  1952: "The first hydrogen bomb was tested.",
  1953: "Edmund Hillary and Tenzing Norgay reached the summit of Everest.",
  1954: "The first transistor radio went on sale.",
  1955: "Disneyland opened in Anaheim, California.",
  1956: "Elvis Presley appeared on The Ed Sullivan Show.",
  1957: "The Soviet Union launched Sputnik.",
  1958: "NASA was established.",
  1959: "Alaska and Hawaii became US states.",
  1960: "The first televised presidential debate aired.",
  1961: "Yuri Gagarin became the first human in space.",
  1962: "John Glenn orbited the Earth.",
  1963: "Martin Luther King Jr. delivered his 'I Have a Dream' speech.",
  1964: "The Beatles appeared on The Ed Sullivan Show.",
  1965: "The first commercial communications satellite launched.",
  1966: "Star Trek premiered on television.",
  1967: "The first Super Bowl was played.",
  1968: "Apollo 8 orbited the Moon.",
  1969: "Neil Armstrong walked on the Moon.",
  1970: "The first Earth Day was celebrated.",
  1971: "The first email was sent.",
  1972: "The Watergate scandal began.",
  1973: "The first mobile phone call was made.",
  1974: "The Rubik's Cube was invented.",
  1975: "Microsoft was founded.",
  1976: "Apple Computer was founded.",
  1977: "Star Wars was released in theaters.",
  1978: "The first test-tube baby was born.",
  1979: "Sony introduced the Walkman.",
  1980: "Pac-Man was released.",
  1981: "MTV launched.",
  1982: "The first CD player went on sale.",
  1983: "The internet was born (TCP/IP adopted).",
  1984: "Apple introduced the Macintosh.",
  1985: "Nintendo Entertainment System launched in the US.",
  1986: "The Chernobyl disaster occurred.",
  1987: "The Simpsons first appeared on TV.",
  1988: "The first computer worm spread on the internet.",
  1989: "The Berlin Wall fell.",
  1990: "The World Wide Web was invented.",
  1991: "The Soviet Union dissolved.",
  1992: "The first text message was sent.",
  1993: "The first web browser (Mosaic) was released.",
  1994: "Amazon was founded.",
  1995: "eBay and Java were launched.",
  1996: "Dolly the sheep was cloned.",
  1997: "Netflix was founded.",
  1998: "Google was founded.",
  1999: "The euro currency was introduced.",
  2000: "The Y2K bug turned out to be a non-event.",
  2001: "Wikipedia was launched.",
  2002: "The Mars Odyssey began mapping Mars.",
  2003: "The Human Genome Project was completed.",
  2004: "Facebook was launched.",
  2005: "YouTube was founded.",
  2006: "Twitter was launched.",
  2007: "The first iPhone was released.",
  2008: "Bitcoin was conceptualized.",
  2009: "Bitcoin launched and WhatsApp was founded.",
  2010: "Instagram was launched.",
  2011: "Siri was introduced on the iPhone.",
  2012: "The Higgs boson was discovered.",
  2013: "Edward Snowden leaked NSA documents.",
  2014: "The Ice Bucket Challenge went viral.",
  2015: "SpaceX landed a rocket for the first time.",
  2016: "Pokémon GO took the world by storm.",
  2017: "The first image of a black hole was planned.",
  2018: "CRISPR babies were announced in China.",
  2019: "The first image of a black hole was captured.",
  2020: "COVID-19 pandemic changed the world.",
  2021: "The James Webb Space Telescope launched.",
  2022: "ChatGPT was released to the public.",
  2023: "AI became mainstream with large language models.",
  2024: "Multiple Mars missions advanced space exploration.",
  2025: "AI agents became widely available.",
};

const CURRENT_YEAR = 2026;

function getGeneration(year: number): string {
  for (const gen of generationData) {
    if (year >= gen.start && year <= gen.end) return gen.name;
  }
  return "Unknown";
}

function getDecade(year: number): string {
  const decade = Math.floor(year / 10) * 10;
  return `${decade}s`;
}

function getFunFact(year: number): string {
  return funFacts[year] || `An interesting year in history!`;
}

export default function BirthYearCalculator() {
  const [mode, setMode] = useState<"age" | "year">("age");
  const [ageInput, setAgeInput] = useState("");
  const [yearInput, setYearInput] = useState("");
  const [result, setResult] = useState<{
    birthYear?: number;
    birthYearAlt?: number;
    age?: number;
    generation: string;
    decade: string;
    funFact: string;
  } | null>(null);

  const calculate = useCallback(() => {
    if (mode === "age") {
      const age = parseInt(ageInput, 10);
      if (isNaN(age) || age < 0 || age > 200) return;
      const birthYear = CURRENT_YEAR - age;
      const birthYearAlt = birthYear - 1;
      setResult({
        birthYear,
        birthYearAlt,
        generation: getGeneration(birthYear),
        decade: getDecade(birthYear),
        funFact: getFunFact(birthYear),
      });
    } else {
      const year = parseInt(yearInput, 10);
      if (isNaN(year) || year < 1900 || year > CURRENT_YEAR) return;
      const age = CURRENT_YEAR - year;
      setResult({
        age,
        generation: getGeneration(year),
        decade: getDecade(year),
        funFact: getFunFact(year),
      });
    }
  }, [mode, ageInput, yearInput]);

  const reset = () => {
    setAgeInput("");
    setYearInput("");
    setResult(null);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button
            onClick={() => { setMode("age"); setResult(null); }}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "age" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Age → Birth Year
          </button>
          <button
            onClick={() => { setMode("year"); setResult(null); }}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "year" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Birth Year → Age
          </button>
        </div>

        {mode === "age" ? (
          <div className="mb-4">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Enter your age
            </label>
            <input
              type="number"
              value={ageInput}
              onChange={(e) => setAgeInput(e.target.value)}
              placeholder="e.g. 25"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        ) : (
          <div className="mb-4">
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Enter your birth year
            </label>
            <input
              type="number"
              value={yearInput}
              onChange={(e) => setYearInput(e.target.value)}
              placeholder="e.g. 2001"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        )}

        <div className="flex gap-2">
          <button onClick={calculate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Calculate
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Results</h2>

          {result.birthYear !== undefined && (
            <div className="mb-4">
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                Born in {result.birthYear} or {result.birthYearAlt}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                You were born in {result.birthYear} if you already had your birthday this year, or {result.birthYearAlt} if your birthday has not yet occurred.
              </p>
            </div>
          )}

          {result.age !== undefined && (
            <div className="mb-4">
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                {result.age} years old
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                You will turn {result.age + 1} later this year if your birthday has not passed, or you are already {result.age}.
              </p>
            </div>
          )}

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">Generation</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.generation}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">Decade Born</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{result.decade}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">Fun Fact</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{result.funFact}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Choose a mode: calculate birth year from age, or age from birth year.</li>
          <li>Enter your age or birth year in the input field.</li>
          <li>Click &ldquo;Calculate&rdquo; to see the results.</li>
          <li>View your generation, birth decade, and a fun fact about your birth year.</li>
          <li>Click &ldquo;Reset&rdquo; to start over with new values.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Birth Year Calculator helps you quickly determine your birth year from your current age or vice versa.
          It uses {CURRENT_YEAR} as the current year for calculations. The tool also identifies which generation you belong to,
          from Gen Alpha all the way back to the Greatest Generation. Additionally, it provides fun historical facts
          about the year you were born.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does it show two possible birth years?</h3>
            <p className="text-gray-700 dark:text-gray-300">Because your birth year depends on whether your birthday has already occurred this year. If you are 25, you could have been born in 2001 or 2000.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What generations are included?</h3>
            <p className="text-gray-700 dark:text-gray-300">Gen Alpha (2013+), Gen Z (1997-2012), Millennials (1981-1996), Gen X (1965-1980), Baby Boomers (1946-1964), Silent Generation (1928-1945), and Greatest Generation (1901-1927).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the current year always 2026?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, this tool uses 2026 as the reference year for all calculations.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if my birth year is before 1950?</h3>
            <p className="text-gray-700 dark:text-gray-300">The tool still calculates your age and generation correctly, though fun facts are primarily available for years 1950 onwards.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
