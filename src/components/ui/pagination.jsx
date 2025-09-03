"use client";
import Link from "next/link";
import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function Pagination({
  currentPage,
  totalPages,
  basePath = "/",
}) {
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("flex justify-center mt-6")}
    >
      <ul className="flex items-center gap-1">
        <li>
          {currentPage > 1 ? (
            <Link href={`${basePath}${currentPage - 1}`}>
              <button
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" })
                )}
              >
                <ChevronLeftIcon className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Previous</span>
              </button>
            </Link>
          ) : (
            <button
              className={cn(
                buttonVariants({ variant: "outline", size: "default" })
              )}
              disabled
            >
              <ChevronLeftIcon className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Previous</span>
            </button>
          )}
        </li>

        {/* Page numbers */}
        {getPageNumbers().map((page) => (
          <li key={page}>
            <Link href={`${basePath}${page}`}>
              <button
                className={cn(
                  buttonVariants({
                    variant: currentPage === page ? "outline" : "ghost",
                    size: "default",
                  })
                )}
              >
                {page}
              </button>
            </Link>
          </li>
        ))}

        {/* Next */}
        <li>
          {currentPage < totalPages ? (
            <Link href={`${basePath}${currentPage + 1}`}>
              <button
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" })
                )}
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRightIcon className="w-4 h-4 ml-1" />
              </button>
            </Link>
          ) : (
            <button
              className={cn(
                buttonVariants({ variant: "outline", size: "default" })
              )}
              disabled
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRightIcon className="w-4 h-4 ml-1" />
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}
