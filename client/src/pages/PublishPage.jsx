
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AlertCircleIcon, ArrowLeftIcon, GlobeIcon } from 'lucide-react'
import api from '../api/api'
import Loading from '../components/Loading'
import FullPagePreview from '../components/FullPagePreview'

const PublishPage = () => {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return

    const fetchPublicProject = async () => {
      try {
        const { data } = await api.get(`/api/projects/public/${id}`)
        setProject(data)
      } catch (err) {
        console.error('Failed to load public project:', err)
        setError(
          err?.response?.data?.error ||
            'This website is not available or has not been published yet.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchPublicProject()
  }, [id])

  if (loading) {
    return <Loading />
  }

  if (error || !project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f9fb] px-5 py-10">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white px-7 py-10 text-center shadow-sm sm:px-10">
          <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-500">
            <AlertCircleIcon size={25} strokeWidth={1.7} />
          </div>

          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
            <GlobeIcon size={11} />
            Public website
          </span>

          <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
            Website unavailable
          </h1>

          <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-zinc-500">
            {error || 'This website could not be found.'}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            <ArrowLeftIcon size={14} />
            Try again
          </button>

          <div className="mt-9 border-t border-zinc-100 pt-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
              AI WebBuilder
            </span>
          </div>
        </div>
      </main>
    )
  }

  return <FullPagePreview files={project.files} />
}

export default PublishPage
