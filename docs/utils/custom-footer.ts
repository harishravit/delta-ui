import type { Item, Node, Root } from "fumadocs-core/page-tree";

function getNeighbourTitles(root: Root, currentUrl: string) {
  const pages: Item[] = [];

  function collect(nodes: Node[]) {
    for (const node of nodes) {
      if (node.type === "page") {
        pages.push(node);
      } else if (node.type === "folder") {
        if (node.index) pages.push(node.index);
        collect(node.children);
      }
    }
  }

  collect(root.children);
  const idx = pages.findIndex((p) => p.url === currentUrl);

  return {
    prev: idx > 0 ? { title: pages[idx - 1].name, url: pages[idx - 1].url } : null,
    next: idx >= 0 && idx < pages.length - 1 ? { title: pages[idx + 1].name, url: pages[idx + 1].url } : null,
  };
}

export default getNeighbourTitles;