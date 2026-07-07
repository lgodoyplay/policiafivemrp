import type { DepartmentTreeNode } from '@/types/department'

type DepartmentOrganizationTreeProps = {
  nodes: DepartmentTreeNode[]
}

type TreeNode = DepartmentTreeNode & {
  children: TreeNode[]
}

function buildTree(nodes: DepartmentTreeNode[]): TreeNode[] {
  const active = nodes.filter((node) => node.ativo)
  const mapByParent = new Map<string | null, DepartmentTreeNode[]>()

  for (const node of active) {
    const list = mapByParent.get(node.parentId) ?? []
    list.push(node)
    mapByParent.set(node.parentId, list)
  }

  for (const entries of mapByParent.values()) {
    entries.sort((a, b) => a.ordem - b.ordem)
  }

  const makeNode = (node: DepartmentTreeNode): TreeNode => ({
    ...node,
    children: (mapByParent.get(node.id) ?? []).map(makeNode),
  })

  return (mapByParent.get(null) ?? []).map(makeNode)
}

function NodeView({ node }: { node: TreeNode }) {
  return (
    <li className="grid gap-3">
      <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-3">
        <p className="text-sm font-semibold text-[var(--text-strong)]">{node.nome}</p>
        <p className="mt-1 text-caption uppercase text-[var(--muted)]">{node.tipo}</p>
        <p className="mt-2 text-caption text-[var(--muted)]">{node.descricao}</p>
      </div>

      {node.children.length ? (
        <ul className="grid gap-3 border-l border-[var(--border)] pl-4 md:grid-cols-2">
          {node.children.map((child) => (
            <NodeView key={child.id} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

export function OrganizationTree({ nodes }: DepartmentOrganizationTreeProps) {
  const tree = buildTree(nodes)

  return (
    <ul className="grid gap-4">
      {tree.map((node) => (
        <NodeView key={node.id} node={node} />
      ))}
    </ul>
  )
}
