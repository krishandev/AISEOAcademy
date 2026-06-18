import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import {
  FiBookOpen,
  FiClock,
  FiLayers,
  FiArrowRight,
} from "react-icons/fi";

export interface CourseCardProps {
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  totalTopics: number;
  estimatedDuration?: string;
  category?: string;
  featured?: boolean;
}

function CourseCard({
  title,
  slug,
  description,
  thumbnail,
  level,
  totalTopics,
  estimatedDuration,
  category,
  featured = false,
}: CourseCardProps) {
  const imageSrc =
    thumbnail ||
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80";

  return (
    <article
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
      aria-labelledby={`course-${slug}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={imageSrc}
          alt={`${title} course thumbnail`}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={false}
        />

        {/* Featured Badge */}
        {featured && (
          <div className="absolute left-3 top-3">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex h-full flex-col p-6">
        {/* Category */}
        {category && (
          <div className="mb-3">
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              {category}
            </span>
          </div>
        )}

        {/* Title */}
        <h3
          id={`course-${slug}`}
          className="line-clamp-2 text-xl font-bold text-slate-900"
        >
          {title || "Untitled Course"}
        </h3>

        {/* Description */}
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
          {description || "Course description coming soon."}
        </p>

        {/* Metadata */}
        <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiLayers
              className="shrink-0 text-slate-500"
              size={16}
            />
            <span>{level}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiBookOpen
              className="shrink-0 text-slate-500"
              size={16}
            />
            <span>
              {totalTopics > 0
                ? `${totalTopics} Topics`
                : "Topics Coming Soon"}
            </span>
          </div>

          {estimatedDuration && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <FiClock
                className="shrink-0 text-slate-500"
                size={16}
              />
              <span>{estimatedDuration}</span>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-6">
          <Link
            href={`/courses/${slug}`}
            aria-label={`Start learning ${title}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Start Learning
            <FiArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default memo(CourseCard);