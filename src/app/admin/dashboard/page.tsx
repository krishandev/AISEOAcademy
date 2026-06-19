// src/app/admin/dashboard/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import Button from "@/components/ui/Button";

import {
  FiBookOpen,
  FiFileText,
  FiCheckCircle,
  FiEdit,
  FiEye,
  FiUsers,
} from "react-icons/fi";





import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Admin Dashboard | AI SEO Academy",
  description:
    "Manage courses, topics, content, and users inside AI SEO Academy.",
};

interface DashboardStats {
  totalCourses: number;
  totalTopics: number;
  publishedTopics: number;
  draftTopics: number;
  totalViews: number;
  totalAuthors: number;
}

interface RecentTopic {
  id: string;
  title: string;
  course: string;
  status: "Published" | "Draft";
  updatedAt: string;
}

interface RecentCourse {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  totalTopics: number;
  status: "Published" | "Draft";
}

interface ActivityItem {
  id: string;
  action: string;
  user: string;
  time: string;
}

/**
 * Placeholder service calls
 * Replace with MongoDB services later.
 */
async function getDashboardStats(): Promise<DashboardStats> {
  return {
    totalCourses: 5,
    totalTopics: 500,
    publishedTopics: 450,
    draftTopics: 50,
    totalViews: 125000,
    totalAuthors: 10,
  };
}

const recentTopics: RecentTopic[] = [
  {
    id: "1",
    title: "What is AI SEO",
    course: "AI SEO",
    status: "Published",
    updatedAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Entity SEO",
    course: "AI SEO",
    status: "Published",
    updatedAt: "5 hours ago",
  },
  {
    id: "3",
    title: "Schema Markup",
    course: "AEO",
    status: "Draft",
    updatedAt: "1 day ago",
  },
  {
    id: "4",
    title: "ChatGPT Optimization",
    course: "GEO",
    status: "Published",
    updatedAt: "2 days ago",
  },
  {
    id: "5",
    title: "AI Citations",
    course: "AI SEO",
    status: "Draft",
    updatedAt: "3 days ago",
  },
];

const recentCourses: RecentCourse[] = [
  {
    id: "1",
    title: "AI SEO",
    level: "Beginner",
    totalTopics: 100,
    status: "Published",
  },
  {
    id: "2",
    title: "AEO",
    level: "Beginner",
    totalTopics: 100,
    status: "Published",
  },
  {
    id: "3",
    title: "GEO",
    level: "Intermediate",
    totalTopics: 100,
    status: "Published",
  },
  {
    id: "4",
    title: "Technical SEO",
    level: "Advanced",
    totalTopics: 100,
    status: "Draft",
  },
  {
    id: "5",
    title: "Local SEO",
    level: "Beginner",
    totalTopics: 100,
    status: "Published",
  },
];

const systemOverview = [
  {
    title: "Database",
    value: "Connected",
  },
  {
    title: "API Status",
    value: "Healthy",
  },
  {
    title: "Server",
    value: "Online",
  },
  {
    title: "Storage",
    value: "72% Used",
  },
];

const activities: ActivityItem[] = [
  {
    id: "1",
    user: "Krishan Dev",
    action: "created a new topic",
    time: "10 minutes ago",
  },
  {
    id: "2",
    user: "Admin",
    action: "published AI Citations",
    time: "1 hour ago",
  },
  {
    id: "3",
    user: "Editor",
    action: "updated AI SEO course",
    time: "3 hours ago",
  },
  {
    id: "4",
    user: "Admin",
    action: "updated SEO metadata",
    time: "Yesterday",
  },
];



