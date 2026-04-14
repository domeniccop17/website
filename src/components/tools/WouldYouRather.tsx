"use client";

import { useState, useEffect, useCallback } from "react";

interface Question {
  a: string;
  b: string;
}

const QUESTIONS: Question[] = [
  { a: "Be able to fly", b: "Be able to read minds" },
  { a: "Live in the mountains", b: "Live by the ocean" },
  { a: "Always be 10 minutes late", b: "Always be 20 minutes early" },
  { a: "Have unlimited money", b: "Have unlimited time" },
  { a: "Be able to speak every language", b: "Be able to play every instrument" },
  { a: "Never use social media again", b: "Never watch TV or movies again" },
  { a: "Travel 100 years into the past", b: "Travel 100 years into the future" },
  { a: "Have a personal chef", b: "Have a personal trainer" },
  { a: "Always be too warm", b: "Always be too cold" },
  { a: "Live without music", b: "Live without movies" },
  { a: "Be famous but unhappy", b: "Be unknown but happy" },
  { a: "Have super strength", b: "Have super speed" },
  { a: "Know the date of your death", b: "Know the cause of your death" },
  { a: "Have a rewind button for life", b: "Have a pause button for life" },
  { a: "Be the funniest person alive", b: "Be the smartest person alive" },
  { a: "Win the lottery", b: "Live twice as long" },
  { a: "Have no phone for a year", b: "Have no computer for a year" },
  { a: "Always speak your mind", b: "Never speak again" },
  { a: "Be a famous athlete", b: "Be a famous musician" },
  { a: "Have unlimited storage on your devices", b: "Have unlimited battery life on all devices" },
  { a: "Be able to control fire", b: "Be able to control water" },
  { a: "Be stuck in an elevator", b: "Be stuck on a ski lift" },
  { a: "Know everything about the past", b: "Know everything about the future" },
  { a: "Have free Wi-Fi everywhere", b: "Have free coffee everywhere" },
  { a: "Be invisible for a day", b: "Be able to fly for a day" },
  { a: "Never have to sleep", b: "Never have to eat" },
  { a: "Explore deep space", b: "Explore the deep ocean" },
  { a: "Be a morning person", b: "Be a night owl" },
  { a: "Have no homework ever again", b: "Be paid for doing homework" },
  { a: "Be the best player on a losing team", b: "Be the worst player on a winning team" },
  { a: "Have a magic carpet", b: "Have a jetpack" },
  { a: "Live in a treehouse", b: "Live in a houseboat" },
  { a: "Always have perfect hair", b: "Always have perfect skin" },
  { a: "Be able to talk to animals", b: "Be able to talk to plants" },
  { a: "Be a vampire", b: "Be a werewolf" },
  { a: "Have a photographic memory", b: "Have an IQ of 200" },
  { a: "Live in a world without laws", b: "Live in a world where you make all the laws" },
  { a: "Be extremely lucky", b: "Be extremely talented" },
  { a: "Go back to age 5 with all your memories", b: "Skip ahead to age 45 with $10 million" },
  { a: "Never get stuck in traffic again", b: "Never get a cold again" },
  { a: "Have a personal assistant robot", b: "Have a self-driving car" },
  { a: "Be the first person on Mars", b: "Cure a major disease" },
  { a: "Only eat pizza forever", b: "Never eat pizza again" },
  { a: "Have teleportation power", b: "Have time-travel power" },
  { a: "Be a great singer", b: "Be a great dancer" },
  { a: "Always know when someone is lying", b: "Always get away with lying" },
  { a: "Live in a big city forever", b: "Live in the countryside forever" },
  { a: "Have an extra hour every day", b: "Have an extra $100 every day" },
  { a: "Be able to breathe underwater", b: "Be able to walk through walls" },
  { a: "Give up all social media", b: "Give up all streaming services" },
];

type Votes = Record<number, { a: number; b: number }>;

