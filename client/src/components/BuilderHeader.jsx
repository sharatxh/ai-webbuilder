
import React from 'react'
import {
  ArrowLeft,
  Code2,
  Download,
  ExternalLink,
  Eye,
  Globe,
  Loader2,
  LogOut,
} from 'lucide-react'

const BuilderHeader = ({
  projectName,
  version,
  showCode,
  publishing,
  onToggleShowCode,
  onOpenPreview,
  onPublish,
  onDownload,
  onBack,
  onLogout,
}) => {
  const buttonClass =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-50'

  return (
    <header className="relative z-20 flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-zinc-200 bg-white px-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to projects"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
        >
          <ArrowLeft size={17} />
        </button>

        <img
          src="/logo.svg"
          alt="AI WebBuilder"
          className="size-6 shrink-0"
        />

        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-semibold text-zinc-900">
            {projectName || 'Untitled project'}
          </span>
          <span className="hidden shrink-0 rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 sm:inline-block">
            v{version}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onToggleShowCode}
          className={`${buttonClass} hidden sm:inline-flex ${showCode ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-50' : ''}`}
        >
          {showCode ? <Eye size={14} /> : <Code2 size={14} />}
          <span>{showCode ? 'Preview' : 'Code'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenPreview}
          className={`${buttonClass} hidden md:inline-flex`}
        >
          <ExternalLink size={14} />
          Open preview
        </button>

        <button
          type="button"
          onClick={onPublish}
          disabled={publishing}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {publishing ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Globe size={14} />
          )}
          <span className="hidden xs:inline">
            {publishing ? 'Publishing' : 'Publish'}
          </span>
        </button>

        <button
          type="button"
          onClick={onDownload}
          className={`${buttonClass} hidden sm:inline-flex`}
          aria-label="Export project"
        >
          <Download size={14} />
          Export
        </button>

        <button
          type="button"
          onClick={onLogout}
          className={`${buttonClass} hidden lg:inline-flex`}
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </header>
  )
}

export default BuilderHeader

