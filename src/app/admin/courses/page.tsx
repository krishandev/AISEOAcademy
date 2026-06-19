// src/app/admin/courses/page.tsx

import type { Metadata } from "next";
import Link from "next/link";

import {
  FiPlus,
  FiBookOpen,
  FiCheckCircle,
  FiEdit,
  FiStar,
  FiSearch,
} from "react-icons/fi";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Courses Management | AI SEO Academy Admin",
  description:
    "Manage courses, publish content, and organize AI SEO Academy learning paths.",
};

interface DashboardCourse {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  totalTopics: number;
  estimatedDuration: string;
  featured: boolean;
  status: "Published" | "Draft";
  createdAt: string;
  updatedAt: string;
}

interface CourseStats {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  featuredCourses: number;
}

// Future Service Integration
// const courses = await CourseService.getAllCourses();

const mockCourses: DashboardCourse[] = [
  {
    _id: "1",
    title: "AI SEO",
    slug: "ai-seo",
    description:
      "Master AI-powered search optimization and visibility.",
    category: "AI SEO",
    level: "Beginner",
    totalTopics: 100,
    estimatedDuration: "20 Hours",
    featured: true,
    status: "Published",
    createdAt: "2026-06-01",
    updatedAt: "2026-06-19",
  },
  {
    _id: "2",
    title: "Answer Engine Optimization",
    slug: "aeo",
    description:
      "Learn Answer Engine Optimization for AI-generated answers.",
    category: "AEO",
    level: "Beginner",
    totalTopics: 100,
    estimatedDuration: "18 Hours",
    featured: true,
    status: "Published",
    createdAt: "2026-06-01",
    updatedAt: "2026-06-18",
  },
  {
    _id: "3",
    title: "Generative Engine Optimization",
    slug: "geo",
    description:
      "Optimize content for generative search engines and AI systems.",
    category: "GEO",
    level: "Intermediate",
    totalTopics: 100,
    estimatedDuration: "22 Hours",
    featured: true,
    status: "Published",
    createdAt: "2026-06-01",
    updatedAt: "2026-06-17",
  },
  {
    _id: "4",
    title: "Technical SEO",
    slug: "technical-seo",
    description:
      "Learn crawling, indexing, Core Web Vitals, and technical audits.",
    category: "Technical SEO",
    level: "Advanced",
    totalTopics: 100,
    estimatedDuration: "25 Hours",
    featured: false,
    status: "Draft",
    createdAt: "2026-06-01",
    updatedAt: "2026-06-15",
  },
  {
    _id: "5",
    title: "Local SEO",
    slug: "local-seo",
    description:
      "Rank local businesses using maps, citations, and reviews.",
    category: "Local SEO",
    level: "Beginner",
    totalTopics: 100,
    estimatedDuration: "15 Hours",
    featured: false,
    status: "Published",
    createdAt: "2026-06-01",
    updatedAt: "2026-06-14",
  },
];