export default function WouldYouRather() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [voted, setVoted] = useState<"a" | "b" | null>(null);
  const [votes, setVotes] = useState<Votes>({});
  const [totalAnswered, setTotalAnswered] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("wyr-votes");
      if (stored) setVotes(JSON.parse(stored));
      const answered = localStorage.getItem("wyr-answered");
      if (answered) setTotalAnswered(parseInt(answered) || 0);
    } catch {
      // ignore
    }
    setQuestionIndex(Math.floor(Math.random() * QUESTIONS.length));
  }, []);

  const saveVotes = useCallback((newVotes: Votes, newTotal: number) => {
    try {
      localStorage.setItem("wyr-votes", JSON.stringify(newVotes));
      localStorage.setItem("wyr-answered", String(newTotal));
    } catch {
      // ignore
    }
  }, []);

  const handleVote = (choice: "a" | "b") => {
    if (voted) return;
    setVoted(choice);
    const current = votes[questionIndex] || { a: 0, b: 0 };
    const updated = {
      ...votes,
      [questionIndex]: {
        a: current.a + (choice === "a" ? 1 : 0),
        b: current.b + (choice === "b" ? 1 : 0),
      },
    };
    const newTotal = totalAnswered + 1;
    setVotes(updated);
    setTotalAnswered(newTotal);
    saveVotes(updated, newTotal);
  };

  const nextQuestion = () => {
    const next = (questionIndex + 1) % QUESTIONS.length;
    setQuestionIndex(next);
    setVoted(null);
  };

  const randomQuestion = () => {
    const idx = Math.floor(Math.random() * QUESTIONS.length);
    setQuestionIndex(idx);
    setVoted(null);
  };

  const handleReset = () => {
    setVotes({});
    setTotalAnswered(0);
    setVoted(null);
    setQuestionIndex(Math.floor(Math.random() * QUESTIONS.length));
    try {
      localStorage.removeItem("wyr-votes");
      localStorage.removeItem("wyr-answered");
    } catch {
      // ignore
    }
  };

  const question = QUESTIONS[questionIndex];
  const qVotes = votes[questionIndex] || { a: 0, b: 0 };
  const totalQVotes = qVotes.a + qVotes.b;
  const pctA = totalQVotes > 0 ? Math.round((qVotes.a / totalQVotes) * 100) : 50;
  const pctB = totalQVotes > 0 ? Math.round((qVotes.b / totalQVotes) * 100) : 50;

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Stats */}
        <div className="mb-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>Question {questionIndex + 1} of {QUESTIONS.length}</span>
          <span>{totalAnswered} total answers</span>
        </div>

        {/* Question header */}
        <h3 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
          Would You Rather...
        </h3>

        {/* Options */}
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => handleVote("a")}
            disabled={voted !== null}
            className={`relative rounded-lg border-2 p-6 text-left transition-all ${
              voted === "a"
                ? "border-primary-500 bg-primary-50 dark:bg-primary-950"
                : voted === "b"
                  ? "border-gray-200 opacity-60 dark:border-gray-700"
                  : "border-gray-200 hover:border-primary-300 hover:bg-primary-50 dark:border-gray-700 dark:hover:border-primary-700 dark:hover:bg-primary-950"
            }`}
          >
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
              Option A
            </span>
            <span className="block text-lg font-medium text-gray-900 dark:text-gray-100">
              {question.a}
            </span>
            {voted && (
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-primary-600 dark:text-primary-400">{pctA}%</span>
                  <span className="text-gray-500 dark:text-gray-400">{qVotes.a} votes</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="h-full rounded-full bg-primary-500 transition-all duration-500"
                    style={{ width: `${pctA}%` }}
                  />
                </div>
              </div>
            )}
          </button>

          <button
            onClick={() => handleVote("b")}
            disabled={voted !== null}
            className={`relative rounded-lg border-2 p-6 text-left transition-all ${
              voted === "b"
                ? "border-primary-500 bg-primary-50 dark:bg-primary-950"
                : voted === "a"
                  ? "border-gray-200 opacity-60 dark:border-gray-700"
                  : "border-gray-200 hover:border-primary-300 hover:bg-primary-50 dark:border-gray-700 dark:hover:border-primary-700 dark:hover:bg-primary-950"
            }`}
          >
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
              Option B
            </span>
            <span className="block text-lg font-medium text-gray-900 dark:text-gray-100">
              {question.b}
            </span>
            {voted && (
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-primary-600 dark:text-primary-400">{pctB}%</span>
                  <span className="text-gray-500 dark:text-gray-400">{qVotes.b} votes</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="h-full rounded-full bg-primary-500 transition-all duration-500"
                    style={{ width: `${pctB}%` }}
                  />
                </div>
              </div>
            )}
          </button>
        </div>

        {/* Reveal / Next */}
        {voted && (
          <div className="mt-4 text-center">
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
              {pctA > pctB
                ? `Option A is more popular (${pctA}% vs ${pctB}%)`
                : pctB > pctA
                  ? `Option B is more popular (${pctB}% vs ${pctA}%)`
                  : "It's a tie!"}
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            onClick={nextQuestion}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            Next Question
          </button>
          <button
            onClick={randomQuestion}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Random Question
          </button>
          <button
            onClick={handleReset}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Reset All Votes
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-1 text-gray-700 dark:text-gray-300">
          <li>Read the &ldquo;Would You Rather&rdquo; question presented.</li>
          <li>Click on Option A or Option B to cast your vote.</li>
          <li>After voting, see the percentage breakdown and which option is more popular.</li>
          <li>Click &ldquo;Next Question&rdquo; or &ldquo;Random Question&rdquo; to continue.</li>
          <li>Your votes are saved locally — come back anytime to keep playing.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Would You Rather is a classic party and icebreaker game where players must choose between two hypothetical scenarios. This version features {QUESTIONS.length} unique questions covering a range of topics from superpowers and lifestyle choices to philosophical dilemmas. All votes are stored locally in your browser using localStorage, so your voting history persists across sessions. The percentage results reflect votes from your device only — it is a fun personal game, not a global poll.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many questions are there?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">There are currently {QUESTIONS.length} unique questions in the collection.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are the vote percentages from all users?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No, votes are stored locally on your device only. The percentages reflect your personal voting history.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I reset my votes?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, click &ldquo;Reset All Votes&rdquo; to clear your entire voting history and start fresh.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I share a specific question?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">You can copy the question text manually. Each question is randomly selected, so sharing a direct link to a specific question is not currently supported.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is there a right or wrong answer?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No! Every question is purely hypothetical and meant for fun. There are no right or wrong answers — just interesting choices.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
