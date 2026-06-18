import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import CourseGrid from "@/components/courses/CourseGrid";

import Button from "@/components/ui/Button";
import FAQAccordion from "@/components/topics/FAQAccordion";

export const metadata: Metadata = {
  title:
    "AI SEO Academy – Learn AEO, GEO & AI SEO Free",

  description:
    "Master Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI SEO, Technical SEO, and Local SEO through free practical courses.",

  keywords: [
    "AEO",
    "GEO",
    "AI SEO",
    "Technical SEO",
    "Local SEO",
    "Answer Engine Optimization",
    "Generative Engine Optimization",
    "SEO Courses",
    "Free SEO Course",
  ],

  openGraph: {
    title:
      "AI SEO Academy – Learn AEO, GEO & AI SEO Free",

    description:
      "Master AEO, GEO, AI SEO, Technical SEO and Local SEO through free practical learning.",

    type: "website",
  },
};

const featuredCourses = [
  {
    _id: "1",
    title:
      "Answer Engine Optimization (AEO)",

    slug: "aeo",

    description:
      "Learn how to optimize content for AI-powered answer engines including Google AI Overviews and Bing Copilot.",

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
      "Master optimization techniques for ChatGPT, Perplexity, Claude, Gemini, and other AI platforms.",

    category: "GEO",

    level: "Intermediate" as const,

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
      "Learn modern SEO strategies for AI search, entities, citations, and semantic relevance.",

    category: "AI SEO",

    level: "Intermediate" as const,

    totalTopics: 100,

    estimatedDuration:
      "20 Hours",

    featured: true,
  },

  {
    _id: "4",

    title: "Technical SEO",

    slug: "technical-seo",

    description:
      "Master crawling, indexing, schema markup, Core Web Vitals, and technical audits.",

    category: "Technical SEO",

    level: "Advanced" as const,

    totalTopics: 100,

    estimatedDuration:
      "22 Hours",

    featured: true,
  },

  {
    _id: "5",

    title: "Local SEO",

    slug: "local-seo",

    description:
      "Learn Google Business Profile optimization, local citations, reviews, and map rankings.",

    category: "Local SEO",

    level: "Beginner" as const,

    totalTopics: 100,

    estimatedDuration:
      "12 Hours",

    featured: true,
  },
];

const faqData = [
  {
    question: "What is AEO?",
    answer:
      "Answer Engine Optimization (AEO) is the process of optimizing content to appear in AI-generated answers and featured results.",
  },

  {
    question: "What is GEO?",
    answer:
      "Generative Engine Optimization (GEO) helps brands become visible inside AI tools like ChatGPT, Perplexity, Claude, and Gemini.",
  },

  {
    question: "What is AI SEO?",
    answer:
      "AI SEO combines traditional SEO with AI search optimization, entity optimization, citations, and semantic relevance.",
  },

  {
    question:
      "Is AI SEO Academy free?",
    answer:
      "Yes. All courses and learning materials are completely free.",
  },
];

const organizationSchema = {
  "@context":
    "https://schema.org",

  "@type": "Organization",

  name: "AI SEO Academy",

  url: "https://aiseoacademy.com",

  description:
    "Free learning platform for AEO, GEO, AI SEO, Technical SEO and Local SEO.",
};

const websiteSchema = {
  "@context":
    "https://schema.org",

  "@type": "WebSite",

  name: "AI SEO Academy",

  url: "https://aiseoacademy.com",
};

const courseSchema = {
  "@context":
    "https://schema.org",

  "@type": "Course",

  name:
    "Answer Engine Optimization (AEO)",

  provider: {
    "@type":
      "Organization",

    name:
      "AI SEO Academy",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              organizationSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              websiteSchema
            ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              courseSchema
            ),
        }}
      />

      

      {/* HERO SECTION */}

      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              🚀 Learn the Future of Search
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              Master AEO, GEO &
              AI SEO for Free
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
              Learn Answer Engine
              Optimization,
              Generative Engine
              Optimization, AI SEO,
              Technical SEO, and
              Local SEO through
              practical step-by-step
              courses.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/courses">
                <Button
                  size="lg"
                  variant="default"
                >
                  Start Learning
                </Button>
              </Link>

              <Link href="/courses">
                <Button
                  size="lg"
                  variant="outline"
                >
                  Browse Courses
                </Button>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 text-sm font-medium text-slate-700 md:grid-cols-4">
              <div>
                ✓ 500+ Lessons
              </div>

              <div>
                ✓ 5 Complete Courses
              </div>

              <div>
                ✓ Beginner Friendly
              </div>

              <div>
                ✓ Free Learning Platform
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 2 CONTINUES */}

      {/* FEATURED COURSES */}
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Featured Courses
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600">
        Master the future of search through
        practical AI SEO learning paths.
      </p>
    </div>

    <CourseGrid
      courses={featuredCourses}
    />
  </div>
