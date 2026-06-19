import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseProgress from "@/components/courses/CourseProgress";
import CourseSidebar from "@/components/courses/CourseSidebar";

import TopicList from "@/components/topics/TopicList";

import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";

import Link from "next/link";
import CourseCard from "@/components/courses/CourseCard";
import Button from "@/components/ui/Button";


import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/layout/Breadcrumb";

import CourseHeader from "@/components/courses/CourseHeader";

interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  thumbnail?: string;
  category?: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  totalTopics: number;
  estimatedDuration?: string;
  featured?: boolean;
  author?: string;
  lastUpdated?: string;
}

interface Topic {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  orderNumber: number;
  estimatedReadTime?: number;
  status: "Draft" | "Published";
}

interface PageProps {
  params: Promise<{
    courseSlug: string;
  }>;
}

const courses: Course[] = [
  {
    _id: "1",
    title: "Answer Engine Optimization (AEO)",
    slug: "aeo",
    description:
      "Master Answer Engine Optimization and learn how AI-powered search engines generate answers.",
    shortDescription:
      "Learn how AI answer engines discover, understand, and rank content.",
    thumbnail: "/courses/aeo.jpg",
    category: "AEO",
    level: "Beginner",
    totalTopics: 100,
    estimatedDuration: "15 Hours",
    featured: true,
    author: "Krishan Dev",
    lastUpdated: "June 2026",
  },

  {
    _id: "2",
    title: "Generative Engine Optimization (GEO)",
    slug: "geo",
    description:
      "Learn GEO strategies for ChatGPT, Gemini, Claude, and Perplexity.",
    shortDescription:
      "Optimize your brand visibility inside AI platforms.",
    thumbnail: "/courses/geo.jpg",
    category: "GEO",
    level: "Intermediate",
    totalTopics: 100,
    estimatedDuration: "18 Hours",
    featured: true,
    author: "Krishan Dev",
    lastUpdated: "June 2026",
  },

  {
    _id: "3",
    title: "AI SEO",
    slug: "ai-seo",
    description:
      "Master AI SEO including entities, semantic search, citations, knowledge graphs, and AI visibility.",
    shortDescription:
      "Learn AI-powered search optimization from beginner to advanced.",
    thumbnail: "/courses/ai-seo.jpg",
    category: "AI SEO",
    level: "Beginner",
    totalTopics: 100,
    estimatedDuration: "20 Hours",
    featured: true,
    author: "Krishan Dev",
    lastUpdated: "June 2026",
  },

  {
    _id: "4",
    title: "Technical SEO",
    slug: "technical-seo",
    description:
      "Learn crawling, indexing, schema markup, Core Web Vitals, and technical audits.",
    shortDescription:
      "Technical SEO training with practical implementation.",
    thumbnail: "/courses/technical-seo.jpg",
    category: "Technical SEO",
    level: "Advanced",
    totalTopics: 100,
    estimatedDuration: "22 Hours",
    featured: true,
    author: "Krishan Dev",
    lastUpdated: "June 2026",
  },

  {
    _id: "5",
    title: "Local SEO",
    slug: "local-seo",
    description:
      "Learn Google Business Profile optimization, local citations, and local ranking strategies.",
    shortDescription:
      "Master local search visibility and map rankings.",
    thumbnail: "/courses/local-seo.jpg",
    category: "Local SEO",
    level: "Beginner",
    totalTopics: 100,
    estimatedDuration: "12 Hours",
    featured: true,
    author: "Krishan Dev",
    lastUpdated: "June 2026",
  },
];

