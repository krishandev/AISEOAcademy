"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useMemo } from "react";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";

interface NavItem {
  label: string;
  href: string;
}

const navigation: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Courses",
    href: "/courses",
  },
  {
    label: "AEO",
    href: "/courses/aeo",
  },
  {
    label: "GEO",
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

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinks = useMemo(
    () =>
      navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(item.href) ? "page" : undefined}
          className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            isActive(item.href)
              ? "bg-blue-50 text-blue-600"
              : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          {item.label}
        </Link>
      )),
    [pathname]
  );

  return (
    <>
      <header
        className="sticky top-0 z-50 h-20 border-b border-gray-200 bg-white/90 backdrop-blur-md"
        role="banner"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="AI SEO Academy Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
              AI
            </div>

            <div className="hidden sm:block">
              <p className="text-lg font-bold text-gray-900">
                AI SEO Academy
              </p>
              <p className="text-xs text-gray-500">
                Learn AEO, GEO & AI SEO
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main Navigation"
          >
            {navLinks}
          </nav>

          {/* Desktop Right Section */}
          <div className="hidden items-center gap-4 lg:flex">
            {/* Search */}
            <div className="relative">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                type="search"
                placeholder="Search courses or topics..."
                aria-label="Search courses or topics"
                className="w-72 rounded-full border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* CTA */}
            <Link
              href="/courses"
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Start Learning
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Search"
              className="rounded-md p-2 text-gray-700 transition hover:bg-gray-100"
            >
              <FiSearch size={22} />
            </button>

            <button
              type="button"
              aria-label="Open Menu"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-md p-2 text-gray-700 transition hover:bg-gray-100"
            >
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-[300px] bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile Navigation"
      >
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <div>
            <h2 className="font-bold text-gray-900">
              AI SEO Academy
            </h2>
            <p className="text-xs text-gray-500">
              Course Navigation
            </p>
          </div>

          <button
            type="button"
            aria-label="Close Menu"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-md p-2 text-gray-700 transition hover:bg-gray-100"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Mobile Search */}
        <div className="border-b border-gray-200 p-4">
          <div className="relative">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="search"
              placeholder="Search courses or topics..."
              aria-label="Search courses or topics"
              className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Mobile Navigation Links */}
        <nav
          className="flex flex-col p-4"
          aria-label="Mobile Menu"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile CTA */}
        <div className="absolute bottom-0 left-0 w-full border-t border-gray-200 p-4">
          <Link
            href="/courses"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Start Learning
          </Link>
        </div>
      </aside>
    </>
  );
}