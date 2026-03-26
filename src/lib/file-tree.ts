import type { IntegrationFile } from "@/data/integrations";

export type FileTreeNode = {
  name: string;
  path: string;
  type: "file" | "folder";
  children?: FileTreeNode[];
};

type DraftNode = FileTreeNode & {
  childrenMap?: Map<string, DraftNode>;
};

export function buildFileTree(files: IntegrationFile[]): FileTreeNode[] {
  const root = new Map<string, DraftNode>();

  for (const file of files) {
    const segments = file.path.split("/");
    let current = root;
    let currentPath = "";

    segments.forEach((segment, index) => {
      currentPath = currentPath ? `${currentPath}/${segment}` : segment;
      const isFile = index === segments.length - 1;
      const existing = current.get(segment);

      if (existing) {
        if (!isFile && existing.childrenMap) {
          current = existing.childrenMap;
        }
        return;
      }

      const node: DraftNode = isFile
        ? {
            name: segment,
            path: currentPath,
            type: "file",
          }
        : {
            name: segment,
            path: currentPath,
            type: "folder",
            children: [],
            childrenMap: new Map<string, DraftNode>(),
          };

      current.set(segment, node);

      if (!isFile && node.childrenMap) {
        current = node.childrenMap;
      }
    });
  }

  return sortNodes([...root.values()].map(finalizeNode));
}

export function collectFolderPaths(nodes: FileTreeNode[]): string[] {
  const folders: string[] = [];

  const visit = (node: FileTreeNode) => {
    if (node.type === "folder") {
      folders.push(node.path);
      node.children?.forEach(visit);
    }
  };

  nodes.forEach(visit);
  return folders;
}

function finalizeNode(node: DraftNode): FileTreeNode {
  if (node.type === "file") {
    return node;
  }

  return {
    name: node.name,
    path: node.path,
    type: "folder",
    children: sortNodes([...(node.childrenMap?.values() ?? [])].map(finalizeNode)),
  };
}

function sortNodes(nodes: FileTreeNode[]): FileTreeNode[] {
  return nodes.sort((left, right) => {
    if (left.type !== right.type) {
      return left.type === "folder" ? -1 : 1;
    }

    return left.name.localeCompare(right.name);
  });
}
