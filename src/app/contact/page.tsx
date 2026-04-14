import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import { SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact the ${SITE_NAME} team. Report bugs, suggest new tools, or ask questions.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumb items={[{ label: "Contact" }]} />
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-gray-100">Contact Us</h1>

      <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p>
          Have a question, found a bug, or want to suggest a new tool? We&rsquo;d love to hear from you.
          Fill out the form below and we&rsquo;ll get back to you as soon as possible.
        </p>

        <ContactForm />

        <p className="pt-4 text-sm text-gray-500 dark:text-gray-400">
          You can also reach us by email at <strong>contact@{SITE_NAME.toLowerCase()}.com</strong>.
        </p>
      </div>
    </div>
  );
}
