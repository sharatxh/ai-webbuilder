
import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRightIcon,
  CloudUploadIcon,
  Loader2Icon,
  MicIcon,
} from 'lucide-react'

const PromptInput = ({
  onSubmit,
  loading = false,
  placeholder = 'Describe the website you want to build...',
  large = false,
  autoFocus = false,
  variant = 'default',
}) => {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [autoFocus])

  const handleSubmit = (e) => {
    if (e) e.preventDefault()

    const trimmed = value.trim()

    if (!trimmed || loading) return

    onSubmit(trimmed)
    setValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  if (variant === 'glass') {
    return (
      <form
        onSubmit={handleSubmit}
        className="mt-6 w-full max-w-2xl overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/25 backdrop-blur-xl transition focus-within:ring-2 focus-within:ring-white/40"
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={loading}
          rows={3}
          className="w-full resize-none bg-transparent p-4 pb-2 text-base text-white outline-none placeholder:text-white/60 disabled:opacity-60"
        />

        <div className="flex items-center justify-between gap-2 px-3 pb-3">
          <label
            htmlFor="file"
            className="flex cursor-pointer items-center justify-center rounded-lg border border-white/20 p-2 text-white/70 transition hover:border-white/40 hover:text-white"
            aria-label="Attach a file"
          >
            <input type="file" id="file" hidden />
            <CloudUploadIcon size={17} />
          </label>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label="Voice input"
              className="flex items-center justify-center rounded-lg p-2 text-white/70 transition hover:text-white"
            >
              <MicIcon size={17} />
            </button>

            <button
              type="submit"
              disabled={!value.trim() || loading}
              aria-label="Generate website"
              className="flex size-9 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <Loader2Icon size={17} className="animate-spin" />
              ) : (
                <ArrowRightIcon size={17} />
              )}
            </button>
          </div>
        </div>
      </form>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex items-end gap-3 rounded-xl border border-zinc-200 bg-white transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-500/5 ${
        large ? 'p-4' : 'p-3'
      }`}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={loading}
        rows={large ? 5 : 1}
        className={`min-w-0 flex-1 resize-none border-none bg-transparent text-zinc-900 outline-none placeholder:text-zinc-400 disabled:opacity-60 ${
          large ? 'text-base leading-7' : 'text-sm leading-6'
        }`}
      />

      <button
        type="submit"
        disabled={!value.trim() || loading}
        aria-label="Submit prompt"
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 ${
          large ? 'size-10' : 'size-8'
        }`}
      >
        {loading ? (
          <Loader2Icon
            size={large ? 19 : 16}
            className="animate-spin"
          />
        ) : (
          <ArrowRightIcon size={large ? 19 : 16} />
        )}
      </button>
    </form>
  )
}

export default PromptInput
