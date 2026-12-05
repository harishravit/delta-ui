import type { PageNav as PageNavData } from "@/lib/page-nav";
import { cn } from "@/lib/cn";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

export function PageNav({ previous, next }: PageNavData) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Page navigation"
      className="mt-10 grid grid-cols-2 gap-4 border-t pt-6"
    >
      {previous ? (
        <PageNavCard
          href={previous.url}
          title={previous.title}
          label="Previous"
          direction="previous"
        />
      ) : (
        <span />
      )}
      {next && (
        <PageNavCard
          href={next.url}
          title={next.title}
          label="Next"
          direction="next"
        />
      )}
    </nav>
  );
}

function PageNavCard({
  href,
  title,
  label,
  direction,
}: {
  href: string;
  title: string;
  label: string;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";

  return (
    <Link
      href={href}
      rel={isNext ? "next" : "prev"}
      className={cn(
        "group flex flex-col gap-1 rounded-lg border p-4 text-sm transition-colors hover:bg-fd-accent/80 hover:text-fd-accent-foreground",
        isNext && "col-start-2 items-end text-end",
      )}
    >
      <span className="text-fd-muted-foreground">{label}</span>
      <span className="inline-flex items-center gap-1.5 font-medium text-fd-foreground">
        {!isNext && (
          <ArrowLeft className="size-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
        )}
        <span className="line-clamp-1">{title}</span>
        {isNext && (
          <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
        )}
      </span>
    </Link>
  );
}
