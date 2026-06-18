"use client";

import Link from "next/link";
import { memo, useMemo, useState } from "react";
import {
  FiSearch,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

export interface Topic {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  orderNumber: number;
  estimatedReadTime?: number;
  status?: "Draft" | "Published";
}

export interface TopicListProps {
  topics: Topic[];
  courseSlug: string;
  currentTopicSlug?: string;
  completedTopics?: string[];
  searchable?: boolean;
  showExcerpt?: boolean;
  showReadTime?: boolean;
  loading?: boolean;
}

function TopicList({
  topics,
  courseSlug,
  currentTopicSlug,
  completedTopics = [],
  searchable = true,
  showExcerpt = true,
  showReadTime = true,
  loading = false,
}: TopicListProps) {
  const [searchTerm, setSearchTerm] =
    useState("");

  const filteredTopics = useMemo(() => {
    const publishedTopics =
      topics.filter(
        (topic) =>
          topic.status !== "Draft"
      );

    if (!searchTerm.trim()) {
      return publishedTopics;
    }

    const query =
      searchTerm.toLowerCase();

    return publishedTopics.filter(
      (topic) =>
        topic.title
          .toLowerCase()
          .includes(query) ||
        topic.excerpt
          ?.toLowerCase()
          .includes(query)
    );
  }, [topics, searchTerm]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-6">
          <div className="h-7 w-48 animate-pulse rounded bg-slate-200" />
        </div>

        <div className="space-y-4">
          {Array.from({
            length: 15,
          }).map((_, index) => (
            <SkeletonTopicItem
              key={index}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-5"
      aria-labelledby="topics-heading"
    >
      {/* Header */}
      <div className="mb-6">
        <h2
          id="topics-heading"
          className="text-2xl font-bold text-slate-900"
        >
          Course Topics
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Browse all available lessons
          and learning modules.
        </p>
      </div>

      {/* Search */}
      {searchable && (
        <div className="relative mb-6">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search topics..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            aria-label="Search topics"
            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      )}

      {/* Empty State */}
      {filteredTopics.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <h3 className="text-lg font-semibold text-slate-900">
            No Topics Found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Topics will be added soon.
          </p>
        </div>
      )}

      {/* Topic List */}
      {filteredTopics.length > 0 && (
        <nav
          aria-label="Topics List"
          className="space-y-3"
        >
          {filteredTopics.map(
            (topic) => {
              const isActive =
                currentTopicSlug ===
                topic.slug;

              const isCompleted =
                completedTopics.includes(
                  topic._id
                );

              return (
                <Link
                  key={topic._id}
                  href={`/courses/${courseSlug}/${topic.slug}`}
                  className={`group block rounded-xl border p-4 transition-all duration-200 ${
                    isActive
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Number */}
                    <div
                      className={`min-w-[50px] text-sm font-bold ${
                        isActive
                          ? "text-blue-600"
                          : "text-slate-500"
                      }`}
                    >
                      {String(
                        topic.orderNumber
                      ).padStart(
                        2,
                        "0"
                      )}
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={`text-base ${
                            isActive
                              ? "font-semibold text-blue-700"
                              : "font-medium text-slate-900"
                          }`}
                        >
                          {
                            topic.title
                          }
                        </h3>

                        {isCompleted && (
                          <FiCheckCircle
                            size={18}
                            className="shrink-0 text-green-600"
                          />
                        )}
                      </div>

                      {/* Excerpt */}
                      {showExcerpt &&
                        topic.excerpt && (
                          <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                            {
                              topic.excerpt
                            }
                          </p>
                        )}

                      {/* Meta */}
                      {showReadTime &&
                        topic.estimatedReadTime && (
                          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                            <FiClock
                              size={13}
                            />

                            <span>
                              {
                                topic.estimatedReadTime
                              }{" "}
                              min read
                            </span>
                          </div>
                        )}
                    </div>
                  </div>
                </Link>
              );
            }
          )}
        </nav>
      )}
    </section>
  );
}

function SkeletonTopicItem() {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <div className="animate-pulse">
        <div className="flex gap-4">
          <div className="h-5 w-10 rounded bg-slate-200" />

          <div className="flex-1">
            <div className="h-5 w-3/4 rounded bg-slate-200" />

            <div className="mt-3 h-4 w-full rounded bg-slate-200" />

            <div className="mt-2 h-4 w-5/6 rounded bg-slate-200" />

            <div className="mt-3 h-4 w-24 rounded bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(TopicList);