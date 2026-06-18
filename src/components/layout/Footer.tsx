"use client";

import Link from "next/link";
import {
  FiFacebook,
  FiLinkedin,
  FiTwitter,
  FiYoutube,
} from "react-icons/fi";

interface FooterLink {
  label: string;
  href: string;
}

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

const courseLinks: FooterLink[] = [
  {
    label: "Answer Engine Optimization",
    href: "/courses/aeo",
  },
  {
    label: "Generative Engine Optimization",
    href: "/courses/geo",
  },
  {
    label: "AI SEO",
    href: "/courses/ai-seo",
  },
  {
    label: "Technical SEO",
    href: "/courses/technical-seo",
  },
  {
    label: "Local SEO",
    href: "/courses/local-seo",
  },
];

const resourceLinks: FooterLink[] = [
  {
    label: "SEO Glossary",
    href: "/resources/seo-glossary",
  },
  {
    label: "SEO Tools",
    href: "/resources/seo-tools",
  },
  {
    label: "Case Studies",
    href: "/resources/case-studies",
  },
  {
    label: "Learning Roadmap",
    href: "/resources/learning-roadmap",
  },
  {
    label: "FAQs",
    href: "/resources/faqs",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: FiLinkedin,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: FiYoutube,
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FiFacebook,
  },
  {
    name: "X",
    href: "https://x.com",
    icon: FiTwitter,
  },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-slate-800 bg-slate-950 text-slate-300"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Top Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
                AI
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  AI SEO Academy
                </h3>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Master Answer Engine Optimization (AEO),
              Generative Engine Optimization (GEO), AI
              SEO, Technical SEO, and Local SEO with
              comprehensive free courses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Courses
            </h3>

            <ul className="space-y-3">
              {courseLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Resources
            </h3>

            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-lg font-semibold text-white">
                Stay Updated
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Get the latest SEO, AEO, GEO, and AI
                Search updates directly in your inbox.
              </p>

              <form
                className="mt-5 space-y-3"
                aria-label="Newsletter Subscription"
              >
                <label htmlFor="email" className="sr-only">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Copyright */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <p className="text-sm text-slate-400">
              © 2026 AI SEO Academy. All Rights
              Reserved.
            </p>

            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="text-sm transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-of-service"
                className="text-sm transition-colors hover:text-white"
              >
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-all hover:border-slate-700 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}