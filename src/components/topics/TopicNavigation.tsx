"use client";

import Link from "next/link";
import { memo } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";

export interface NavigationTopic {
  title: string;
  slug: string;
}

export interface TopicNavigationProps {
  courseSlug: string;
  previousTopic?: NavigationTopic;
  nextTopic?: NavigationTopic;
}

function TopicNavigation({
  courseSlug,
  previousTopic,
  nextTopic,
}: TopicNavigationProps) {
  if (!previousTopic && !nextTopic) {
    return null;
  }

  return (
    <nav
      aria-label="Topic Navigation"
      className="py-10"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Previous Topic */}
          {previousTopic ? (
            <Link
              href={`/courses/${courseSlug}/${previousTopic.slug}`}
              aria-label={`Previous topic: ${previousTopic.title}`}
              className="group flex h-full flex-col rounded-xl border border-slate-200 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500">
                <FiArrowLeft size={16} />
                <span>Previous Topic</span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
                {previousTopic.title}
              </h3>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}

          {/* Next Topic */}
          {nextTopic ? (
            <Link
              href={`/courses/${courseSlug}/${nextTopic.slug}`}
              aria-label={`Next topic: ${nextTopic.title}`}
              className="group flex h-full flex-col rounded-xl border border-slate-200 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 md:items-end"
            >
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500">
                <span>Next Topic</span>
                <FiArrowRight size={16} />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600 md:text-right">
                {nextTopic.title}
              </h3>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}
        </div>
      </div>
    </nav>
  );
}

export default memo(TopicNavigation);