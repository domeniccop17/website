import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tools, getRelatedTools, SITE_NAME, SITE_URL } from "@/lib/tools";
import Breadcrumb from "@/components/Breadcrumb";
import ToolCard from "@/components/ToolCard";
import ToolRenderer from "@/components/ToolRenderer";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const tool = tools.find((t) => t.slug === params.slug);
  if (!tool) return {};

  const title = `${tool.name} — Free Online ${tool.name} | ${SITE_NAME}`;
  const description = tool.description;
  const url = `${SITE_URL}/tools/${tool.slug}`;

  return {
    title,
    description,
    keywords: `${tool.name.toLowerCase()}, free ${tool.name.toLowerCase()}, online ${tool.category.toLowerCase()}, calculator, converter, ${tool.slug.replace(/-/g, " ")}`,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default function ToolPage({ params }: Props) {
  const tool = tools.find((t) => t.slug === params.slug);
  if (!tool) notFound();

  const related = getRelatedTools(tool.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory: tool.category,
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: tool.category, item: `${SITE_URL}/#${tool.category}` },
      { "@type": "ListItem", position: 3, name: tool.name, item: `${SITE_URL}/tools/${tool.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Breadcrumb
          items={[
            { label: tool.category },
            { label: tool.name },
          ]}
        />

        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100">{tool.name}</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">{tool.description}</p>

        {/* ADSENSE_SLOT_1 */}

        <ToolRenderer slug={tool.slug} name={tool.name} />

        {/* ADSENSE_SLOT_2 */}

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Related Tools</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
