import Link from "next/link";
import { SITE_NAME } from "@/lib/tools";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center gap-4 text-sm text-gray-600 dark:text-gray-400 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <nav className="flex gap-4">
            <Link href="/about" className="hover:text-gray-900 dark:hover:text-gray-100">About</Link>
            <Link href="/privacy-policy" className="hover:text-gray-900 dark:hover:text-gray-100">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gray-900 dark:hover:text-gray-100">Contact</Link>
            <Link href="/sitemap.xml" className="hover:text-gray-900 dark:hover:text-gray-100">Sitemap</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
