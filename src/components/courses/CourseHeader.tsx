import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import {
  FiArrowRight,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiLayers,
  FiUser,
} from "react-icons/fi";

export interface CourseHeaderProps {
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
  firstTopicSlug?: string;
}

function CourseHeader({
  title,
  slug,
  description,
  shortDescription,
  thumbnail,
  category,
  level,
  totalTopics,
  estimatedDuration,
  featured = false,
  author,
  lastUpdated,
  firstTopicSlug,
}: CourseHeaderProps) {
  const imageSrc =
    thumbnail ||
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80";

  const startLearningUrl = firstTopicSlug
    ? `/courses/${slug}/${firstTopicSlug}`
    : `/courses/${slug}`;

  return (
    <section
      className="bg-gradient-to-br from-slate-50 to-white"
      aria-labelledby="course-title"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <div>
            {/* Featured Badge */}
            {featured && (
              <div className="mb-4 inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
                ⭐ Featured Course
              </div>
            )}

            {/* Category */}
            {category && (
              <div className="mb-4">
                <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                  {category}
                </span>
              </div>
            )}

            {/* Title */}
            <h1
              id="course-title"
              className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
            >
              {title}
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              {shortDescription || description}
            </p>

            {/* Metadata */}
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                <FiLayers size={16} />
                <span>{level}</span>
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                <FiBookOpen size={16} />
                <span>{totalTopics} Topics</span>
              </div>

              {estimatedDuration && (
                <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                  <FiClock size={16} />
                  <span>{estimatedDuration}</span>
                </div>
              )}

              {author && (
                <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                  <FiUser size={16} />
                  <span>{author}</span>
                </div>
              )}

              {lastUpdated && (
                <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                  <FiCalendar size={16} />
                  <span>{lastUpdated}</span>
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={startLearningUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Start Learning
                <FiArrowRight size={16} />
              </Link>

              <a
                href="#course-topics"
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
              >
                View All Topics
              </a>
            </div>

            {/* Stats Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                  Topics
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {totalTopics}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                  Duration
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {estimatedDuration || "-"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                  Level
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {level}
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="relative aspect-video">
                <Image
                  src={imageSrc}
                  alt={`${title} course thumbnail`}
                  fill
                  priority={false}
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(CourseHeader);