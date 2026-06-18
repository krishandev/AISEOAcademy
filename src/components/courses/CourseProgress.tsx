"use client";

import { memo, useMemo } from "react";
import { FiCheckCircle, FiAward } from "react-icons/fi";

export interface CourseProgressProps {
  totalTopics: number;
  completedTopics: number;
  courseTitle?: string;
  showDetails?: boolean;
  showPercentage?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "bar" | "circle";
  loading?: boolean;
}

const MILESTONES = [25, 50, 75, 100];

function CourseProgress({
  totalTopics,
  completedTopics,
  courseTitle,
  showDetails = true,
  showPercentage = true,
  size = "md",
  variant = "bar",
  loading = false,
}: CourseProgressProps) {
  const progress = useMemo(() => {
    if (totalTopics <= 0) {
      return {
        percentage: 0,
        completed: 0,
        total: 0,
        isCompleted: false,
      };
    }

    const percentage = Math.min(
      100,
      Math.round(
        (completedTopics / totalTopics) * 100
      )
    );

    return {
      percentage,
      completed: completedTopics,
      total: totalTopics,
      isCompleted: percentage >= 100,
    };
  }, [completedTopics, totalTopics]);

  const progressColor = progress.isCompleted
    ? "bg-green-600"
    : "bg-blue-600";

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-5 w-48 rounded bg-slate-200" />
          <div className="h-3 w-full rounded bg-slate-200" />
          <div className="h-4 w-40 rounded bg-slate-200" />
        </div>
      </div>
    );
  }

  if (totalTopics === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">
          No Topics Available
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-start justify-between">
        <div>
          {courseTitle && (
            <h3 className="text-lg font-semibold text-slate-900">
              {courseTitle} Progress
            </h3>
          )}

          {showDetails && (
            <p className="mt-1 text-sm text-slate-500">
              {progress.completed} /{" "}
              {progress.total} Topics
              Completed
            </p>
          )}
        </div>

        {showPercentage && (
          <div
            className={`font-bold ${
              progress.isCompleted
                ? "text-green-600"
                : "text-blue-600"
            }`}
          >
            {progress.percentage}%
          </div>
        )}
      </div>

      {/* Progress View */}
      {variant === "bar" ? (
        <BarProgress
          percentage={progress.percentage}
          progressColor={progressColor}
          isCompleted={progress.isCompleted}
        />
      ) : (
        <CircleProgress
          percentage={progress.percentage}
          size={size}
          isCompleted={progress.isCompleted}
        />
      )}

      {/* Milestones */}
      <div className="mt-6">
        <p className="mb-3 text-sm font-medium text-slate-700">
          Milestones
        </p>

        <div className="flex flex-wrap gap-2">
          {MILESTONES.map((milestone) => {
            const achieved =
              progress.percentage >=
              milestone;

            return (
              <span
                key={milestone}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                  achieved
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {achieved && (
                  <FiAward size={12} />
                )}
                {milestone}%
              </span>
            );
          })}
        </div>
      </div>

      {/* Completion Message */}
      {progress.isCompleted && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-700">
          <FiCheckCircle size={18} />

          <span className="text-sm font-medium">
            🎉 Course Completed
          </span>
        </div>
      )}
    </div>
  );
}

interface BarProgressProps {
  percentage: number;
  progressColor: string;
  isCompleted: boolean;
}

function BarProgress({
  percentage,
  progressColor,
}: BarProgressProps) {
  return (
    <div>
      <div
        className="h-3 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${progressColor}`}
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

interface CircleProgressProps {
  percentage: number;
  size: "sm" | "md" | "lg";
  isCompleted: boolean;
}

function CircleProgress({
  percentage,
  size,
  isCompleted,
}: CircleProgressProps) {
  const dimensions = {
    sm: 90,
    md: 120,
    lg: 150,
  };

  const dimension = dimensions[size];

  const radius =
    (dimension - 12) / 2;

  const circumference =
    2 * Math.PI * radius;

  const strokeDashoffset =
    circumference -
    (percentage / 100) *
      circumference;

  return (
    <div className="flex justify-center">
      <div className="relative">
        <svg
          width={dimension}
          height={dimension}
          className="-rotate-90"
        >
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            stroke="#e2e8f0"
            strokeWidth="8"
            fill="transparent"
          />

          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            stroke={
              isCompleted
                ? "#16a34a"
                : "#2563eb"
            }
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={
              circumference
            }
            strokeDashoffset={
              strokeDashoffset
            }
            className="transition-all duration-700"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-slate-900">
            {percentage}%
          </span>
        </div>
      </div>
    </div>
  );
}

export default memo(CourseProgress);