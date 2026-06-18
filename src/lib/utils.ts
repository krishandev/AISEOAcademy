import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes safely.
 * Useful for conditional styling in React components.
 *
 * Example:
 * cn("p-4", isActive && "bg-blue-500")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generate SEO-friendly slugs.
 *
 * Example:
 * slugify("What is Answer Engine Optimization?")
 * => "what-is-answer-engine-optimization"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/**
 * Calculate reading time from HTML content.
 *
 * Assumes average reading speed = 200 words/minute
 */
export function calculateReadTime(content: string): number {
  const plainText = content.replace(/<[^>]*>/g, "");
  const words = plainText.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Truncate text safely.
 */
export function truncate(
  text: string,
  length: number = 150
): string {
  if (text.length <= length) return text;

  return text.slice(0, length).trim() + "...";
}

/**
 * Format date.
 */
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}