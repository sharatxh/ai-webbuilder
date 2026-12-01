
import React, { useEffect, useRef } from 'react'
import {
  BotIcon,
  BotMessageSquareIcon,
  MessageSquareTextIcon,
  UserIcon,
} from 'lucide-react'
import PromptInput from './PromptInput'

const ChatPanel = ({ messages = [], onSend, loading }) => {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'auto' })
  }, [messages, loading])

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {/* Conversation header */}
      <div className="flex shrink-0 items-center justify-between border-b border-zinc-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <MessageSquareTextIcon size={14} />
          </div>
          <div>
            <p className="text-xs font-semibold text-zinc-800">
              AI Assistant
            </p>
            <p className="text-[10px] text-zinc-400">
              Refine your website with prompts
            </p>
          </div>
        </div>

        <span className="rounded-md bg-zinc-50 px-2 py-1 text-[10px] font-medium tabular-nums text-zinc-400">
          {messages.length} {messages.length === 1 ? 'message' : 'messages'}
        </span>
      </div>

      {/* Conversation messages */}
      <div
        className="hide-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center px-4 text-center">
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500">
              <BotMessageSquareIcon size={21} strokeWidth={1.5} />
            </div>

            <p className="text-sm font-semibold text-zinc-800">
              What would you like to change?
            </p>

            <p className="mt-2 max-w-[210px] text-xs leading-5 text-zinc-400">
              Describe a design update, add a section, or ask AI to refine your website.
            </p>
          </div>
        )}

        {messages.map((msg, i) => {
          const isUser = msg.role === 'user'

          return (
            <div key={i} className="flex items-start gap-2.5">
              <div
                className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg ${
                  isUser
                    ? 'border border-zinc-200 bg-white text-zinc-500'
                    : 'bg-indigo-50 text-indigo-600'
                }`}
              >
                {isUser ? (
                  <UserIcon size={14} />
                ) : (
                  <BotMessageSquareIcon size={14} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-zinc-700">
                    {isUser ? 'You' : 'AI Assistant'}
                  </span>

                  {isUser && (
                    <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-400">
                      Prompt
                    </span>
                  )}
                </div>

                <div className="break-words text-[12px] leading-[1.7] text-zinc-600">
                  {msg.content.split('- `/').map((text, partIndex) => (
                    <span
                      key={partIndex}
                      className="mt-2 block whitespace-pre-wrap"
                    >
                      {partIndex !== 0 && '- `/'}
                      {text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}

        {loading && (
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <BotIcon size={15} />
            </div>

            <div className="flex-1 pt-1">
              <p className="mb-2 text-[11px] font-semibold text-zinc-700">
                AI Assistant
              </p>
              <div className="dot-loader">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Prompt composer */}
      <div className="shrink-0 border-t border-zinc-100 bg-white p-3">
        <PromptInput
          onSubmit={onSend}
          loading={loading}
          placeholder="Ask AI to modify your website..."
          autoFocus
        />

        <p className="mt-2 text-center text-[9px] text-zinc-400">
          Press Enter to send · Shift + Enter for a new line
        </p>
      </div>
    </div>
  )
}

export default ChatPanel