const aiSeoTopics: Topic[] = [
  {
    _id: "1",
    title: "What is AI SEO",
    slug: "what-is-ai-seo",
    excerpt:
      "Learn the fundamentals of AI Search Optimization.",
    orderNumber: 1,
    estimatedReadTime: 5,
    status: "Published",
  },

  {
    _id: "2",
    title: "AI Search Ranking Factors",
    slug: "ai-search-ranking-factors",
    excerpt:
      "Understand how AI systems evaluate content.",
    orderNumber: 2,
    estimatedReadTime: 8,
    status: "Published",
  },

  {
    _id: "3",
    title: "Entity SEO",
    slug: "entity-seo",
    excerpt:
      "Build strong entity relationships for AI search.",
    orderNumber: 3,
    estimatedReadTime: 10,
    status: "Published",
  },

  {
    _id: "4",
    title: "Semantic Search",
    slug: "semantic-search",
    excerpt:
      "Learn how semantic understanding impacts rankings.",
    orderNumber: 4,
    estimatedReadTime: 8,
    status: "Published",
  },

  {
    _id: "5",
    title: "AI Content Optimization",
    slug: "ai-content-optimization",
    excerpt:
      "Create content optimized for AI-powered search.",
    orderNumber: 5,
    estimatedReadTime: 12,
    status: "Published",
  },

  {
    _id: "6",
    title: "AI Citations",
    slug: "ai-citations",
    excerpt:
      "Understand citations inside AI-generated answers.",
    orderNumber: 6,
    estimatedReadTime: 7,
    status: "Published",
  },

  {
    _id: "7",
    title: "AI Search Visibility",
    slug: "ai-search-visibility",
    excerpt:
      "Improve visibility across AI search platforms.",
    orderNumber: 7,
    estimatedReadTime: 8,
    status: "Published",
  },

  {
    _id: "8",
    title: "Topical Authority",
    slug: "topical-authority",
    excerpt:
      "Build authority around your niche and entities.",
    orderNumber: 8,
    estimatedReadTime: 9,
    status: "Published",
  },

  {
    _id: "9",
    title: "Knowledge Graph SEO",
    slug: "knowledge-graph-seo",
    excerpt:
      "Learn how knowledge graphs impact AI visibility.",
    orderNumber: 9,
    estimatedReadTime: 10,
    status: "Published",
  },

  {
    _id: "10",
    title: "Future of AI Search",
    slug: "future-of-ai-search",
    excerpt:
      "Explore where AI search is heading next.",
    orderNumber: 10,
    estimatedReadTime: 8,
    status: "Published",
  },
];

export async function generateStaticParams() {
  return [
    { courseSlug: "aeo" },
    { courseSlug: "geo" },
    { courseSlug: "ai-seo" },
    { courseSlug: "technical-seo" },
    { courseSlug: "local-seo" },
  ];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { courseSlug } = await params;

  const course = courses.find(
    (item) => item.slug === courseSlug
  );

  if (!course) {
    return {
      title: "Course Not Found",
    };
  }

  return {
    title: `${course.title} Course | AI SEO Academy`,

    description:
      course.shortDescription ??
      course.description,

    keywords: [
      course.title,
      `${course.title} Course`,
      "AI SEO Academy",
      "SEO Course",
    ],
  };
}

const relatedCourses = courses.filter(
  (item) => item.slug !== "ai-seo"
);


export default async function CourseDetailPage({
  params,
}: PageProps) {
  const { courseSlug } = await params;

  const course = courses.find(
    (item) => item.slug === courseSlug
  );

  if (!course) {
    notFound();
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://aiseoacademy.com",
      },

      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item:
          "https://aiseoacademy.com/courses",
      },

      {
        "@type": "ListItem",
        position: 3,
        name: course.title,
        item: `https://aiseoacademy.com/courses/${course.slug}`,
      },
    ],
  };

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",

    name: course.title,

    description:
      course.description,

    provider: {
      "@type": "Organization",
      name: "AI SEO Academy",
    },
  };

  return (
    <>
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
              courseSchema
            ),
        }}
      />

      

      <main>
        <div className="mx-auto max-w-7xl px-4 py-6">
          <Breadcrumb />
        </div>

        <CourseHeader
          title={course.title}
          slug={course.slug}
          description={
            course.description
          }
          shortDescription={
            course.shortDescription
          }
          thumbnail={
            course.thumbnail
          }
          category={
            course.category
          }
          level={course.level}
          totalTopics={
            course.totalTopics
          }
          estimatedDuration={
            course.estimatedDuration
          }
          featured={
            course.featured
          }
          author={
            course.author
          }
          lastUpdated={
            course.lastUpdated
          }
          firstTopicSlug={
            aiSeoTopics[0]?.slug
          }
        />

        {/* PART 2 CONTINUES */}

        <section className="py-12">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      
      {/* Sidebar */}

      <aside>
        <CourseSidebar
          courseTitle={course.title}
          courseSlug={course.slug}
          topics={aiSeoTopics}
          completedTopics={[]}
        />
      </aside>

      {/* Content */}

      <div className="space-y-10">

        {/* Course Progress */}

        <CourseProgress
          totalTopics={course.totalTopics}
          completedTopics={0}
          courseTitle={course.title}
          showDetails
          showPercentage
        />

        {/* Learning Outcomes */}

        <section>
          <h2 className="mb-6 text-3xl font-bold text-slate-900">
            What You'll Learn
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Understand AI SEO",
              "Learn Entity SEO",
              "Optimize for AI Search",
              "Improve AI Visibility",
              "Build Topical Authority",
              "Master Knowledge Graphs",
            ].map((item) => (
              <Card key={item}>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <span className="text-green-600">
                      ✓
                    </span>

                    <span className="font-medium text-slate-900">
                      {item}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Course Statistics */}

        <section>
          <h2 className="mb-6 text-3xl font-bold text-slate-900">
            Course Statistics
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    100
                  </div>

                  <div className="mt-2 text-sm text-slate-600">
                    Topics
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    20
                  </div>

                  <div className="mt-2 text-sm text-slate-600">
                    Hours
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {course.level}
                  </div>

                  <div className="mt-2 text-sm text-slate-600">
                    Level
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    Weekly
                  </div>

                  <div className="mt-2 text-sm text-slate-600">
                    Updated
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Course Topics */}

        <section id="topics">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-slate-900">
              Course Topics
            </h2>

            <p className="mt-2 text-slate-600">
              Explore all lessons included in
              this course.
            </p>
          </div>

          <TopicList
            topics={aiSeoTopics}
            courseSlug={course.slug}
            searchable
            showExcerpt
            showReadTime
            completedTopics={[]}
          />
        </section>

      </div>
    </div>
  </div>
