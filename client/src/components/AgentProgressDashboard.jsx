
import {
  CheckCircle2,
  Circle,
  Loader2,
  Sparkles,
} from 'lucide-react'

export default function AgentProgressDashboard({ project }) {
  const planned = project.filesPlanned || []
  const completed = project.filesGenerated || []
  const current = project.currentFile
  const isFailed = project.status === 'failed'

  const progress =
    planned.length > 0
      ? Math.min(100, Math.round((completed.length / planned.length) * 100))
      : 0

  return (
    <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-zinc-50/70 p-4 sm:p-8">
      <div className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-7 flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            {isFailed ? (
              <Circle size={20} />
            ) : (
              <Sparkles size={20} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold tracking-tight text-zinc-950">
              {isFailed
                ? 'Generation failed'
                : project.status === 'pending'
                  ? 'Planning your website'
                  : 'Building your website'}
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              {isFailed
                ? 'Something went wrong while generating your project.'
                : 'Your AI agent is creating your React codebase.'}
            </p>
          </div>

          {!isFailed && (
            <Loader2
              size={18}
              className="mt-1 shrink-0 animate-spin text-indigo-600"
            />
          )}
        </div>

        {isFailed && project.error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-xs font-semibold text-red-700">
              Generation error
            </p>
            <p className="mt-1 break-words text-sm text-red-600">
              {project.error}
            </p>
          </div>
        )}

        {planned.length > 0 && !isFailed && (
          <div className="mb-7">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-600">
                Generation progress
              </span>
              <span className="text-xs font-semibold tabular-nums text-indigo-600">
                {progress}%
              </span>
            </div>

            <div
              className="h-2 overflow-hidden rounded-full bg-zinc-100"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {planned.length > 0 ? (
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-zinc-700">
                Project files
              </h3>
              <span className="text-xs tabular-nums text-zinc-400">
                {completed.length} of {planned.length} completed
              </span>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {planned.map((file) => {
                const isCompleted = completed.includes(file.path)
                const isGenerating = current === file.path

                return (
                  <div
                    key={file.path}
                    className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                      isGenerating
                        ? 'border-indigo-200 bg-indigo-50/50'
                        : isCompleted
                          ? 'border-zinc-100 bg-white'
                          : 'border-zinc-100 bg-zinc-50/50'
                    }`}
                  >
                    <div className="shrink-0">
                      {isCompleted ? (
                        <CheckCircle2
                          size={17}
                          className="text-emerald-500"
                        />
                      ) : isGenerating ? (
                        <Loader2
                          size={17}
                          className="animate-spin text-indigo-600"
                        />
                      ) : (
                        <Circle
                          size={17}
                          className="text-zinc-300"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-zinc-800">
                        {file.path}
                      </p>
                      {file.description && (
                        <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                          {file.description}
                        </p>
                      )}
                    </div>

                    {isGenerating && (
                      <span className="shrink-0 rounded-md bg-indigo-100 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-indigo-700">
                        Active
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          !isFailed && (
            <div className="flex flex-col items-center justify-center rounded-xl bg-zinc-50 px-4 py-8 text-center">
              <Loader2
                size={22}
                className="mb-3 animate-spin text-indigo-600"
              />
              <p className="text-sm font-medium text-zinc-700">
                Preparing your project
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Analyzing requirements and planning the file structure.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  )
}