export default async function CoursesManagementPage() {
  const courses = mockCourses;

  const stats: CourseStats = {
    totalCourses: courses.length,
    publishedCourses: courses.filter(
      (course) => course.status === "Published"
    ).length,
    draftCourses: courses.filter(
      (course) => course.status === "Draft"
    ).length,
    featuredCourses: courses.filter(
      (course) => course.featured
    ).length,
  };

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <section
        aria-labelledby="courses-page-heading"
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1
            id="courses-page-heading"
            className="text-3xl font-bold tracking-tight text-slate-900"
          >
            Courses
          </h1>

          <p className="mt-2 text-slate-600">
            Manage and organize all AI SEO Academy courses.
          </p>
        </div>

        <Link href="/admin/courses/create">
  <Button leftIcon={<FiPlus />}>
    Create Course
  </Button>
</Link>

      </section>

      {/* KPI Statistics */}
      <section
        aria-labelledby="course-stats"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-slate-500">
                Total Courses
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {stats.totalCourses}
              </h3>
            </div>

            <div className="rounded-xl bg-blue-50 p-3">
              <FiBookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-slate-500">
                Published
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {stats.publishedCourses}
              </h3>
            </div>

            <div className="rounded-xl bg-green-50 p-3">
              <FiCheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-slate-500">
                Draft
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {stats.draftCourses}
              </h3>
            </div>

            <div className="rounded-xl bg-yellow-50 p-3">
              <FiEdit className="h-6 w-6 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-slate-500">
                Featured
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {stats.featuredCourses}
              </h3>
            </div>

            <div className="rounded-xl bg-purple-50 p-3">
              <FiStar className="h-6 w-6 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Search & Filters */}
      <section aria-labelledby="search-filter-section">
        <Card>
          <CardHeader>
            <CardTitle id="search-filter-section">
              Search & Filters
            </CardTitle>

            <CardDescription>
              Search, filter, and manage courses efficiently.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Search courses..."
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  bg-white
                  pl-11
                  pr-4
                  text-sm
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-100
                "
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="
                  rounded-full
                  bg-blue-600
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-white
                "
              >
                All
              </button>

              <button
                type="button"
                className="
                  rounded-full
                  border
                  border-slate-300
                  bg-white
                  px-4
                  py-2
                  text-sm
                  font-medium
                "
              >
                Published
              </button>

              <button
                type="button"
                className="
                  rounded-full
                  border
                  border-slate-300
                  bg-white
                  px-4
                  py-2
                  text-sm
                  font-medium
                "
              >
                Draft
              </button>

              <button
                type="button"
                className="
                  rounded-full
                  border
                  border-slate-300
                  bg-white
                  px-4
                  py-2
                  text-sm
                  font-medium
                "
              >
                Featured
              </button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Part 2 Starts Here */}

      {/* Courses Table */}
      <section aria-labelledby="courses-table-section">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle id="courses-table-section">
                Courses
              </CardTitle>

              <CardDescription>
                View, edit, and manage all learning paths.
              </CardDescription>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
              >
                Publish Selected
              </Button>

              <Button
                variant="outline"
                size="sm"
              >
                Draft Selected
              </Button>

              <Button
                variant="destructive"
                size="sm"
              >
                Delete Selected
              </Button>
            </div>
          </CardHeader>

          <CardContent>
            {courses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <FiBookOpen className="mb-4 h-12 w-12 text-slate-300" />

                <h3 className="text-xl font-semibold">
                  No Courses Found
                </h3>

                <p className="mt-2 text-slate-500">
                  Create your first course to get started.
                </p>

                <Link href="/admin/courses/create">
  <Button leftIcon={<FiPlus />}>
    Create Course
  </Button>
</Link>

              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200 text-left">
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Course
                        </th>

                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Category
                        </th>

                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Level
                        </th>

                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Topics
                        </th>

                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Status
                        </th>

                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Featured
                        </th>

                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Updated
                        </th>

                        <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {courses.map((course) => (
                        <tr
                          key={course._id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-4 py-4">
                            <div>
                              <p className="font-semibold text-slate-900">
                                {course.title}
                              </p>

                              <p className="mt-1 text-sm text-slate-500">
                                {course.slug}
                              </p>
                            </div>
                          </td>

                          <td className="px-4 py-4 text-sm">
                            {course.category}
                          </td>

                          <td className="px-4 py-4 text-sm">
                            {course.level}
                          </td>

                          <td className="px-4 py-4 text-sm">
                            {course.totalTopics}
                          </td>

                          <td className="px-4 py-4">
                            {course.status === "Published" ? (
                              <span
                                className="
                                  inline-flex
                                  rounded-full
                                  bg-green-100
                                  px-3
                                  py-1
                                  text-xs
                                  font-medium
                                  text-green-700
                                "
                              >
                                Published
                              </span>
                            ) : (
                              <span
                                className="
                                  inline-flex
                                  rounded-full
                                  bg-yellow-100
                                  px-3
                                  py-1
                                  text-xs
                                  font-medium
                                  text-yellow-700
                                "
                              >
                                Draft
                              </span>
                            )}
                          </td>

                          <td className="px-4 py-4">
                            {course.featured ? (
                              <span className="inline-flex items-center gap-1 text-sm font-medium text-amber-600">
                                <FiStar className="h-4 w-4 fill-current" />
                                Yes
                              </span>
                            ) : (
                              <span className="text-sm text-slate-500">
                                No
                              </span>
                            )}
                          </td>

                          <td className="px-4 py-4 text-sm text-slate-500">
                            {course.updatedAt}
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex justify-end gap-2">
                              <Link href={`/courses/${course.slug}`}>
  <Button
    size="sm"
    variant="ghost"
  >
    View
  </Button>
</Link>

                              <Link href={`/admin/courses/edit/${course._id}`}>
  <Button
    size="sm"
    variant="outline"
  >
    Edit
  </Button>
</Link>

                              <Button
                                size="sm"
                                variant="destructive"
                              >
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="grid gap-4 lg:hidden">
                  {courses.map((course) => (
                    <Card
                      key={course._id}
                      className="border"
                    >
                      <CardContent className="space-y-4 p-5">
                        <div>
                          <h3 className="font-semibold">
                            {course.title}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            {course.slug}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-slate-500">
                              Category
                            </span>

                            <p>{course.category}</p>
                          </div>

                          <div>
                            <span className="text-slate-500">
                              Level
                            </span>

                            <p>{course.level}</p>
                          </div>

                          <div>
                            <span className="text-slate-500">
                              Topics
                            </span>

                            <p>{course.totalTopics}</p>
                          </div>

                          <div>
                            <span className="text-slate-500">
                              Status
                            </span>

                            <p>{course.status}</p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Link href={`/admin/courses/edit/${course._id}`}>
  <Button
    size="sm"
    variant="outline"
  >
    Edit
  </Button>
</Link>

                          <Button
                            size="sm"
                            variant="destructive"
                          >
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Part 3 Starts Here */}

      {/* Pagination */}
      <section aria-labelledby="pagination-section">
        <Card>
          <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p
                id="pagination-section"
                className="text-sm text-slate-500"
              >
                Showing 1–{courses.length} of {courses.length} courses
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled
              >
                Previous
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled
              >
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Loading Skeleton Examples */}
      <section aria-labelledby="loading-states">
        <Card>
          <CardHeader>
            <CardTitle id="loading-states">
              Loading States (Future Ready)
            </CardTitle>

            <CardDescription>
              Skeleton UI placeholders for database loading states.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* KPI Skeleton */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-xl border p-4"
                >
                  <div className="h-4 w-24 rounded bg-slate-200" />
                  <div className="mt-4 h-8 w-12 rounded bg-slate-200" />
                </div>
              ))}
            </div>

            {/* Table Skeleton */}
            <div className="space-y-3">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="animate-pulse rounded-xl border p-4"
                >
                  <div className="h-5 w-48 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

