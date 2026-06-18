"use client";

import {
  memo,
  useMemo,
  useState,
  KeyboardEvent,
} from "react";
import {
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

export interface FAQ {
  question: string;
  answer: string;
}

export interface FAQAccordionProps {
  faqs: FAQ[];
  title?: string;
  allowMultiple?: boolean;
  defaultOpenIndex?: number;
}

function FAQAccordion({
  faqs,
  title = "Frequently Asked Questions",
  allowMultiple = false,
  defaultOpenIndex,
}: FAQAccordionProps) {
  const [openItems, setOpenItems] =
    useState<number[]>(() => {
      if (
        typeof defaultOpenIndex ===
        "number"
      ) {
        return [defaultOpenIndex];
      }

      return [];
    });

  const faqSchema = useMemo(
    () => ({
      "@context":
        "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(
        (faq) => ({
          "@type":
            "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type":
              "Answer",
            text: faq.answer,
          },
        })
      ),
    }),
    [faqs]
  );

  const isOpen = (
    index: number
  ) =>
    openItems.includes(index);

  const toggleItem = (
    index: number
  ) => {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(index)
          ? prev.filter(
              (item) =>
                item !== index
            )
          : [...prev, index]
      );

      return;
    }

    setOpenItems((prev) =>
      prev.includes(index)
        ? []
        : [index]
    );
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      toggleItem(index);
    }
  };

  if (!faqs.length) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          {title}
        </h2>

        <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
          <p className="text-slate-500">
            No FAQs Available
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-labelledby="faq-heading"
    >
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(
              faqSchema
            ),
        }}
      />

      <h2
        id="faq-heading"
        className="mb-6 text-2xl font-bold text-slate-900"
      >
        {title}
      </h2>

      <div className="space-y-3">
        {faqs.map(
          (faq, index) => {
            const expanded =
              isOpen(index);

            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={`${faq.question}-${index}`}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <button
                  id={buttonId}
                  type="button"
                  role="button"
                  aria-expanded={
                    expanded
                  }
                  aria-controls={
                    panelId
                  }
                  onClick={() =>
                    toggleItem(
                      index
                    )
                  }
                  onKeyDown={(
                    event
                  ) =>
                    handleKeyDown(
                      event,
                      index
                    )
                  }
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                >
                  <span className="font-medium text-slate-900">
                    {
                      faq.question
                    }
                  </span>

                  <span className="shrink-0 text-slate-500">
                    {expanded ? (
                      <FiChevronUp
                        size={
                          20
                        }
                      />
                    ) : (
                      <FiChevronDown
                        size={
                          20
                        }
                      />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={
                    buttonId
                  }
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expanded
                      ? "max-h-[1000px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-slate-200 px-5 py-4">
                    <div className="prose prose-slate max-w-none">
                      <p className="leading-7 text-slate-600">
                        {
                          faq.answer
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>
    </section>
  );
}

export default memo(
  FAQAccordion
);