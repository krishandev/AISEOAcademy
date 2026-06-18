"use client";

import Link from "next/link";
import { memo, useMemo, useState } from "react";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiClock,
  FiCheckCircle,
  FiChevronDown,
  FiChevronRight,
} from "react-icons/fi";

export interface Topic {
  _id: string;
  title: string;
  slug: string;
  orderNumber: number;
  estimatedReadTime?: number;
}

export interface CourseSidebarProps {
  courseTitle: string;
  courseSlug: string;
  topics: Topic[];
  currentTopicSlug?: string;
  completedTopics?: string[];
  loading?: boolean;
}

function CourseSidebar({
  courseTitle,
  courseSlug,
  topics,
  currentTopicSlug,
  completedTopics = [],
  loading = false,
}: CourseSidebarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] =
    useState(false);
  const [isExpanded, setIsExpanded] =
    useState(true);

  const progress = useMemo(() => {
    if (!topics.length) {
      return {
        completed: 0,
        percentage: 0,
      };
    }

    const completed =
      completedTopics.length;

    const percentage = Math.round(
      (completed / topics.length) * 100
    );

    return {
      completed,
      percentage,
    };
  }, [completedTopics, topics]);

  const filteredTopics = useMemo(() => {
    if (!searchTerm.trim()) {
      return topics;
    }

    const query =
      searchTerm.toLowerCase();

    return topics.filter((topic) =>
      topic.title
        .toLowerCase()
        .includes(query)
    );
  }, [topics, searchTerm]);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Course
            </p>

            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {courseTitle}
            </h2>
          </div>

          {/* Mobile Close */}
          <button
            onClick={() =>
              setIsDrawerOpen(false)
            }
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="relative mt-5">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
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
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            aria-label="Search topics"
          />
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">
              Progress
            </span>

            <span className="text-slate-500">
              {progress.completed}/
              {topics.length}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${progress.percentage}%`,
              }}
            />
          </div>

          <p className="mt-2 text-xs text-slate-500">
            {progress.percentage}%
            completed
          </p>
        </div>
      </div>

      {/* Accordion Header */}
      <button
        type="button"
        onClick={() =>
          setIsExpanded(
            !isExpanded
          )
        }
        className="flex items-center justify-between border-b border-slate-200 px-5 py-4 text-left"
      >
        <span className="font-medium text-slate-800">
          Topics (
          {filteredTopics.length})
        </span>

        {isExpanded ? (
          <FiChevronDown />
        ) : (
          <FiChevronRight />
        )}
      </button>

      {/* Topics */}
      {isExpanded && (
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="space-y-3 p-4">
              {Array.from({
                length: 15,
              }).map(
                (_, index) => (
                  <div
                    key={index}
                    className="animate-pulse rounded-xl border border-slate-200 p-4"
                  >
                    <div className="h-4 w-10 rounded bg-slate-200" />
                    <div className="mt-3 h-4 w-4/5 rounded bg-slate-200" />
                  </div>
                )
              )}
            </div>
          ) : filteredTopics.length ===
            0 ? (
            <div className="p-6 text-center">
              <h3 className="font-medium text-slate-900">
                No Topics Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Topics will be added
                soon.
              </p>
            </div>
          ) : (
            <nav
              aria-label="Course Navigation"
              className="p-3"
            >
              <ul className="space-y-2">
                {filteredTopics.map(
                  (topic) => {
                    const isActive =
                      topic.slug ===
                      currentTopicSlug;

                    const isCompleted =
                      completedTopics.includes(
                        topic._id
                      );

                    return (
                      <li
                        key={
                          topic._id
                        }
                      >
                        <Link
                          href={`/courses/${courseSlug}/${topic.slug}`}
                          onClick={() =>
                            setIsDrawerOpen(
                              false
                            )
                          }
                          className={`group block rounded-xl border p-3 transition-all duration-200 ${
                            isActive
                              ? "border-blue-500 bg-blue-50"
                              : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`min-w-[34px] text-xs font-semibold ${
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
                            </span>

                            <div className="min-w-0 flex-1">
                              <p
                                className={`line-clamp-2 text-sm ${
                                  isActive
                                    ? "font-semibold text-blue-700"
                                    : "font-medium text-slate-800"
                                }`}
                              >
                                {
                                  topic.title
                                }
                              </p>

                              <div className="mt-2 flex items-center gap-3">
                                {topic.estimatedReadTime && (
                                  <div className="flex items-center gap-1 text-xs text-slate-500">
                                    <FiClock
                                      size={
                                        12
                                      }
                                    />
                                    <span>
                                      {
                                        topic.estimatedReadTime
                                      }
                                      min
                                    </span>
                                  </div>
                                )}

                                {isCompleted && (
                                  <div className="flex items-center gap-1 text-xs text-green-600">
                                    <FiCheckCircle
                                      size={
                                        14
                                      }
                                    />
                                    <span>
                                      Completed
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  }
                )}
              </ul>
            </nav>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() =>
          setIsDrawerOpen(true)
        }
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-lg lg:hidden"
        aria-label="Open Course Navigation"
      >
        <FiMenu size={18} />
        Topics
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden w-80 shrink-0 lg:block">
        <div className="sticky top-24 h-[calc(100vh-120px)] overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() =>
            setIsDrawerOpen(false)
          }
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-80 bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          isDrawerOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

export default memo(CourseSidebar);