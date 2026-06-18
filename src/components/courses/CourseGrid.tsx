import Link from "next/link";
import { memo, useMemo } from "react";
import CourseCard from "./CourseCard";

export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  category?: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  totalTopics: number;
  estimatedDuration?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface CourseGridProps {
  courses: Course[];
  loading?: boolean;
  showFeaturedOnly?: boolean;
  searchTerm?: string;
  sortBy?: "title" | "topics" | "newest";
}

function CourseGrid({
  courses,
  loading = false,
  showFeaturedOnly = false,
  searchTerm = "",
  sortBy = "title",
}: CourseGridProps) {
  const filteredCourses = useMemo(() => {
    let results = [...courses];

    // Featured Filter
    if (showFeaturedOnly) {
      results = results.filter(
        (course) => course.featured
      );
    }

    // Search Filter
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();

      results = results.filter((course) => {
        return (
          course.title
            .toLowerCase()
            .includes(query) ||
          course.description
            .toLowerCase()
            .includes(query) ||
          course.category
            ?.toLowerCase()
            .includes(query)
        );
      });
    }

    // Sorting
    switch (sortBy) {
      case "topics":
        results.sort(
          (a, b) =>
            b.totalTopics - a.totalTopics
        );
        break;

      case "newest":
        results.sort((a, b) => {
          const dateA = new Date(
            a.createdAt || 0
          ).getTime();

          const dateB = new Date(
            b.createdAt || 0
          ).getTime();

          return dateB - dateA;
        });
        break;

      case "title":
      default:
        results.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
    }

    return results;
  }, [
    courses,
    searchTerm,
    showFeaturedOnly,
    sortBy,
  ]);

  return (
    <section
      aria-labelledby="courses-heading"
      className="bg-white py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h2
            id="courses-heading"
            className="text-3xl font-bold tracking-tight text-slate-900"
          >
            Explore Courses
          </h2>

          <p className="mt-3 max-w-3xl text-slate-600">
            Master AEO, GEO, AI SEO,
            Technical SEO, and Local SEO
            through practical learning
            paths.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({
              length: 8,
            }).map((_, index) => (
              <SkeletonCard
                key={index}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading &&
          filteredCourses.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center">
              <h3 className="text-xl font-semibold text-slate-900">
                No Courses Available
              </h3>

              <p className="mt-3 text-slate-600">
                Courses will be available
                soon.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Back to Home
              </Link>
            </div>
          )}

        {/* Courses Grid */}
        {!loading &&
          filteredCourses.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCourses.map(
                (course) => (
                  <CourseCard
                    key={course._id}
                    title={course.title}
                    slug={course.slug}
                    description={
                      course.description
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
                  />
                )
              )}
            </div>
          )}
      </div>
    </section>
  );
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="aspect-video animate-pulse bg-slate-200" />

      <div className="space-y-4 p-5">
        <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />

        <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200" />

        <div className="space-y-2">
          <div className="h-4 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
        </div>

        <div className="space-y-2">
          <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
        </div>

        <div className="h-11 animate-pulse rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

export default memo(CourseGrid);