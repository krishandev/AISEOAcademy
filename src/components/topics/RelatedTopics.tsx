"use client";

import Link from "next/link";
import { memo, useMemo } from "react";
import { FiArrowRight, FiClock } from "react-icons/fi";

export interface RelatedTopic {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  estimatedReadTime?: number;
}

export interface RelatedTopicsProps {
  topics: RelatedTopic[];
  courseSlug: string;
  title?: string;
  maxItems?: number;
}

function RelatedTopics({
  topics,
  courseSlug,
  title = "Related Topics",
  maxItems = 3,
}: RelatedTopicsProps) {
  const displayedTopics = useMemo(
    () => topics.slice(0, maxItems),
    [topics, maxItems]
  );

  if (!displayedTopics.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-topics-heading"
      className="py-10"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Section Header */}
        <div className="mb-6">
          <h2
            id="related-topics-heading"
            className="text-2xl font-bold text-slate-900"
          >
            {title}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Continue learning with related lessons
            and recommended topics.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedTopics.map((topic) => (
            <article
              key={topic._id}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="flex h-full flex-col">
                {/* Title */}
                <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
                  {topic.title}
                </h3>

                {/* Read Time */}
                {topic.estimatedReadTime && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <FiClock size={14} />
                    <span>
                      {topic.estimatedReadTime} min read
                    </span>
                  </div>
                )}

                {/* Excerpt */}
                {topic.excerpt && (
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {topic.excerpt}
                  </p>
                )}

                {/* CTA */}
                <div className="mt-auto pt-5">
                  <Link
                    href={`/courses/${courseSlug}/${topic.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    aria-label={`Read more about ${topic.title}`}
                  >
                    Read More
                    <FiArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(RelatedTopics);