</section>

{/* PART 3 CONTINUES */}


{/* SEO Content */}

<section className="py-16">
  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
    <div className="prose prose-slate prose-lg max-w-none">
      <h2>What is AI SEO?</h2>

      <p>
        AI SEO is the process of optimizing websites,
        content, entities, and digital assets so they
        can be discovered, understood, and cited by
        AI-powered search engines and large language
        models such as ChatGPT, Gemini, Claude,
        Perplexity, and Google AI Overviews.
      </p>

      <p>
        Traditional SEO focused primarily on rankings
        within search engine result pages. AI SEO
        expands this concept by helping businesses
        appear directly inside AI-generated answers,
        summaries, recommendations, and citations.
      </p>

      <h2>Why AI SEO Matters</h2>

      <p>
        Search behavior is rapidly changing. Users
        increasingly rely on AI assistants rather than
        clicking through multiple websites. This shift
        means brands must optimize not only for search
        rankings but also for AI visibility.
      </p>

      <p>
        AI SEO helps organizations become trusted
        sources that AI systems reference when
        generating responses. Companies that invest
        early gain a competitive advantage in emerging
        search experiences.
      </p>

      <h2>How AI Search Works</h2>

      <p>
        Modern AI search combines traditional ranking
        systems with semantic understanding, entity
        recognition, structured data, knowledge graphs,
        and citation analysis.
      </p>

      <p>
        AI systems evaluate content quality, expertise,
        topical authority, and trust signals before
        generating responses for users.
      </p>

      <h2>Benefits of AI SEO</h2>

      <ul>
        <li>Improved AI search visibility</li>
        <li>More citations in AI-generated answers</li>
        <li>Stronger topical authority</li>
        <li>Enhanced entity recognition</li>
        <li>Future-proof SEO strategy</li>
        <li>Better brand discoverability</li>
      </ul>

      <h2>Future of AI Search</h2>

      <p>
        AI-powered search experiences will continue to
        evolve. Organizations that understand entities,
        structured content, citations, topical clusters,
        and knowledge graph optimization will be best
        positioned for long-term success.
      </p>

      <p>
        This course provides the foundation needed to
        understand and implement AI SEO strategies
        across modern search ecosystems.
      </p>
    </div>
  </div>
</section>

{/* Related Courses */}

<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold text-slate-900">
        Related Courses
      </h2>

      <p className="mt-3 text-slate-600">
        Continue your learning journey with these
        additional SEO courses.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {relatedCourses.slice(0, 4).map((item) => (
        <CourseCard
          key={item._id}
          title={item.title}
          slug={item.slug}
          description={item.description}
          thumbnail={item.thumbnail}
          category={item.category}
          level={item.level}
          totalTopics={item.totalTopics}
          estimatedDuration={item.estimatedDuration}
          featured={item.featured}
        />
      ))}
    </div>
  </div>
</section>

{/* CTA Banner */}

<section className="py-20">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 text-center text-white shadow-xl">
      <h2 className="text-4xl font-bold">
        Start Learning AI SEO Today
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
        Master AI-powered search optimization with
        practical lessons, frameworks, and real-world
        examples.
      </p>

      <div className="mt-10">
        <Link
          href="/courses/ai-seo/what-is-ai-seo"
        >
          <Button
            size="lg"
            variant="secondary"
          >
            Start First Lesson
          </Button>
        </Link>
      </div>
    </div>
  </div>
</section>




      </main>
    </>
  );
}