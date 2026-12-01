
import React from 'react'
import { Check, Copy, ExternalLink, X } from 'lucide-react'
import toast from 'react-hot-toast'

const PublishModal = ({ publishUrl, onClose }) => {
  const handleCopyLink = async () => {
    if (!publishUrl) return

    try {
      await navigator.clipboard.writeText(publishUrl)
      toast.success('Public link copied to clipboard!')
    } catch {
      toast.error('Could not copy the link. Please copy it manually.')
    }
  }

  const handleOpenSite = () => {
    if (!publishUrl) return
    window.open(publishUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="publish-title"
        className="relative w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900"
        >
          <X size={17} />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Check size={21} />
          </div>

          <div className="pr-6">
            <h2
              id="publish-title"
              className="text-lg font-semibold tracking-tight text-zinc-950"
            >
              Your website is live!
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Your published site is ready to share.
            </p>
          </div>
        </div>

        <label
          htmlFor="published-url"
          className="mb-2 block text-xs font-semibold text-zinc-600"
        >
          Published link
        </label>

        <input
          id="published-url"
          type="text"
          readOnly
          value={publishUrl || ''}
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-3 text-sm text-zinc-700 outline-none"
          onFocus={(event) => event.target.select()}
        />

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            disabled={!publishUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            <Copy size={15} />
            Copy link
          </button>

          <button
            type="button"
            onClick={handleOpenSite}
            disabled={!publishUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-50"
          >
            <ExternalLink size={15} />
            Open site
          </button>
        </div>
      </section>
    </div>
  )
}

export default PublishModal
