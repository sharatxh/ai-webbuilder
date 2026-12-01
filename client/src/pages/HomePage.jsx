
import React, { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import PromptInput from '../components/PromptInput'
import { homeTags } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRightIcon,
  ClockIcon,
  Trash2Icon,
  SparklesIcon,
  PlusIcon,
  FolderIcon,
  LogOutIcon,
} from 'lucide-react'
import moment from 'moment'

const HomePage = () => {
  const navigate = useNavigate()

  const {
    user,
    projects,
    loadingProjects,
    generatingProject,
    loadProjects,
    handleGenerate,
    handleDelete,
    logout,
  } = useAppContext()

  useEffect(() => {
    loadProjects()
  }, [loadProjects])

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-zinc-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.svg"
              alt="AI WebBuilder"
              className="size-7"
            />
            <span className="text-base font-semibold tracking-tight text-zinc-950">
              AI WebBuilder
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-zinc-500 sm:block">
              {user?.name}
            </span>

            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-950"
            >
              <LogOutIcon size={14} />
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        {/* Hero */}
        <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5">
            <SparklesIcon size={13} className="text-indigo-600" />
            <span className="text-[11px] font-semibold text-indigo-700">
              Your AI website creation workspace
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-zinc-950 sm:text-5xl md:text-6xl">
            Turn your ideas into
            <span className="text-indigo-600"> websites.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-500 sm:text-base">
            Describe what you want to build. Let AI create your website,
            customize the details, and get it ready to publish.
          </p>

          {/* Prompt */}
          <div className="mt-9 w-full">
            <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-[0_8px_35px_rgba(0,0,0,0.045)] transition focus-within:border-indigo-300 focus-within:shadow-[0_8px_35px_rgba(79,70,229,0.08)]">
              <PromptInput
                onSubmit={handleGenerate}
                loading={generatingProject}
                placeholder="Describe the website you want to create..."
                large
                autoFocus
              />
            </div>

            <p className="mt-3 text-[11px] text-zinc-400">
              Press Enter to generate · Shift + Enter for a new line
            </p>
          </div>

          {/* Prompt suggestions */}
          <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-2">
            {homeTags.map((tag, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleGenerate(tag)}
                disabled={generatingProject}
                className="rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-[11px] font-medium text-zinc-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {tag}
              </button>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <FolderIcon size={16} className="text-zinc-500" />
                <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
                  Your projects
                </h2>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Your website creations in one place
              </p>
            </div>

            <span className="rounded-full bg-zinc-100 px-3 py-1.5 text-[10px] font-semibold tabular-nums text-zinc-500">
              {projects.length} {projects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          {loadingProjects ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 animate-pulse rounded-xl border border-zinc-200 bg-white"
                />
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div
                  key={project._id}
                  className="group relative rounded-xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/builder/${project._id}`)}
                    className="w-full text-left"
                  >
                    <div className="mb-5 flex items-start justify-between">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <FolderIcon size={17} />
                      </div>

                      <ArrowUpRightIcon
                        size={16}
                        className="text-zinc-300 transition group-hover:text-indigo-600"
                      />
                    </div>

                    <h3 className="truncate text-sm font-semibold text-zinc-900">
                      {project.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-3">
                      <span className="flex items-center gap-1 text-[10px] text-zinc-400">
                        <ClockIcon size={11} />
                        {moment(
                          project.updatedAt || project.createdAt
                        ).fromNow()}
                      </span>

                      <span className="text-[10px] font-medium text-zinc-400">
                        v{project.version}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    aria-label={`Delete ${project.name}`}
                    onClick={() => handleDelete(project._id)}
                    className="absolute bottom-4 right-4 flex size-7 items-center justify-center rounded-md text-zinc-300 opacity-100 transition hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Trash2Icon size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-zinc-300 bg-white px-5 py-14 text-center">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500">
                <PlusIcon size={21} />
              </div>

              <h3 className="text-sm font-semibold text-zinc-800">
                No projects yet
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-5 text-zinc-400">
                Your projects will appear here. Start by describing the
                website you want to create above.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white px-5 py-5 text-center">
        <p className="text-[10px] text-zinc-400">
          AI WebBuilder · Create something great
        </p>
      </footer>
    </div>
  )
}

export default HomePage
