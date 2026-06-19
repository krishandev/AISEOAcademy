import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Breadcrumb from "@/components/layout/Breadcrumb";
import RelatedTopics from "@/components/topics/RelatedTopics";
import TopicNavigation from "@/components/topics/TopicNavigation";

import CourseSidebar from "@/components/courses/CourseSidebar";
import TopicContent from "@/components/topics/TopicContent";

interface FAQ {
  question: string;
  answer: string;
}

interface Topic {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  videoUrl?: string;
  estimatedReadTime?: number;
  courseSlug: string;
  courseTitle: string;
  author?: string;
  lastUpdated?: string;
  faqs?: FAQ[];
}

interface PageProps {
  params: Promise<{
    courseSlug: string;
    topicSlug: string;
  }>;
}

const courseTopics = [
  {
    _id: "1",
    title: "AI Search Ranking Factors",
    slug: "ai-search-ranking-factors",
    orderNumber: 1,
    estimatedReadTime: 8,
  },

  {
    _id: "2",
    title: "What is AI SEO",
    slug: "what-is-ai-seo",
    orderNumber: 2,
    estimatedReadTime: 5,
  },

  {
    _id: "3",
    title: "Entity SEO",
    slug: "entity-seo",
    orderNumber: 3,
    estimatedReadTime: 10,
  },

  {
    _id: "4",
    title: "Semantic Search",
    slug: "semantic-search",
    orderNumber: 4,
    estimatedReadTime: 7,
  },

  {
    _id: "5",
    title: "AI Citations",
    slug: "ai-citations",
    orderNumber: 5,
    estimatedReadTime: 6,
  },

  {
    _id: "6",
    title: "Knowledge Graph SEO",
    slug: "knowledge-graph-seo",
    orderNumber: 6,
    estimatedReadTime: 9,
  },
];

const topics: Topic[] = [
  {
    _id: "1",

    title: "What is AI SEO",

    slug: "what-is-ai-seo",

    excerpt:
      "Learn the fundamentals of AI Search Optimization and how AI engines discover, evaluate, and cite content.",

    featuredImage:
      "/topics/what-is-ai-seo.webp",

    videoUrl:
      "https://www.youtube.com/embed/example",

    estimatedReadTime: 5,

    courseSlug: "ai-seo",

    courseTitle: "AI SEO",

    author: "Krishan Dev",

    lastUpdated: "June 2026",

    faqs: [
      {
        question: "What is AI SEO?",
        answer:
          "AI SEO is the process of optimizing content for AI-powered search engines and answer engines.",
      },

      {
        question: "Why is AI SEO important?",
        answer:
          "AI SEO improves visibility inside AI-generated answers and search experiences.",
      },

      {
        question:
          "How does AI Search work?",
        answer:
          "AI search combines retrieval systems, language models, entities, and citations.",
      },

      {
        question:
          "What is Entity SEO?",
        answer:
          "Entity SEO focuses on improving machine understanding of brands, people, places, and concepts.",
      },
    ],

    content: `
      <h2>What is AI SEO?</h2>

      <p>
      AI SEO is the practice of optimizing websites, content,
      entities, and digital assets for AI-powered search engines.
      Modern AI search experiences rely on semantic understanding,
      topical authority, citations, and structured data.
      </p>

      <h2>Why AI SEO Matters</h2>

      <p>
      Search is evolving rapidly. Instead of browsing multiple
      websites, users increasingly receive direct answers from AI.
      Businesses must optimize for visibility inside those answers.
      </p>

      <blockquote>
      AI visibility is becoming as important as traditional rankings.
      </blockquote>

      <h2>How AI Search Works</h2>

      <p>
      AI search systems combine retrieval, ranking, entity recognition,
      and large language models to produce responses.
      </p>

      <ul>
        <li>Entities</li>
        <li>Semantic Understanding</li>
        <li>Citations</li>
        <li>Knowledge Graphs</li>
        <li>Structured Data</li>
      </ul>

      <h2>Entity SEO</h2>

      <p>
      Entity SEO helps AI understand relationships between brands,
      products, organizations, and topics.
      </p>

      <table>
        <thead>
          <tr>
            <th>SEO Area</th>
            <th>Impact</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Entities</td>
            <td>High</td>
          </tr>

          <tr>
            <td>Schema</td>
            <td>High</td>
          </tr>

          <tr>
            <td>Citations</td>
            <td>Medium</td>
          </tr>
        </tbody>
      </table>

      <h2>AI Citations</h2>

      <p>
      AI systems often reference authoritative sources.
      Building citations improves trust and visibility.
      </p>

      <h2>Knowledge Graphs</h2>

      <p>
      Knowledge graphs help machines understand relationships
      between entities and concepts.
      </p>

      <pre>
        <code>
{
  "name": "AI SEO",
  "@type": "Course"
}
        </code>
      </pre>

      <h2>Future of AI Search</h2>

      <p>
      Future search experiences will rely heavily on AI-generated
      answers, entity understanding, and trusted citations.
      </p>
    `,
  },
];

