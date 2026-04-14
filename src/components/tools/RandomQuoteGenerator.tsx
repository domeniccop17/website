"use client";

import { useState, useCallback } from "react";

interface Quote {
  text: string;
  author: string;
  category: string;
}

const QUOTES: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Motivational" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "Motivational" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "Motivational" },
  { text: "Believe you can and you are halfway there.", author: "Theodore Roosevelt", category: "Motivational" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "Motivational" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Motivational" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "Motivational" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "Motivational" },
  { text: "Your time is limited, do not waste it living someone else's life.", author: "Steve Jobs", category: "Motivational" },
  { text: "Everything you have ever wanted is on the other side of fear.", author: "George Addair", category: "Motivational" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "Motivational" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "Motivational" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "Motivational" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis", category: "Motivational" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Motivational" },
  { text: "I have not failed. I have just found 10,000 ways that will not work.", author: "Thomas Edison", category: "Funny" },
  { text: "I am so clever that sometimes I do not understand a single word of what I am saying.", author: "Oscar Wilde", category: "Funny" },
  { text: "The road to success is dotted with many tempting parking spaces.", author: "Will Rogers", category: "Funny" },
  { text: "People say nothing is impossible, but I do nothing every day.", author: "A.A. Milne", category: "Funny" },
  { text: "If at first you don't succeed, then skydiving definitely isn't for you.", author: "Steven Wright", category: "Funny" },
  { text: "I find television very educational. Every time someone turns it on, I go in the other room and read a book.", author: "Groucho Marx", category: "Funny" },
  { text: "Behind every great man is a woman rolling her eyes.", author: "Jim Carrey", category: "Funny" },
  { text: "A day without sunshine is like, you know, night.", author: "Steve Martin", category: "Funny" },
  { text: "The elevator to success is out of order. You will have to use the stairs, one step at a time.", author: "Joe Girard", category: "Funny" },
  { text: "Life is short. Smile while you still have teeth.", author: "Mallory Hopkins", category: "Funny" },
  { text: "I used to think I was indecisive. But now I am not so sure.", author: "Tommy Cooper", category: "Funny" },
  { text: "If you think you are too small to make a difference, try sleeping with a mosquito.", author: "Dalai Lama", category: "Funny" },
  { text: "Common sense is like deodorant. The people who need it most never use it.", author: "Anonymous", category: "Funny" },
  { text: "Adults are always asking children what they want to be when they grow up because they are looking for ideas.", author: "Paula Poundstone", category: "Funny" },
  { text: "The unexamined life is not worth living.", author: "Socrates", category: "Philosophical" },
  { text: "I think, therefore I am.", author: "Rene Descartes", category: "Philosophical" },
  { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates", category: "Philosophical" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle", category: "Philosophical" },
  { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche", category: "Philosophical" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama", category: "Philosophical" },
  { text: "The mind is everything. What you think, you become.", author: "Buddha", category: "Philosophical" },
  { text: "One cannot step twice in the same river.", author: "Heraclitus", category: "Philosophical" },
  { text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", author: "Ralph Waldo Emerson", category: "Philosophical" },
  { text: "Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.", author: "Jean-Paul Sartre", category: "Philosophical" },
  { text: "The happiness of your life depends upon the quality of your thoughts.", author: "Marcus Aurelius", category: "Philosophical" },
  { text: "No man ever steps in the same river twice, for it is not the same river and he is not the same man.", author: "Heraclitus", category: "Philosophical" },
  { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle", category: "Philosophical" },
  { text: "In three words I can sum up everything I have learned about life: it goes on.", author: "Robert Frost", category: "Life" },
  { text: "Life is what happens when you are busy making other plans.", author: "John Lennon", category: "Life" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "Life" },
  { text: "Get busy living or get busy dying.", author: "Stephen King", category: "Life" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West", category: "Life" },
  { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius", category: "Life" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela", category: "Life" },
  { text: "Life is a journey, not a destination.", author: "Ralph Waldo Emerson", category: "Life" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "Life" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "Life" },
  { text: "Life is 10% what happens to you and 90% how you react to it.", author: "Charles R. Swindoll", category: "Life" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi", category: "Life" },
  { text: "Go confidently in the direction of your dreams. Live the life you have imagined.", author: "Henry David Thoreau", category: "Life" },
  { text: "Success is not the key to happiness. Happiness is the key to success.", author: "Albert Schweitzer", category: "Success" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "Success" },
  { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller", category: "Success" },
  { text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson", category: "Success" },
  { text: "The secret of success is to do the common thing uncommonly well.", author: "John D. Rockefeller Jr.", category: "Success" },
  { text: "It is better to fail in originality than to succeed in imitation.", author: "Herman Melville", category: "Success" },
  { text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill", category: "Success" },
  { text: "Try not to become a man of success. Rather become a man of value.", author: "Albert Einstein", category: "Success" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt", category: "Success" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar", category: "Success" },
  { text: "Opportunities don't happen. You create them.", author: "Chris Grosser", category: "Success" },
  { text: "Don't count the days, make the days count.", author: "Muhammad Ali", category: "Success" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra", category: "Success" },
  { text: "If you want to achieve greatness, stop asking for permission.", author: "Anonymous", category: "Success" },
  { text: "Things work out best for those who make the best of how things work out.", author: "John Wooden", category: "Success" },
  { text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.", author: "Mother Teresa", category: "Love" },
  { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn", category: "Love" },
  { text: "Love all, trust a few, do wrong to none.", author: "William Shakespeare", category: "Love" },
  { text: "We accept the love we think we deserve.", author: "Stephen Chbosky", category: "Love" },
  { text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.", author: "Lao Tzu", category: "Love" },
  { text: "The greatest thing you will ever learn is just to love and be loved in return.", author: "Nat King Cole", category: "Love" },
  { text: "Where there is love there is life.", author: "Mahatma Gandhi", category: "Love" },
  { text: "You know you are in love when you cannot fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss", category: "Love" },
  { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle", category: "Love" },
  { text: "A loving heart is the truest wisdom.", author: "Charles Dickens", category: "Love" },
  { text: "To love and be loved is to feel the sun from both sides.", author: "David Viscott", category: "Love" },
  { text: "Keep love in your heart. A life without it is like a sunless garden when the flowers are dead.", author: "Oscar Wilde", category: "Love" },
  { text: "Love is not about how much you say I love you, but how much you prove that it is true.", author: "Anonymous", category: "Love" },
  { text: "The greatest happiness of life is the conviction that we are loved.", author: "Victor Hugo", category: "Love" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein", category: "Motivational" },
  { text: "The mind is its own place, and in itself can make a heaven of hell, a hell of heaven.", author: "John Milton", category: "Philosophical" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin", category: "Success" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "Motivational" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson", category: "Life" },
  { text: "When you reach the end of your rope, tie a knot in it and hang on.", author: "Franklin D. Roosevelt", category: "Motivational" },
  { text: "Everything has beauty, but not everyone sees it.", author: "Confucius", category: "Philosophical" },
  { text: "Life shrinks or expands in proportion to one's courage.", author: "Anais Nin", category: "Life" },
  { text: "If you look at what you have in life, you will always have more.", author: "Oprah Winfrey", category: "Life" },
  { text: "The best preparation for tomorrow is doing your best today.", author: "H. Jackson Brown Jr.", category: "Motivational" },
  { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein", category: "Success" },
  { text: "What we achieve inwardly will change outer reality.", author: "Plutarch", category: "Philosophical" },
  { text: "Not how long, but how well you have lived is the main thing.", author: "Seneca", category: "Life" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan", category: "Motivational" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin", category: "Success" },
  { text: "The only way to have a friend is to be one.", author: "Ralph Waldo Emerson", category: "Love" },
  { text: "We may encounter many defeats but we must not be defeated.", author: "Maya Angelou", category: "Motivational" },
  { text: "Imagination is more important than knowledge.", author: "Albert Einstein", category: "Philosophical" },
  { text: "Change your thoughts and you change your world.", author: "Norman Vincent Peale", category: "Life" },
];

const CATEGORIES = ["All", "Motivational", "Funny", "Philosophical", "Life", "Success", "Love"];

export default function RandomQuoteGenerator() {
  const [category, setCategory] = useState("All");
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredQuotes = category === "All" ? QUOTES : QUOTES.filter((q) => q.category === category);

  const getRandomQuote = useCallback(() => {
    const pool = category === "All" ? QUOTES : QUOTES.filter((q) => q.category === category);
    if (pool.length === 0) return;
    const idx = Math.floor(Math.random() * pool.length);
    setCurrentQuote(pool[idx]);
    setCopied(false);
  }, [category]);

  const handleCopy = () => {
    if (!currentQuote) return;
    navigator.clipboard.writeText(`"${currentQuote.text}" — ${currentQuote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCurrentQuote(null);
    setCategory("All");
    setCopied(false);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Category filter */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategory(cat); setCopied(false); }}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {cat} ({cat === "All" ? QUOTES.length : QUOTES.filter((q) => q.category === cat).length})
              </button>
            ))}
          </div>
        </div>

        {/* Quote display */}
        {currentQuote ? (
          <div className="mb-6 rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <div className="mb-4 text-4xl text-primary-300 dark:text-primary-700">&ldquo;</div>
            <p className="mb-4 text-xl font-medium leading-relaxed text-gray-900 dark:text-gray-100">
              {currentQuote.text}
            </p>
            <p className="text-right text-gray-600 dark:text-gray-400">
              &mdash; {currentQuote.author}
            </p>
            <div className="mt-2 text-right">
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                {currentQuote.category}
              </span>
            </div>
          </div>
        ) : (
          <div className="mb-6 rounded-lg bg-gray-50 p-8 text-center dark:bg-gray-800">
            <p className="text-lg text-gray-500 dark:text-gray-400">
              Click the button below to get a random quote from {filteredQuotes.length} quotes.
            </p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={getRandomQuote}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            {currentQuote ? "New Quote" : "Get Quote"}
          </button>
          {currentQuote && (
            <button
              onClick={handleCopy}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              {copied ? "Copied!" : "Copy Quote"}
            </button>
          )}
          <button
            onClick={handleReset}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-1 text-gray-700 dark:text-gray-300">
          <li>Choose a category or leave it on &ldquo;All&rdquo; for any quote.</li>
          <li>Click &ldquo;Get Quote&rdquo; to see a random quote.</li>
          <li>Click &ldquo;New Quote&rdquo; to get another one.</li>
          <li>Use &ldquo;Copy Quote&rdquo; to copy it to your clipboard in share-ready format.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This random quote generator draws from a curated collection of over 100 quotes spanning motivational, philosophical, humorous, and inspirational categories. Quotes have been attributed to their original authors wherever possible. The collection includes wisdom from ancient philosophers like Socrates and Aristotle, to modern figures like Steve Jobs and Oprah Winfrey, giving you a broad range of perspectives to draw from for daily inspiration or social media sharing.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many quotes are available?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The collection currently contains {QUOTES.length} quotes across 6 categories.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I get a quote I have already seen?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, quotes are selected randomly so you may see the same one again. With {QUOTES.length} quotes, repeats become less likely.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these quotes verified?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">We have done our best to attribute quotes correctly. However, some famous quotes are commonly misattributed, so we recommend verifying if using for formal purposes.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use these quotes on social media?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Absolutely! Use the copy button to get a share-ready format with the author attribution included.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How are the categories organized?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Quotes are grouped into Motivational, Funny, Philosophical, Life, Success, and Love. Each quote is assigned to its most relevant category.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
