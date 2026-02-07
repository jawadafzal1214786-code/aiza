"use client"

import { Send } from "lucide-react"
import { useRef, useEffect } from "react"

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled: boolean
}

export function ChatInput({ value, onChange, onSubmit, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`
    }
  }, [value])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (!disabled && value.trim()) {
        onSubmit()
      }
    }
  }

  return (
    <div className="sticky bottom-0 border-t border-border bg-card/80 backdrop-blur-md p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!disabled && value.trim()) onSubmit()
        }}
        className="flex items-end gap-3 max-w-3xl mx-auto"
      >
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اپنا پیغام یہاں لکھیں..."
            disabled={disabled}
            rows={1}
            className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 leading-relaxed"
            dir="rtl"
            aria-label="پیغام لکھیں"
          />
        </div>
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
          aria-label="پیغام بھیجیں"
        >
          <Send className="w-4 h-4 rotate-180" />
        </button>
      </form>
    </div>
  )
}