export async function generateStaticParams() {
  return [
    {
      courseSlug: "ai-seo",
      topicSlug: "what-is-ai-seo",
    },

    {
      courseSlug: "ai-seo",
      topicSlug: "entity-seo",
    },

    {
      courseSlug: "aeo",
      topicSlug: "schema-markup",
    },

    {
      courseSlug: "geo",
      topicSlug: "chatgpt-optimization",
    },
  ];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { topicSlug } = await params;

  const topic = topics.find(
    (item) => item.slug === topicSlug
  );

  if (!topic) {
    return {
      title: "Topic Not Found",
    };
  }

  return {
    title: `${topic.title} | AI SEO Academy`,

    description:
      topic.excerpt,

    openGraph: {
      title: topic.title,
      description:
        topic.excerpt,
      images:
        topic.featuredImage
          ? [topic.featuredImage]
          : [],
    },

    twitter: {
      card:
        "summary_large_image",

      title:
        topic.title,

      description:
        topic.excerpt,
    },

    alternates: {
      canonical: `/courses/${topic.courseSlug}/${topic.slug}`,
    },
  };
}

const relatedTopics = [
  {
    _id: "2",
    title: "Entity SEO",
    slug: "entity-seo",
    excerpt:
      "Learn how entities improve AI understanding and visibility.",
    estimatedReadTime: 10,
  },

  {
    _id: "3",
    title: "AI Citations",
    slug: "ai-citations",
    excerpt:
      "Understand citations and references inside AI-generated answers.",
    estimatedReadTime: 6,
  },

  {
    _id: "4",
    title: "Knowledge Graph SEO",
    slug: "knowledge-graph-seo",
    excerpt:
      "Build relationships between entities and concepts.",
    estimatedReadTime: 9,
  },
];

const previousTopic = {
  title: "AI Search Ranking Factors",
  slug: "ai-search-ranking-factors",
};

const nextTopic = {
  title: "Entity SEO",
  slug: "entity-seo",
};

export default async function TopicPage({
  params,
}: PageProps) {
  const {
    courseSlug,
    topicSlug,
  } = await params;

  const topic = topics.find(
    (item) =>
      item.courseSlug ===
        courseSlug &&
      item.slug === topicSlug
  );

  if (!topic) {
    notFound();
  }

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

      {
        "@type":
          "ListItem",

        position: 3,

        name:
          topic.courseTitle,

        item: `https://aiseoacademy.com/courses/${courseSlug}`,
      },

      {
        "@type":
          "ListItem",

        position: 4,

        name:
          topic.title,

        item: `https://aiseoacademy.com/courses/${courseSlug}/${topic.slug}`,
      },
    ],
  };

  const articleSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "Article",

    headline:
      topic.title,

    description:
      topic.excerpt,

    author: {
      "@type":
        "Person",

      name:
        topic.author,
    },
  };

  const faqSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "FAQPage",

    mainEntity:
      topic.faqs?.map(
        (faq) => ({
          "@type":
            "Question",

          name:
            faq.question,

          acceptedAnswer:
            {
              "@type":
                "Answer",

              text:
                faq.answer,
            },
        })
      ),
  };

  const courseSchema = {
    "@context":
      "https://schema.org",

    "@type":
      "Course",

    name:
      topic.courseTitle,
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
              articleSchema
            ),
        }}
      />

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
              courseSchema
            ),
        }}
      />

      

      {/* PART 2 CONTINUES */}

            

      <main>
        <div className="mx-auto max-w-7xl px-4 py-6">
          <Breadcrumb />
        </div>

        <section className="py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
              <aside>
                <CourseSidebar
                  courseTitle={topic.courseTitle}
                  courseSlug={topic.courseSlug}
                  topics={courseTopics}
                  currentTopicSlug={topic.slug}
                  completedTopics={[]}
                />
              </aside>

              <div className="min-w-0">
                <TopicContent
                  title={topic.title}
                  slug={topic.slug}
                  content={topic.content}
                  excerpt={topic.excerpt}
                  featuredImage={topic.featuredImage}
                  videoUrl={topic.videoUrl}
                  estimatedReadTime={topic.estimatedReadTime}
                  courseTitle={topic.courseTitle}
                  courseSlug={topic.courseSlug}
                  author={topic.author}
                  lastUpdated={topic.lastUpdated}
                  faqs={topic.faqs}
                  relatedTopics={relatedTopics}
                  previousTopic={previousTopic}
                  nextTopic={nextTopic}
                />

                <div className="mt-12">
                  <RelatedTopics
                    topics={relatedTopics}
                    courseSlug={topic.courseSlug}
                  />
                </div>

                <div className="mt-12">
                  <TopicNavigation
                    courseSlug={topic.courseSlug}
                    previousTopic={previousTopic}
                    nextTopic={nextTopic}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        
      </main>
    </>
  );
}