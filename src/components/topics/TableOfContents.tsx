"use client";

import { memo, useCallback } from "react";

export interface TOCItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface TableOfContentsProps {
  items: TOCItem[];
  activeHeading?: string;
  title?: string;
}

function TableOfContents({
  items,
  activeHeading,
  title = "Table of Contents",
}: TableOfContentsProps) {
  const handleScroll = useCallback(
    (
      e: React.MouseEvent<HTMLAnchorElement>,
      id: string
    ) => {
      e.preventDefault();

      const element =
        document.getElementById(id);

      if (!element) return;

      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.replaceState(
        null,
        "",
        `#${id}`
      );
    },
    []
  );

  return (
    <aside className="hidden lg:block lg:w-[280px]">
      <div className="sticky top-24">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900">
            {title}
          </h2>

          {items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-200 p-4 text-sm text-slate-500">
              No Sections Available
            </div>
          ) : (
            <nav
              aria-label="Table of Contents"
              className="max-h-[calc(100vh-180px)] overflow-y-auto"
            >
              <ul className="space-y-1">
                {items.map((item) => {
                  const isActive =
                    activeHeading ===
                    item.id;

                  return (
                    <li
                      key={item.id}
                      className={
                        item.level === 3
                          ? "ml-4"
                          : ""
                      }
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) =>
                          handleScroll(
                            e,
                            item.id
                          )
                        }
                        aria-current={
                          isActive
                            ? "location"
                            : undefined
                        }
                        className={`block rounded-lg border-l-2 px-3 py-2 text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                          isActive
                            ? "border-blue-600 bg-blue-50 font-semibold text-blue-600"
                            : "border-transparent text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span className="line-clamp-2">
                          {item.text}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </aside>
  );
}

export default memo(TableOfContents);