
import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeftIcon, ExternalLinkIcon, MonitorIcon } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import Loading from '../components/Loading'
import FullPagePreview from '../components/FullPagePreview'

const PreviewPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    activeProject: project,
    loadingActiveProject: loading,
    loadProject,
  } = useAppContext()

  useEffect(() => {
    if (id) {
      loadProject(id)
    }
  }, [id])

  if (loading || !project) {
    return <Loading />
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-white">
      {/* Floating preview toolbar */}
      <header className="absolute left-0 right-0 top-0 z-50 flex h-14 items-center justify-between border-b border-zinc-200/80 bg-white/95 px-4 backdrop-blur-md md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(`/builder/${id}`)}
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
            aria-label="Back to editor"
            title="Back to editor"
          >
            <ArrowLeftIcon size={15} />
          </button>

          <div className="flex min-w-0 items-center gap-2">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <MonitorIcon size={14} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-zinc-800">
                {project.name}
              </p>
              <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                Live preview
              </p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-medium text-emerald-700 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Preview mode
          </span>

          <button
            type="button"
            onClick={() => navigate(`/builder/${id}`)}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition hover:bg-zinc-700"
          >
            <span>Back to editor</span>
            <ExternalLinkIcon size={13} />
          </button>
        </div>
      </header>

      {/* Full-page website preview */}
      <div className="h-full w-full pt-0">
        <FullPagePreview files={project.files} />
      </div>
    </main>
  )
}

export default PreviewPage
