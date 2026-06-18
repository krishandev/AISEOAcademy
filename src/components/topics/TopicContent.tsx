"use client";

import Image from "next/image";
import Link from "next/link";
import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  FiClock,
  FiUser,
  FiCalendar,
  FiFacebook,
  FiLinkedin,
  FiTwitter,
  FiArrowLeft,
  FiArrowRight,
  FiCopy,
  FiCheck,
} from "react-icons/fi";

export interface FAQ {
  question: string;
  answer: string;
}

export interface NavigationTopic {
  title: string;
  slug: string;
}

export interface RelatedTopic {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
}

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

export interface TopicContentProps {
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  videoUrl?: string;
  estimatedReadTime?: number;
  courseTitle?: string;
  courseSlug?: string;
  author?: string;
  lastUpdated?: string;
  faqs?: FAQ[];
  previousTopic?: NavigationTopic;
  nextTopic?: NavigationTopic;
  relatedTopics?: RelatedTopic[];
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function TopicContent({
  title,
  slug,
  content,
  excerpt,
  featuredImage,
  videoUrl,
  estimatedReadTime,
  courseTitle,
  courseSlug,
  author,
  lastUpdated,
  faqs = [],
  previousTopic,
  nextTopic,
  relatedTopics = [],
}: TopicContentProps) {
  const articleRef =
    useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] =
    useState(0);

  const [activeHeading, setActiveHeading] =
    useState("");

  const [copiedCode, setCopiedCode] =
    useState("");

  /**
   * Generate heading ids
   */
  const processedContent = useMemo(() => {
    return content.replace(
      /<(h2|h3)>(.*?)<\/(h2|h3)>/gi,
      (_, tag, text) => {
        const id = slugify(text);

        return `<${tag} id="${id}">${text}</${tag}>`;
      }
    );
  }, [content]);

  /**
   * Extract TOC
   */
  const tocItems = useMemo<
    HeadingItem[]
  >(() => {
    const headings: HeadingItem[] = [];

    const regex =
      /<(h2|h3)\s+id="([^"]+)".*?>(.*?)<\/(h2|h3)>/gi;

    let match;

    while (
      (match = regex.exec(
        processedContent
      )) !== null
    ) {
      headings.push({
        id: match[2],
        text: match[3]
          .replace(/<[^>]+>/g, "")
          .trim(),
        level:
          match[1] === "h2"
            ? 2
            : 3,
      });
    }

    return headings;
  }, [processedContent]);

  /**
   * Reading Progress
   */
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.scrollY;

      const documentHeight =
        document.documentElement
          .scrollHeight -
        window.innerHeight;

      const progress =
        (scrollTop /
          documentHeight) *
        100;

      setScrollProgress(
        Math.min(progress, 100)
      );
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  /**
   * Active Heading
   */
  useEffect(() => {
    const headings =
      document.querySelectorAll(
        "h2[id], h3[id]"
      );

    if (!headings.length) return;

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach(
            (entry) => {
              if (
                entry.isIntersecting
              ) {
                setActiveHeading(
                  entry.target.id
                );
              }
            }
          );
        },
        {
          rootMargin:
            "-30% 0px -60% 0px",
        }
      );

    headings.forEach((heading) =>
      observer.observe(heading)
    );

    return () =>
      observer.disconnect();
  }, [processedContent]);

  /**
   * Copy Code
   */
  useEffect(() => {
    const blocks =
      document.querySelectorAll(
        "pre"
      );

    blocks.forEach((block) => {
      if (
        block.querySelector(
          ".copy-btn"
        )
      )
        return;

      const button =
        document.createElement(
          "button"
        );

      button.innerText = "Copy";

      button.className =
        "copy-btn absolute top-3 right-3 text-xs bg-slate-800 text-white px-3 py-1 rounded";

      button.onclick = async () => {
        const code =
          block.querySelector(
            "code"
          )?.textContent || "";

        await navigator.clipboard.writeText(
          code
        );

        setCopiedCode(code);

        button.innerText =
          "Copied";

        setTimeout(() => {
          button.innerText =
            "Copy";
        }, 2000);
      };

      block.classList.add(
        "relative"
      );

      block.appendChild(button);
    });
  }, [processedContent]);

  /**
   * Share URLs
   */
  const shareUrls = useMemo(() => {
    if (
      typeof window ===
      "undefined"
    ) {
      return {
        linkedin: "#",
        facebook: "#",
        twitter: "#",
      };
    }

    const currentUrl =
      window.location.href;

    return {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}`,
    };
  }, []);

  /**
   * FAQ Schema
   */
  const faqSchema = useMemo(() => {
    return {
      "@context":
        "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(
        (faq) => ({
          "@type":
            "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type":
              "Answer",
            text: faq.answer,
          },
        })
      ),
    };
  }, [faqs]);

  /**
   * Breadcrumb Schema
   */
  const breadcrumbSchema =
    useMemo(() => {
      return {
        "@context":
          "https://schema.org",
        "@type":
          "BreadcrumbList",
        itemListElement: [
          {
            "@type":
              "ListItem",
            position: 1,
            name: "Home",
            item: "/",
          },
          {
            "@type":
              "ListItem",
            position: 2,
            name: "Courses",
            item: "/courses",
          },
          {
            "@type":
              "ListItem",
            position: 3,
            name: courseTitle,
            item: `/courses/${courseSlug}`,
          },
          {
            "@type":
              "ListItem",
            position: 4,
            name: title,
          },
        ],
      };
    }, [
      courseTitle,
      courseSlug,
      title,
    ]);

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-slate-200">
        <div
          className="h-full bg-blue-600 transition-all duration-150"
          style={{
            width: `${scrollProgress}%`,
          }}
        />
      </div>

      {/* Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              faqSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-slate-500">
          <Link href="/">
            Home
          </Link>
          {" / "}
          <Link href="/courses">
            Courses
          </Link>
          {" / "}
          {courseSlug && (
            <>
              <Link
                href={`/courses/${courseSlug}`}
              >
                {courseTitle}
              </Link>
              {" / "}
            </>
          )}
          <span>{title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900">
            {title}
          </h1>

          {excerpt && (
            <p className="mt-4 max-w-3xl text-lg text-slate-600">
              {excerpt}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-500">
            {estimatedReadTime && (
              <div className="flex items-center gap-2">
                <FiClock />
                {estimatedReadTime} min
                read
              </div>
            )}

            {author && (
              <div className="flex items-center gap-2">
                <FiUser />
                {author}
              </div>
            )}

            {lastUpdated && (
              <div className="flex items-center gap-2">
                <FiCalendar />
                {lastUpdated}
              </div>
            )}
          </div>
        </header>

        {/* Featured Image */}
        {featuredImage && (
          <div className="mb-10 overflow-hidden rounded-3xl border">
            <div className="relative aspect-video">
              <Image
                src={
                  featuredImage
                }
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* Part 2 continues with:
            - TOC Sidebar
            - Content Renderer
            - YouTube Embed
            - FAQ Accordion
            - Social Share
            - Related Topics
            - Previous/Next Navigation
        */}
      </div>
    </>
  );
}

export default memo(
  TopicContent
);