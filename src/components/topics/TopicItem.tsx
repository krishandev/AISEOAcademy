import Link from "next/link";
import { memo } from "react";
import {
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";

export interface TopicItemProps {
  id: string;
  title: string;
  slug: string;
  courseSlug: string;
  orderNumber: number;
  excerpt?: string;
  estimatedReadTime?: number;
  isActive?: boolean;
  isCompleted?: boolean;
  showExcerpt?: boolean;
  showReadTime?: boolean;
  variant?: "list" | "card" | "sidebar";
}

function TopicItem({
  title,
  slug,
  courseSlug,
  orderNumber,
  excerpt,
  estimatedReadTime,
  isActive = false,
  isCompleted = false,
  showExcerpt = true,
  showReadTime = true,
  variant = "list",
}: TopicItemProps) {
  const href = `/courses/${courseSlug}/${slug}`;

  const variantStyles = {
    list: {
      wrapper:
        "rounded-xl border p-4",
      number:
        "min-w-[50px] text-sm font-bold",
      title:
        "text-base font-semibold",
      content:
        "flex items-start gap-4",
    },

    card: {
      wrapper:
        "rounded-2xl border p-5 shadow-sm",
      number:
        "text-sm font-bold",
      title:
        "text-lg font-semibold",
      content:
        "flex flex-col gap-3",
    },

    sidebar: {
      wrapper:
        "rounded-lg border p-3",
      number:
        "min-w-[38px] text-xs font-semibold",
      title:
        "text-sm font-medium",
      content:
        "flex items-start gap-3",
    },
  };

  const style =
    variantStyles[variant];

  return (
    <Link
      href={href}
      aria-current={
        isActive ? "page" : undefined
      }
      className={`group block transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        style.wrapper
      } ${
        isActive
          ? "border-blue-500 bg-blue-50"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
      <div className={style.content}>
        {/* Number */}
        <div
          className={`${style.number} ${
            isActive
              ? "text-blue-600"
              : "text-slate-500"
          }`}
        >
          {String(
            orderNumber
          ).padStart(2, "0")}
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`${style.title} ${
                isActive
                  ? "text-blue-700"
                  : "text-slate-900"
              }`}
            >
              {title}
            </h3>

            {isCompleted && (
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                <FiCheckCircle
                  size={14}
                />
                <span className="hidden sm:inline">
                  Completed
                </span>
              </span>
            )}
          </div>

          {/* Excerpt */}
          {showExcerpt &&
            excerpt &&
            variant !==
              "sidebar" && (
              <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                {excerpt}
              </p>
            )}

          {/* Meta */}
          {showReadTime &&
            estimatedReadTime && (
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <FiClock size={13} />

                <span>
                  {
                    estimatedReadTime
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

export default memo(TopicItem);