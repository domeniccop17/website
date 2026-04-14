import Link from "next/link";
import { Tool, categoryIcons } from "@/lib/tools";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="text-lg" aria-hidden="true">{categoryIcons[tool.category]}</span>
        <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-950 dark:text-primary-300">
          {tool.category}
        </span>
      </div>
      <h3 className="mb-1 font-semibold text-gray-900 group-hover:text-primary-600 dark:text-gray-100 dark:group-hover:text-primary-400">
        {tool.name}
      </h3>
      <p className="mb-3 flex-1 text-sm text-gray-600 dark:text-gray-400">
        {tool.description}
      </p>
      <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
        Use Tool &rarr;
      </span>
    </Link>
  );
}
