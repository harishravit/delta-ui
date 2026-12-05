import { flattenTree } from "fumadocs-core/page-tree";
import { source } from "@/lib/source";

type DocsPage = NonNullable<ReturnType<typeof source.getPage>>;

export interface PageNavLink {
  title: string;
  url: string;
}

export interface PageNav {
  previous?: PageNavLink;
  next?: PageNavLink;
}

/**
 * The top-level folder of `content/docs` a page lives in.
 * `components/index.mdx` and `components/comment.mdx` -> "components",
 * `hooks/index.mdx` -> "hooks", root files such as `index.mdx` -> "".
 */
function getSection(page: DocsPage): string {
  const segments = page.path.split("/");
  return segments.length > 1 ? segments[0] : "";
}

function isFolderIndex(page: DocsPage): boolean {
  return page.path.split("/").length === 2 && page.path.endsWith("/index.mdx");
}

/**
 * Every docs page as one reading order that follows the `content/docs`
 * folder structure:
 *
 *   Introduction -> Components (index) -> Comment -> Hooks (index) -> ...
 *
 * Folders and root files keep the place they first appear in the sidebar
 * (meta.json order). A folder's pages stay together: its index page first,
 * then every page in that folder tree. So a folder index is always followed
 * by its own children, and the next folder starts after the last child.
 */
function getOrderedPages(): DocsPage[] {
  const pagesByUrl = new Map(source.getPages().map((p) => [p.url, p]));
  const seen = new Set<string>();

  // One group per root file, one shared group per top-level folder
  const groups: DocsPage[][] = [];
  const folderGroups = new Map<string, DocsPage[]>();

  for (const item of flattenTree(source.getPageTree().children)) {
    const page = pagesByUrl.get(item.url);
    // meta.json can list a page twice (explicitly and via "...folder")
    if (!page || seen.has(item.url)) continue;
    seen.add(item.url);

    const section = getSection(page);
    if (!section) {
      groups.push([page]);
      continue;
    }

    let group = folderGroups.get(section);
    if (!group) {
      group = [];
      folderGroups.set(section, group);
      groups.push(group);
    }
    group.push(page);
  }

  return groups.flatMap((group) =>
    // Stable sort: the folder index leads, the rest keep sidebar order
    [...group].sort(
      (a, b) => Number(isFolderIndex(b)) - Number(isFolderIndex(a)),
    ),
  );
}

/** Previous / next links for a page, in folder reading order. */
export function getPageNav(page: DocsPage): PageNav {
  const ordered = getOrderedPages();
  const index = ordered.findIndex((p) => p.url === page.url);
  if (index === -1) return {};

  const toLink = (p?: DocsPage): PageNavLink | undefined =>
    p ? { title: p.data.title, url: p.url } : undefined;

  return {
    previous: toLink(ordered[index - 1]),
    next: toLink(ordered[index + 1]),
  };
}
