import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_NAME} — 100 free online calculators, converters, and generators built to help you get quick answers.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumb items={[{ label: "About" }]} />
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-gray-100">About {SITE_NAME}</h1>

      <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p>
          {SITE_NAME} is a collection of 100 free online tools designed to help you with everyday calculations,
          conversions, and quick tasks. From finance and health calculators to unit converters and fun generators,
          every tool runs entirely in your browser with no signup required.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Why We Built This</h2>
        <p>
          We got tired of visiting bloated websites packed with ads just to calculate a tip or convert a temperature.
          {SITE_NAME} is built to be fast, clean, and useful. Every tool loads instantly, works on any device, and
          gives you the answer without distractions.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">How It Works</h2>
        <p>
          All calculations run directly in your browser using JavaScript. Your data is never sent to a server,
          never stored, and never shared. We use well-known formulas and standards (like WHO BMI categories,
          US federal tax brackets, and standard conversion factors) to ensure accuracy.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Accuracy</h2>
        <p>
          While we strive for accuracy, these tools are for informational and educational purposes only.
          For financial, medical, or legal decisions, always consult a qualified professional.
          If you spot an error, please let us know through our <a href="/contact" className="text-primary-600 hover:underline dark:text-primary-400">contact page</a>.
        </p>
      </div>
    </div>
  );
}
