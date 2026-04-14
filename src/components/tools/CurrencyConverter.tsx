"use client";

import { useState, useMemo } from "react";

// Static rates with USD as base (approximate rates as of January 2025)
const RATES: Record<string, { rate: number; name: string; symbol: string }> = {
  USD: { rate: 1, name: "US Dollar", symbol: "$" },
  EUR: { rate: 0.9210, name: "Euro", symbol: "\u20AC" },
  GBP: { rate: 0.7890, name: "British Pound", symbol: "\u00A3" },
  JPY: { rate: 157.50, name: "Japanese Yen", symbol: "\u00A5" },
  CAD: { rate: 1.4380, name: "Canadian Dollar", symbol: "C$" },
  AUD: { rate: 1.6020, name: "Australian Dollar", symbol: "A$" },
  CHF: { rate: 0.9040, name: "Swiss Franc", symbol: "CHF" },
  CNY: { rate: 7.2980, name: "Chinese Yuan", symbol: "\u00A5" },
  INR: { rate: 85.65, name: "Indian Rupee", symbol: "\u20B9" },
  MXN: { rate: 20.42, name: "Mexican Peso", symbol: "MX$" },
  BRL: { rate: 6.18, name: "Brazilian Real", symbol: "R$" },
  KRW: { rate: 1465.00, name: "South Korean Won", symbol: "\u20A9" },
  SGD: { rate: 1.3590, name: "Singapore Dollar", symbol: "S$" },
  HKD: { rate: 7.8120, name: "Hong Kong Dollar", symbol: "HK$" },
  NOK: { rate: 11.29, name: "Norwegian Krone", symbol: "kr" },
  SEK: { rate: 11.04, name: "Swedish Krona", symbol: "kr" },
  DKK: { rate: 6.8740, name: "Danish Krone", symbol: "kr" },
  NZD: { rate: 1.7760, name: "New Zealand Dollar", symbol: "NZ$" },
  ZAR: { rate: 18.82, name: "South African Rand", symbol: "R" },
  THB: { rate: 34.25, name: "Thai Baht", symbol: "\u0E3F" },
  TRY: { rate: 35.60, name: "Turkish Lira", symbol: "\u20BA" },
  AED: { rate: 3.6725, name: "UAE Dirham", symbol: "AED" },
  SAR: { rate: 3.7500, name: "Saudi Riyal", symbol: "SAR" },
  PLN: { rate: 4.0250, name: "Polish Zloty", symbol: "z\u0142" },
  CZK: { rate: 23.58, name: "Czech Koruna", symbol: "K\u010D" },
  ILS: { rate: 3.6350, name: "Israeli Shekel", symbol: "\u20AA" },
  PHP: { rate: 58.10, name: "Philippine Peso", symbol: "\u20B1" },
  MYR: { rate: 4.4720, name: "Malaysian Ringgit", symbol: "RM" },
  TWD: { rate: 32.75, name: "Taiwan Dollar", symbol: "NT$" },
  IDR: { rate: 16280, name: "Indonesian Rupiah", symbol: "Rp" },
};

const CURRENCY_CODES = Object.keys(RATES);

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const result = useMemo(() => {
    const val = parseFloat(amount);
    if (!val || val <= 0) return null;

    const fromRate = RATES[fromCurrency].rate;
    const toRate = RATES[toCurrency].rate;
    // Convert: amount in fromCurrency -> USD -> toCurrency
    const inUSD = val / fromRate;
    const converted = inUSD * toRate;

    // Exchange rate: 1 fromCurrency = ? toCurrency
    const exchangeRate = toRate / fromRate;

    return {
      converted: converted.toFixed(2),
      exchangeRate: exchangeRate.toFixed(6),
    };
  }, [amount, fromCurrency, toCurrency]);

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const reset = () => {
    setAmount("");
    setFromCurrency("USD");
    setToCurrency("EUR");
  };

  const copyResult = () => {
    if (!result) return;
    const text = `${amount} ${fromCurrency} = ${fmtNum(result.converted)} ${toCurrency}\nRate: 1 ${fromCurrency} = ${result.exchangeRate} ${toCurrency}`;
    navigator.clipboard.writeText(text);
  };

  const fmtNum = (v: string) =>
    parseFloat(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <div>
            <label htmlFor="cc-amount" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Amount</label>
            <input id="cc-amount" type="number" min="0" step="0.01" aria-label="Amount to convert" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>

          <div className="flex items-end justify-center">
            <button onClick={swap} aria-label="Swap currencies" className="rounded-lg border border-gray-300 p-2.5 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
              </svg>
            </button>
          </div>

          <div className="hidden sm:block" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cc-from" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
            <select id="cc-from" aria-label="From currency" value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {CURRENCY_CODES.map((code) => (
                <option key={code} value={code}>{code} - {RATES[code].name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="cc-to" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">To</label>
            <select id="cc-to" aria-label="To currency" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {CURRENCY_CODES.map((code) => (
                <option key={code} value={code}>{code} - {RATES[code].name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {result && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>

        {result && (
          <div className="mt-6 rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {amount} {fromCurrency} =
            </p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {RATES[toCurrency].symbol} {fmtNum(result.converted)} {toCurrency}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              1 {fromCurrency} = {result.exchangeRate} {toCurrency}
            </p>
          </div>
        )}

        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Rates last updated: January 2025. For live rates, check your bank or a financial data provider.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the amount you want to convert.</li>
          <li>Select the source currency from the &quot;From&quot; dropdown.</li>
          <li>Select the target currency from the &quot;To&quot; dropdown.</li>
          <li>Use the swap button to quickly reverse the conversion direction.</li>
          <li>View the converted amount and exchange rate instantly. Use Copy Result to save.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This currency converter supports 30 major world currencies and uses cross-rates calculated from USD base rates. The conversion formula is: Converted Amount = (Amount / From Rate) x To Rate, where rates are expressed as units of currency per 1 USD. Exchange rates are static and based on approximate market rates from January 2025. Real exchange rates fluctuate constantly due to market forces, central bank policies, and economic indicators. For actual financial transactions, always check current rates with your bank or broker, as they may also charge conversion fees or spreads.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these exchange rates live?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. These are static rates based on approximate market values as of January 2025. Live exchange rates change every second during market hours. For current rates, check financial data providers like XE, Google Finance, or your bank.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is the rate my bank gives me different?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Banks and currency exchange services add a markup (spread) to the mid-market rate, typically 1-3% for major currencies. Airport exchange kiosks may charge even more. The rates shown here are approximate mid-market rates without any markup.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a cross rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A cross rate is the exchange rate between two currencies that are both valued against a third currency (in this case, USD). For example, to convert EUR to JPY, we first convert EUR to USD, then USD to JPY.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are pegged currencies?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Some currencies maintain a fixed (pegged) exchange rate against the USD. For example, the UAE Dirham (AED) is pegged at approximately 3.6725 per USD, and the Saudi Riyal (SAR) is pegged at 3.75 per USD. These rates remain extremely stable.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Which currency pairs are most traded?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The most traded pair globally is EUR/USD, followed by USD/JPY, GBP/USD, and USD/CHF. These are known as &quot;major pairs.&quot; The forex market trades over $7.5 trillion per day, making it the largest financial market in the world.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How often do exchange rates change?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Exchange rates for freely floating currencies change continuously during forex market hours (24 hours a day, 5 days a week). Major events like central bank interest rate decisions, economic data releases, and geopolitical events can cause significant rate movements.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
