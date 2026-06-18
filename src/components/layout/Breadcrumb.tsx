"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronRight } from "react-icons/fi";
import { useMemo } from "react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

const SPECIAL_LABELS: Record<string, string> = {
  aeo: "AEO",
  geo: "GEO",
  "ai-seo": "AI SEO",
  "local-seo": "Local SEO",
  "technical-seo": "Technical SEO",
  faq: "FAQ",
  faqs: "FAQs",
  chatgpt: "ChatGPT",
};

export default function Breadcrumb() {
  const pathname = usePathname();

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    const segments = pathname
      .split("/")
      .filter(Boolean);

    const items: BreadcrumbItem[] = [
      {
        label: "Home",
        href: "/",
      },
    ];

    segments.forEach((segment, index) => {
      const href =
        "/" + segments.slice(0, index + 1).join("/");

      items.push({
        label: formatSegment(segment),
        href,
      });
    });

    return items;
  }, [pathname]);

  const breadcrumbSchema = useMemo(() => {
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://aiseoacademy.com";

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(
        (item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item:
            item.href === "/"
              ? siteUrl
              : `${siteUrl}${item.href}`,
        })
      ),
    };
  }, [breadcrumbs]);

  if (pathname === "/") {
    return null;
  }

  return (
    <>
      {/* JSON-LD Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema
          ),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <ol className="flex flex-wrap items-center gap-y-2 text-sm">
            {breadcrumbs.map((item, index) => {
              const isLast =
                index === breadcrumbs.length - 1;

              return (
                <li
                  key={item.href}
                  className="flex items-center"
                >
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="font-medium text-slate-900"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={item.href}
                        className="text-slate-500 transition-colors duration-200 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                        {item.label}
                      </Link>

                      <FiChevronRight
                        className="mx-2 shrink-0 text-slate-400"
                        size={14}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}

/**
 * Convert URL slug into human readable title
 *
 * Examples:
 * answer-engine-optimization
 * => Answer Engine Optimization
 *
 * technical-seo
 * => Technical SEO
 *
 * chatgpt-optimization
 * => ChatGPT Optimization
 */
function formatSegment(segment: string): string {
  if (SPECIAL_LABELS[segment]) {
    return SPECIAL_LABELS[segment];
  }

  return segment
    .split("-")
    .map((word) => {
      const lowerWord = word.toLowerCase();

      if (SPECIAL_LABELS[lowerWord]) {
        return SPECIAL_LABELS[lowerWord];
      }

      return (
        word.charAt(0).toUpperCase() +
        word.slice(1)
      );
    })
    .join(" ");
}