export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const currentDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  }).format(new Date());

  const kpiCards = [
    {
      title: "Total Courses",
      value: stats.totalCourses.toLocaleString(),
      icon: FiBookOpen,
    },
    {
      title: "Total Topics",
      value: stats.totalTopics.toLocaleString(),
      icon: FiFileText,
    },
    {
      title: "Published Topics",
      value: stats.publishedTopics.toLocaleString(),
      icon: FiCheckCircle,
    },
    {
      title: "Draft Topics",
      value: stats.draftTopics.toLocaleString(),
      icon: FiEdit,
    },
    {
      title: "Total Views",
      value: stats.totalViews.toLocaleString(),
      icon: FiEye,
    },
    {
      title: "Authors",
      value: stats.totalAuthors.toLocaleString(),
      icon: FiUsers,
    },
  ];

  return (
    <main className="max-w-7xl mx-auto space-y-8">
      {/* Dashboard Header */}
      <section
        aria-labelledby="dashboard-heading"
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1
            id="dashboard-heading"
            className="text-3xl font-bold tracking-tight text-slate-900"
          >
            Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Welcome back, manage your AI SEO Academy platform.
          </p>
        </div>

        <div
          className="
            rounded-2xl
            border
            border-slate-200
            bg-white
            px-5
            py-3
            shadow-sm
          "
        >
          <p className="text-sm text-slate-500">
            Current Date
          </p>

          <p className="font-semibold text-slate-900">
            {currentDate}
          </p>
        </div>
      </section>

      {/* KPI Statistics */}
      <section
        aria-labelledby="kpi-heading"
        className="space-y-6"
      >
        <div>
          <h2
            id="kpi-heading"
            className="text-xl font-semibold text-slate-900"
          >
            Platform Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Key metrics from your AI SEO Academy platform.
          </p>
        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {kpiCards.map((card) => {
            const Icon = card.icon;

            return (
              <Card
                key={card.title}
                className="
                  rounded-2xl
                  border
                  bg-white
                  shadow-sm
                "
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-slate-600">
                      {card.title}
                    </CardTitle>

                    <div
                      className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-blue-50
                        text-blue-600
                      "
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {card.value}
                  </div>

                  <p className="mt-2 text-sm text-emerald-600">
                    +12.4% from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

            {/* Quick Actions */}
      <section
        aria-labelledby="quick-actions-heading"
        className="space-y-6"
      >
        <div>
          <h2
            id="quick-actions-heading"
            className="text-xl font-semibold text-slate-900"
          >
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Frequently used actions to manage your LMS.
          </p>
        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          <Card>
            <CardContent className="p-6">
              <div
                className="
                  mb-4
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-50
                  text-blue-600
                "
              >
                <FiPlus className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Create Course
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Add a new course to the academy.
              </p>

              <div className="mt-5">
                <Link href="/admin/courses/create">
  <Button>
    Create Course
  </Button>
</Link>

              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div
                className="
                  mb-4
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-green-50
                  text-green-600
                "
              >
                <FiFileText className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Create Topic
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Publish a new lesson or topic.
              </p>

              <div className="mt-5">
                <Link href="/admin/topics/create">
  <Button>
    Create Topic
  </Button>
</Link>

              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div
                className="
                  mb-4
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-purple-50
                  text-purple-600
                "
              >
                <FiBookOpen className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Manage Courses
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                View, edit and organize courses.
              </p>

              <div className="mt-5">
                <Link href="/admin/courses">
  <Button variant="outline">
    View Courses
  </Button>
</Link>

              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div
                className="
                  mb-4
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-orange-50
                  text-orange-600
                "
              >
                <FiFileText className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Manage Topics
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Update lessons and learning paths.
              </p>

              <div className="mt-5">
                <Link href="/admin/topics">
  <Button variant="outline">
    View Topics
  </Button>
</Link>

              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Recent Topics */}
      <section
        aria-labelledby="recent-topics-heading"
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="recent-topics-heading"
              className="text-xl font-semibold text-slate-900"
            >
              Recent Topics
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Recently created and updated lessons.
            </p>
          </div>

          <Link href="/admin/courses">
  <Button variant="outline">
    View All Courses
  </Button>
</Link>

        </div>

        <Card>
          <CardContent className="p-0">
            {recentTopics.length === 0 ? (
              <div className="p-12 text-center">
                <h3 className="text-lg font-semibold text-slate-900">
                  No Topics Found
                </h3>

                <p className="mt-2 text-slate-500">
                  Create your first topic.
                </p>

                <div className="mt-4">
                 <Link href="/admin/topics/create">
  <Button>
    Create Topic
  </Button>
</Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Title
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Course
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Status
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Updated
                      </th>

                      <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentTopics.map((topic) => (
                      <tr
                        key={topic.id}
                        className="border-b border-slate-100"
                      >
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-900">
                            {topic.title}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-slate-600">
                          {topic.course}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-3
                              py-1
                              text-xs
                              font-medium
                              ${
                                topic.status === "Published"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }
                            `}
                          >
                            {topic.status}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-slate-600">
                          {topic.updatedAt}
                        </td>

                        <td className="px-6 py-4 text-right">
                          <Link href={`/admin/topics/edit/${topic.id}`}>
  <Button
    size="sm"
    variant="ghost"
  >
    Edit
  </Button>
</Link>

                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

            {/* Recent Courses */}
      <section
        aria-labelledby="recent-courses-heading"
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="recent-courses-heading"
              className="text-xl font-semibold text-slate-900"
            >
              Recent Courses
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest courses available on the platform.
            </p>
          </div>

         <Link href="/admin/courses">
  <Button variant="outline">
    View All Courses
  </Button>
</Link>

        </div>

        {recentCourses.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">
                No Courses Found
              </h3>

              <p className="mt-2 text-slate-500">
                Create your first course.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div
            className="
              grid
              grid-cols-1
              gap-6
              md:grid-cols-2
              xl:grid-cols-5
            "
          >
            {recentCourses.map((course) => (
              <Card key={course.id}>
                <CardContent className="p-5">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900">
                      {course.title}
                    </h3>

                    <div className="text-sm text-slate-600">
                      {course.totalTopics} Topics
                    </div>

                    <div className="text-sm text-slate-600">
                      {course.level}
                    </div>

                    <span
                      className={`
                        inline-flex
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${
                          course.status === "Published"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }
                      `}
                    >
                      {course.status}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* System Overview */}
      <section
        aria-labelledby="system-overview-heading"
        className="space-y-6"
      >
        <div>
          <h2
            id="system-overview-heading"
            className="text-xl font-semibold text-slate-900"
          >
            System Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current platform health and infrastructure status.
          </p>
        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          {systemOverview.map((item) => (
            <Card key={item.title}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {item.title}
                    </p>

                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {item.value}
                    </p>
                  </div>

                  <div
                    className="
                      h-3
                      w-3
                      rounded-full
                      bg-green-500
                    "
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Latest Activity */}
      <section
        aria-labelledby="latest-activity-heading"
        className="space-y-6"
      >
        <div>
          <h2
            id="latest-activity-heading"
            className="text-xl font-semibold text-slate-900"
          >
            Latest Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Recent actions performed in the LMS.
          </p>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-5">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex gap-4"
                >
                  <div
                    className="
                      mt-1
                      h-3
                      w-3
                      rounded-full
                      bg-blue-600
                    "
                  />

                  <div className="flex-1">
                    <p className="text-sm text-slate-900">
                      <span className="font-semibold">
                        {activity.user}
                      </span>{" "}
                      {activity.action}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


