import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE_NAME, SITE_URL } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_NAME}. Learn how we handle your data and protect your privacy.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumb items={[{ label: "Privacy Policy" }]} />
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-gray-100">Privacy Policy</h1>

      <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p className="text-sm text-gray-500 dark:text-gray-400">Last updated: April 7, 2026</p>

        <p>
          This Privacy Policy describes how {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
          handles information when you use our website at {SITE_URL}.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Information We Collect</h2>
        <p>
          <strong>We do not collect personal information.</strong> All tools run entirely in your browser.
          No data you enter into any calculator or converter is sent to our servers or stored anywhere.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Local Storage</h2>
        <p>
          Some tools may use your browser&rsquo;s localStorage to save preferences (such as dark mode).
          This data stays on your device and is never transmitted to us.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Analytics</h2>
        <p>
          We may use privacy-respecting analytics to understand how visitors use the site (e.g., which tools
          are most popular). This data is aggregated and anonymous — we cannot identify individual visitors.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Advertising</h2>
        <p>
          We may display advertisements through Google AdSense or similar services. These third-party ad
          networks may use cookies and similar technologies to serve ads based on your prior visits to this
          or other websites. You can opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline dark:text-primary-400"
          >
            Google Ads Settings
          </a>.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Cookies</h2>
        <p>
          We do not set cookies ourselves. Third-party services (such as ad networks or analytics) may set
          cookies according to their own privacy policies.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Third-Party Links</h2>
        <p>
          Our site may contain links to external websites. We are not responsible for the privacy practices
          of other sites and encourage you to read their privacy policies.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Children&rsquo;s Privacy</h2>
        <p>
          Our site is not directed to children under 13. We do not knowingly collect information from children.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page with an
          updated revision date.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Contact</h2>
        <p>
          If you have questions about this Privacy Policy, please reach out through our{" "}
          <a href="/contact" className="text-primary-600 hover:underline dark:text-primary-400">contact page</a>.
        </p>
      </div>
    </div>
  );
}
