import { getMDXComponents } from "@/components/mdx";
import { getPageImageUrl, gitConfig } from "@/lib/shared";
import { source } from "@/lib/source";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type NavItem = { title: string; url: string } | null;

const customNeighbours: Record<string, { prev?: NavItem; next?: NavItem }> = {
  "/docs/components/comment": {
    prev: null,
    next: {
      title: "Comment Customization",
      url: "/docs/customization/comment-customization",
    },
  },
};

function getOrderedNeighbours(
  root: ReturnType<typeof source.getPageTree>,
  currentUrl: string,
) {
  const orderedPages: { title: string; url: string }[] = [];

  function walk(nodes: typeof root.children) {
    for (const node of nodes) {
      if (node.type === "page") {
        orderedPages.push({ title: String(node.name), url: node.url });
      } else if (node.type === "folder") {
        walk(node.children);
      }
    }
  }

  walk(root.children);
  const idx = orderedPages.findIndex((p) => p.url === currentUrl);

  return {
    prev: idx > 0 ? orderedPages[idx - 1] : null,
    next:
      idx >= 0 && idx < orderedPages.length - 1
        ? orderedPages[idx + 1]
        : null,
  };
}

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = `${page.url}.md`;

  const calculated = getOrderedNeighbours(source.getPageTree(), page.url);
  const override = customNeighbours[page.url];
  const prev = override?.prev !== undefined ? override.prev : calculated.prev;
  const next = override?.next !== undefined ? override.next : calculated.next;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      footer={{
        enabled: true,
      }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">
        {page.data.description}
      </DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(page.path)}`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>

      {/* <nav className="mt-10 flex items-center justify-between border-t pt-6 text-sm font-medium">
        {prev ? (
          <Link href={prev.url} className="hover:underline">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}

        {next ? (
          <Link href={next.url} className="hover:underline">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav> */}
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}