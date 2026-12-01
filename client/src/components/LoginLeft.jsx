
import React from 'react'
import {
  SparklesIcon,
  Code2Icon,
  EyeIcon,
  RocketIcon
} from 'lucide-react'

const LoginLeft = () => {
  return (
    <aside className="relative hidden min-h-screen w-2/5 shrink-0 flex-col justify-between overflow-hidden bg-[#18181B] p-10 text-white select-none lg:flex xl:p-14">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl"
      />

      {/* Brand */}
      <div className="relative z-10 flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5">
          <img
            src="/logo.svg"
            alt="AI WebBuilder"
            className="h-7 w-7 object-contain"
          />
        </div>

        <span className="text-xl font-semibold tracking-tight text-white">
          AI WebBuilder
        </span>

      </div>

      {/* Main Content */}
      <div className="relative z-10 my-16 max-w-lg">

        <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2">
          <SparklesIcon
            size={14}
            className="text-indigo-400"
          />

          <span className="text-xs font-medium tracking-wide text-zinc-300">
            YOUR IDEAS, BUILT WITH AI
          </span>
        </div>

        <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-white xl:text-5xl">
          From idea to
          <span className="block text-indigo-400">
            live website.
          </span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400 xl:text-base">
          Describe what you want to build. Let AI generate your React
          application, explore the code, make changes and bring your
          ideas to life.
        </p>

        {/* Product Capabilities */}
        <div className="mt-12 space-y-5">

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <SparklesIcon size={17} className="text-indigo-400" />
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-200">
                AI-powered generation
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                Turn natural language into React websites.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <Code2Icon size={17} className="text-indigo-400" />
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-200">
                Editable source code
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                Explore and customize generated files.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <EyeIcon size={17} className="text-indigo-400" />
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-200">
                Instant live preview
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                See your website as you build it.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <RocketIcon size={17} className="text-indigo-400" />
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-200">
                Ready to publish
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                Export and publish your projects.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} AI WebBuilder
        </p>

        <span className="text-xs font-medium tracking-wide text-zinc-500">
          BUILD · CUSTOMIZE · PUBLISH
        </span>

      </div>

    </aside>
  )
}

export default LoginLeft
