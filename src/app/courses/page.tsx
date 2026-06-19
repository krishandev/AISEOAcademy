import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumb from "@/components/layout/Breadcrumb";
import CourseGrid from "@/components/courses/CourseGrid";

import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Courses | AI SEO Academy",

  description:
    "Explore free courses in AEO, GEO, AI SEO, Technical SEO, and Local SEO.",

  keywords: [
    "AEO Course",
    "GEO Course",
    "AI SEO Course",
    "Technical SEO Course",
    "Local SEO Course",
    "Answer Engine Optimization Course",
    "Generative Engine Optimization Course",
  ],

  openGraph: {
    title: "Courses | AI SEO Academy",

    description:
      "Explore free AI SEO courses and practical learning paths.",

    type: "website",
  },
};

const courses = [
  {
    _id: "1",
    title:
      "Answer Engine Optimization (AEO)",

    slug: "aeo",

    description:
      "Learn how AI answer engines select, rank, and display content in AI-generated responses.",

    thumbnail:
      "/courses/aeo.jpg",

    category: "AEO",

    level: "Beginner" as const,

    totalTopics: 100,

    estimatedDuration:
      "15 Hours",

    featured: true,
  },

  {
    _id: "2",

    title:
      "Generative Engine Optimization (GEO)",

    slug: "geo",

    description:
      "Master visibility inside ChatGPT, Claude, Gemini, Perplexity, and AI search platforms.",

    thumbnail:
      "/courses/geo.jpg",

    category: "GEO",

    level:
      "Intermediate" as const,

    totalTopics: 100,

    estimatedDuration:
      "18 Hours",

    featured: true,
  },

  {
    _id: "3",

    title: "AI SEO",

    slug: "ai-seo",

    description:
      "Learn modern AI-powered SEO strategies, semantic relevance, topical authority, and entities.",

    thumbnail:
      "/courses/ai-seo.jpg",

    category: "AI SEO",

    level:
      "Intermediate" as const,

    totalTopics: 100,

    estimatedDuration:
      "20 Hours",

    featured: true,
  },

  {
    _id: "4",

    title:
      "Technical SEO",

    slug:
      "technical-seo",

    description:
      "Master indexing, crawling, schema markup, Core Web Vitals, and technical audits.",

    thumbnail:
      "/courses/technical-seo.jpg",

    category:
      "Technical SEO",

    level:
      "Advanced" as const,

    totalTopics: 100,

    estimatedDuration:
      "22 Hours",

    featured: true,
  },

  {
    _id: "5",

    title: "Local SEO",

    slug:
      "local-seo",

    description:
      "Learn Google Business Profile optimization, local citations, reviews, and map rankings.",

    thumbnail:
      "/courses/local-seo.jpg",

    category:
      "Local SEO",

    level:
      "Beginner" as const,

    totalTopics: 100,

    estimatedDuration:
      "12 Hours",

    featured: true,
  },
];

const breadcrumbSchema = {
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

      item:
        "https://aiseoacademy.com",
    },

    {
      "@type":
        "ListItem",

      position: 2,

      name: "Courses",

      item:
        "https://aiseoacademy.com/courses",
    },
  ],
};

const itemListSchema = {
  "@context":
    "https://schema.org",

  "@type":
    "ItemList",

  itemListElement:
    courses.map(
      (
        course,
        index
      ) => ({
        "@type":
          "ListItem",

        position:
          index + 1,

        name:
          course.title,

        url: `https://aiseoacademy.com/courses/${course.slug}`,
      })
    ),
};

export default function CoursesPage() {
  return (
    <>
      {/* JSON-LD Schema */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              breadcrumbSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              itemListSchema
            ),
        }}
      />

      

      <main>
        {/* Breadcrumb */}

        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb />
        </div>

        {/* Hero Section */}

        <section className="bg-gradient-to-b from-blue-50 to-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                🎓 Free AI SEO Learning Platform
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Explore AI SEO Courses
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
                Master AEO, GEO,
                AI SEO,
                Technical SEO,
                and Local SEO
                through practical
                step-by-step
                learning paths.
              </p>

              {/* Stats */}

              <div className="mt-10 grid grid-cols-3 gap-4">
                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-blue-600">
                    5
                  </div>

                  <div className="mt-1 text-sm text-slate-600">
                    Courses
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-blue-600">
                    500+
                  </div>

                  <div className="mt-1 text-sm text-slate-600">
                    Topics
                  </div>
                </div>

                <div className="rounded-2xl border bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-blue-600">
                    100%
                  </div>

                  <div className="mt-1 text-sm text-slate-600">
                    Free
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/courses">
                  <Button
                    size="lg"
                    variant="default"
                  >
                    Start Learning
                  </Button>
                </Link>

                <Link href="#all-courses">
                  <Button
                    size="lg"
                    variant="outline"
                  >
                    Browse Topics
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* PART 2 CONTINUES */}

        {/* Search & Filters */}

