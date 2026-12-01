
import { Loader2Icon, SparklesIcon } from 'lucide-react'

const Loading = () => {
  return (
    <main
      role="status"
      aria-label="Loading"
      className="flex min-h-screen items-center justify-center bg-[#f8f9fb] px-5"
    >
      <div className="flex flex-col items-center">
        <div className="relative mb-5 flex size-14 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <SparklesIcon
            size={23}
            strokeWidth={1.6}
            className="text-indigo-600"
          />

          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-[#f8f9fb] bg-white">
            <Loader2Icon
              size={13}
              className="animate-spin text-indigo-600"
            />
          </span>
        </div>

        <p className="text-sm font-semibold tracking-tight text-zinc-800">
          AI WebBuilder
        </p>

        <p className="mt-1.5 text-xs text-zinc-400">
          Preparing your workspace...
        </p>

        <div className="mt-5 h-1 w-28 overflow-hidden rounded-full bg-zinc-200">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-indigo-600" />
        </div>
      </div>
    </main>
  )
}

export default Loading
