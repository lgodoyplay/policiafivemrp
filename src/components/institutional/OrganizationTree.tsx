import { AppIcon } from '@/design-system'
import type { OrganizationStructure } from '@/types/institution'

type OrganizationTreeProps = {
  items: OrganizationStructure[]
}

type TreeNode = OrganizationStructure & {
  children: TreeNode[]
}

function buildTree(items: OrganizationStructure[]): TreeNode[] {
  const activeItems = items.filter((item) => item.active)
  const byParent = new Map<string | null, OrganizationStructure[]>()

  for (const item of activeItems) {
    const list = byParent.get(item.parentId) ?? []
    list.push(item)
    byParent.set(item.parentId, list)
  }

  for (const list of byParent.values()) {
    list.sort((a, b) => a.order - b.order)
  }

  const makeNode = (item: OrganizationStructure): TreeNode => ({
    ...item,
    children: (byParent.get(item.id) ?? []).map(makeNode),
  })

  return (byParent.get(null) ?? []).map(makeNode)
}

function TreeBranch({ node, level }: { node: TreeNode; level: number }) {
  return (
    <li className="grid gap-3">
      <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="mb-1 flex items-center gap-2">
          <AppIcon name={node.icon} sizeToken="sm" />
          <strong className="text-sm text-[var(--text-strong)]">{node.name}</strong>
        </div>
        <p className="text-caption text-[var(--muted)]">{node.description}</p>
      </div>

      {node.children.length > 0 ? (
        <ul className={`grid gap-3 border-l border-[var(--border)] pl-4 ${level === 0 ? 'md:grid-cols-2' : ''}`}>
          {node.children.map((child) => (
            <TreeBranch key={child.id} level={level + 1} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

export function OrganizationTree({ items }: OrganizationTreeProps) {
  const tree = buildTree(items)

  return (
    <ul className="grid gap-4">
      {tree.map((node) => (
        <TreeBranch key={node.id} level={0} node={node} />
      ))}
    </ul>
  )
}