<section className="py-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        
        {/* Search */}
        <div className="w-full lg:max-w-md">
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          {[
            "All",
            "AEO",
            "GEO",
            "AI SEO",
            "Technical SEO",
            "Local SEO",
          ].map((category) => (
            <button
              key={category}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium transition hover:border-blue-500 hover:text-blue-600"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>

{/* Featured Courses */}

<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <span className="inline-flex rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
        Featured Learning Paths
      </span>

      <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">
        Featured Courses
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600">
        Start with our most popular AI SEO learning
        programs designed for beginners and professionals.
      </p>
    </div>

    <CourseGrid
      courses={courses.filter(
        (course) => course.featured
      )}
    />
  </div>
</section>

{/* Featured Benefits */}

<section className="py-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-3 text-3xl">
          🚀
        </div>

        <h3 className="font-semibold text-slate-900">
          Learn Faster
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          Structured learning paths with practical
          examples and real-world use cases.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-3 text-3xl">
          🤖
        </div>

        <h3 className="font-semibold text-slate-900">
          AI Search Ready
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          Master AI search visibility and future
          search engine optimization.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-3 text-3xl">
          📈
        </div>

        <h3 className="font-semibold text-slate-900">
          Practical Learning
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          Step-by-step lessons, templates,
          frameworks, and implementation guides.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-3 text-3xl">
          🎯
        </div>

        <h3 className="font-semibold text-slate-900">
          Career Growth
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          Build in-demand AI SEO skills for agencies,
          businesses, and freelance work.
        </p>
      </div>
    </div>
  </div>
</section>

{/* PART 3 CONTINUES */}

{/* All Courses */}

<section
  id="all-courses"
  className="bg-white py-20"
>
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        All Courses
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600">
        Explore all available AI SEO Academy
        courses and start building your
        expertise in modern search optimization.
      </p>
    </div>

    <CourseGrid courses={courses} />
  </div>
</section>

{/* Learning Benefits */}

<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Why Learn With AI SEO Academy?
      </h2>

      <p className="mt-4 text-slate-600">
        Learn the future of search from
        structured learning paths.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          Answer Engine Optimization
        </h3>

        <p className="text-slate-600">
          Learn how Google AI Overviews
          and answer engines discover
          and display content.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          Generative Engine Optimization
        </h3>

        <p className="text-slate-600">
          Optimize your visibility inside
          ChatGPT, Claude, Gemini,
          and Perplexity.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          AI Search Visibility
        </h3>

        <p className="text-slate-600">
          Learn entities, citations,
          semantic SEO, and topical
          authority.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          Future-Proof SEO Skills
        </h3>

        <p className="text-slate-600">
          Stay ahead of search changes
          and master AI-first SEO
          strategies.
        </p>
      </div>
    </div>
  </div>
</section>

{/* CTA Banner */}

<section className="py-20">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 text-center text-white shadow-xl">
      <h2 className="text-3xl font-bold md:text-5xl">
        Start Learning AI SEO Today
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
        Join the next generation of SEO
        professionals mastering AI Search,
        AEO, GEO, and modern optimization
        techniques.
      </p>

      <div className="mt-10">
        <Link href="/courses">
          <Button
            size="lg"
            variant="secondary"
          >
            Explore Courses
          </Button>
        </Link>
      </div>
    </div>
  </div>
</section>

{/* SEO Content Section */}

<section className="bg-white py-20">
  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
    <div className="prose prose-lg max-w-none">
      <h2>
        Learn AEO, GEO & AI SEO From Scratch
      </h2>

      <p>
        AI SEO Academy is a free learning
        platform designed to help students,
        marketers, business owners, and SEO
        professionals understand how search
        is evolving in the age of artificial
        intelligence.
      </p>

      <p>
        Our courses cover Answer Engine
        Optimization (AEO), Generative Engine
        Optimization (GEO), AI SEO,
        Technical SEO, and Local SEO with
        practical examples and step-by-step
        implementation guides.
      </p>

      <h3>
        What Will You Learn?
      </h3>

      <ul>
        <li>
          AI Search Optimization
        </li>

        <li>
          Google AI Overviews
        </li>

        <li>
          ChatGPT Optimization
        </li>

        <li>
          Entity SEO
        </li>

        <li>
          Schema Markup
        </li>

        <li>
          Topical Authority
        </li>

        <li>
          Technical SEO
        </li>

        <li>
          Local Search Rankings
        </li>
      </ul>
    </div>
  </div>
</section>


      </main>
    </>
  );
}