</section>

{/* WHY LEARN AI SEO */}
<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Why Learn AI SEO?
      </h2>

      <p className="mt-4 text-slate-600">
        Search is evolving rapidly.
        Learn the skills required to
        rank in AI-powered search engines.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          Answer Engine
          Optimization
        </h3>

        <p className="text-slate-600">
          Learn how AI answer engines
          select and display content.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          Generative Engine
          Optimization
        </h3>

        <p className="text-slate-600">
          Optimize visibility inside
          ChatGPT, Gemini, Claude,
          and Perplexity.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          AI Search Optimization
        </h3>

        <p className="text-slate-600">
          Build topical authority,
          entities, citations, and
          AI-friendly content.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-semibold">
          Future-Proof SEO Skills
        </h3>

        <p className="text-slate-600">
          Stay ahead of traditional SEO
          and prepare for the next
          generation of search.
        </p>
      </div>
    </div>
  </div>
</section>

{/* LEARNING ROADMAP */}
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Learning Roadmap
      </h2>

      <p className="mt-4 text-slate-600">
        Follow a proven learning path
        from beginner to AI SEO expert.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-5">
      {[
        "AEO Foundations",
        "Schema & Entities",
        "AI Search Visibility",
        "Advanced GEO",
        "AI SEO Mastery",
      ].map((step, index) => (
        <div
          key={step}
          className="rounded-2xl border bg-white p-6 text-center shadow-sm"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            {index + 1}
          </div>

          <h3 className="font-semibold text-slate-900">
            {step}
          </h3>
        </div>
      ))}
    </div>
  </div>
</section>

{/* STATISTICS */}
<section className="bg-slate-900 py-20 text-white">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid gap-6 md:grid-cols-4">
      <div className="rounded-2xl border border-slate-800 p-8 text-center">
        <div className="text-4xl font-bold text-blue-400">
          500+
        </div>

        <div className="mt-2 text-slate-300">
          Lessons
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 p-8 text-center">
        <div className="text-4xl font-bold text-blue-400">
          5+
        </div>

        <div className="mt-2 text-slate-300">
          Courses
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 p-8 text-center">
        <div className="text-4xl font-bold text-blue-400">
          10,000+
        </div>

        <div className="mt-2 text-slate-300">
          Future Students
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 p-8 text-center">
        <div className="text-4xl font-bold text-blue-400">
          100%
        </div>

        <div className="mt-2 text-slate-300">
          Free Access
        </div>
      </div>
    </div>
  </div>
</section>

{/* PART 3 CONTINUES */}

{/* POPULAR TOPICS */}
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Popular Topics
      </h2>

      <p className="mt-4 text-slate-600">
        Start with the most important AI SEO lessons.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[
        {
          title: "What is AEO",
          url: "/courses/aeo/what-is-aeo",
        },
        {
          title: "How AI Search Works",
          url: "/courses/aeo/how-ai-search-works",
        },
        {
          title: "Schema Markup",
          url: "/courses/technical-seo/schema-markup",
        },
        {
          title: "Entity SEO",
          url: "/courses/aeo/entity-seo",
        },
        {
          title: "ChatGPT Optimization",
          url: "/courses/geo/chatgpt-optimization",
        },
        {
          title: "Perplexity SEO",
          url: "/courses/geo/perplexity-seo",
        },
      ].map((topic) => (
        <Link
          key={topic.title}
          href={topic.url}
          className="group rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
        >
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600">
            {topic.title}
          </h3>

          <p className="mt-3 text-sm text-slate-500">
            Learn practical AI SEO strategies and
            implementation techniques.
          </p>

          <span className="mt-4 inline-flex text-sm font-medium text-blue-600">
            Read Topic →
          </span>
        </Link>
      ))}
    </div>
  </div>
</section>

{/* FAQ SECTION */}
<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Frequently Asked Questions
      </h2>

      <p className="mt-4 text-slate-600">
        Everything you need to know about AI SEO,
        AEO, and GEO.
      </p>
    </div>

    <FAQAccordion
      title="AI SEO Academy FAQs"
      faqs={faqData}
      defaultOpenIndex={0}
    />
  </div>
</section>

{/* CTA SECTION */}
<section className="py-20">
  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
    <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 text-center text-white">
      <h2 className="text-3xl font-bold md:text-5xl">
        Start Your AI SEO Journey Today
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
        Join thousands of learners mastering the
        future of search through AEO, GEO, AI SEO,
        Technical SEO, and Local SEO.
      </p>

      <div className="mt-10">
        <Link href="/courses">
          <Button
            size="lg"
            variant="secondary"
          >
            Start Learning
          </Button>
        </Link>
      </div>
    </div>
  </div>
</section>


    </>
  );
}