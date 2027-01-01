
import React from "react";
import Link from "next/link";
import { BreadCrumbsProps } from "./bread-crumbs.types";

const BreadCrumbs: React.FC<BreadCrumbsProps> = ({ items }) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-white/[0.08] bg-[#090909]/95"
    >
      <div className="mx-auto max-w-7xl px-5 py-3 sm:px-8 lg:px-10">

        <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">

          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <React.Fragment key={item.url}>
                <li>
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="font-semibold text-yellow-400"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <Link
                      href={item.url}
                      className="text-gray-500 transition-colors duration-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>

                {!isLast && (
                  <li
                    aria-hidden="true"
                    className="select-none text-yellow-500/60"
                  >
                    /
                  </li>
                )}
              </React.Fragment>
            );
          })}

        </ol>

      </div>
    </nav>
  );
};

export default BreadCrumbs;
