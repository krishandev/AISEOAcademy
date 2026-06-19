"use client";

import Link from "next/link";
import Image from "next/image";
import { memo } from "react";
import {
  FiSearch,
  FiBell,
  FiPlus,
  FiMenu,
} from "react-icons/fi";

interface AdminHeaderProps {
  title?: string;
  userName?: string;
  role?: string;
  avatarUrl?: string;
}

function AdminHeader({
  title = "Dashboard",
  userName = "Krishan Dev",
  role = "Admin",
  avatarUrl,
}: AdminHeaderProps) {
  const initials = userName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className="
        sticky
        top-0
        z-30
        h-[72px]
        border-b
        border-slate-200
        bg-white/90
        backdrop-blur
      "
    >
      <div className="flex h-full items-center justify-between px-4 md:px-6">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Open menu"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-slate-200
              text-slate-600
              transition-colors
              hover:bg-slate-100
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              lg:hidden
            "
          >
            <FiMenu className="h-5 w-5" />
          </button>

          {/* Search */}
          <div className="relative hidden md:block">
            <FiSearch
              className="
                absolute
                left-3
                top-1/2
                h-4
                w-4
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="search"
              placeholder="Search courses, topics..."
              aria-label="Search"
              className="
                h-11
                w-[320px]
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                pl-10
                pr-4
                text-sm
                outline-none
                transition
                focus:border-blue-500
                focus:bg-white
                focus:ring-2
                focus:ring-blue-100
              "
            />
          </div>
        </div>

        {/* Center Title */}
        <div className="hidden lg:block">
          <h1 className="text-lg font-semibold text-slate-900">
            {title}
          </h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Create Topic */}
          <Link
            href="/admin/topics/create"
            className="
              hidden
              items-center
              gap-2
              rounded-xl
              bg-blue-600
              px-4
              py-2.5
              text-sm
              font-medium
              text-white
              transition-colors
              hover:bg-blue-700
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              md:flex
            "
          >
            <FiPlus className="h-4 w-4" />
            <span>Create Topic</span>
          </Link>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="
              relative
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-slate-200
              text-slate-600
              transition-colors
              hover:bg-slate-100
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
          >
            <FiBell className="h-5 w-5" />

            <span
              className="
                absolute
                -right-1
                -top-1
                flex
                h-5
                min-w-[20px]
                items-center
                justify-center
                rounded-full
                bg-red-500
                px-1
                text-[10px]
                font-semibold
                text-white
              "
            >
              3
            </span>
          </button>

          {/* User Profile */}
          <div
            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-slate-200
              bg-white
              px-3
              py-2
            "
          >
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={userName}
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
            ) : (
              <div
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-600
                  text-xs
                  font-semibold
                  text-white
                "
              >
                {initials}
              </div>
            )}

            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-900">
                {userName}
              </p>

              <p className="text-xs text-slate-500">
                {role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default memo(AdminHeader);

