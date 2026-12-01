
import React, { useMemo } from 'react'
import {
  ChevronDownIcon,
  FileCode2Icon,
  FileJsonIcon,
  FileTextIcon,
  FolderIcon,
  FolderOpenIcon,
} from 'lucide-react'

function buildTree(paths) {
  const root = []

  for (const filePath of [...paths].sort()) {
    const parts = filePath.split('/').filter(Boolean)
    let current = root

    for (let i = 0; i < parts.length; i++) {
      const name = parts[i]
      const isLast = i === parts.length - 1
      const fullPath = '/' + parts.slice(0, i + 1).join('/')

      let existing = current.find((node) => node.name === name)

      if (!existing) {
        existing = {
          name,
          path: fullPath,
          isDir: !isLast,
          children: [],
        }
        current.push(existing)
      }

      current = existing.children
    }
  }

  return root
}

function getFileIcon(name) {
  if (name.endsWith('.jsx') || name.endsWith('.js')) {
    return <FileCode2Icon size={15} className="shrink-0 text-amber-500" />
  }

  if (name.endsWith('.json')) {
    return <FileJsonIcon size={15} className="shrink-0 text-emerald-600" />
  }

  if (
    name.endsWith('.css') ||
    name.endsWith('.html') ||
    name.endsWith('.md')
  ) {
    return <FileTextIcon size={15} className="shrink-0 text-sky-500" />
  }

  return <FileTextIcon size={15} className="shrink-0 text-zinc-400" />
}

function TreeItem({ node, activeFile, onFileSelect, depth = 0 }) {
  const isActive = node.path === activeFile

  if (node.isDir) {
    return (
      <div>
        <div
          className="flex select-none items-center gap-2 rounded-md py-2 pr-2 text-xs font-medium text-zinc-500"
          style={{ paddingLeft: `${depth * 12 + 10}px` }}
        >
          <ChevronDownIcon
            size={12}
            className="shrink-0 text-zinc-400"
          />
          <FolderOpenIcon
            size={14}
            className="shrink-0 text-zinc-400"
          />
          <span className="truncate">{node.name}</span>
        </div>

        {node.children.map((child) => (
          <TreeItem
            key={child.path}
            node={child}
            activeFile={activeFile}
            onFileSelect={onFileSelect}
            depth={depth + 1}
          />
        ))}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onFileSelect(node.path)}
      aria-current={isActive ? 'true' : undefined}
      title={node.path}
      className={`flex w-full items-center gap-2 rounded-lg py-2 pr-2 text-left text-xs transition-colors ${
        isActive
          ? 'bg-indigo-50 font-semibold text-indigo-700'
          : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
      }`}
      style={{ paddingLeft: `${depth * 12 + 32}px` }}
    >
      {getFileIcon(node.name)}
      <span className="truncate">{node.name}</span>

      {isActive && (
        <span className="ml-auto size-1.5 shrink-0 rounded-full bg-indigo-600" />
      )}
    </button>
  )
}

const FileExplorer = ({ files = {}, activeFile, onFileSelect }) => {
  const tree = useMemo(
    () => buildTree(Object.keys(files || {})),
    [files]
  )

  return (
    <div className="hide-scrollbar h-full overflow-y-auto px-2 py-3">
      <div className="mb-2 flex items-center justify-between px-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-zinc-400">
          Explorer
        </span>

        <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-zinc-500">
          {Object.keys(files || {}).length}
        </span>
      </div>

      {tree.length > 0 ? (
        <div className="space-y-0.5">
          {tree.map((node) => (
            <TreeItem
              key={node.path}
              node={node}
              activeFile={activeFile}
              onFileSelect={onFileSelect}
            />
          ))}
        </div>
      ) : (
        <div className="px-3 py-8 text-center">
          <FolderIcon
            size={20}
            className="mx-auto mb-2 text-zinc-300"
          />
          <p className="text-xs text-zinc-500">No project files yet</p>
        </div>
      )}
    </div>
  )
}

export default FileExplorer
